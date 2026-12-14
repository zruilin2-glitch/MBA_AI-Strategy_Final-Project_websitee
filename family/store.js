// Data layer. Demo mode (localStorage) and Supabase mode share one interface:
// the app reads `S` and calls the functions below; each one updates S after it succeeds.
import { SUPABASE_URL, SUPABASE_KEY } from "./config.js";

export const mode = SUPABASE_URL && SUPABASE_KEY ? "supabase" : "demo";
export let S = { unit: "us", members: [], logs: [], events: [], photos: [], orders: [] };

const pad = (n) => String(n).padStart(2, "0");
const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const today = () => iso(new Date());
export const ago = (days) => { const d = new Date(); d.setDate(d.getDate() - days); return iso(d); };
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36));

/* ---------- sample family (same in both modes) ---------- */
// Sample photos ship with the app (family/samples/); a path "sample/x.jpg" points at them.
export const isSample = (p) => typeof p === "string" && /^sample\/[\w-]+\.jpg$/.test(p);
const sampleSrc = (p) => "samples/" + p.slice(7);
function sample() {
  const members = [
    { key: "m1", name: "Alex", kind: "you", birth: "1994-05-14", note: "" },
    { key: "m2", name: "Max", kind: "giraffe", birth: "2021-03-02", note: "Reticulated, male", photo_path: "sample/max.jpg" },
    { key: "m3", name: "Luna", kind: "cat", birth: "2022-08-20", note: "Domestic shorthair" },
    { key: "m4", name: "Mia", kind: "kid", birth: "2020-01-09", note: "" },
  ];
  const series = (mk, days, kg, cm) => days.map((d, i) => ({ mk, date: ago(d), kg: kg[i], cm: cm[i], note: "" }));
  const logs = [
    ...series("m1", [170, 110, 60, 20, 3], [82.4, 81.6, 81.1, 80.3, 79.8], [180, 180, 180, 180, 180]),
    // Max is a young male giraffe: still growing, height measured to the top of the ossicones.
    ...series("m2", [180, 120, 75, 40, 6], [980, 1003, 1021, 1036, 1045], [462, 466, 470, 473, 475]),
    ...series("m3", [160, 90, 30], [4.1, 4.3, 4.4], [24, 24, 25]),
    ...series("m4", [200, 140, 80, 25], [19.6, 20.1, 20.7, 21.2], [113, 115, 117, 118.5]),
  ];
  const events = [
    { mk: "m2", date: ago(40), type: "Vet visit", text: "Annual checkup" },
    { mk: "m2", date: ago(40), type: "Vaccine", text: "Rabies booster" },
    { mk: "m2", date: ago(9), type: "Food", text: "Roasted Chicken · first time trying this flavor" },
    { mk: "m2", date: ago(8), type: "Stool", text: "Soft · brown · day after the new snack", photo_path: "sample/stool.jpg" },
    { mk: "m2", date: ago(7), type: "Appetite", text: "Ate less · drank normally" },
    { mk: "m2", date: ago(6), type: "Wound", text: "Left front paw · small scrape after the park, licking it", photo_path: "sample/wound.jpg" },
    { mk: "m2", date: ago(4), type: "Wound", text: "Left front paw · less red, stopped licking", photo_path: "sample/wound.jpg" },
    { mk: "m2", date: ago(3), type: "Stool", text: "Normal · firm" },
    { mk: "m2", date: ago(2), type: "Vomit", text: "Once · grass, then fine" },
    { mk: "m3", date: ago(30), type: "Checkup", text: "Dental check" },
    { mk: "m4", date: ago(25), type: "Checkup", text: "Well visit" },
  ];
  const photos = [{ mk: "m2", date: ago(12), path: "sample/max-park.jpg" }, { mk: "m2", date: ago(20), path: "sample/max.jpg" }];
  return { members, logs, events, photos };
}

const blobToDataURL = (b) => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(b); });

/* =====================================================================
   DEMO MODE — everything in localStorage
   ===================================================================== */
const KEY = "huddle-family-v2";
const demo = {
  save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); }
    catch (e) { throw new Error("Storage is full on this device. Remove a few photos and try again."); }
  },
  async init() {
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
    if (saved && Array.isArray(saved.members)) S = { ...S, ...saved };
    else await demo.loadSample();
  },
  async loadSample() {
    const smp = sample(), id = {};
    const members = smp.members.map((m) => { id[m.key] = uid(); return { id: id[m.key], name: m.name, kind: m.kind, species: m.species || "", birth: m.birth, note: m.note, photo: m.photo_path ? sampleSrc(m.photo_path) : "", notify: false }; });
    S = {
      unit: S.unit || "us", orders: S.orders || [], members,
      photos: smp.photos.map((x) => ({ id: uid(), mid: id[x.mk], date: x.date, src: sampleSrc(x.path) })),
      logs: smp.logs.map((l) => ({ id: uid(), mid: id[l.mk], date: l.date, kg: l.kg, cm: l.cm, note: l.note })),
      events: smp.events.map((e) => ({ id: uid(), mid: id[e.mk], date: e.date, type: e.type, text: e.text, photo: e.photo_path ? sampleSrc(e.photo_path) : "" })),
    };
    demo.save();
  },
  async addMember(f, blob) {
    const m = { id: uid(), ...f, notify: false, photo: blob ? await blobToDataURL(blob) : "" };
    S.members.push(m); demo.save(); return m;
  },
  async updateMember(id, f, photo) {
    const m = S.members.find((x) => x.id === id);
    Object.assign(m, f);
    if (photo === null) m.photo = "";
    else if (photo instanceof Blob) m.photo = await blobToDataURL(photo);
    demo.save();
  },
  async deleteMember(id) {
    S.members = S.members.filter((m) => m.id !== id);
    for (const k of ["logs", "events", "photos"]) S[k] = S[k].filter((x) => x.mid !== id);
    demo.save();
  },
  async addLog(l) { S.logs.push({ id: uid(), ...l }); demo.save(); },
  async deleteLog(id) { S.logs = S.logs.filter((l) => l.id !== id); demo.save(); },
  async addEvent(e, blob) {
    const ev = { id: uid(), ...e, photo: blob ? await blobToDataURL(blob) : "" };
    S.events.push(ev);
    try { demo.save(); } catch (x) { S.events = S.events.filter((y) => y !== ev); throw x; }
  },
  async deleteEvent(id) { S.events = S.events.filter((e) => e.id !== id); demo.save(); },
  async addPhotos(mid, blobs) {
    const added = [];
    for (const b of blobs) added.push({ id: uid(), mid, date: today(), src: await blobToDataURL(b) });
    S.photos.push(...added);
    try { demo.save(); } catch (e) { S.photos = S.photos.filter((p) => !added.includes(p)); throw e; }
    return added.length;
  },
  async deletePhoto(id) { S.photos = S.photos.filter((p) => p.id !== id); demo.save(); },
  async setFace(photoId) { const p = S.photos.find((x) => x.id === photoId); S.members.find((m) => m.id === p.mid).photo = p.src; demo.save(); },
  async setNotify(mid, on) { S.members.find((m) => m.id === mid).notify = on; demo.save(); },
  async setUnit(u) { S.unit = u; demo.save(); },
  async placeOrder(o) { S.orders.push(o); demo.save(); },
};

/* =====================================================================
   SUPABASE MODE — anonymous sign-in, Postgres + RLS, private Storage bucket
   ===================================================================== */
const BUCKET = "family-photos";
let sb = null, me = null;
const must = ({ data, error }) => { if (error) throw new Error(error.message); return data; };
const num = (v) => (v == null ? null : Number(v));

async function signUrls(paths) {
  const all = [...new Set(paths.filter(Boolean))], out = {};
  for (const p of all.filter(isSample)) out[p] = sampleSrc(p);
  const list = all.filter((p) => !isSample(p));
  if (!list.length) return out;
  const data = must(await sb.storage.from(BUCKET).createSignedUrls(list, 60 * 60 * 24 * 7));
  for (const d of data) if (d.signedUrl) out[d.path] = d.signedUrl;
  return out;
}
// Remove uploaded files; sample photos are part of the app and never deleted.
const rmFiles = (paths) => { const l = [...new Set(paths.filter((p) => p && !isSample(p)))]; return l.length ? sb.storage.from(BUCKET).remove(l) : Promise.resolve({ data: [], error: null }); };
const toEvent = (r, urls) => ({ id: r.id, mid: r.member_id, date: r.date, type: r.type, text: r.text, photo_path: r.photo_path || null, photo: urls[r.photo_path] || "" });
async function upload(blob) {
  const path = `${me}/${uid()}.jpg`;
  must(await sb.storage.from(BUCKET).upload(path, blob, { contentType: "image/jpeg", upsert: false }));
  return path;
}
const toMember = (r, urls) => ({ id: r.id, name: r.name, kind: r.kind, species: r.species || "", birth: r.birth || "", note: r.note || "", notify: r.notify, photo_path: r.photo_path, photo: urls[r.photo_path] || "" });

const cloud = {
  async init() {
    const { createClient } = await import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.119.2/+esm");
    sb = createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: true, autoRefreshToken: true, storageKey: "huddle-family-auth" } });
    let { data: { session } } = await sb.auth.getSession();
    if (!session) {
      const { data, error } = await sb.auth.signInAnonymously();
      if (error) throw new Error("Could not start a guest session. In Supabase, turn on Authentication → Sign In / Providers → Allow anonymous sign-ins. (" + error.message + ")");
      session = data.session;
    }
    me = session.user.id;
    const [members, logs, events, photos, settings, orders] = await Promise.all([
      sb.from("members").select("*").order("created_at"),
      sb.from("checkins").select("*"),
      sb.from("health_events").select("*"),
      sb.from("photos").select("*"),
      sb.from("settings").select("*").maybeSingle(),
      sb.from("orders").select("*").order("created_at"),
    ].map((q) => q.then(must)));
    const urls = await signUrls([...members.map((m) => m.photo_path), ...photos.map((p) => p.path), ...events.map((e) => e.photo_path)]);
    S = {
      unit: settings?.unit || "us",
      members: members.map((r) => toMember(r, urls)),
      logs: logs.map((r) => ({ id: r.id, mid: r.member_id, date: r.date, kg: num(r.kg), cm: num(r.cm), note: r.note || "" })),
      events: events.map((r) => toEvent(r, urls)),
      photos: photos.map((r) => ({ id: r.id, mid: r.member_id, date: r.date, path: r.path, src: urls[r.path] || "" })),
      orders: orders.map((r) => ({ id: r.id, date: r.created_at.slice(0, 10), items: r.items, total: num(r.total), lines: r.lines || [] })),
    };
    if (!members.length && !localStorage.getItem("huddle-family-seeded")) {
      localStorage.setItem("huddle-family-seeded", "1");
      await cloud.loadSample();
    }
  },
  async wipe() {
    const paths = [...S.photos.map((p) => p.path), ...S.members.map((m) => m.photo_path), ...S.events.map((e) => e.photo_path)].filter(Boolean);
    if (paths.length) must(await rmFiles(paths));
    must(await sb.from("members").delete().eq("owner", me)); // check-ins, log, photos cascade
  },
  async loadSample() {
    await cloud.wipe();
    const smp = sample();
    const rows = must(await sb.from("members").insert(smp.members.map(({ key, ...m }) => ({ ...m, birth: m.birth || null }))).select());
    const id = Object.fromEntries(smp.members.map((m, i) => [m.key, rows[i].id]));
    const logs = must(await sb.from("checkins").insert(smp.logs.map((l) => ({ member_id: id[l.mk], date: l.date, kg: l.kg, cm: l.cm, note: l.note }))).select());
    const events = must(await sb.from("health_events").insert(smp.events.map((e) => ({ member_id: id[e.mk], date: e.date, type: e.type, text: e.text, photo_path: e.photo_path || null }))).select());
    const photos = must(await sb.from("photos").insert(smp.photos.map((x) => ({ member_id: id[x.mk], date: x.date, path: x.path }))).select());
    const urls = await signUrls([...rows.map((r) => r.photo_path), ...photos.map((x) => x.path), ...events.map((e) => e.photo_path)]);
    S.members = rows.map((r) => toMember(r, urls));
    S.logs = logs.map((r) => ({ id: r.id, mid: r.member_id, date: r.date, kg: num(r.kg), cm: num(r.cm), note: r.note || "" }));
    S.events = events.map((r) => toEvent(r, urls));
    S.photos = photos.map((r) => ({ id: r.id, mid: r.member_id, date: r.date, path: r.path, src: urls[r.path] || "" }));
  },
  async addMember(f, blob) {
    const photo_path = blob ? await upload(blob) : null;
    const r = must(await sb.from("members").insert({ ...f, birth: f.birth || null, photo_path }).select().single());
    const m = toMember(r, photo_path ? await signUrls([photo_path]) : {});
    S.members.push(m); return m;
  },
  async updateMember(id, f, photo) {
    const m = S.members.find((x) => x.id === id), patch = { ...f, birth: f.birth || null };
    let newPath = m.photo_path;
    if (photo === null) newPath = null;
    else if (photo instanceof Blob) newPath = await upload(photo);
    patch.photo_path = newPath;
    must(await sb.from("members").update(patch).eq("id", id));
    const old = m.photo_path, inAlbum = S.photos.some((p) => p.path === old);
    if (old && old !== newPath && !inAlbum) await rmFiles([old]);
    Object.assign(m, f, { photo_path: newPath, photo: newPath ? (newPath === old ? m.photo : (await signUrls([newPath]))[newPath]) : "" });
  },
  async deleteMember(id) {
    const m = S.members.find((x) => x.id === id);
    const paths = [m.photo_path, ...S.photos.filter((p) => p.mid === id).map((p) => p.path), ...S.events.filter((e) => e.mid === id).map((e) => e.photo_path)].filter(Boolean);
    if (paths.length) must(await rmFiles(paths));
    must(await sb.from("members").delete().eq("id", id));
    S.members = S.members.filter((x) => x.id !== id);
    for (const k of ["logs", "events", "photos"]) S[k] = S[k].filter((x) => x.mid !== id);
  },
  async addLog(l) {
    const r = must(await sb.from("checkins").insert({ member_id: l.mid, date: l.date, kg: l.kg, cm: l.cm, note: l.note }).select().single());
    S.logs.push({ id: r.id, mid: r.member_id, date: r.date, kg: num(r.kg), cm: num(r.cm), note: r.note || "" });
  },
  async deleteLog(id) { must(await sb.from("checkins").delete().eq("id", id)); S.logs = S.logs.filter((l) => l.id !== id); },
  async addEvent(e, blob) {
    const photo_path = blob ? await upload(blob) : null;
    const r = must(await sb.from("health_events").insert({ member_id: e.mid, date: e.date, type: e.type, text: e.text, photo_path }).select().single());
    S.events.push(toEvent(r, photo_path ? await signUrls([photo_path]) : {}));
  },
  async deleteEvent(id) {
    const ev = S.events.find((e) => e.id === id);
    must(await sb.from("health_events").delete().eq("id", id));
    if (ev && ev.photo_path) await rmFiles([ev.photo_path]);
    S.events = S.events.filter((e) => e.id !== id);
  },
  async addPhotos(mid, blobs) {
    const paths = [];
    for (const b of blobs) paths.push(await upload(b));
    const rows = must(await sb.from("photos").insert(paths.map((path) => ({ member_id: mid, path, date: today() }))).select());
    const urls = await signUrls(paths);
    S.photos.push(...rows.map((r) => ({ id: r.id, mid: r.member_id, date: r.date, path: r.path, src: urls[r.path] || "" })));
    return rows.length;
  },
  async deletePhoto(id) {
    const p = S.photos.find((x) => x.id === id);
    const faces = S.members.filter((m) => m.photo_path === p.path);
    for (const m of faces) { must(await sb.from("members").update({ photo_path: null }).eq("id", m.id)); m.photo_path = null; m.photo = ""; }
    must(await sb.from("photos").delete().eq("id", id));
    await rmFiles([p.path]);
    S.photos = S.photos.filter((x) => x.id !== id);
  },
  async setFace(photoId) {
    const p = S.photos.find((x) => x.id === photoId), m = S.members.find((x) => x.id === p.mid);
    const old = m.photo_path;
    must(await sb.from("members").update({ photo_path: p.path }).eq("id", m.id));
    if (old && old !== p.path && !S.photos.some((x) => x.path === old)) await rmFiles([old]);
    m.photo_path = p.path; m.photo = p.src;
  },
  async setNotify(mid, on) { must(await sb.from("members").update({ notify: on }).eq("id", mid)); S.members.find((m) => m.id === mid).notify = on; },
  async setUnit(u) { must(await sb.from("settings").upsert({ owner: me, unit: u })); S.unit = u; },
  async placeOrder(o) {
    must(await sb.from("orders").insert({ id: o.id, items: o.items, total: o.total, lines: o.lines }));
    S.orders.push({ id: o.id, date: o.date, items: o.items, total: o.total, lines: o.lines });
  },
};

const impl = mode === "supabase" ? cloud : demo;
export const init = () => impl.init();
export const loadSample = () => impl.loadSample();
export const addMember = (f, b) => impl.addMember(f, b);
export const updateMember = (id, f, p) => impl.updateMember(id, f, p);
export const deleteMember = (id) => impl.deleteMember(id);
export const addLog = (l) => impl.addLog(l);
export const deleteLog = (id) => impl.deleteLog(id);
export const addEvent = (e, b) => impl.addEvent(e, b);
export const deleteEvent = (id) => impl.deleteEvent(id);
export const addPhotos = (mid, b) => impl.addPhotos(mid, b);
export const deletePhoto = (id) => impl.deletePhoto(id);
export const setFace = (id) => impl.setFace(id);
export const setNotify = (mid, on) => impl.setNotify(mid, on);
export const setUnit = (u) => impl.setUnit(u);
export const placeOrder = (o) => impl.placeOrder(o);

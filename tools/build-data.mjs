// Chuyển blocks.json (do docx2json.py tạo từ file Word ôn tập) thành assets/js/data.js
// Cách chạy:
//   python tools/docx2json.py "<file ôn tập>.docx" blocks.json
//   node tools/build-data.mjs blocks.json assets/js/data.js
import { readFileSync, writeFileSync } from "node:fs";
import { HIEU_CHINH, REF_BO, REF_THEM } from "./hieu-chinh.mjs";

const [, , inFile, outFile] = process.argv;
const blocks = JSON.parse(readFileSync(inFile, "utf8"));

// Chữ hiển thị: ngoặc kép cong, nháy đơn cong, chỉ dùng gạch ngắn.
function typo(html) {
  let open = true;
  return html.replace(/(<[^>]+>)|([^<]+)/g, (m, tag, text) => {
    if (tag) return tag;
    return text
      .replace(/"/g, () => {
        const q = open ? "\u201C" : "\u201D";
        open = !open;
        return q;
      })
      .replace(/'/g, "\u2019")
      .replace(/[\u2013\u2014]/g, "-");
  });
}
const strip = (h) => h.replace(/<[^>]+>/g, "");
const T = (b) => {
  if (b.h !== undefined) b.h = typo(b.h);
  if (b.ps) b.ps = b.ps.map(typo);
  if (b.rows) b.rows = b.rows.map((r) => r.map(typo));
  return b;
};
blocks.forEach(T);

// Cắt theo Heading 1
const sections = [];
for (const b of blocks) {
  if (b.t === "h1") sections.push({ title: strip(b.h), blocks: [] });
  else if (sections.length) sections.at(-1).blocks.push(b);
}
const find = (re) => sections.find((s) => re.test(s.title));

const h2 = (b) => strip(b.h).trim();

// ---- Cách dùng bài ôn
const howto = find(/^Cách dùng/).blocks;

// ---- Phần A
const partA = find(/^PHẦN A/).blocks;

// ---- 14 chủ đề
const topics = sections
  .filter((s) => /^Chủ đề \d+\./.test(s.title))
  .map((s) => {
    const m = s.title.match(/^Chủ đề (\d+)\.\s*(.*)$/);
    const t = { n: +m[1], title: m[2].trim(), nho: [], meo: "", sections: [], danY: { q: "", items: [] }, taiLieu: "" };
    let cur = null;
    let inDanY = false;
    for (const b of s.blocks) {
      if (b.t === "box") {
        const first = strip(b.ps[0]);
        if (/^Nhớ nhanh/.test(first)) {
          t.nho = b.ps.slice(1).map((p) => p.replace(/^•\s*/, ""));
        } else if (/^Mẹo nhớ/.test(first)) {
          t.meo = b.ps.join(" ");
        } else {
          (cur ?? (cur = { h: "", blocks: [] })).blocks.push(b);
        }
        continue;
      }
      if (b.t === "h2") {
        if (/^Dàn ý trả lời/.test(h2(b))) {
          inDanY = true;
          cur = null;
          continue;
        }
        inDanY = false;
        cur = { h: h2(b), blocks: [] };
        t.sections.push(cur);
        continue;
      }
      if (inDanY) {
        const txt = strip(b.h);
        if (/^Câu hỏi:/.test(txt)) t.danY.q = txt.replace(/^Câu hỏi:\s*/, "");
        else if (b.t === "li") t.danY.items.push(b.h);
        else if (/^Tài liệu/.test(txt)) t.taiLieu = b.h;
        else t.danY.items.push(b.h);
        continue;
      }
      if (!cur) {
        cur = { h: "", blocks: [] };
        t.sections.push(cur);
      }
      cur.blocks.push(b);
    }
    return t;
  });

// ---- Phần C: 50 câu
const partC = find(/^PHẦN C/).blocks;
const qs = [];
const as = {};
let mode = "";
for (const b of partC) {
  if (b.t === "h2") {
    mode = /Đáp án/.test(h2(b)) ? "a" : "q";
    continue;
  }
  if (!b.h) continue;
  const txt = b.h;
  const m = strip(txt).match(/^(\d+)\.\s*/);
  if (!m) continue;
  const n = +m[1];
  const body = txt.replace(/^(<strong>)?\d+\.\s*(<\/strong>)?\s*/, "");
  if (mode === "q") {
    const ref = strip(body).match(/\(([^()]*)\)\s*$/);
    const cds = ref ? [...ref[1].matchAll(/\d+/g)].map((x) => +x[0]) : [];
    const isA = ref && /Phần A/.test(ref[1]);
    qs.push({ n, q: body.replace(/\s*\([^()]*\)\s*$/, ""), ref: ref ? ref[1] : "", cd: isA ? [] : cds, partA: !!isA });
  } else if (mode === "a") as[n] = body;
}
qs.forEach((q) => (q.a = as[q.n]));
const intro = partC.find((b) => b.t === "p" && /Che phần đáp án/.test(strip(b.h)));

// ---- Phần D
const partD = find(/^PHẦN D/).blocks;
const tables = partD.filter((b) => b.t === "table");
const glossary = tables[0].rows.slice(1);
const timeline = tables[1].rows.slice(1);

// ---- Phần E
const partE = find(/^PHẦN E/).blocks;

// ---- Tài liệu tham khảo
const refs = find(/^TÀI LIỆU/).blocks.map((b) => b.h);

const meta = {
  title: "Hindu giáo ở Việt Nam",
  updated: "27/10/2026",
  term: "HK1 2026-2027",
  lecturer: "PGS.TS. Trương Văn Món (Sakaya)",
};

for (const t of topics) delete t.taiLieu;
for (let i = 0; i < refs.length; i++) refs[i] = refs[i].replace(/\s*\(có sẵn trong thư mục\)/, "");
const refsDu = refs.filter((r) => !REF_BO.test(r)).concat(REF_THEM);
const chuThuong = (r) => r.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&");
const data = { meta, howto, partA, topics, quiz: { intro: intro ? intro.h : "", qs }, glossary, timeline, partE, refs: refsDu };

// Hiệu chỉnh so với bài ôn (xem tools/hieu-chinh.mjs); mỗi chuỗi cũ phải có mặt ít nhất một lần
function apDung(o, cu, moi, dem) {
  if (typeof o === "string") {
    const n = o.split(cu).length - 1;
    dem.n += n;
    return n ? o.split(cu).join(moi) : o;
  }
  if (Array.isArray(o)) return o.map((x) => apDung(x, cu, moi, dem));
  if (o && typeof o === "object") {
    for (const k of Object.keys(o)) o[k] = apDung(o[k], cu, moi, dem);
    return o;
  }
  return o;
}
for (const h of HIEU_CHINH) {
  for (const [cu, moi] of h.sua) {
    const dem = { n: 0 };
    for (const k of Object.keys(data)) data[k] = apDung(data[k], cu, moi, dem);
    if (!dem.n) {
      console.error("Hiệu chỉnh không khớp chỗ nào:", h.muc, "|", cu);
      process.exit(1);
    }
  }
}
// APA 7: xếp theo tên tác giả; một tác giả đứng trước nhóm tác giả mở đầu bằng chính người đó
const tacGia = (r) => chuThuong(r).replace(/[.,]?\s*\((?:Eds?\.|Chủ biên)\).*$|[.,]?\s*\(\d{4}.*$/, "");
data.refs.sort((a, b) => {
  const x = tacGia(a), y = tacGia(b);
  if (x !== y && (y.startsWith(x) || x.startsWith(y))) return x.length - y.length;
  return x.localeCompare(y, "vi") || chuThuong(a).localeCompare(chuThuong(b), "vi");
});
data.hieuChinh = HIEU_CHINH.map(({ muc, cu, moi, nguon }) => ({ muc, cu, moi, nguon }));

// Bản viết lại dễ đọc của từng chủ đề (tools/viet-lai/cdNN.mjs), áp sau các hiệu chỉnh.
// Dữ kiện phải giữ nguyên: bước dựng liệt kê số, thuật ngữ, tên riêng của bản cũ không còn trong bản mới.
const { existsSync } = await import("node:fs");
const { pathToFileURL } = await import("node:url");
const chuTopic = (t) =>
  [t.moc, t.chot, ...t.nho, t.meo, t.danY.q, ...t.danY.items, ...t.sections.flatMap((s) => [s.h, ...s.blocks.flatMap((b) => (b.rows ? b.rows.flat() : [b.h]))])]
    .filter(Boolean)
    .join(" \n ")
    .replace(/&amp;/g, "&");
function dauVet(html) {
  const s = html.replace(/&amp;/g, "&");
  const out = new Set();
  for (const m of s.matchAll(/\d+(?:[.,]\d+)*/g)) out.add(m[0]);
  for (const m of s.matchAll(/<(em|strong)>([\s\S]*?)<\/\1>|\(([^()]*)\)/g))
    for (const w of (m[2] || m[3] || "").replace(/<[^>]+>/g, "").match(/[\p{L}][\p{L}'’]*/gu) || []) if (w.length > 2) out.add(w);
  const tron = s.replace(/<[^>]+>/g, "");
  for (const m of tron.matchAll(/(?<=[\p{Ll},] )[\p{Lu}][\p{L}'’]+/gu)) out.add(m[0]);
  return out;
}
let canhBao = 0;
for (const t of data.topics) {
  const f = new URL("./viet-lai/cd" + String(t.n).padStart(2, "0") + ".mjs", import.meta.url);
  if (!existsSync(f)) continue;
  const moi = (await import(f.href)).default;
  const cu = JSON.parse(JSON.stringify(t));
  for (const k of ["moc", "chot", "nho", "meo", "danY", "sections", "title"]) if (moi[k] !== undefined) t[k] = moi[k];
  t.sections = t.sections.map((sec) => ({
    h: sec.h,
    blocks: sec.blocks.map((b) => {
      if (b.t !== "giu") return b;
      const g = cu.sections[b.i] && cu.sections[b.i].blocks[b.j];
      if (!g) {
        console.error("CĐ", t.n, "giu không có khối", b.i, b.j);
        process.exit(1);
      }
      return g;
    }),
  }));
  const moiChu = chuTopic(t).replace(/<[^>]+>/g, "");
  const moiThuong = moiChu.toLowerCase();
  const thieu = [...dauVet(chuTopic(cu))].filter((w) => (/^[\p{Lu}\d]/u.test(w) ? !moiChu.includes(w) : !moiThuong.includes(w.toLowerCase())));
  if (thieu.length) {
    canhBao++;
    console.log("CĐ " + t.n + " - bản viết lại thiếu:", thieu.join(" | "));
  }
}
if (canhBao) console.log("(Xem lại các chữ trên: dữ kiện bị rơi thì đưa lại; chỉ là chữ nối thì bỏ qua.)");

// Mở bài, kết bài mẫu cho đề tự luận (tools/viet-lai/dan-bai.mjs)
{
  const DB = (await import(new URL("./viet-lai/dan-bai.mjs", import.meta.url).href)).default;
  for (const t of data.topics) {
    const x = DB[t.n];
    if (!x || !x.mo || !x.ket) {
      console.error("dan-bai.mjs: thiếu mở bài hoặc kết bài cho CĐ", t.n);
      process.exit(1);
    }
    t.moBai = x.mo;
    t.ketBai = x.ket;
  }
}

// Viết lại dễ đọc các phần ngoài chủ đề (tools/viet-lai/khac.mjs)
for (const [phan, a, b] of (await import(new URL("./viet-lai/khac.mjs", import.meta.url).href)).default) {
  const A = JSON.stringify(a).slice(1, -1);
  const j = JSON.stringify(data[phan]);
  if (!j.includes(A)) {
    console.error("khac.mjs: không thấy trong " + phan + ":", a.slice(0, 60));
    process.exit(1);
  }
  data[phan] = JSON.parse(j.split(A).join(JSON.stringify(b).slice(1, -1)));
}

// Kiểm tra: không còn ngoặc thẳng hay gạch dài trong chữ hiển thị
const all = JSON.stringify(data).replace(/<[^>]+>/g, "");
const bad = (all.match(/\\"|'|\u2013|\u2014/g) || []).length;
if (bad) {
  console.error("Còn ký tự cần đổi:", bad);
  process.exit(1);
}
const missing = qs.filter((q) => !q.a).map((q) => q.n);
if (qs.length !== 50 || missing.length) {
  console.error("Phần C lỗi:", qs.length, missing);
  process.exit(1);
}
writeFileSync(outFile, "window.ONTAP = " + JSON.stringify(data) + ";\n", "utf8");
console.log("OK", { topics: topics.length, qs: qs.length, glossary: glossary.length, timeline: timeline.length, refs: refs.length });

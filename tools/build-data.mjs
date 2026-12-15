// Chuyển blocks.json (do docx2json.py tạo từ file Word ôn tập) thành assets/js/data.js
// Cách chạy:
//   python tools/docx2json.py "<file ôn tập>.docx" blocks.json
//   node tools/build-data.mjs blocks.json assets/js/data.js
import { readFileSync, writeFileSync } from "node:fs";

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
const data = { meta, howto, partA, topics, quiz: { intro: intro ? intro.h : "", qs }, glossary, timeline, partE, refs };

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

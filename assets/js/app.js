(() => {
  "use strict";
  const D = window.ONTAP;
  const ST = window.STORIES;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia("(prefers-reduced-motion: reduce)");
  const pad = (n) => String(n).padStart(2, "0");
  const strip = (h) => String(h).replace(/<[^>]+>/g, "");
  const attr = (s) => strip(s).replace(/&amp;/g, "&").replace(/"/g, "&quot;");
  const main = $("#main");
  const toc = $("#toc");
  const scrim = $("#scrim");
  const menuBtn = $("#menu-btn");
  const where = $("#mast-where");

  /* ---------- Lưu tiến độ trên máy ---------- */
  const KEY = "ontap-hindu-v1";
  const fresh = () => ({ done: {}, last: null, quiz: {}, essay: {}, draft: {} });
  let S = (() => {
    try {
      return Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY)) || {});
    } catch (e) {
      return fresh();
    }
  })();
  const save = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(S));
    } catch (e) {}
  };

  /* ---------- Biểu tượng ---------- */
  const I = {
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
    down: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
    plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    shuffle: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h3c5 0 5 10 10 10h3M4 17h3c2 0 3-1.5 4-3.2M15 9.5C16 8 17 7 19 7h1M17 4l3 3-3 3M17 14l3 3-3 3"/></svg>',
    reset: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5"/></svg>',
    swap: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/></svg>',
    eye: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    note: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h10l4 4v14H5zM14 3v5h5M8 12h8M8 16h6"/></svg>',
    flag: '<svg class="mark" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 18V3h10l-2.5 3.5L15 10H5" fill="currentColor"/></svg>',
    done: '<svg class="mark" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7.5"/><circle class="fill" cx="10" cy="10" r="4"/></svg>',
    todo: '<svg class="mark" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7.5"/></svg>',
  };

  /* ---------- Tiện ích nội dung ---------- */
  const dayOf = (k) => ST.days.find((d) => d.items.includes(k));
  const isDone = (k) => !!S.done[k];
  const markFor = (k) => (isDone(k) ? I.done : S.last === routeOf(k) ? I.flag : I.todo);
  const routeOf = (k) => (k === "a" ? "#/a" : typeof k === "number" ? "#/cd/" + k : "#/" + k);
  const labelOf = (k) => {
    if (k === "a") return ["A", "Khung xương của môn học"];
    if (typeof k === "number") return [pad(k), ST.topics[k].short];
    return {
      "luyen-de": ["Đề", "Luyện đề tự luận"],
      "kiem-tra": ["50", "Tự kiểm tra 50 câu"],
      "dem-truoc": ["E", "Đêm trước ngày thi"],
      the: ["48", "Thẻ thuật ngữ"],
      "nien-bieu": ["D2", "Niên biểu tổng hợp"],
      nguon: ["TL", "Tài liệu tham khảo"],
    }[k];
  };

  function splitMeo(h) {
    const m = h.match(/^<strong>Mẹo nhớ\s*([\s\S]*?)<\/strong>\s*([\s\S]*)$/);
    if (!m) return { t: "", b: h };
    return { t: m[1].replace(/\.\s*$/, ""), b: m[2] };
  }

  function blocksHTML(blocks) {
    let out = "";
    let list = null;
    const flush = () => {
      if (list) out += "<ul>" + list.join("") + "</ul>";
      list = null;
    };
    for (const b of blocks) {
      if (b.t === "li" || b.t === "li2") {
        (list ??= []).push(`<li${b.t === "li2" ? ' class="li2"' : ""}>${b.h}</li>`);
        continue;
      }
      flush();
      if (b.t === "p") out += `<p>${b.h}</p>`;
      else if (b.t === "h2") out += `<h3 class="d-3">${strip(b.h)}</h3>`;
      else if (b.t === "table") out += tableHTML(b.rows);
      else if (b.t === "box") out += `<div class="box">${b.ps.map((p) => `<p>${p}</p>`).join("")}</div>`;
    }
    flush();
    return out;
  }

  function tableHTML(rows) {
    const head = rows[0].map(strip);
    if (head.length === 2 && /^(Thời gian|Năm)$/.test(head[0].trim())) return timelineHTML(rows.slice(1));
    const wide = head.length >= 4 ? " wide" : "";
    return `<div class="tbl-wrap stack${wide}" tabindex="0" role="region" aria-label="Bảng: ${attr(head.join(", "))}"><table><thead><tr>${head
      .map((h) => `<th scope="col">${h}</th>`)
      .join("")}</tr></thead><tbody>${rows
      .slice(1)
      .map((r) => `<tr>${r.map((c, j) => `<td data-l="${attr(head[j] || "")}">${c}</td>`).join("")}</tr>`)
      .join("")}</tbody></table></div>`;
  }

  const timelineHTML = (rows) =>
    `<ol class="tl">${rows.map((r) => `<li><span class="tl-t">${r[0]}</span><span class="tl-e">${r[1]}</span></li>`).join("")}</ol>`;

  const beatHead = (name, sub, tag = "h2") =>
    `<${tag} class="beat-h d-2"><span class="ring" aria-hidden="true"><i></i><i></i><i></i></span><span>${name}<span class="sub">${sub}</span></span></${tag}>`;

  const beatNav = () =>
    `<nav class="beatnav" aria-label="Ba nhịp của bài"><button class="b-1" data-act="beat" data-t="chuyen"><span class="dot"></span>Vào đề</button><button class="b-2" data-act="beat" data-t="hieu"><span class="dot"></span>Hiểu</button><button class="b-3" data-act="beat" data-t="nho"><span class="dot"></span>Nhớ</button></nav>`;

  const beatBar = (label) =>
    `<div class="beatbar" id="beatbar" aria-hidden="true"><div class="beatbar-in"><span class="bb-n">${label}</span><ol><li><button tabindex="-1" data-act="beat" data-t="chuyen" data-b="chuyen"><span class="dot"></span>Vào đề</button></li><li><button tabindex="-1" data-act="beat" data-t="hieu" data-b="hieu"><span class="dot"></span>Hiểu</button></li><li><button tabindex="-1" data-act="beat" data-t="nho" data-b="nho"><span class="dot"></span>Nhớ</button></li></ol></div><i class="bb-prog"></i></div>`;

  const storyHTML = (s) => `
    <div class="beat" style="padding-top:var(--s-6)">
      ${beatHead("Vào đề", "vấn đề là gì, gọi tên cho đúng")}
      <div class="story">${s.story.map((p) => `<p>${p}</p>`).join("")}</div>
      <div class="hook"><p class="hook-h">Câu hỏi đặt ra</p><p>${s.hook}</p></div>
    </div>`;

  const secIndex = (secs) =>
    `<ol class="secidx" aria-label="Các mục trong phần Hiểu">${secs
      .map((s, i) => (s.h ? `<li><button data-act="goto" data-t="s-${i}"><span>${s.h}</span>${I.down}</button></li>` : ""))
      .join("")}</ol>`;

  const qaHTML = (qs) =>
    `<ul class="qa">${qs
      .map(
        (q) =>
          `<li><button class="qa-q" aria-expanded="false" data-act="qa"><span class="qa-n">${q.n}</span><span>${q.q}</span>${I.plus}</button><div class="qa-a"><div><p>${q.a}</p></div></div></li>`
      )
      .join("")}</ul>`;

  /* Dàn bài tự luận: mở bài mẫu, các ý thân bài của bài ôn, kết bài mẫu */
  const thanBai = (t) => t.danY.items.filter((x) => !/^(Mở|Kết):/.test(strip(x)));
  const essayHTML = (t, chk) => `${chk ? "" : `<p class="outline-q">${t.danY.q}</p>`}
      <div class="eb"><p class="eb-h">Mở bài</p><p>${t.moBai}</p></div>
      <div class="eb"><p class="eb-h">Thân bài${chk ? " (đánh dấu ý bài của bạn đã có)" : ""}</p>${
        chk
          ? `<ul class="chk-list">${thanBai(t).map((x, i) => `<li><label class="chk"><input type="checkbox" data-i="${i}"${chk.includes(i) ? " checked" : ""}><span>${x}</span></label></li>`).join("")}</ul>`
          : `<ul class="outline">${thanBai(t).map((x) => `<li>${x}</li>`).join("")}</ul>`
      }</div>
      <div class="eb"><p class="eb-h">Kết bài</p><p>${t.ketBai}</p></div>`;

  const finishHTML = (k, next) => {
    const d = isDone(k);
    return `<div class="finish"><button class="btn btn-vien btn-done" data-act="done" data-k="${k}" aria-pressed="${d}">${I.check}<span>${
      d ? "Đã học xong" : "Đánh dấu đã học xong"
    }</span></button><a class="btn btn-da" href="${routeOf(next)}">${next === "kiem-tra" ? "Tự kiểm tra 50 câu" : next === 1 ? "Vào chủ đề 1" : "Chủ đề " + next}${I.arrow}</a></div>`;
  };

  const pagerHTML = (prev, next) =>
    `<nav class="pager" aria-label="Chuyển bài">${
      prev != null ? `<a href="${routeOf(prev)}"><small>Bài trước</small><b>${labelOf(prev)[1]}</b></a>` : "<span></span>"
    }${next != null ? `<a href="${routeOf(next)}"><small>Bài tiếp</small><b>${labelOf(next)[1]}</b></a>` : ""}</nav>`;

  /* ---------- Hình tương tác ---------- */
  const FIG = new Map();
  let figSeq = 0;
  function figure(f, ctx) {
    if (!f || f.type === "timeline-lead") return "";
    const id = "f" + ++figSeq;
    FIG.set(id, { f, ctx });
    return `<div class="plate" data-fig="${id}"><h3 class="pl-t">${f.title}</h3>${f.prompt ? `<p class="pl-sub">${f.prompt}</p>` : ""}${FB[f.type](f, id, ctx)}${
      f.note ? `<p class="pl-note">${f.note}</p>` : ""
    }</div>`;
  }

  const TOWER_COL = ["#e3c98f", "#c0392b", "#2f8a86"];
  const FB = {
    layers(f) {
      const g = [
        `<g class="ly pre" data-i="2"><path class="body" d="M14 300H226V282H212V264H28V282H14Z" fill="${TOWER_COL[2]}"/><path d="M14 291H226M28 273H212" stroke="rgba(0,0,0,.3)" stroke-width="1.5"/></g>`,
        `<g class="ly pre" data-i="1"><path class="body" d="M46 264V148H194V264Z" fill="${TOWER_COL[1]}"/><path d="M62 264V148M178 264V148M46 172H194M46 222H62M178 222H194" stroke="rgba(0,0,0,.28)" stroke-width="1.5" fill="none"/><path d="M98 264V208C98 190 107 179 120 170C133 179 142 190 142 208V264Z" fill="#1e1410"/></g>`,
        `<g class="ly pre" data-i="0"><path class="body" d="M58 148V126H182V148ZM74 126V106H166V126ZM90 106V88H150V106ZM104 88V74H136V74V88ZM112 74L120 38L128 74Z" fill="${TOWER_COL[0]}"/><path d="M108 137h24M114 116h12" stroke="#1e1410" stroke-width="3" stroke-linecap="round"/></g>`,
      ].join("");
      return `<div class="tower"><svg viewBox="0 0 240 310" role="img" aria-label="Ba lớp: bản địa, Ấn Độ, Islam">${g}</svg><ul class="tw-list">${f.layers
        .map(
          (l, i) =>
            `<li><button data-i="${i}" aria-expanded="false"><span class="sw" style="background:${TOWER_COL[i]}"></span><span class="tw-k">${l.k}: ${l.name}<span>${l.when}</span></span><span class="tw-i">${l.items.join(", ")}</span></button></li>`
        )
        .join("")}</ul></div>`;
    },
    trio(f) {
      return `<div class="trio pre">${f.items
        .map(
          (it, i) =>
            `<div class="tr-i" style="--d:${i * 140}ms"><span class="big">${it.big}</span><span class="lbl">${it.label}</span><span class="det">${it.detail}</span></div>`
        )
        .join("")}</div>`;
    },
    steps(f, id) {
      const cls = "steps" + (f.ladder ? " ladder" : "") + (f.robes ? " robes" : "");
      return `<div class="${cls}"><div class="st-wrap"><span class="st-track" aria-hidden="true"></span><span class="st-fill" aria-hidden="true"></span><ol class="st-list" role="tablist" aria-label="${attr(
        f.title
      )}">${f.steps
        .map(
          (s, i) =>
            `<li role="presentation"><button role="tab" id="${id}-t${i}" aria-controls="${id}-p" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-i="${i}"><span class="st-dot">${
              i + 1
            }</span><span><span class="st-k">${s.k}</span><span class="st-name">${s.name}</span></span></button></li>`
        )
        .join("")}</ol></div><div class="st-panel" id="${id}-p" role="tabpanel" aria-live="polite"></div></div><div class="pl-ctl"><button class="pl-btn" data-s="prev">${I.back}Trước</button><button class="pl-btn solid" data-s="next">Tiếp${I.arrow}</button></div>`;
    },
    sort(f) {
      return `<p class="sort-score" aria-live="polite"></p><ul class="sort-q"></ul><div class="bins">${f.bins
        .map((b, i) => `<div class="bin" data-b="${i}"><h4 class="pl-bin">${b}<span class="num"></span></h4><ul></ul></div>`)
        .join("")}</div><div class="pl-ctl"><button class="pl-btn" data-s="reset">${I.reset}Làm lại</button></div>`;
    },
    calc() {
      return `<div class="calc"><div><div class="calc-io"><div><label for="saka-in" id="saka-lbl">Năm Saka</label><input id="saka-in" inputmode="numeric" pattern="[0-9]*" maxlength="4" value="797"></div><span class="plus" aria-hidden="true" id="saka-op">+78</span><div><span class="sr" id="saka-out-lbl">Năm Dương lịch</span><output class="out" for="saka-in" id="saka-out" aria-labelledby="saka-out-lbl">875</output></div></div><p class="says" id="saka-says" aria-live="polite"></p><div class="eg"><button class="pl-btn" data-y="797">797 Saka</button><button class="pl-btn" data-y="609">609 Saka</button><button class="pl-btn" data-y="1879">1879 Saka</button><button class="pl-btn" data-s="flip">${I.swap}Đổi chiều</button></div></div><div><p class="pl-sub" style="margin-bottom:var(--s-3)">Tháng lễ trong lịch Chăm: chạm vào từng tháng.</p><div class="months" role="group" aria-label="12 tháng lịch Chăm">${MONTHS.map(
        (m, i) => `<button class="${m.fest ? "fest" : ""}" aria-pressed="false" data-m="${i}">${i + 1}</button>`
      ).join("")}</div><p class="month-says" aria-live="polite"></p></div></div>`;
    },
    rebirth(f, id, ctx) {
      return `<div class="rb"><div class="stones" aria-hidden="true">${'<span class="grp"><i></i><i></i><i></i></span>'.repeat(
        3
      )}</div><div class="rb-pair"><div><p class="rb-l">Chi tiết trong tang lễ</p><p class="rb-v" data-r="d"></p></div><div class="rb-sym"><p class="rb-l">Tượng trưng</p><p class="rb-v" data-r="s"></p></div></div><div class="rb-track" role="group" aria-label="Các bước">${ctx.rows
        .map((r, i) => `<button aria-label="Bước ${i + 1}" data-i="${i}"></button>`)
        .join("")}</div><div class="pl-ctl"><button class="pl-btn" data-s="prev">${I.back}Trước</button><button class="pl-btn solid" data-s="next">Tiếp${I.arrow}</button></div></div>`;
    },
    body() {
      const ticks = Array.from({ length: 12 }, (_, k) => `<rect x="88" y="86" width="4" height="9" rx="1" fill="#e3c98f" transform="rotate(${k * 30} 90 135)"/>`).join("");
      const holes = Array.from({ length: 7 }, (_, k) => `<circle cx="${72 + k * 6}" cy="46" r="2.4" fill="#1e1410"/>`).join("");
      return `<div class="bodyfig"><svg viewBox="0 0 220 300" role="img" aria-label="Bộ ba nhạc cụ như một con người, cùng đàn kanhi đứng riêng"><g class="pt" data-p="0"><circle class="hl" cx="90" cy="46" r="28" fill="#e3c98f" stroke="transparent"/>${holes}</g><g class="pt" data-p="1"><circle class="hl" cx="90" cy="135" r="50" fill="#3c2e27" stroke="transparent"/>${ticks}<circle cx="90" cy="135" r="38" fill="#c0392b"/><circle cx="90" cy="135" r="25" fill="#2f8a86"/><circle cx="90" cy="135" r="12" fill="#e3c98f"/></g><g class="pt" data-p="2"><rect class="hl" x="78" y="182" width="24" height="108" rx="11" fill="#a07a2e" stroke="transparent" transform="rotate(-24 90 236)"/><rect class="hl" x="78" y="182" width="24" height="108" rx="11" fill="#c49a45" stroke="transparent" transform="rotate(24 90 236)"/></g><g class="pt" data-p="3"><line x1="186" y1="80" x2="186" y2="232" stroke="#d9d2c6" stroke-width="4" stroke-linecap="round"/><circle class="hl" cx="186" cy="246" r="20" fill="#7a5a3a" stroke="transparent"/><line x1="160" y1="128" x2="212" y2="206" stroke="#b9aca1" stroke-width="2"/></g></svg><ul class="tw-list">${BODY.map(
        (b, i) =>
          `<li><button data-i="${i}" aria-expanded="false"><span class="sw" style="background:${b.c}"></span><span class="tw-k">${b.k}<span>${b.n}</span></span><span class="tw-i">${b.t}</span></button></li>`
      ).join("")}</ul></div>`;
    },
    compare(f, id, ctx) {
      return `<div class="cmp-tabs" role="tablist" aria-label="Tiêu chí so sánh">${ctx.rows
        .map(
          (r, i) =>
            `<button role="tab" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-i="${i}" aria-controls="${id}-cp">${strip(r[0])}</button>`
        )
        .join("")}</div><div class="cmp" id="${id}-cp" role="tabpanel" aria-live="polite"><div><p class="cmp-who">Po Ina Nagar, tháp Bà Nha Trang</p><p class="cmp-img">hạt giống Ấn Độ gieo xuống đất Champa, mọc thành cây bản địa, rồi người Việt chiết cành về vườn mình</p><p class="cmp-v" data-c="1"></p></div><div><p class="cmp-who">Mariamman, đền 45 Trương Định</p><p class="cmp-img">chậu cây Tamil được người di dân xách theo, đặt giữa phố Sài Gòn</p><p class="cmp-v" data-c="2"></p></div></div>`;
    },
  };

  const MONTHS = [
    { n: "bilan sa", fest: "Rija Nagar", t: "lễ múa đầu năm, khoảng tháng 4 dương lịch." },
    { n: "dua" },
    { n: "klau" },
    { n: "bilan pak", fest: "Yuer Yang", t: "lễ cầu đảo trên đền tháp; xưa hỏa táng làm vào tháng 4." },
    { n: "lima" },
    { n: "nam" },
    { n: "bilan tijuh", fest: "Katê", t: "lễ lớn nhất ở đền tháp, khoảng tháng 9-10 dương lịch (năm 2026 vào 9-11/10)." },
    { n: "dalapan" },
    { n: "bilan salapan", fest: "Cambur", t: "lễ tưởng nhớ Mẹ xứ sở và các nữ thần." },
    { n: "sa pluh" },
    { n: "bilan puis", fest: "Peh mbang yang", t: "lễ mở cửa tháp. Tên tháng “puis” từ chữ Phạn Pauṣa." },
    { n: "mak", t: "Tên tháng “mak” từ chữ Phạn Māgha." },
  ];
  const BODY = [
    { k: "Đầu", n: "kèn saranai", c: "#e3c98f", t: "7 lỗ, ứng các giác quan; âm vang, có mặt ở hầu hết nhạc lễ." },
    { k: "Thân mình", n: "trống paranưng", c: "#c0392b", t: "Một mặt da, 12 nêm căng mặt ứng 12 con giáp, 12 tháng; vòng đỏ (dương) và xanh (âm). Maduen vỗ bằng ngón tay, giữ vai chỉ huy." },
    { k: "Đôi chân", n: "trống ginăng", c: "#a07a2e", t: "Hai mặt, luôn chơi theo cặp đực - cái, đặt chéo hình chữ X; hơn 72 điệu trống." },
    { k: "Đi một mình", n: "đàn kanhi", c: "#7a5a3a", t: "Hai dây, bầu bằng mai rùa núi, cần tre, cung lông đuôi ngựa; không bao giờ tấu chung nhạc cụ khác, như thầy Kadhar." },
  ];

  const FI = {
    layers(el) {
      const lys = $$(".ly", el);
      const btns = $$(".tw-list button", el);
      const pick = (i) => {
        lys.forEach((g) => g.classList.toggle("on", +g.dataset.i === i));
        btns.forEach((b) => b.setAttribute("aria-expanded", String(+b.dataset.i === i)));
      };
      lys.forEach((g) => g.addEventListener("click", () => pick(+g.dataset.i)));
      btns.forEach((b) => b.addEventListener("click", () => pick(+b.dataset.i)));
      onSeen(el, () => {
        [2, 1, 0].forEach((i, k) => setTimeout(() => lys.find((g) => +g.dataset.i === i).classList.remove("pre"), RM.matches ? 0 : 140 + k * 300));
      });
    },
    trio(el) {
      onSeen(el, () => $(".trio", el).classList.remove("pre"));
    },
    steps(el, { f }) {
      const tabs = $$("[role=tab]", el);
      const panel = $(".st-panel", el);
      const fill = $(".st-fill", el);
      const track = $(".st-track", el);
      const wrap = $(".st-wrap", el);
      const prev = $('[data-s="prev"]', el);
      const next = $('[data-s="next"]', el);
      const robe = ["#c0392b", "#2f8a86", "#e3c98f"];
      let cur = 0;
      const center = (b) => {
        const w = wrap.getBoundingClientRect();
        const d = $(".st-dot", b).getBoundingClientRect();
        return d.top + d.height / 2 - w.top;
      };
      const measure = () => {
        const c0 = center(tabs[0]);
        const cN = center(tabs[tabs.length - 1]);
        const cc = center(tabs[cur]);
        track.style.top = Math.min(c0, cN) + "px";
        track.style.height = Math.abs(cN - c0) + "px";
        fill.style.top = Math.min(c0, cc) + "px";
        fill.style.height = Math.abs(cc - c0) + "px";
      };
      const show = (i, focus) => {
        cur = i;
        const s = f.steps[i];
        tabs.forEach((b, j) => {
          b.setAttribute("aria-selected", String(j === i));
          b.tabIndex = j === i ? 0 : -1;
          b.classList.toggle("past", j < i);
        });
        panel.innerHTML = `<p class="st-pk">Bước ${i + 1}/${f.steps.length} · ${s.k}</p><p class="st-pn">${s.name}</p><p>${s.text}</p>`;
        if (f.robes) panel.style.setProperty("--robe", robe[i % 3]);
        panel.classList.remove("swap");
        void panel.offsetWidth;
        panel.classList.add("swap");
        prev.disabled = i === 0;
        next.disabled = i === f.steps.length - 1;
        measure();
        if (focus) tabs[i].focus();
      };
      tabs.forEach((b) => b.addEventListener("click", () => show(+b.dataset.i)));
      $(".st-list", el).addEventListener("keydown", (e) => {
        const k = e.key;
        const fwd = f.ladder ? ["ArrowUp", "ArrowRight"] : ["ArrowDown", "ArrowRight"];
        const bwd = f.ladder ? ["ArrowDown", "ArrowLeft"] : ["ArrowUp", "ArrowLeft"];
        if (fwd.includes(k) && cur < tabs.length - 1) (e.preventDefault(), show(cur + 1, true));
        else if (bwd.includes(k) && cur > 0) (e.preventDefault(), show(cur - 1, true));
      });
      prev.addEventListener("click", () => cur > 0 && show(cur - 1));
      next.addEventListener("click", () => cur < tabs.length - 1 && show(cur + 1));
      new ResizeObserver(measure).observe(wrap);
      show(0);
    },
    sort(el, { f }) {
      const q = $(".sort-q", el);
      const score = $(".sort-score", el);
      const bins = $$(".bin", el);
      const short = f.bins.map((b) => b.replace(/\s*\(.*\)$/, "").replace(/^Khác: (.)/, (m, x) => x.toUpperCase()));
      let right = 0;
      let answered = 0;
      const tick = (ok) =>
        ok ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
      const upd = () => {
        score.textContent = answered ? `Đúng ${right}/${answered} thẻ${answered === f.items.length ? (right === answered ? ". Trọn vẹn!" : ". Xem lại các thẻ gạch đứt.") : ""}` : `Còn ${f.items.length} thẻ chưa xếp.`;
        bins.forEach((b) => ($(".num", b).textContent = $$("li", b).length || ""));
      };
      const reset = () => {
        right = answered = 0;
        bins.forEach((b) => ($("ul", b).innerHTML = ""));
        const items = f.items.map((it, i) => ({ ...it, i })).sort(() => Math.random() - 0.5);
        q.innerHTML = items
          .map(
            (it) =>
              `<li data-i="${it.i}"><span class="sq-t">${it.t}</span><span class="sq-b">${short
                .map((s, b) => `<button data-b="${b}" aria-label="${attr(it.t)}: ${attr(f.bins[b])}">${s}</button>`)
                .join("")}</span></li>`
          )
          .join("");
        upd();
      };
      q.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-b]");
        if (!btn) return;
        const li = btn.closest("li");
        const it = f.items[+li.dataset.i];
        const ok = +btn.dataset.b === it.b;
        answered++;
        if (ok) right++;
        const from = li.getBoundingClientRect();
        const chip = document.createElement("li");
        chip.className = ok ? "ok" : "no";
        chip.innerHTML = tick(ok) + `<span>${it.t}</span>`;
        if (!ok) chip.title = "Chưa đúng: thẻ này thuộc nhóm " + f.bins[it.b];
        const go = () => {
          li.remove();
          $("ul", bins[it.b]).appendChild(chip);
          upd();
          if (RM.matches) return;
          const to = chip.getBoundingClientRect();
          chip.animate(
            [
              { transform: `translate(${from.left - to.left}px, ${from.top - to.top}px)`, opacity: 0.4 },
              { transform: "none", opacity: 1 },
            ],
            { duration: 480, easing: "cubic-bezier(.16,1,.3,1)" }
          );
        };
        if (!ok && !RM.matches) {
          li.classList.add("shake");
          setTimeout(go, 380);
        } else go();
      });
      $('[data-s="reset"]', el).addEventListener("click", reset);
      reset();
    },
    calc(el) {
      const inp = $("#saka-in", el);
      const out = $("#saka-out", el);
      const says = $("#saka-says", el);
      const op = $("#saka-op", el);
      const lbl = $("#saka-lbl", el);
      const outLbl = $("#saka-out-lbl", el);
      let dir = 1;
      const NOTE = {
        797: "Bia Đồng Dương ghi năm 797 Saka, tức năm 875: vua Indravarman II lập Phật viện Đồng Dương.",
        609: "Bia Mỹ Sơn ghi năm 609 Saka, tức năm 687 SCN.",
        1879: "Ngày 1 Chaitra 1879 Saka, tức 22/3/1957: Ấn Độ dùng chính thức lịch quốc gia dựa trên Saka.",
      };
      const run = () => {
        const v = parseInt(inp.value, 10);
        if (isNaN(v)) {
          out.textContent = "...";
          says.textContent = "Gõ một năm bằng số.";
          return;
        }
        const r = v + 78 * dir;
        out.textContent = r;
        const saka = dir > 0 ? v : r;
        says.textContent = NOTE[saka] || (dir > 0 ? `Năm ${v} Saka = năm ${r} SCN.` : `Năm ${v} SCN = năm ${r} Saka.`);
      };
      inp.addEventListener("input", () => {
        inp.value = inp.value.replace(/\D/g, "").slice(0, 4);
        run();
      });
      $$("[data-y]", el).forEach((b) =>
        b.addEventListener("click", () => {
          const y = +b.dataset.y;
          inp.value = dir > 0 ? y : y + 78;
          run();
        })
      );
      $('[data-s="flip"]', el).addEventListener("click", () => {
        dir = -dir;
        const v = parseInt(out.textContent, 10);
        lbl.textContent = dir > 0 ? "Năm Saka" : "Năm Dương lịch";
        outLbl.textContent = dir > 0 ? "Năm Dương lịch" : "Năm Saka";
        op.textContent = dir > 0 ? "+78" : "−78";
        if (!isNaN(v)) inp.value = v;
        run();
      });
      run();
      const ms = $$(".months button", el);
      const msay = $(".month-says", el);
      const pickM = (i) => {
        ms.forEach((b, j) => b.setAttribute("aria-pressed", String(i === j)));
        const m = MONTHS[i];
        msay.innerHTML = `<b>Tháng ${i + 1} (${m.n})</b>${m.fest ? `: <b>${m.fest}</b>, ` : m.t ? ". " : ". Không có lễ đền tháp lớn trong bảng lịch lễ."}${m.t || ""}`;
      };
      ms.forEach((b) => b.addEventListener("click", () => pickM(+b.dataset.m)));
      pickM(6);
    },
    rebirth(el, { ctx }) {
      const rows = ctx.rows;
      const stones = $(".stones", el);
      const tr = $$(".rb-track button", el);
      const dv = $('[data-r="d"]', el);
      const sv = $('[data-r="s"]', el);
      const prev = $('[data-s="prev"]', el);
      const next = $('[data-s="next"]', el);
      let cur = 0;
      const show = (i) => {
        cur = i;
        dv.innerHTML = rows[i][0];
        sv.innerHTML = rows[i][1];
        [dv, sv].forEach((x) => {
          x.classList.remove("swap");
          void x.offsetWidth;
          x.classList.add("swap");
        });
        stones.classList.toggle("lit", i >= 3);
        stones.classList.toggle("broke", i >= 4);
        stones.classList.toggle("fire", i === 6);
        tr.forEach((b, j) => {
          b.classList.toggle("on", j <= i);
          b.setAttribute("aria-current", String(j === i));
        });
        prev.disabled = i === 0;
        next.disabled = i === rows.length - 1;
      };
      tr.forEach((b) => b.addEventListener("click", () => show(+b.dataset.i)));
      prev.addEventListener("click", () => cur > 0 && show(cur - 1));
      next.addEventListener("click", () => cur < rows.length - 1 && show(cur + 1));
      show(0);
    },
    body(el) {
      const pts = $$(".pt", el);
      const btns = $$(".tw-list button", el);
      const pick = (i) => {
        pts.forEach((g) => g.classList.toggle("on", +g.dataset.p === i));
        btns.forEach((b) => b.setAttribute("aria-expanded", String(+b.dataset.i === i)));
      };
      pts.forEach((g) => g.addEventListener("click", () => pick(+g.dataset.p)));
      btns.forEach((b) => b.addEventListener("click", () => pick(+b.dataset.i)));
    },
    compare(el, { ctx }) {
      const tabs = $$("[role=tab]", el);
      const v1 = $('[data-c="1"]', el);
      const v2 = $('[data-c="2"]', el);
      const show = (i, focus) => {
        tabs.forEach((b, j) => {
          b.setAttribute("aria-selected", String(j === i));
          b.tabIndex = j === i ? 0 : -1;
        });
        v1.innerHTML = ctx.rows[i][1];
        v2.innerHTML = ctx.rows[i][2];
        [v1, v2].forEach((x) => {
          x.classList.remove("swap");
          void x.offsetWidth;
          x.classList.add("swap");
        });
        if (focus) tabs[i].focus();
      };
      tabs.forEach((b) => b.addEventListener("click", () => show(+b.dataset.i)));
      $(".cmp-tabs", el).addEventListener("keydown", (e) => {
        const i = tabs.indexOf(document.activeElement);
        if (e.key === "ArrowRight" && i < tabs.length - 1) show(i + 1, true);
        if (e.key === "ArrowLeft" && i > 0) show(i - 1, true);
      });
      show(0);
    },
  };

  function findTable(topic, re) {
    for (const s of topic.sections) for (const b of s.blocks) if (b.t === "table" && re.test(strip(b.rows[0][0]))) return b.rows;
    return null;
  }

  /* ---------- Trang: chủ đề ---------- */
  function topicView(n) {
    const t = D.topics[n - 1];
    const s = ST.topics[n];
    const day = dayOf(n);
    const qs = D.quiz.qs.filter((q) => q.cd.includes(n));
    const meo = splitMeo(t.meo);
    let ctx = {};
    if (s.fig.type === "rebirth") ctx.rows = findTable(t, /^Chi tiết trong tang lễ/).slice(1);
    if (s.fig.type === "compare") ctx.rows = findTable(t, /^Tiêu chí/).slice(1);
    return `${beatBar("CĐ " + pad(n))}
    <section class="f-do" id="chuyen" data-beat="chuyen"><div class="wrap">
      <header class="opener">
        <div class="op-top"><span class="op-n" aria-hidden="true">${pad(n)}</span><span class="op-of"><b>Chủ đề ${n} / 14</b>${day ? day.label + " trong lịch ôn" : ""}${
      isDone(n) ? `<br><span class="done-badge">${I.done}Đã học xong</span>` : ""
    }</span></div>
        <h1 class="d-2">${t.title}</h1>
        ${t.moc ? `<p class="moc"><span>Mốc nhớ</span>${t.moc}</p>` : ""}
        <div class="exam"><p class="exam-h">Đề có thể hỏi</p><p>${t.danY.q}</p></div>
        ${beatNav()}
      </header>
      ${storyHTML(s)}
    </div></section>
    <section class="beat" id="hieu" data-beat="hieu"><div class="wrap">
      ${beatHead("Hiểu", "giải thích để nắm vấn đề")}
      ${secIndex(t.sections)}
      ${figure(s.fig, ctx)}
      <div class="read">${t.sections.map((sec, i) => `<section class="sec" id="s-${i}">${sec.h ? `<h3 class="d-3">${sec.h}</h3>` : ""}${blocksHTML(sec.blocks)}</section>`).join("")}</div>
      ${t.chot ? `<p class="chot">${t.chot}</p>` : ""}
    </div></section>
    <section class="f-xanh beat" id="nho" data-beat="nho"><div class="wrap">
      ${beatHead("Nhớ", "chốt điều cốt lõi, rồi tự kiểm tra")}
      <div class="meo"><p class="meo-t">Mẹo nhớ ${meo.t}</p><p>${meo.b}</p></div>
      <div class="blk"><h3 class="d-4">Nhớ nhanh</h3><ol class="nho-list">${t.nho.map((x) => `<li><span>${x}</span></li>`).join("")}</ol></div>
      <div class="blk"><h3 class="d-4">Dàn bài tự luận</h3>${essayHTML(t)}<a class="btn btn-sm btn-vien" href="#/luyen-de/${n}">Luyện đề này, có bấm giờ${I.arrow}</a></div>
      ${qs.length ? `<div class="blk"><h3 class="d-4">Tự kiểm tra</h3>${qaHTML(qs)}</div>` : ""}
      <div class="blk readmore"><h3 class="d-4">Đọc thêm</h3><p>${s.docThem}</p></div>
      ${finishHTML(n, n < 14 ? n + 1 : "kiem-tra")}
    </div></section>
    ${pagerHTML(n === 1 ? "a" : n - 1, n < 14 ? n + 1 : "kiem-tra")}`;
  }

  /* ---------- Trang: phần A ---------- */
  function partAView() {
    const s = ST.a;
    const secs = [];
    let meoBox = null;
    let fiveBox = null;
    for (const b of D.partA) {
      if (b.t === "h2") {
        secs.push({ h: strip(b.h), blocks: [] });
        continue;
      }
      if (b.t === "box" && /^Mẹo nhớ/.test(strip(b.ps[0]))) {
        meoBox = b.ps.join(" ");
        continue;
      }
      if (b.t === "box" && !fiveBox) fiveBox = b;
      secs.at(-1).blocks.push(b);
    }
    const five = fiveBox ? fiveBox.ps.map((p) => (p.match(/^<strong>\d+\.\s*([^<]*?)\.?<\/strong>/) || [])[1]).filter(Boolean) : [];
    const meo = splitMeo(meoBox || "");
    const qs = D.quiz.qs.filter((q) => q.partA);
    return `${beatBar("Phần A")}
    <section class="f-do" id="chuyen" data-beat="chuyen"><div class="wrap">
      <header class="opener">
        <div class="op-top"><span class="op-n" aria-hidden="true">A</span><span class="op-of"><b>Phần A</b>Ngày 1 trong lịch ôn${isDone("a") ? `<br><span class="done-badge">${I.done}Đã học xong</span>` : ""}</span></div>
        <h1 class="d-2">Khung xương của môn học</h1>
        <div class="exam"><p class="exam-h">Khi nào dùng</p><p>Đọc đầu tiên, đọc lại trước khi vào phòng thi. Năm ý ở đây dùng để mở bài và kết bài cho mọi câu hỏi.</p></div>
        ${beatNav()}
      </header>
      ${storyHTML(s)}
    </div></section>
    <section class="beat" id="hieu" data-beat="hieu"><div class="wrap">
      ${beatHead("Hiểu", "năm ý xuyên suốt, bốn nhóm Chăm, tín ngưỡng hay tôn giáo")}
      ${secIndex(secs)}
      ${figure(s.fig)}
      <div class="read">${secs.map((sec, i) => `<section class="sec" id="s-${i}"><h3 class="d-3">${sec.h}</h3>${blocksHTML(sec.blocks)}</section>`).join("")}</div>
    </div></section>
    <section class="f-xanh beat" id="nho" data-beat="nho"><div class="wrap">
      ${beatHead("Nhớ", "năm ý mở bài, kết bài")}
      <div class="meo"><p class="meo-t">Mẹo nhớ ${meo.t}</p><p>${meo.b}</p></div>
      <div class="blk"><h3 class="d-4">Năm ý xuyên suốt</h3><ol class="nho-list">${five.map((x) => `<li><span>${x}</span></li>`).join("")}</ol></div>
      <div class="blk"><h3 class="d-4">Tự kiểm tra</h3>${qaHTML(qs)}</div>
      ${finishHTML("a", 1)}
    </div></section>
    ${pagerHTML(null, 1)}`;
  }

  /* ---------- Trang đầu ---------- */
  function homeView() {
    const s = ST.a;
    const last = S.last && S.last !== "#/" ? S.last : null;
    const lastKey = last ? keyOfRoute(last) : null;
    const total = 15;
    const doneN = ["a", ...Array.from({ length: 14 }, (_, i) => i + 1)].filter(isDone).length;
    const chip = (k) => {
      const [num, name] = labelOf(k);
      const cls = k === "a" ? " c-a" : typeof k === "number" ? "" : " c-tool";
      return `<a class="chip${cls}" href="${routeOf(k)}"><span class="c-n">${num}</span><span>${name}</span>${typeof k === "number" || k === "a" ? markFor(k) : ""}</a>`;
    };
    return `<section class="f-do hero"><div class="wrap-wide hero-in">
      <div>
        <h1 class="d-1">Hindu giáo ở Việt Nam</h1>
        <p class="lead">Người Chăm không nhận tôn giáo ngoại lai “nguyên bản” mà luôn cải biên cho hợp với văn hóa của mình. Mười bốn chủ đề, mỗi chủ đề đi qua ba nhịp: <strong>vào đề</strong> nói thẳng vấn đề, <strong>hiểu</strong> từng ý, <strong>nhớ</strong> điều cốt lõi. Môn thi tự luận trong 60 phút, nên chủ đề nào cũng kết bằng một dàn bài mở - thân - kết.</p>
        <div class="acts">${
          lastKey != null
            ? `<a class="btn btn-da" href="${last}">Học tiếp: ${labelOf(lastKey)[1]}${I.arrow}</a><a class="btn btn-vien" href="#/luyen-de">Luyện đề tự luận</a>`
            : `<a class="btn btn-da" href="#/a">Bắt đầu từ khung xương${I.arrow}</a><a class="btn btn-vien" href="#/luyen-de">Luyện đề tự luận</a>`
        }</div>
        ${doneN ? `<p class="resume">${I.done}<span>Đã học xong ${doneN}/${total} bài.</span></p>` : ""}
      </div>
      ${figure(s.fig)}
    </div></section>
    <section class="plan"><div class="wrap-wide">
      <div class="plan-h"><h2 class="d-2">Lịch ôn 5 ngày</h2><p>Theo gợi ý của bài ôn. Bài nào học xong sẽ có dấu tròn đặc; cờ là chỗ bạn dừng lần trước.</p></div>
      <ol class="days">${ST.days
        .map(
          (d) =>
            `<li class="day"><div class="day-n">${d.label}<small>${d.items.length} ${d.d === 5 ? "việc" : "bài"}</small></div><div><div class="chips">${d.items.map(chip).join("")}</div>${
              d.note ? `<p class="day-note">${d.note}</p>` : ""
            }</div></li>`
        )
        .join("")}</ol>
    </div></section>
    <section class="tools"><div class="wrap-wide">
      <h2 class="d-2" style="margin-bottom:var(--s-5)">Ôn và tra cứu</h2>
      <div class="tool-list">
        ${[
          ["luyen-de", "Luyện đề tự luận", "14 đề có thể hỏi. Tự viết dàn ý có bấm giờ, rồi đối chiếu với dàn bài mở - thân - kết."],
          ["kiem-tra", "Tự kiểm tra 50 câu", "Câu hỏi ngắn để kiểm dữ kiện trước khi viết bài: tự trả lời, mở đáp án, tự chấm."],
          ["the", "Thẻ thuật ngữ Chăm", "48 thẻ lật: Ahiér, Awal, Kut, klaong, patrip, Homkar và các thuật ngữ cần thuộc."],
          ["nien-bieu", "Niên biểu tổng hợp", "31 mốc, từ văn minh sông Ấn đến việc sáp nhập tỉnh năm 2025."],
          ["dem-truoc", "Đêm trước ngày thi", "Khung trả lời 6 bước, 12 con số phải thuộc, tóm tắt cả môn."],
          ["nguon", "Tài liệu tham khảo", "Danh mục APA 7 và những chỗ web đã hiệu chỉnh so với bài ôn, kèm căn cứ."],
        ]
          .map(([k, h, p]) => `<a class="tool" href="#/${k}"><div><h3 class="d-3">${h}</h3><p>${p}</p></div>${I.arrow}</a>`)
          .join("")}
      </div>
    </div></section>
    <section class="colophon"><div class="wrap-wide">
      <h2 class="d-3">Về trang ôn tập này</h2>
      <p>Nội dung lấy từ bài ôn tập hoàn chỉnh môn Hindu giáo ở Việt Nam (${D.meta.term}), cập nhật ngày ${D.meta.updated}. “Thầy Món” trong bài là giảng viên ${D.meta.lecturer}.</p>
      <p>Chữ trong phần Vào đề, Hiểu, Nhớ được viết lại cho dễ đọc: câu ngắn hơn, thuật ngữ được giải thích ngay, mỗi chủ đề có một dòng mốc nhớ và một câu chốt. Dữ kiện, thuật ngữ và trích dẫn vẫn giữ đúng bài ôn; mỗi lần dựng trang, máy so bản viết lại với bản gốc để không rơi con số hay tên riêng nào. Các bảng, 50 câu tự kiểm tra, thuật ngữ, niên biểu và tài liệu tham khảo giữ như bài ôn.</p>
      <p>Có ${D.hieuChinh.length} chỗ đã hiệu chỉnh sau khi đối chiếu với tài liệu môn học, liệt kê kèm căn cứ ở trang Tài liệu tham khảo. Thuật ngữ Phạn, Chăm giữ cách viết của bài ôn; chỉ chỗ nào bài ôn viết hai kiểu mới được thống nhất.</p>
      ${D.howto.filter((b) => b.t === "p" && /Về nguồn|Về địa danh/.test(strip(b.h))).map((b) => `<p>${b.h}</p>`).join("")}
      <p>Tiến độ học chỉ lưu trong trình duyệt trên máy này. <button class="btn btn-sm btn-vien" data-act="wipe" style="margin-left:.4rem">${I.reset}Xóa tiến độ</button></p>
    </div></section>`;
  }

  /* ---------- Trang: tự kiểm tra ---------- */
  const QZ = { mode: "one", filter: "all", idx: 0, open: false };
  function quizView() {
    const opts = [
      ["all", "Tất cả 50 câu"],
      ["todo", "Chưa làm"],
      ["no", "Chưa nhớ"],
      ["a", "Phần A"],
      ...Array.from({ length: 14 }, (_, i) => ["cd-" + (i + 1), "Chủ đề " + (i + 1)]),
    ];
    return `<header class="f-xanh page-h"><div class="wrap">
      <h1 class="d-2">Tự kiểm tra 50 câu</h1>
      <p>Tự trả lời trong đầu, rồi mở đáp án và tự chấm. Câu nào chưa nhớ thì quay lại đúng chủ đề ghi bên cạnh.</p>
    </div></header>
    <div class="wrap">
      <div class="toolbar">
        <div class="seg" role="group" aria-label="Cách học"><button data-act="qmode" data-m="one" aria-pressed="${QZ.mode === "one"}">Từng câu</button><button data-act="qmode" data-m="list" aria-pressed="${
      QZ.mode === "list"
    }">Danh sách</button></div>
        <label class="sr" for="qfilter">Lọc câu hỏi</label>
        <select class="sel" id="qfilter">${opts.map(([v, l]) => `<option value="${v}"${QZ.filter === v ? " selected" : ""}>${l}</option>`).join("")}</select>
        <button class="btn btn-sm btn-vien" data-act="qreset">${I.reset}Làm lại từ đầu</button>
      </div>
      <div id="qz"></div>
    </div>`;
  }
  function qList() {
    const f = QZ.filter;
    return D.quiz.qs.filter((q) => {
      if (f === "all") return true;
      if (f === "todo") return S.quiz[q.n] == null;
      if (f === "no") return S.quiz[q.n] === 0;
      if (f === "a") return q.partA;
      if (f.startsWith("cd-")) return q.cd.includes(+f.slice(3));
      return true;
    });
  }
  const qRef = (q) => (q.partA ? `<a href="#/a">Phần A</a>` : q.cd.map((c) => `<a href="#/cd/${c}">Chủ đề ${c}</a>`).join(", "));
  function renderQuiz(anim) {
    const box = $("#qz");
    if (!box) return;
    const all = D.quiz.qs;
    const ok = all.filter((q) => S.quiz[q.n] === 1).length;
    const no = all.filter((q) => S.quiz[q.n] === 0).length;
    const stat = `<div class="qstat" aria-live="polite"><span class="s-ok"><b>${ok}</b>nhớ rồi</span><span class="s-no"><b>${no}</b>chưa nhớ</span><span><b>${all.length - ok - no}</b>chưa làm</span></div>`;
    const list = qList();
    if (QZ.mode === "list") {
      box.innerHTML =
        stat +
        (list.length
          ? `<ol class="qlist">${list
              .map((q) => {
                const st = S.quiz[q.n];
                return `<li><span class="ln">${q.n}</span><div><div class="lq">${q.q}${
                  st === 1 ? `<span class="st ok">${I.done}nhớ rồi</span>` : st === 0 ? `<span class="st no">${I.todo}chưa nhớ</span>` : ""
                }</div><div class="la">${q.a}</div><div class="lr">${qRef(q)}</div></div></li>`;
              })
              .join("")}</ol>`
          : `<p class="empty">Không có câu nào trong nhóm này.</p>`);
      return;
    }
    if (!list.length) {
      box.innerHTML = stat + `<p class="empty">Không còn câu nào trong nhóm này. Chọn nhóm khác ở ô lọc phía trên.</p>`;
      return;
    }
    if (QZ.idx >= list.length) QZ.idx = 0;
    const q = list[QZ.idx];
    box.innerHTML = `${stat}<article class="qcard"><div class="qcard-top"><span>Câu ${QZ.idx + 1}/${list.length} trong nhóm</span><span>${qRef(q)}</span></div><div class="qprog"><i style="width:${
      ((QZ.idx + 1) / list.length) * 100
    }%"></i></div>
      <div class="qcard-body${anim ? " swap" : ""}"><div class="qn">${q.n}</div><p class="qq">${q.q}</p>${
      QZ.open ? `<div class="qa-box in"><p class="lbl">Đáp án</p><p>${q.a}</p></div>` : ""
    }</div>
      <div class="qcard-acts">${
        QZ.open
          ? `<button class="btn btn-ok" data-act="qgrade" data-n="${q.n}" data-v="1">${I.check}Nhớ rồi</button><button class="btn btn-no" data-act="qgrade" data-n="${q.n}" data-v="0">${I.x}Chưa nhớ</button>`
          : `<button class="btn btn-muc" data-act="qopen">${I.eye}Xem đáp án</button>`
      }<button class="btn btn-vien" data-act="qnav" data-d="-1" ${QZ.idx === 0 ? "disabled" : ""}>${I.back}<span class="sr">Câu trước</span></button><button class="btn btn-vien" data-act="qnav" data-d="1" ${
      QZ.idx >= list.length - 1 ? "disabled" : ""
    }><span class="sr">Câu sau</span>${I.arrow}</button></div></article>`;
  }

  /* ---------- Trang: luyện đề tự luận ---------- */
  const LD = { n: null, mins: 60, left: null, run: false, end: 0, iv: 0, open: false };
  const esc = (x) => String(x).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const ldStat = (n) => {
    const r = S.essay[n];
    return r ? `<span class="st ok">${r.ok.length}/${r.total} ý</span>` : `<span class="st">chưa luyện</span>`;
  };
  function essayView(n) {
    const n0 = n || LD.n || (D.topics.find((t) => !S.essay[t.n]) || D.topics[0]).n;
    if (n0 !== LD.n) Object.assign(LD, { open: false, left: null, run: false });
    LD.n = n0;
    return `<header class="f-do page-h"><div class="wrap">
      <h1 class="d-2">Luyện đề tự luận</h1>
      <p>Môn này thi tự luận, làm bài trong 60 phút. Mỗi lần luyện một đề: đọc đề, tự viết dàn ý hoặc cả bài trong thời gian đã chọn, rồi mở dàn bài để đối chiếu từng ý.</p>
    </div></header>
    <div class="wrap">
      <div class="toolbar">
        <label class="sr" for="ldsel">Chọn đề</label>
        <select class="sel" id="ldsel">${D.topics.map((t) => `<option value="${t.n}"${t.n === LD.n ? " selected" : ""}>Đề ${t.n}. ${ST.topics[t.n].short}</option>`).join("")}</select>
        <button class="btn btn-sm btn-vien" data-act="ldrand">${I.shuffle}Bốc đề ngẫu nhiên</button>
        <label class="sr" for="ldmins">Thời gian</label>
        <select class="sel" id="ldmins">${[0, 10, 20, 30, 45, 60].map((m) => `<option value="${m}"${m === LD.mins ? " selected" : ""}>${m ? m + " phút" + (m === 60 ? " (bằng giờ thi)" : "") : "Không bấm giờ"}</option>`).join("")}</select>
      </div>
      <p class="ld-tip">Giờ thi thật là 60 phút. Nên dành 5 đến 10 phút đầu để lập dàn ý rồi mới viết. Nếu đề có hai câu, mỗi câu khoảng 30 phút. Chỉ muốn tập lập dàn ý thì chọn 10 phút.</p>
      <div id="ld"></div>
      <p class="sr" aria-live="polite" id="ldlive"></p>
      <h2 class="d-3" style="margin:var(--s-7) 0 var(--s-4)">14 đề có thể hỏi</h2>
      <ol class="ld-list">${D.topics.map((t) => `<li><a href="#/luyen-de/${t.n}"${t.n === LD.n ? ' aria-current="true"' : ""}><span class="ln">${t.n}</span><span class="lq">${t.danY.q}</span><span data-st="${t.n}">${ldStat(t.n)}</span></a></li>`).join("")}</ol>
    </div>`;
  }
  const ldMs = () => (LD.left == null ? LD.mins * 60000 : LD.left);
  const ldFmt = (ms) => {
    const x = Math.max(0, Math.ceil(ms / 1000));
    return pad(Math.floor(x / 60)) + ":" + pad(x % 60);
  };
  function ldClock() {
    const c = $("#ldclock");
    if (!c) return;
    c.hidden = !LD.mins;
    if (!LD.mins) return;
    const ms = ldMs();
    const full = LD.mins * 60000;
    c.className = "clock" + (ms <= 0 ? " het" : "");
    c.innerHTML = `<span class="t" role="timer">${ldFmt(ms)}</span>${
      ms <= 0
        ? `<span class="het-t">Hết giờ. Mở dàn bài để đối chiếu.</span>`
        : LD.run
        ? `<button class="btn btn-sm btn-vien" data-act="ldpause">Tạm dừng</button>`
        : `<button class="btn btn-sm btn-muc" data-act="ldstart">${ms < full ? "Chạy tiếp" : "Bắt đầu bấm giờ"}</button>`
    }${ms < full ? `<button class="btn btn-sm btn-vien" data-act="ldreset">${I.reset}Đặt lại</button>` : ""}`;
  }
  function ldTick() {
    LD.left = LD.end - Date.now();
    if (LD.left <= 0) {
      LD.left = 0;
      LD.run = false;
      clearInterval(LD.iv);
      ldClock();
      $("#ldlive").textContent = "Hết giờ.";
      return;
    }
    const t = $("#ldclock .t");
    if (t) t.textContent = ldFmt(LD.left);
  }
  function ldStop() {
    if (LD.run) LD.left = Math.max(0, LD.end - Date.now());
    LD.run = false;
    clearInterval(LD.iv);
  }
  function renderLD() {
    const box = $("#ld");
    if (!box) return;
    const t = D.topics[LD.n - 1];
    const rec = S.essay[t.n];
    const total = thanBai(t).length;
    box.innerHTML = `<article class="qcard ld-card"><div class="qcard-top"><span>Đề ${t.n}/14</span><a href="#/cd/${t.n}">Đọc lại chủ đề ${t.n}</a></div>
      <div class="qcard-body">
        <p class="qq">${t.danY.q}</p>
        <div class="clock" id="ldclock"></div>
        <label class="ld-lbl" for="lddraft">Bài làm của bạn (chỉ lưu trên máy này)</label>
        <textarea id="lddraft" class="draft" rows="9" placeholder="Mở bài: ...&#10;Thân bài: ý 1, ý 2, ...&#10;Kết bài: ...">${esc(S.draft[t.n] || "")}</textarea>
        ${
          LD.open
            ? `<div class="ld-key f-xanh" id="ldkey" tabindex="-1"><p class="ld-key-h">Dàn bài để đối chiếu</p>${essayHTML(t, rec ? rec.ok : [])}<p class="ld-score" aria-live="polite">Bài của bạn có <b id="ldgot">${rec ? rec.ok.length : 0}/${total}</b> ý thân bài. Mở bài, kết bài ở trên là bài mẫu: bạn viết bằng lời mình, miễn đủ ý.</p></div>`
            : ""
        }
      </div>
      <div class="qcard-acts">${
        LD.open
          ? `<button class="btn btn-muc" data-act="ldrand">${I.shuffle}Đề khác</button><button class="btn btn-vien" data-act="ldredo">${I.reset}Làm lại đề này</button>`
          : `<button class="btn btn-muc" data-act="ldopen">${I.eye}Xem dàn bài để đối chiếu</button>`
      }</div></article>`;
    ldClock();
  }

  /* ---------- Trang: thẻ thuật ngữ ---------- */
  let deck = D.glossary.map((r, i) => ({ t: r[0], m: r[1], i }));
  const cardHTML = (c) =>
    `<li class="card"><button aria-pressed="false" data-act="flip"><span class="fc front"><b>${c.t}</b><small>Chạm để lật</small></span><span class="fc back"><small>${c.t}</small><span>${c.m}</span></span></button></li>`;
  function glossView() {
    return `<header class="f-do page-h"><div class="wrap">
      <h1 class="d-2">Thẻ thuật ngữ Chăm</h1>
      <p>48 thuật ngữ cần thuộc trong phụ lục D1 của bài ôn. Nhìn mặt trước, tự nói nghĩa, rồi lật thẻ để kiểm tra.</p>
    </div></header>
    <div class="wrap-wide">
      <div class="toolbar"><label class="sr" for="gq">Tìm thuật ngữ</label><input class="search" id="gq" type="search" placeholder="Tìm: Kut, Basaih, lịch..." autocomplete="off"><button class="btn btn-sm btn-vien" data-act="gshuffle">${I.shuffle}Xáo thẻ</button><button class="btn btn-sm btn-vien" data-act="gflip">${I.swap}Lật tất cả</button></div>
      <ul class="deck" id="deck">${deck.map(cardHTML).join("")}</ul>
    </div>`;
  }
  function renderDeck() {
    const q = ($("#gq")?.value || "").trim().toLowerCase();
    const nq = q.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
    const norm = (s) => strip(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
    const list = deck.filter((c) => !q || norm(c.t + " " + c.m).includes(nq));
    $("#deck").innerHTML = list.length ? list.map(cardHTML).join("") : `<li class="empty">Không thấy thuật ngữ nào khớp “${q.replace(/[<>&"]/g, "")}”.</li>`;
  }

  /* ---------- Trang: niên biểu ---------- */
  const timelineView = () => `<header class="f-muc page-h"><div class="wrap">
      <h1 class="d-2">Niên biểu tổng hợp</h1>
      <p>Phụ lục D2 của bài ôn: 31 mốc nối Ấn Độ, Champa, người Chăm và người Việt.</p>
    </div></header>
    <div class="wrap read" style="padding-bottom:var(--s-8)">${timelineHTML(D.timeline)}</div>`;

  /* ---------- Trang: đêm trước ngày thi ---------- */
  function nightView() {
    const frame = D.partE.find((b) => b.t === "box");
    const steps = frame ? strip(frame.ps.join(" ")).replace(/^Khung trả lời mọi câu:\s*/, "").split(/\s*\(\d\)\s*/).map((x) => x.replace(/\s*→\s*$/, "").trim()).filter(Boolean) : [];
    const ps = D.partE.filter((b) => b.t === "p" && !/^12 con số/.test(strip(b.h)));
    const lis = D.partE.filter((b) => b.t === "li");
    return `<header class="f-muc page-h"><div class="wrap">
      <h1 class="d-2">Đêm trước ngày thi</h1>
      <p>Phần E của bài ôn: tóm tắt cả môn để đọc đêm trước và sáng hôm thi. Bài thi tự luận, làm trong 60 phút.</p>
    </div></header>
    <div class="wrap night">
      <h2 class="d-3" style="margin-bottom:var(--s-4)">Khung trả lời mọi câu</h2>
      <ol class="frame6">${steps.map((x) => `<li><span>${x}</span></li>`).join("")}</ol>
      <p class="night-go"><a class="btn btn-muc" href="#/luyen-de">Luyện đề tự luận theo khung này${I.arrow}</a></p>
      <div class="plate"><h2 class="pl-t">12 con số phải thuộc</h2><p class="pl-sub">Nhìn con số, nói ra nó gắn với sự kiện nào, rồi lật thẻ.</p><ul class="nums">${ST.numbers
        .map((x) => `<li class="card"><button aria-pressed="false" data-act="flip"><span class="fc front"><b class="num">${x.n}</b><small>Chạm để lật</small></span><span class="fc back"><small>${x.n}</small><span>${x.a}</span></span></button></li>`)
        .join("")}</ul></div>
      <div class="sum">${ps.map((b) => `<p>${b.h}</p>`).join("")}<ul class="outline" style="margin-top:var(--s-4)">${lis.map((b) => `<li>${b.h}</li>`).join("")}</ul></div>
    </div>`;
  }

  /* ---------- Trang: tài liệu ---------- */
  const refsView = () => `<header class="f-muc page-h"><div class="wrap">
      <h1 class="d-2">Tài liệu tham khảo</h1>
      <p>Danh mục APA 7 của bài ôn tập, bổ sung đủ mục cho những nguồn bài ôn có nhắc. Bài ưu tiên quan điểm của thầy Trương Văn Món, rồi bổ sung bằng các nhà nghiên cứu khác. Cuối trang là ${D.hieuChinh.length} chỗ web đã hiệu chỉnh so với bài ôn.</p>
    </div></header>
    <div class="wrap"><ul class="refs" style="margin-top:var(--s-6)">${D.refs.map((r) => `<li>${r}</li>`).join("")}</ul></div>
    <section class="wrap hc-wrap" aria-labelledby="hc-h">
      <h2 class="d-3" id="hc-h">Những chỗ đã hiệu chỉnh so với bài ôn</h2>
      <p class="hc-lead">Khi đối chiếu bài ôn với tài liệu môn học, những chỗ dưới đây bị lệch, mâu thuẫn với chỗ khác trong bài ôn, hoặc chưa ghi đủ nguồn. Web theo nguồn đáng tin nhất tìm được, ưu tiên sách và bài của thầy Món. Khi đi thi, ý nào là quan điểm riêng của thầy thì cứ nêu đúng như thầy viết.</p>
      <ol class="hc">${D.hieuChinh
        .map(
          (h) => `<li><h3 class="hc-muc">${h.muc}</h3><dl>
          <dt>Bài ôn ghi</dt><dd>${h.cu}</dd>
          <dt>Web nay ghi</dt><dd>${h.moi}</dd>
          <dt>Căn cứ</dt><dd>${h.nguon}</dd></dl></li>`
        )
        .join("")}</ol>
    </section>`;

  const notFound = () => `<header class="f-muc page-h"><div class="wrap"><h1 class="d-2">Không có trang này</h1><p>Đường dẫn có thể đã gõ sai.</p><p style="margin-top:var(--s-5)"><a class="btn btn-da" href="#/">Về trang đầu${I.arrow}</a></p></div></header>`;

  /* ---------- Mục lục ---------- */
  function tocHTML(cur) {
    const row = (k) => {
      const [num, name] = labelOf(k);
      const r = routeOf(k);
      const showMark = typeof k === "number" || k === "a";
      return `<li><a href="${r}"${cur === r ? ' aria-current="page"' : ""}><span class="t-n">${num}</span><span>${name}</span>${showMark ? markFor(k) : ""}</a></li>`;
    };
    const last = S.last && keyOfRoute(S.last);
    return `<div class="toc-head"><p class="toc-title">Mục lục</p><button class="toc-close" data-act="menu-close" aria-label="Đóng mục lục">${I.x}</button></div>
      ${last != null && S.last !== cur ? `<a class="toc-flag" href="${S.last}" style="display:block">${I.flag} Bạn dừng ở: ${labelOf(last)[1]}</a>` : ""}
      <p class="toc-group">Bắt đầu</p><ul><li><a href="#/"${cur === "#/" ? ' aria-current="page"' : ""}><span class="t-n">·</span><span>Trang đầu, lịch ôn</span></a></li>${row("a")}</ul>
      <p class="toc-group">14 chủ đề</p><ol>${Array.from({ length: 14 }, (_, i) => row(i + 1)).join("")}</ol>
      <p class="toc-group">Ôn và tra cứu</p><ul>${["luyen-de", "kiem-tra", "the", "nien-bieu", "dem-truoc", "nguon"].map(row).join("")}</ul>`;
  }
  const setMenu = (open) => {
    const wide = matchMedia("(min-width:1180px)").matches;
    toc.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    if (wide) return;
    if (open) {
      scrim.hidden = false;
      requestAnimationFrame(() => scrim.classList.add("on"));
      setTimeout(() => $("a[aria-current], a", toc)?.focus(), 60);
    } else {
      scrim.classList.remove("on");
      setTimeout(() => (scrim.hidden = true), 300);
    }
  };

  /* ---------- Điều hướng ---------- */
  function parse() {
    const p = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    if (!p.length) return { v: "home", r: "#/" };
    if (p[0] === "a") return { v: "a", r: "#/a" };
    if (p[0] === "luyen-de") return { v: "luyen-de", n: +p[1] >= 1 && +p[1] <= 14 ? +p[1] : null, r: "#/luyen-de" };
    if (p[0] === "cd" && +p[1] >= 1 && +p[1] <= 14) return { v: "topic", n: +p[1], r: "#/cd/" + +p[1] };
    if (["luyen-de", "kiem-tra", "the", "nien-bieu", "dem-truoc", "nguon"].includes(p[0])) return { v: p[0], r: "#/" + p[0] };
    return { v: "404", r: location.hash };
  }
  function keyOfRoute(r) {
    if (r === "#/a") return "a";
    const m = r && r.match(/^#\/cd\/(\d+)$/);
    if (m) return +m[1];
    const k = r && r.replace(/^#\//, "");
    return ["luyen-de", "kiem-tra", "the", "nien-bieu", "dem-truoc", "nguon"].includes(k) ? k : null;
  }

  let cleanups = [];
  function render() {
    cleanups.forEach((f) => f());
    cleanups = [];
    FIG.clear();
    const r = parse();
    const html = {
      home: homeView,
      a: partAView,
      topic: () => topicView(r.n),
      "luyen-de": () => essayView(r.n),
      "kiem-tra": quizView,
      the: glossView,
      "nien-bieu": timelineView,
      "dem-truoc": nightView,
      nguon: refsView,
      404: notFound,
    }[r.v]();
    main.innerHTML = html;
    if (r.v === "topic" || r.v === "a") {
      S.last = r.r;
      save();
    }
    toc.innerHTML = tocHTML(r.r);
    document.title = (r.v === "topic" ? `CĐ ${r.n}. ${ST.topics[r.n].short}` : r.v === "home" ? "Ôn tập" : (labelOf(keyOfRoute(r.r)) || ["", "Ôn tập"])[1]) + " · Hindu giáo ở Việt Nam";
    where.textContent = r.v === "topic" ? `CĐ ${pad(r.n)} · ${ST.topics[r.n].short}` : r.v === "a" ? "Phần A · Khung xương" : "";
    after(r);
  }

  function onSeen(el, fn, opts = { threshold: 0.25 }) {
    const io = new IntersectionObserver((es) => {
      for (const e of es)
        if (e.isIntersecting) {
          fn(e.target);
          io.unobserve(e.target);
        }
    }, opts);
    io.observe(el);
    cleanups.push(() => io.disconnect());
  }

  function after(r) {
    $$("[data-fig]", main).forEach((el) => {
      const rec = FIG.get(el.dataset.fig);
      FI[rec.f.type]?.(el, rec);
    });
    $$(".tl li", main).forEach((li) => onSeen(li, () => li.classList.add("seen"), { threshold: 0.6 }));
    if (r.v === "kiem-tra") {
      renderQuiz();
      $("#qfilter").addEventListener("change", (e) => {
        QZ.filter = e.target.value;
        QZ.idx = 0;
        QZ.open = false;
        renderQuiz(true);
      });
    }
    if (r.v === "the") $("#gq").addEventListener("input", renderDeck);
    if (r.v === "luyen-de") {
      renderLD();
      $("#ldsel").addEventListener("change", (e) => (location.hash = "#/luyen-de/" + e.target.value));
      $("#ldmins").addEventListener("change", (e) => {
        ldStop();
        LD.mins = +e.target.value;
        LD.left = null;
        ldClock();
      });
      const box = $("#ld");
      box.addEventListener("input", (e) => {
        if (e.target.id !== "lddraft") return;
        S.draft[LD.n] = e.target.value;
        if (!e.target.value) delete S.draft[LD.n];
        save();
      });
      box.addEventListener("change", (e) => {
        if (!e.target.matches("input[data-i]")) return;
        const t = D.topics[LD.n - 1];
        const ok = $$("input[data-i]", box).filter((x) => x.checked).map((x) => +x.dataset.i);
        S.essay[LD.n] = { ok, total: thanBai(t).length };
        save();
        $("#ldgot").textContent = ok.length + "/" + thanBai(t).length;
        const st = $(`[data-st="${LD.n}"]`);
        if (st) st.innerHTML = ldStat(LD.n);
      });
      cleanups.push(() => ldStop());
    }
    const bar = $("#beatbar");
    if (bar) {
      const op = $(".opener", main);
      const io = new IntersectionObserver(([e]) => {
        const off = !e.isIntersecting && e.boundingClientRect.top < 0;
        bar.classList.toggle("on", off);
        where.classList.toggle("on", off);
      });
      io.observe(op);
      const btns = $$("button[data-b]", bar);
      const io2 = new IntersectionObserver(
        (es) => {
          for (const e of es) if (e.isIntersecting) btns.forEach((b) => b.setAttribute("aria-current", String(b.dataset.b === e.target.dataset.beat)));
        },
        { rootMargin: "-45% 0px -50% 0px" }
      );
      $$("[data-beat]", main).forEach((s) => io2.observe(s));
      const prog = $(".bb-prog", bar);
      let raf = 0;
      const onScroll = () => {
        if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = 0;
          const h = document.documentElement.scrollHeight - innerHeight;
          prog.style.transform = `scaleX(${h > 0 ? Math.min(1, scrollY / h) : 0})`;
        });
      };
      addEventListener("scroll", onScroll, { passive: true });
      cleanups.push(() => {
        io.disconnect();
        io2.disconnect();
        removeEventListener("scroll", onScroll);
        where.classList.remove("on");
      });
    } else where.classList.remove("on");
  }

  function navigate() {
    const run = () => {
      render();
      scrollTo(0, 0);
    };
    if (document.startViewTransition && !RM.matches && document.visibilityState === "visible") {
      const vt = document.startViewTransition(run);
      const quiet = () => {};
      vt.ready.catch(quiet);
      vt.updateCallbackDone.catch(quiet);
      let over = false;
      vt.finished.catch(quiet).finally(() => (over = true));
      setTimeout(() => over || vt.skipTransition(), 1200);
    }
    else {
      run();
      main.classList.remove("enter");
      void main.offsetWidth;
      main.classList.add("enter");
    }
    if (!matchMedia("(min-width:1180px)").matches) setMenu(false);
    main.focus({ preventScroll: true });
  }

  /* ---------- Sự kiện ---------- */
  document.addEventListener(
    "pointerdown",
    (e) => {
      const s = document.documentElement.style;
      s.setProperty("--rx", e.clientX + "px");
      s.setProperty("--ry", e.clientY + "px");
    },
    { passive: true }
  );
  addEventListener("hashchange", navigate);
  menuBtn.addEventListener("click", () => setMenu(!toc.classList.contains("open")));
  scrim.addEventListener("click", () => setMenu(false));
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toc.classList.contains("open") && !matchMedia("(min-width:1180px)").matches) {
      setMenu(false);
      menuBtn.focus();
    }
  });

  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-act]");
    if (!t) return;
    const a = t.dataset.act;
    const smooth = RM.matches ? "auto" : "smooth";
    if (a === "beat" || a === "goto") {
      const el = document.getElementById(t.dataset.t);
      if (el) el.scrollIntoView({ behavior: smooth, block: "start" });
    } else if (a === "menu-close") {
      setMenu(false);
      menuBtn.focus();
    } else if (a === "qa") {
      t.setAttribute("aria-expanded", String(t.getAttribute("aria-expanded") !== "true"));
    } else if (a === "done") {
      const k = t.dataset.k === "a" ? "a" : +t.dataset.k;
      S.done[k] = !S.done[k];
      if (!S.done[k]) delete S.done[k];
      save();
      t.setAttribute("aria-pressed", String(!!S.done[k]));
      $("span", t).textContent = S.done[k] ? "Đã học xong" : "Đánh dấu đã học xong";
      toc.innerHTML = tocHTML(parse().r);
    } else if (a === "flip") {
      t.setAttribute("aria-pressed", String(t.getAttribute("aria-pressed") !== "true"));
    } else if (a === "gshuffle") {
      deck = deck.map((c) => [Math.random(), c]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
      renderDeck();
    } else if (a === "gflip") {
      const cards = $$("#deck [data-act=flip]");
      const anyBack = cards.some((c) => c.getAttribute("aria-pressed") === "true");
      cards.forEach((c) => c.setAttribute("aria-pressed", String(!anyBack)));
    } else if (a === "qmode") {
      QZ.mode = t.dataset.m;
      $$("[data-act=qmode]").forEach((b) => b.setAttribute("aria-pressed", String(b === t)));
      renderQuiz();
    } else if (a === "qopen") {
      QZ.open = true;
      renderQuiz();
      $("[data-act=qgrade]")?.focus();
    } else if (a === "qgrade") {
      S.quiz[+t.dataset.n] = +t.dataset.v;
      save();
      const before = qList().length;
      QZ.open = false;
      if (QZ.filter !== "todo" && QZ.filter !== "no") QZ.idx++;
      else if (qList().length === before) QZ.idx++;
      renderQuiz(true);
      $("[data-act=qopen]")?.focus();
    } else if (a === "qnav") {
      QZ.idx = Math.max(0, QZ.idx + +t.dataset.d);
      QZ.open = false;
      renderQuiz(true);
    } else if (a === "qreset") {
      if (confirm("Xóa kết quả tự chấm của cả 50 câu?")) {
        S.quiz = {};
        save();
        QZ.idx = 0;
        QZ.open = false;
        renderQuiz(true);
      }
    } else if (a === "ldrand") {
      const pool = D.topics.map((t) => t.n).filter((n) => n !== LD.n);
      location.hash = "#/luyen-de/" + pool[Math.floor(Math.random() * pool.length)];
    } else if (a === "ldstart") {
      LD.end = Date.now() + ldMs();
      LD.run = true;
      clearInterval(LD.iv);
      LD.iv = setInterval(ldTick, 250);
      ldClock();
      $("[data-act=ldpause]")?.focus();
    } else if (a === "ldpause") {
      ldStop();
      ldClock();
      $("[data-act=ldstart]")?.focus();
    } else if (a === "ldreset") {
      ldStop();
      LD.left = null;
      ldClock();
      $("[data-act=ldstart]")?.focus();
    } else if (a === "ldopen") {
      ldStop();
      LD.open = true;
      renderLD();
      $("#ldkey")?.focus();
    } else if (a === "ldredo") {
      if (confirm("Xóa bài làm và kết quả đối chiếu của đề này để làm lại?")) {
        delete S.draft[LD.n];
        delete S.essay[LD.n];
        save();
        ldStop();
        Object.assign(LD, { open: false, left: null });
        renderLD();
        const st = $(`[data-st="${LD.n}"]`);
        if (st) st.innerHTML = ldStat(LD.n);
        $("#lddraft")?.focus();
      }
    } else if (a === "wipe") {
      if (confirm("Xóa toàn bộ tiến độ học (bài đã học, kết quả tự kiểm tra, bài luyện đề) trên máy này?")) {
        S = fresh();
        save();
        render();
      }
    }
  });

  render();
})();

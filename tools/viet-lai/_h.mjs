// Hàm gọn để viết các chủ đề viết lại (tools/viet-lai/cdNN.mjs).
// giu(i, j): giữ nguyên khối thứ j của mục thứ i trong bản dựng từ bài ôn (thường là bảng).
export const p = (h) => ({ t: "p", h });
export const li = (h) => ({ t: "li", h });
export const li2 = (h) => ({ t: "li2", h });
export const giu = (i, j) => ({ t: "giu", i, j });
export const bang = (rows) => ({ t: "table", rows });

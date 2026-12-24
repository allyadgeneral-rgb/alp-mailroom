import { UNITS } from "./config.js";

export const $ = (s, el) => (el || document).querySelector(s);
export const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const pad = (n) => String(n).padStart(2, "0");
export const today = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
export const addDays = (s, n) => { const d = new Date(s + "T00:00:00"); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
export const unitByName = (n) => UNITS.find((u) => u.name === n);

export function unitOptions(selected, withAll) {
  const groups = [...new Set(UNITS.map((u) => u.group))];
  let h = withAll ? '<option value="all">全部單位</option>' : '<option value="">— 請選擇 —</option>';
  for (const g of groups) {
    h += `<optgroup label="${esc(g)}">` + UNITS.filter((u) => u.group === g)
      .map((u) => `<option value="${esc(u.name)}"${u.name === selected ? " selected" : ""}>${esc(u.name)}</option>`).join("") + "</optgroup>";
  }
  return h;
}

export function statusTag(s) {
  if (s === "已領取") return '<span class="tag ok">已領取</span>';
  if (s === "退回") return '<span class="tag ret">退回</span>';
  return '<span class="tag pend">待簽收</span>';
}

export function friendlyError(e) {
  const code = (e && e.code) || "";
  if (code.includes("permission-denied")) return "沒有權限執行這個動作。";
  if (code.includes("unavailable") || code.includes("network")) return "網路連線不穩，請稍後再試。";
  if (code.includes("invalid-credential") || code.includes("wrong-password") || code.includes("user-not-found")) return "帳號或密碼錯誤。";
  if (code.includes("admin-restricted-operation") || code.includes("operation-not-allowed")) return "Firebase 尚未啟用這種登入方式（請照 README 開啟匿名登入／電子郵件登入）。";
  return "發生錯誤：" + ((e && e.message) || e);
}

// 類型顯示：包裹／掛號信／平信（舊資料沒有分類時顯示「信件」）
export const typeLabel = (i) => i.type === "包裹" ? "包裹" : i.mailClass === "掛號" ? "掛號信" : i.mailClass === "平信" ? "平信" : "信件";
// 寄件人＋收件人＋掛號單號的一行說明
export const itemDesc = (i) => [i.sender, i.recipient ? "收件人 " + i.recipient : "", i.regNo ? "掛號 " + i.regNo : ""].filter(Boolean).join("・");

// 個人領取的單位：每個人只看到、只領寄給自己的件；沒勾的繼續保留，不會變退回
export const PERSONAL_UNITS = ["CEOO"];
export const isPersonal = (name) => PERSONAL_UNITS.includes(name);

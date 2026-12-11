// ============================================================
// 1) Firebase 設定：到 Firebase 主控台 → 專案設定 → 你的應用程式 → 複製 firebaseConfig 貼在這裡
// ============================================================
export const firebaseConfig = {
  apiKey: "AIzaSyBDbNe-znqfajUXP9_Mrq5RH2mm_IysKHQ",
  authDomain: "alp-mailroom.firebaseapp.com",
  projectId: "alp-mailroom",
  storageBucket: "alp-mailroom.firebasestorage.app",
  messagingSenderId: "410128857135",
  appId: "1:410128857135:web:e5ae45ab70c61835f86eda"
};

// ============================================================
// 2) 單位與窗口名單（之後有異動，直接改這裡再上傳到 GitHub 即可）
//    reps 留空 = 沒有指定窗口，表單只會顯示「其他（自填姓名）」
// ============================================================
export const UNITS = [
  { group: "部門", name: "CEOO", reps: [] },
  { group: "部門", name: "SEA", reps: ["Derrick Lai", "Ann Gee Low"] },
  { group: "部門", name: "LEGAL", reps: ["Yuhan Chen", "Ann Hung"] },
  { group: "部門", name: "DATA TEAM", reps: ["Abby Chen", "Chia Lee"] },
  { group: "部門", name: "IFO", reps: ["Samantha Kirk", "Andrew Shih"] },
  { group: "部門", name: "SCO", reps: ["Tina Chen", "Tailing Shen"] },
  { group: "部門", name: "HR", reps: ["Jeff"] },
  { group: "部門", name: "AD", reps: ["Iris", "Joy"] },
  { group: "部門", name: "BD", reps: ["Milly Hsieh", "Brian Lee"] },
  { group: "部門", name: "BM", reps: ["Bu"] },
  { group: "部門", name: "FA", reps: ["Hank", "Joan"] },
  { group: "部門", name: "TEL", reps: ["Jill Yu 游思儀", "Helen Yang 楊海倫"] },
  { group: "部門", name: "PD", reps: ["Charming"] },
  { group: "部門", name: "IT", reps: ["Harvey", "Jasmine"] },
  { group: "部門", name: "OM", reps: ["Allen"] },
  { group: "子公司", name: "艾立建築師事務所", reps: ["Charming"] },
  { group: "子公司", name: "艾立製研(AXL)", reps: ["Sammi Wang 王鍾敏", "翁儀婷"] },
  { group: "子公司", name: "艾立棧板(AP)", reps: ["Michelle", "Helen Fan Jiang 范姜宜均"] },
  { group: "子公司", name: "艾立營造(ABD)", reps: ["Stella"] },
  { group: "子公司", name: "特捷物流(ASC)", reps: ["Kelly", "Daphne"] },
  { group: "子公司", name: "艾立運能(ASC)", reps: ["Kelly"] },
  { group: "子公司", name: "艾立供應鏈(ASC)", reps: ["Kelly"] }
];

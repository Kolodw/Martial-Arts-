// พาเลตเดียวทั้งเกม 32 สี (SPEC ข้อ 1) · ภาพทุกชิ้นต้องใช้แค่สีเหล่านี้
export const PAL = ["#0E0F1C", "#15112E", "#241B36", "#35264A", "#4A2F55", "#5E3659", "#7A4566", "#8E4A5C", "#C9645A", "#E99863", "#F6D27A", "#FBE3A0", "#2A1F2E", "#4A3440", "#8A5A4A", "#E9B98F", "#8F2F2A", "#D2553F", "#F08A6A", "#1F3B3A", "#2E4A3E", "#3C7A5C", "#3FB6A8", "#9FE3D6", "#16233A", "#25405A", "#4F8C8C", "#5B4AA8", "#9B7BFF", "#C9B8FF", "#C9D1DE", "#EDE6D6"];
// ชื่อเรียกสีที่แกนใช้บ่อย (ต้องอยู่ใน PAL)
export const C = {
  ink: '#0E0F1C', night: '#15112E', skin: '#E9B98F', legs: '#2A1F2E', shoe: '#15112E', eye: '#15112E',
  gold: '#F6D27A', paper: '#EDE6D6', mist: '#C9D1DE', red: '#D2553F', redD: '#8F2F2A', teal: '#3FB6A8', violet: '#9B7BFF'
};
// ชุด: [สีหลัก, เงา] จากพาเลต
export const ROBES = {
  blue: ['#25405A', '#16233A'], red: ['#D2553F', '#8F2F2A'], green: ['#3C7A5C', '#2E4A3E'],
  violet: ['#5B4AA8', '#35264A'], white: ['#EDE6D6', '#C9D1DE'], brown: ['#8A5A4A', '#4A3440']
};
export const HAIRS = { black: '#15112E', brown: '#4A3440', white: '#C9D1DE', red: '#8F2F2A' };
for (const v of [...Object.values(C), ...Object.values(ROBES).flat(), ...Object.values(HAIRS)]) {
  if (!PAL.includes(v)) throw new Error('สีนอกพาเลต: ' + v);
}

// Module catalog — the SaleSyncs flow from 1.1 to 15.

export interface ModuleDef {
  id: string; // "1.1", "1.2", "2" ... "15"
  isCore: boolean;
  route: string; // demo screen to jump to
  // Drawer details
  inputKey?: string;
  inputSourceKey?: string;
  outputKey?: string;
  usedForKey?: string;
}

export const modules: ModuleDef[] = [
  { id: "1.1", isCore: true, route: "/partner360" },
  { id: "1.2", isCore: true, route: "/partner360" },
  { id: "2", isCore: true, route: "/ai-health" },
  { id: "3", isCore: true, route: "/recommendations" },
  { id: "4", isCore: true, route: "/action-board" },
  { id: "5", isCore: false, route: "/addons/lead-scraper" },
  { id: "6", isCore: false, route: "/addons/commission" },
  { id: "7", isCore: false, route: "/addons/competitor" },
  { id: "8", isCore: true, route: "/field-checkin" },
  { id: "9", isCore: true, route: "/visit-log" },
  { id: "10", isCore: false, route: "/campaign" },
  { id: "11", isCore: false, route: "/addons/frontline" },
  { id: "12", isCore: false, route: "/sellout" },
  { id: "13", isCore: false, route: "/addons/feedback" },
  { id: "14", isCore: false, route: "/addons/equipment" },
  { id: "15", isCore: false, route: "/addons/fraud" },
];

// Drawer detail copy (EN / TH) keyed by module id.
export const moduleDetails: Record<
  string,
  { input: { en: string; th: string }; source: { en: string; th: string }; output: { en: string; th: string }; usedFor: { en: string; th: string } }
> = {
  "1.1": {
    input: { en: "Relationship, motivation, pain points (dropdown + free text)", th: "ความสัมพันธ์ แรงจูงใจ ปัญหา (ดรอปดาวน์ + ข้อความอิสระ)" },
    source: { en: "Sales rep (human)", th: "เซลล์ (คน)" },
    output: { en: "Qualitative partner signal", th: "สัญญาณเชิงคุณภาพของพาร์ทเนอร์" },
    usedFor: { en: "AI health analysis (Module 2)", th: "การวิเคราะห์สุขภาพด้วย AI (โมดูล 2)" },
  },
  "1.2": {
    input: { en: "Orders, sales, traffic, payments", th: "คำสั่งซื้อ ยอดขาย ทราฟฟิก การชำระเงิน" },
    source: { en: "ERP, POS, Google Analytics", th: "ERP, POS, Google Analytics" },
    output: { en: "Quantitative partner signal", th: "สัญญาณเชิงตัวเลขของพาร์ทเนอร์" },
    usedFor: { en: "AI health analysis (Module 2)", th: "การวิเคราะห์สุขภาพด้วย AI (โมดูล 2)" },
  },
  "2": {
    input: { en: "Human + software signals", th: "สัญญาณจากคน + ระบบ" },
    source: { en: "Modules 1.1 & 1.2", th: "โมดูล 1.1 และ 1.2" },
    output: { en: "Health score + status", th: "คะแนนสุขภาพ + สถานะ" },
    usedFor: { en: "AI recommendation (Module 3)", th: "คำแนะนำจาก AI (โมดูล 3)" },
  },
  "3": {
    input: { en: "Health score + risk reasons", th: "คะแนนสุขภาพ + เหตุผลความเสี่ยง" },
    source: { en: "Module 2", th: "โมดูล 2" },
    output: { en: "Ranked next best actions", th: "สิ่งที่ควรทำต่อแบบจัดอันดับ" },
    usedFor: { en: "Human action (Module 4)", th: "การลงมือทำของคน (โมดูล 4)" },
  },
  "4": {
    input: { en: "Accepted actions + results", th: "งานที่รับ + ผลลัพธ์" },
    source: { en: "Sales rep (human)", th: "เซลล์ (คน)" },
    output: { en: "Execution + feedback", th: "การดำเนินการ + ผลตอบกลับ" },
    usedFor: { en: "AI learning loop", th: "วงจรการเรียนรู้ของ AI" },
  },
  "5": {
    input: { en: "Business name, location, category", th: "ชื่อธุรกิจ ที่ตั้ง หมวดหมู่" },
    source: { en: "Public web scraper, Google Maps", th: "Public web scraper, Google Maps" },
    output: { en: "Scored leads", th: "ลีดที่ให้คะแนนแล้ว" },
    usedFor: { en: "New partner acquisition", th: "การหาพาร์ทเนอร์ใหม่" },
  },
  "6": {
    input: { en: "Sales, tiers, campaign rules", th: "ยอดขาย ระดับ กฎแคมเปญ" },
    source: { en: "ERP, Accounting", th: "ERP, บัญชี" },
    output: { en: "Commission + payout file", th: "คอมมิชชั่น + ไฟล์การจ่าย" },
    usedFor: { en: "Fair incentive payout", th: "การจ่ายอินเซนทีฟที่เป็นธรรม" },
  },
  "7": {
    input: { en: "Competitor activity signals", th: "สัญญาณกิจกรรมคู่แข่ง" },
    source: { en: "Public web, ads, social", th: "เว็บสาธารณะ โฆษณา โซเชียล" },
    output: { en: "Daily insight + response", th: "ข้อมูลเชิงลึกรายวัน + แนวทางตอบโต้" },
    usedFor: { en: "Defend market share", th: "ปกป้องส่วนแบ่งตลาด" },
  },
  "8": {
    input: { en: "GPS, photo, timestamp", th: "GPS รูปภาพ เวลา" },
    source: { en: "Sales rep mobile (human)", th: "มือถือเซลล์ (คน)" },
    output: { en: "Verified visit + compliance", th: "การเยี่ยมที่ยืนยัน + ความถูกต้อง" },
    usedFor: { en: "Field execution proof", th: "หลักฐานการลงพื้นที่" },
  },
  "9": {
    input: { en: "Visit outcome, objection, follow-up", th: "ผลการเยี่ยม ข้อโต้แย้ง การติดตาม" },
    source: { en: "Sales rep (human)", th: "เซลล์ (คน)" },
    output: { en: "Activity log + follow-up task", th: "บันทึกกิจกรรม + งานติดตาม" },
    usedFor: { en: "Partner health signal", th: "สัญญาณสุขภาพพาร์ทเนอร์" },
  },
  "10": {
    input: { en: "Campaign assets + checklist", th: "สื่อแคมเปญ + เช็กลิสต์" },
    source: { en: "Marketing + partner (human)", th: "การตลาด + พาร์ทเนอร์ (คน)" },
    output: { en: "Activation score", th: "คะแนนการเปิดใช้แคมเปญ" },
    usedFor: { en: "B2C sell-out (Module 12)", th: "ยอดขายถึงลูกค้า (โมดูล 12)" },
  },
  "11": {
    input: { en: "Services sold, training, motivation", th: "บริการที่ขาย การอบรม แรงจูงใจ" },
    source: { en: "POS + manager (human)", th: "POS + ผู้จัดการ (คน)" },
    output: { en: "Leaderboard + incentive", th: "อันดับ + อินเซนทีฟ" },
    usedFor: { en: "Frontline activation", th: "การกระตุ้นทีมหน้างาน" },
  },
  "12": {
    input: { en: "QR scans, redemptions, services", th: "การสแกน QR การใช้คูปอง บริการ" },
    source: { en: "QR system, POS", th: "ระบบ QR, POS" },
    output: { en: "Sell-out proof + ROI", th: "หลักฐานยอดขาย + ROI" },
    usedFor: { en: "Revenue recovery proof", th: "หลักฐานการกู้คืนรายได้" },
  },
  "13": {
    input: { en: "Rating, reason, free text", th: "คะแนน เหตุผล ข้อความอิสระ" },
    source: { en: "B2C customer (human)", th: "ลูกค้า B2C (คน)" },
    output: { en: "NPS + sentiment", th: "NPS + ความรู้สึก" },
    usedFor: { en: "Partner health signal", th: "สัญญาณสุขภาพพาร์ทเนอร์" },
  },
  "14": {
    input: { en: "Usage, condition, stock", th: "การใช้งาน สภาพ สต็อก" },
    source: { en: "Machine + technician", th: "เครื่อง + ช่าง" },
    output: { en: "Usage score + idle alert", th: "คะแนนการใช้งาน + แจ้งเตือนเครื่องว่าง" },
    usedFor: { en: "Maintenance + training", th: "การบำรุงรักษา + การอบรม" },
  },
  "15": {
    input: { en: "Cross-module signals", th: "สัญญาณข้ามโมดูล" },
    source: { en: "All modules", th: "ทุกโมดูล" },
    output: { en: "Risk flags + audit trail", th: "การแจ้งความเสี่ยง + ร่องรอยตรวจสอบ" },
    usedFor: { en: "Revenue leakage control", th: "ควบคุมการรั่วไหลของรายได้" },
  },
};

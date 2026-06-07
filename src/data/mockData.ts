// Central mock data for the SaleSyncs clickable demo.
// No backend / database — all values are static demo data.

export type PartnerStatus = "healthy" | "watch" | "dormant" | "growth";

export interface Partner {
  id: string;
  name: string;
  type: string;
  province: string;
  status: PartnerStatus;
  healthScore: number;
  lastReorderDays: number;
  opportunity: number; // THB / month
}

export const partners: Partner[] = [
  {
    id: "center-b",
    name: "Center B Auto Care",
    type: "Car care / service center",
    province: "Bangkok",
    status: "dormant",
    healthScore: 28,
    lastReorderDays: 45,
    opportunity: 15000,
  },
  {
    id: "center-a",
    name: "Center A Premium Wash",
    type: "Car care / service center",
    province: "Bangkok",
    status: "healthy",
    healthScore: 86,
    lastReorderDays: 6,
    opportunity: 4000,
  },
  {
    id: "center-c",
    name: "Center C Fast Service",
    type: "Service center",
    province: "Nonthaburi",
    status: "watch",
    healthScore: 54,
    lastReorderDays: 22,
    opportunity: 9000,
  },
  {
    id: "center-d",
    name: "Center D Dealer Group",
    type: "Dealer",
    province: "Chiang Mai",
    status: "growth",
    healthScore: 72,
    lastReorderDays: 11,
    opportunity: 12000,
  },
  {
    id: "center-e",
    name: "Center E Quick Lube",
    type: "Service center",
    province: "Rayong",
    status: "dormant",
    healthScore: 31,
    lastReorderDays: 38,
    opportunity: 11000,
  },
];

export const dashboardKpis = {
  partnerCenters: 428,
  activeCenters: 286,
  watchAtRisk: 68,
  dormantRisk: 74,
  recoveryOpportunity: "THB 2.4M",
  campaignUplift: "+18%",
  b2cRedemptions: 1248,
  fraudAlerts: 7,
};

export const revenueTrend = [
  { month: "Jan", revenue: 1.8, recovered: 0.2 },
  { month: "Feb", revenue: 1.9, recovered: 0.3 },
  { month: "Mar", revenue: 1.7, recovered: 0.25 },
  { month: "Apr", revenue: 2.0, recovered: 0.4 },
  { month: "May", revenue: 2.2, recovered: 0.6 },
  { month: "Jun", revenue: 2.5, recovered: 0.9 },
];

export const healthDistribution = [
  { name: "healthy", value: 286, color: "#22C55E" },
  { name: "watch", value: 68, color: "#F59E0B" },
  { name: "dormant", value: 74, color: "#EF4444" },
];

export const reorderGapTrend = [
  { month: "Jan", gap: 18 },
  { month: "Feb", gap: 21 },
  { month: "Mar", gap: 26 },
  { month: "Apr", gap: 31 },
  { month: "May", gap: 38 },
  { month: "Jun", gap: 45 },
];

export const topOpportunity = [
  { name: "Center B", value: 15000 },
  { name: "Center D", value: 12000 },
  { name: "Center E", value: 11000 },
  { name: "Center C", value: 9000 },
  { name: "Center F", value: 7000 },
];

// Center B reorder trend (6 months)
export const reorderTrend = [
  { month: "Jan", sets: 6 },
  { month: "Feb", sets: 5 },
  { month: "Mar", sets: 5 },
  { month: "Apr", sets: 3 },
  { month: "May", sets: 2 },
  { month: "Jun", sets: 0 },
];

export const erpOrders = [
  { date: "2026-01-12", sets: 6, amount: 18000, status: "paid" },
  { date: "2026-02-09", sets: 5, amount: 15000, status: "paid" },
  { date: "2026-03-15", sets: 5, amount: 15000, status: "paid" },
  { date: "2026-04-20", sets: 3, amount: 9000, status: "paid" },
  { date: "2026-05-02", sets: 2, amount: 6000, status: "paid" },
];

// AI health breakdown for Center B
export const healthBreakdown = [
  { key: "reorderFreq", value: 20 },
  { key: "serviceTrafficPotential", value: 82 },
  { key: "frontlineReadiness", value: 35 },
  { key: "campaignActivation", value: 10 },
  { key: "machineUsage", value: 40 },
];

export const recommendations = [
  { id: "a1", titleKey: "reco.a1", impact: 95, effort: 20, owner: "Sales Rep", due: "Today" },
  { id: "a2", titleKey: "reco.a2", impact: 88, effort: 25, owner: "Sales Rep", due: "Tomorrow" },
  { id: "a3", titleKey: "reco.a3", impact: 70, effort: 55, owner: "Trainer", due: "3 days" },
  { id: "a4", titleKey: "reco.a4", impact: 82, effort: 35, owner: "Marketing", due: "7 days" },
  { id: "a5", titleKey: "reco.a5", impact: 65, effort: 30, owner: "Technician", due: "5 days" },
];

export const staff = [
  { name: "Nok", role: "SA", services: 12, incentive: 1200, training: "trained", motivation: "champion" },
  { name: "Ball", role: "Technician", services: 8, incentive: 800, training: "trained", motivation: "watch" },
  { name: "M", role: "SA", services: 1, incentive: 0, training: "pending", motivation: "needsTraining" },
];

export const redemptions = [
  { customer: "K. Somsak", service: "Air Cleaning", date: "2026-06-02" },
  { customer: "K. Pim", service: "Air Cleaning", date: "2026-06-03" },
  { customer: "K. Arthit", service: "Injector Cleaning", date: "2026-06-04" },
  { customer: "K. Nan", service: "Air Cleaning", date: "2026-06-05" },
  { customer: "K. Boss", service: "Air Cleaning", date: "2026-06-06" },
];

export const selloutFunnel = [
  { key: "campaignSent", value: 1, label: "1 partner" },
  { key: "qrScans", value: 320 },
  { key: "couponsClaimed", value: 86 },
  { key: "servicesCompleted", value: 42 },
  { key: "repeatUsage", value: 9 },
];

export const equipmentWeekly = [
  { week: "W1", count: 8 },
  { week: "W2", count: 6 },
  { week: "W3", count: 3 },
  { week: "W4", count: 1 },
];

export const fraudAlerts = [
  { id: "f1", titleKey: "fraud.f1", evidenceKey: "fraud.f1e", actionKey: "fraud.f1a", level: "high", status: "open" },
  { id: "f2", titleKey: "fraud.f2", evidenceKey: "fraud.f2e", actionKey: "fraud.f2a", level: "high", status: "open" },
  { id: "f3", titleKey: "fraud.f3", evidenceKey: "fraud.f3e", actionKey: "fraud.f3a", level: "medium", status: "review" },
  { id: "f4", titleKey: "fraud.f4", evidenceKey: "fraud.f4e", actionKey: "fraud.f4a", level: "low", status: "review" },
];

export const competitorAlerts = [
  { id: "c1", titleKey: "competitor.c1", source: "Facebook Ads", date: "2026-06-07", severity: "high" },
  { id: "c2", titleKey: "competitor.c2", source: "Public Web", date: "2026-06-07", severity: "medium" },
  { id: "c3", titleKey: "competitor.c3", source: "YouTube", date: "2026-06-06", severity: "low" },
];

export const leads = [
  { id: "l1", name: "Premium Auto Spa Rama 9", location: "Bangkok", category: "Car care", rating: 4.7, potential: "High", score: 88, status: "new" },
  { id: "l2", name: "Speedy Car Care Chiang Mai", location: "Chiang Mai", category: "Service center", rating: 4.4, potential: "Medium", score: 72, status: "new" },
  { id: "l3", name: "Dealer Group North Bangkok", location: "Bangkok", category: "Dealer", rating: 4.2, potential: "High", score: 81, status: "contacted" },
];

export const reviews = [
  { type: "positive", text: "Service was fast and the car smells much cleaner now!", rating: 5 },
  { type: "neutral", text: "Good service but had to wait a bit longer than expected.", rating: 3 },
  { type: "complaint", text: "Staff didn't really explain what the service does.", rating: 2 },
];

export const integrationBadges = [
  "ERP",
  "POS",
  "Google Analytics",
  "LINE OA",
  "Google Maps",
  "Accounting",
  "Public Web Scraper",
];

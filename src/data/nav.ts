import {
  Home,
  LayoutDashboard,
  GitBranch,
  UserCircle,
  Activity,
  Sparkles,
  KanbanSquare,
  MapPin,
  ClipboardList,
  Megaphone,
  ShoppingBag,
  Puzzle,
  TrendingUp,
  Search,
  Calculator,
  Swords,
  Users,
  MessageSquareHeart,
  Wrench,
  ShieldAlert,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  key: string; // i18n key under nav.*
  href: string;
  icon: LucideIcon;
}

export const mainNav: NavItem[] = [
  { key: "home", href: "/", icon: Home },
  { key: "dashboard", href: "/dashboard", icon: LayoutDashboard },
  { key: "flow", href: "/flow", icon: GitBranch },
  { key: "partner360", href: "/partner360", icon: UserCircle },
  { key: "aiHealth", href: "/ai-health", icon: Activity },
  { key: "recommendations", href: "/recommendations", icon: Sparkles },
  { key: "actionBoard", href: "/action-board", icon: KanbanSquare },
  { key: "fieldCheckin", href: "/field-checkin", icon: MapPin },
  { key: "visitLog", href: "/visit-log", icon: ClipboardList },
  { key: "campaign", href: "/campaign", icon: Megaphone },
  { key: "sellout", href: "/sellout", icon: ShoppingBag },
  { key: "revenueRecovery", href: "/revenue-recovery", icon: TrendingUp },
];

export const addonNav: NavItem[] = [
  { key: "leadScraper", href: "/addons/lead-scraper", icon: Search },
  { key: "commission", href: "/addons/commission", icon: Calculator },
  { key: "competitor", href: "/addons/competitor", icon: Swords },
  { key: "frontline", href: "/addons/frontline", icon: Users },
  { key: "feedback", href: "/addons/feedback", icon: MessageSquareHeart },
  { key: "equipment", href: "/addons/equipment", icon: Wrench },
  { key: "fraud", href: "/addons/fraud", icon: ShieldAlert },
];

// Compact set for mobile bottom nav.
export const bottomNav: NavItem[] = [
  { key: "dashboard", href: "/dashboard", icon: LayoutDashboard },
  { key: "flow", href: "/flow", icon: GitBranch },
  { key: "partner360", href: "/partner360", icon: UserCircle },
  { key: "aiHealth", href: "/ai-health", icon: Activity },
  { key: "addons", href: "/addons", icon: Puzzle },
];

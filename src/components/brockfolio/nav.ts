import {
  Activity,
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  ClipboardList,
  DollarSign,
  Eye,
  FileText,
  Gift,
  Globe,
  Home,
  Newspaper,
  PiggyBank,
  Plus,
  Receipt,
  Scale,
  Settings,
  Share2,
  Shield,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Wallet,
  Zap,
  type LucideIcon,
} from "lucide-react";

// The Brockfolio menu (DashboardLayout's navGroups) and the page-title map the app's session tracker
// used (useSessionTracker PAGE_TITLES). App paths stay as they were ("/wealth"); bf() adds the
// /brockfolio prefix. Labels only, no portfolio data, so this file can ship to the browser.

export const BROCKFOLIO_BASE = "/brockfolio";

/** "/wealth" → "/brockfolio/wealth", "/" → "/brockfolio". */
export function bf(path: string): string {
  return path === "/" ? BROCKFOLIO_BASE : `${BROCKFOLIO_BASE}${path}`;
}

export type NavItem = { icon: LucideIcon; label: string; href: string; badge?: string };
export type NavGroup = { title: string; items: NavItem[] };

export const navGroups: NavGroup[] = [
  {
    title: "Overview",
    items: [
      { icon: Home, label: "Dashboard", href: "/dashboard" },
      { icon: Zap, label: "Command Center", href: "/command", badge: "3" },
      { icon: Target, label: "Optimization", href: "/optimization" },
    ],
  },
  {
    title: "Impact",
    items: [
      { icon: Sparkles, label: "Impact Dashboard", href: "/impact" },
      { icon: BarChart3, label: "Impact Measurement", href: "/impact-measurement" },
      { icon: PiggyBank, label: "Value Creation", href: "/value-impact" },
      { icon: Globe, label: "Social Impact", href: "/social-impact" },
    ],
  },
  {
    title: "Portfolio",
    items: [
      { icon: Users, label: "Companies", href: "/portfolio" },
      { icon: AlertTriangle, label: "Deadlines", href: "/deadlines", badge: "2" },
      { icon: CheckCircle2, label: "Compliance", href: "/compliance" },
      { icon: FileText, label: "Documents", href: "/documents" },
      { icon: Shield, label: "Risk Assessment", href: "/risk" },
    ],
  },
  {
    title: "Assets",
    items: [{ icon: Home, label: "Real Estate", href: "/real-estate" }],
  },
  {
    title: "Finance",
    items: [
      { icon: Wallet, label: "Wealth", href: "/wealth" },
      { icon: Receipt, label: "Tax Strategy", href: "/tax" },
      { icon: Gift, label: "DAF Management", href: "/daf" },
      { icon: BarChart3, label: "Analytics", href: "/analytics" },
      { icon: Activity, label: "Benchmarks", href: "/benchmarks" },
      { icon: ClipboardList, label: "Reports", href: "/reports" },
    ],
  },
  {
    title: "Intelligence",
    items: [
      { icon: TrendingUp, label: "Investment Life", href: "/investment-life" },
      { icon: Newspaper, label: "Press & Media", href: "/press" },
      { icon: Shield, label: "Reputation", href: "/reputation" },
      { icon: DollarSign, label: "Rep Economics", href: "/reputation-economics" },
      { icon: Scale, label: "Methodology", href: "/methodology" },
    ],
  },
  {
    title: "Settings",
    items: [
      { icon: Plus, label: "Add Data", href: "/add" },
      { icon: Share2, label: "Public View", href: "/public" },
      { icon: Eye, label: "Session Analytics", href: "/session-analytics" },
      { icon: Settings, label: "Settings", href: "/settings" },
    ],
  },
];

/** Pages only the owner may open (owner's decision, 2026-12-01); partners don't see them in the menu. */
export const OWNER_ONLY_PATHS = ["/add", "/session-analytics"];

/** The menu for a role: partners get every group minus the owner-only pages. */
export function navGroupsFor(role: "owner" | "partner"): NavGroup[] {
  if (role === "owner") return navGroups;
  return navGroups.map((g) => ({ ...g, items: g.items.filter((i) => !OWNER_ONLY_PATHS.includes(i.href)) }));
}

/** App path → readable page title, for Session Analytics. */
export const PAGE_TITLES: Record<string, string> = {
  "/": "Intro",
  "/dashboard": "Portfolio Overview",
  "/deadlines": "Deadlines",
  "/compliance": "Compliance",
  "/portfolio": "Portfolio Detail",
  "/impact": "Impact Dashboard",
  "/wealth": "Wealth Overview",
  "/value-impact": "Value Impact",
  "/social-impact": "Social Impact",
  "/public": "Public Dashboard",
  "/command": "Command Center",
  "/tax": "Tax Management",
  "/optimization": "Optimization",
  "/reputation": "Reputation",
  "/reputation-economics": "Reputation Economics",
  "/risk": "Risk Assessment",
  "/impact-measurement": "Impact Measurement",
  "/investment-life": "Investment Lifecycle",
  "/benchmarks": "Benchmarks",
  "/real-estate": "Real Estate",
  "/press": "Press & Media",
  "/methodology": "Methodology",
  "/add": "Data Entry",
  "/documents": "Documents",
  "/reports": "Reports",
  "/analytics": "Portfolio Analytics",
  "/settings": "Settings",
  "/daf": "DAF Management",
  "/session-analytics": "Session Analytics",
};

/** "/brockfolio/wealth" → "/wealth" (the app's own path). */
export function appPath(pathname: string): string {
  if (!pathname.startsWith(BROCKFOLIO_BASE)) return pathname;
  return pathname.slice(BROCKFOLIO_BASE.length) || "/";
}

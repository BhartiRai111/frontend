import { PATHS } from "./icons";

export const NAV = [
  { id: "dashboard", label: "Dashboard", path: PATHS.dashboard, route: "/dashboard" },
  { id: "purchase", label: "Purchase", path: PATHS.purchase, route: "/purchase" },
  { id: "sales", label: "Sales", path: PATHS.sales, route: "/sales" },
  { id: "account", label: "Account", path: PATHS.account, route: "/account" },
  { id: "master", label: "Master", path: PATHS.master, route: "/master" },
  { id: "utility", label: "Utility", path: PATHS.utility, route: "/utility" },
  { id: "settings", label: "Settings", path: PATHS.settings, route: "/settings" },
];

export const MODULES = [
  {
    emoji: "📦",
    name: "Purchase",
    desc: "Manage suppliers, purchase orders and stock entries.",
    color: "#E8F5E9",
    accent: "#2E7D32",
  },
  {
    emoji: "🛒",
    name: "Sales",
    desc: "Generate invoices and manage customer sales.",
    color: "#E3F2FD",
    accent: "#1565C0",
  },
  {
    emoji: "💰",
    name: "Account",
    desc: "Income, expenses and payment records.",
    color: "#FFF8E1",
    accent: "#F57F17",
  },
  {
    emoji: "📁",
    name: "Master",
    desc: "Products, Categories, Suppliers and Customers.",
    color: "#F3E5F5",
    accent: "#6A1B9A",
  },
  {
    emoji: "⚙️",
    name: "Utility",
    desc: "Backup, Reports, User Management and Settings.",
    color: "#FCE4EC",
    accent: "#880E4F",
  },
];

export const STAT_CARDS = [
  {
    label: "Today's Sales",
    value: "₹24,850",
    sub: "+12.5% vs yesterday",
    bg: "linear-gradient(135deg,#4CAF50,#2E7D32)",
    icon: PATHS.sales,
  },
  {
    label: "Purchase Amount",
    value: "₹18,200",
    sub: "+4.3% this week",
    bg: "linear-gradient(135deg,#42A5F5,#1565C0)",
    icon: PATHS.purchase,
  },
  {
    label: "Stock Items",
    value: "1,284",
    sub: "23 low stock alerts",
    bg: "linear-gradient(135deg,#FF7043,#BF360C)",
    icon: PATHS.master,
  },
  {
    label: "Customers",
    value: "3,641",
    sub: "+18 registered today",
    bg: "linear-gradient(135deg,#AB47BC,#6A1B9A)",
    icon: PATHS.user,
  },
  {
    label: "Revenue (Month)",
    value: "₹4,82,300",
    sub: "↑ 8.1% from last month",
    bg: "linear-gradient(135deg,#26C6DA,#00838F)",
    icon: PATHS.account,
  },
];

export const ACTIVITIES = [
  {
    date: "18 Jul 2026",
    activity: "New purchase order #PO-2847 created",
    user: "Admin",
    status: "Completed",
  },
  {
    date: "18 Jul 2026",
    activity: "Invoice #INV-1094 issued to Ravi Kumar",
    user: "Priya S.",
    status: "Pending",
  },
  {
    date: "18 Jul 2026",
    activity: '"Basmati Rice 5kg" restocked — 200 units added',
    user: "Admin",
    status: "Completed",
  },
  {
    date: "17 Jul 2026",
    activity: 'New customer "Sharma Enterprises" registered',
    user: "Neha R.",
    status: "Completed",
  },
  {
    date: "17 Jul 2026",
    activity: "Monthly backup completed successfully",
    user: "System",
    status: "Completed",
  },
  {
    date: "17 Jul 2026",
    activity: "Sales return #SR-0091 processed",
    user: "Priya S.",
    status: "Processing",
  },
  {
    date: "16 Jul 2026",
    activity: 'Category "Spices & Masala" updated',
    user: "Admin",
    status: "Completed",
  },
];

export const STATUS_STYLE: Record<string, { bg: string; color: string }> = {
  Completed: { bg: "#E8F5E9", color: "#2E7D32" },
  Pending: { bg: "#FFF8E1", color: "#F57F17" },
  Processing: { bg: "#E3F2FD", color: "#1565C0" },
};

export const QUICK_ACTIONS = [
  {
    label: "New Purchase",
    icon: PATHS.purchase,
    bg: "linear-gradient(135deg,#4CAF50,#2E7D32)",
    color: "white",
  },
  {
    label: "New Sale",
    icon: PATHS.sales,
    bg: "linear-gradient(135deg,#42A5F5,#1565C0)",
    color: "white",
  },
  {
    label: "Add Product",
    icon: PATHS.plus,
    bg: "linear-gradient(135deg,#FF7043,#BF360C)",
    color: "white",
  },
  {
    label: "View Reports",
    icon: PATHS.file,
    bg: "linear-gradient(135deg,#AB47BC,#6A1B9A)",
    color: "white",
  },
];

export const TODAY_GLANCE: [string, string, string][] = [
  ["Orders", "47", "#4CAF50"],
  ["Invoices", "23", "#1565C0"],
  ["Returns", "3", "#BF360C"],
];

import {
  Store,
  Users,
  ShoppingCart,
  BarChart2,
  Receipt,
  Gem,
  CalendarCheck,
  PackageSearch,
  Tag,
  DollarSign,
  ChartNoAxesCombined,
  MapPin,
  LayoutGrid,
  UserCog,
  History,
  Settings,
  Undo2,
  Award,
  ScanLine,
  FileText,
} from "lucide-react";

export const dataNavMain = [
  { title: "Commerce", url: "#", icon: Store }, // 🛍️ icon visual → Store sudah mewakili group
  { title: "Attendence", url: "#", icon: Users },
  { title: "Orders", url: "#", icon: ShoppingCart },
];
export const dataNavMarketPlace = [
  { title: "Reporting and Analytics", url: "/admin/dashboard", icon: BarChart2, permission: "dashboard:view" },
  { title: "Orders", url: "/admin/orders", isActive: true, icon: Receipt, permission: "order:view" },
  { title: "Product Orders", url: "/admin/product-orders", icon: ShoppingCart, permission: "order:view" },
  {
    title: "Attendence",
    url: "#",
    icon: Users,
    items: [
      { title: "Checked In", url: "/admin/attendance/checked-in", icon: ScanLine, permission: "session:view" },
    ],
  },
  { title: "Credit Packages", url: "/admin/credit-packages", icon: Gem, permission: "credit_package:view" },
  {
    title: "Class",
    url: "#",
    icon: CalendarCheck,
    // permission: "class:view",

    items: [
      { title: "Classes", url: "/admin/class", icon: CalendarCheck, permission: "class:view" },
      { title: "Sessions", url: "/admin/session", icon: CalendarCheck, permission: "session:view" },
      { title: "Instructor", url: "/admin/instructor", icon: Users, permission: "instructor:view" },
      { title: "Locations", url: "/admin/locations", icon: MapPin, permission: "locations:view" },
    ],
  },
  {
    title: "Inventory",
    url: "#",
    icon: PackageSearch,
    items: [
      { title: "Inventory Management", url: "/admin/inventory", icon: PackageSearch, permission: "inventory:view" },
      { title: "Product Management", url: "/admin/products", icon: PackageSearch, permission: "products:view" },
    ],
  },
  { title: "Discount Voucher", url: "/admin/discount-voucher", icon: Tag, permission: "voucher:view" },
  // { title: "Discounts", url: "#", icon: Tag },
  { title: "Members", url: "/admin/member", icon: Users, permission: "member:view" },
];

export const dataNavReport = [
  { title: "All Reports", url: "/admin/report", icon: LayoutGrid, permission: "reports" },
  { title: "Cash Flow", url: "/admin/report/cash-flow", icon: ChartNoAxesCombined, permission: "cash-flow:view" },
];

// Cards for the /admin/report hub — All Reports (cash-flow is independent menu, visible via sidebar for both roles).
export const reportHubCards = [
  { title: "Orders Report", url: "/admin/report/orders", icon: Receipt, permission: "reports" },
  { title: "Stock Report", url: "/admin/report/stock", icon: PackageSearch, permission: "reports" },
  { title: "Outstanding Credit", url: "/admin/report/outstanding-credit", icon: DollarSign, permission: "reports" },
  { title: "Refund Report", url: "/admin/report/refund-report", icon: Undo2, permission: "reports" },
  { title: "Sales Summary", url: "/admin/report/sales-summary", icon: ChartNoAxesCombined, permission: "reports" },
  { title: "Customer Loyalty", url: "/admin/report/customer-loyalty", icon: Award, permission: "reports" },
  { title: "Teacher Report", url: "/admin/report/teacher", icon: Users, permission: "reports" },
];
export const settingsNav = [
  { title: "Admin Management", url: "/admin/admins", icon: UserCog, permission: "admin:view" },
  { title: "Website Content", url: "/admin/content", icon: FileText, permission: "settings:view" },
  { title: "Refund Management", url: "/admin/refunds", icon: Undo2, permission: "refund:view" },
  { title: "Audit Logs", url: "/admin/audit-logs", icon: History, permission: "audit-log:view" },
  { title: "Settings", url: "/admin/settings", icon: Settings, permission: "settings:view" },
];


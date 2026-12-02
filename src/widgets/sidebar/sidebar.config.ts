import {
  Home,
  BookOpen,
  Code2,
  FileCheck2,
  CalendarPlus,
  Coins,
  Trophy,
  Library,
  CalendarDays,
  Settings,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface SidebarNavItem {
  labelKey: string;
  path: string;
  icon: LucideIcon;
}

export const SIDEBAR_NAV_ITEMS: SidebarNavItem[] = [
  { labelKey: "sidebar.home", path: "/dashboard", icon: Home },
  { labelKey: "sidebar.lessons", path: "/lessons", icon: BookOpen },
  { labelKey: "sidebar.practice", path: "/practice", icon: Code2 },
  { labelKey: "sidebar.grades", path: "/grades", icon: FileCheck2 },
  {
    labelKey: "sidebar.extraLessons",
    path: "/extra-lessons",
    icon: CalendarPlus,
  },
  { labelKey: "sidebar.coins", path: "/coins", icon: Coins },
  { labelKey: "sidebar.rating", path: "/rating", icon: Trophy },
  { labelKey: "sidebar.library", path: "/library", icon: Library },
  { labelKey: "sidebar.events", path: "/events", icon: CalendarDays },
  { labelKey: "sidebar.settings", path: "/settings", icon: Settings },
];

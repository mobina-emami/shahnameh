export type NavItem = {
  label: string;
  href: string;
  /** false = the page is not built yet; shown as «به‌زودی», never as a working link. */
  ready: boolean;
  external?: boolean;
};

export const NAV: NavItem[] = [
  { label: "متن شاهنامه", href: "/shahnameh", ready: true },
  { label: "پهلوانان", href: "/characters", ready: true },
  { label: "تبارنامه", href: "/family", ready: true },
  { label: "داستان‌ها", href: "/stories", ready: false },
  { label: "جهان اسطوره", href: "/world", ready: false },
  { label: "گنجینه", href: "/treasures", ready: false },
  { label: "گفتارها", href: "/#audio", ready: true },
  { label: "جستجوی معنایی", href: "/search", ready: true },
];

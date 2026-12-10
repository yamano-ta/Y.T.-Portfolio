export interface NavItem {
  path: string;
  label: string;
}

// ナビゲーションメニュー配列
export const NAV_ITEMS: NavItem[] = [
  { path: "/home#profile", label: "Profile" },
  { path: "/home#skills", label: "Skills" },
  { path: "/home#works", label: "Works" },
  { path: "/home#contact", label: "Contact" },
];
export const scrollWithOffset = (el: HTMLElement) => {
  const windowWidth = window.innerWidth;

  // ヘッダー高さ指定
  const headerHeight = windowWidth >= 1024 ? 95 : 78;

  const elementPosition = el.getBoundingClientRect().top + window.scrollY;
  const offsetPosition = elementPosition - headerHeight;

  window.scrollTo({
    top: offsetPosition,
    behavior: "smooth",
  });
};

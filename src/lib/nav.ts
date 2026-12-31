export const NAV = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Catalogue" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export function navActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href === "/products") return pathname.startsWith("/products") || pathname.startsWith("/categories");
  return pathname === href || pathname.startsWith(`${href}/`);
}

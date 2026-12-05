export const NAV = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Visit" },
] as const;

export function navActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href === "/products") return pathname.startsWith("/products") || pathname.startsWith("/categories");
  return pathname === href || pathname.startsWith(`${href}/`);
}

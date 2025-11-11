"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Support", path: "/support" },
    { name: "Store", path: "/store" },
    { name: "About", path: "/about" },
  ];

  return (
    <nav className="nav">
      {navItems.map((item) => (
        <Link
          key={item.path}
          href={item.path}
          className={pathname === item.path ? "active" : ""}
        >
          {item.name}
        </Link>
      ))}
    </nav>
  );
}

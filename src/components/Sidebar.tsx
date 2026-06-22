"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  {
  name: "Settings",
  href: "/settings",
},
  {
    name: "Dashboard",
    href: "/dashboard",
  },
  {
    name: "Digital Twin",
    href: "/twin",
  },
  {
    name: "Future Simulator",
    href: "/future",
  },
  {
    name: "Boardroom",
    href: "/boardroom",
  },
  {
    name: "Autopilot",
    href: "/autopilot",
  },
  {
    name: "Automations",
    href: "/automations",
  },
  {
  name: "History",
  href: "/history",
},
  
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-72 h-screen bg-zinc-950 border-r border-zinc-800 p-6 fixed left-0 top-0">

      <h1 className="text-2xl font-bold mb-10">
        LifeOS AI
      </h1>

      <div className="space-y-3">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`block p-3 rounded-xl transition ${
              pathname === link.href
                ? "bg-blue-500 text-white"
                : "hover:bg-zinc-900"
            }`}
          >
            {link.name}
          </Link>
        ))}
      </div>
    </aside>
  );
}
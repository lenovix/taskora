import { Home, FolderKanban, Settings, Users } from "lucide-react";
import Link from "next/link";
import clsx from "clsx";

interface SidebarProps {
  active?: string;
}

export function Sidebar({ active }: SidebarProps) {
  const menu = [
    { name: "Dashboard", icon: Home, href: "/" },
    { name: "Projects", icon: FolderKanban, href: "/projects" },
    { name: "Team", icon: Users, href: "/team" },
    { name: "Settings", icon: Settings, href: "/settings" },
  ];

  return (
    <aside className="h-screen w-64 bg-white border-r border-gray-200 flex flex-col fixed left-0 top-0">
      {/* Logo Section */}
      <div className="p-6 border-b border-gray-100">
        <h1 className="text-2xl font-bold text-blue-600 tracking-tight">
          Taskora
        </h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {menu.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={clsx(
                "flex items-center gap-3 px-4 py-2 rounded-lg transition-all duration-200",
                active === item.name
                  ? "bg-blue-50 text-blue-600 font-semibold shadow-sm"
                  : "text-gray-700 hover:bg-gray-100 hover:text-blue-600"
              )}
            >
              <Icon
                className={clsx(
                  "w-5 h-5",
                  active === item.name ? "text-blue-600" : "text-gray-500"
                )}
              />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 text-sm text-gray-500 border-t border-gray-100">
        © 2025 Taskora
      </div>
    </aside>
  );
}

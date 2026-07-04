import Link from "next/link";
import { ReactNode } from "react";

interface NavItemProps {
  icon: ReactNode;
  label: string;
  isActive: boolean;
  href: string;
  isCollapsed?: boolean;
}

export default function NavItem({ icon, label, isActive, href, isCollapsed }: NavItemProps) {
  return (
    <Link
      href={href}
      title={isCollapsed ? label : undefined}
      className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-3 py-2 rounded-md text-[13px] transition-colors ${
        isActive
          ? "bg-panel-raised text-text font-medium"
          : "text-text-dim hover:bg-panel-raised hover:text-text"
      }`}
    >
      <div className={isActive ? "text-accent shrink-0" : "text-text-faint shrink-0"}>{icon}</div>
      {!isCollapsed && <span className="whitespace-nowrap overflow-hidden">{label}</span>}
    </Link>
  );
}

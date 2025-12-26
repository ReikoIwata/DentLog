"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

export default function BottomNav() {
  const pathname = usePathname();

  const navItems = [
    { label: "ホーム", href: "/protected", icon: "/tooth_icon.png" },
    { label: "カレンダー", href: "/protected/reservations/calendar", icon: "/calendar_icon.png" },
    { label: "記録", href: "/protected/documents", icon: "/camera_icon.png" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-300 flex justify-around items-center h-20 pb-4 ">
      {navItems.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link 
            key={item.href} 
            href={item.href} 
            className="flex flex-col items-center justify-center space-y-1 w-full"
          >
            <div className={`relative w-7 h-7 transition-all ${isActive ? "opacity-100 scale-110" : "opacity-40"}`}>
              <Image
                src={item.icon}
                alt={item.label}
                fill
                className="object-contain"
              />
            </div>
            <span className={`text-[10px] font-bold transition-colors ${isActive ? "text-[#66C2B2]" : "text-gray-400"}`}>
              {item.label}
            </span>
            
            {/* アクティブな時に下にインジケーターをつける*/}
            {isActive && (
              <div className="absolute bottom-2 w-1 h-1 bg-[#66C2B2] rounded-full" />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
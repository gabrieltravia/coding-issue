"use client";

import { Sidebar, SidebarItem, SidebarItemGroup } from "flowbite-react";
import { HiOutlineHome, HiOutlineBolt, HiOutlineTrophy } from "react-icons/hi2";

const customSidebarTheme = {
  root: {
    base: "h-full",

    inner: "h-full py-6 px-4 !bg-[#121214]",
  },
  item: {
    base: "flex items-center justify-center rounded-lg p-2.5 text-sm font-medium transition-all duration-200 hover:bg-[#1e1e20] group mb-1",
    content: {
      base: "px-3 flex-1 whitespace-nowrap text-[#94a3b8] group-hover:text-white",
    },
    icon: {
      base: "h-5 w-5 flex-shrink-0 text-[#94a3b8] transition-colors duration-200 group-hover:text-white",
    },
  },
};

export function MySidebar() {
  return (
    <Sidebar theme={customSidebarTheme} aria-label="Navigation">
      <div className="mb-8 px-3">
        <span className="text-[10px] font-bold tracking-[0.2em] text-[#64748b] uppercase">
          meow
        </span>
      </div>
      <SidebarItemGroup className="space-y-2 border-t-0">
        <SidebarItem href="/" icon={HiOutlineHome}>
          Home
        </SidebarItem>

        <SidebarItem href="/challenges" icon={HiOutlineBolt}>
          Challenges
        </SidebarItem>

        <SidebarItem href="/scoreboard" icon={HiOutlineTrophy}>
          Scoreboard
        </SidebarItem>
      </SidebarItemGroup>
    </Sidebar>
  );
}

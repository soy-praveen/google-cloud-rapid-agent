import type { ReactNode } from "react";
import type { UserProfile } from "@/types/dashboard";
import type { AppSection } from "@/types/navigation";
import { MobileNav } from "@/components/layout/MobileNav";
import { Sidebar } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";

type AppShellProps = {
  user: UserProfile;
  activeSection: AppSection;
  onNavigate: (section: AppSection) => void;
  children: ReactNode;
};

export function AppShell({
  user,
  activeSection,
  onNavigate,
  children,
}: AppShellProps) {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Sidebar
        activeSection={activeSection}
        onNavigate={onNavigate}
        user={user}
      />
      <TopBar user={user} />
      <main className="min-h-screen bg-paper bg-paper-dots [background-size:22px_22px] pb-28 pt-7 lg:ml-80 lg:pt-[118px]">
        {children}
      </main>
      <MobileNav activeSection={activeSection} onNavigate={onNavigate} />
    </div>
  );
}

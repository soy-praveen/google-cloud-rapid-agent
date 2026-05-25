import { useEffect, useState } from "react";
import { DashboardPage } from "@/features/dashboard/DashboardPage";
import { InterviewPage } from "@/features/interviews/InterviewPage";
import { PlaceholderPage } from "@/features/placeholder/PlaceholderPage";
import { SkillTreePage } from "@/features/skill-tree/SkillTreePage";
import type { AppSection } from "@/types/navigation";

const appSections: AppSection[] = [
  "dashboard",
  "skill-tree",
  "mentor",
  "interviews",
  "badges",
];

function getSectionFromHash(): AppSection {
  const hash = window.location.hash.replace("#", "");
  return appSections.includes(hash as AppSection)
    ? (hash as AppSection)
    : "dashboard";
}

export function App() {
  const [activeSection, setActiveSection] = useState<AppSection>(() =>
    getSectionFromHash(),
  );

  useEffect(() => {
    const handleHashChange = () => {
      setActiveSection(getSectionFromHash());
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const navigate = (section: AppSection) => {
    setActiveSection(section);
    window.history.replaceState(null, "", `#${section}`);
  };

  if (activeSection === "skill-tree") {
    return <SkillTreePage onNavigate={navigate} />;
  }

  if (activeSection === "interviews") {
    return <InterviewPage onNavigate={navigate} />;
  }

  if (activeSection === "mentor" || activeSection === "badges") {
    return (
      <PlaceholderPage
        onNavigate={navigate}
        section={activeSection}
      />
    );
  }

  return <DashboardPage onNavigate={navigate} />;
}

import { HeroSectionV2 } from "@/components/sections/HeroSectionV2";
import { AboutSection } from "@/components/sections/about";
import { EveniteSection } from "@/components/sections/evenite";
import { SkillsSection } from "@/components/sections/skills";
import { ProjectsSection } from "@/components/sections/projects";
import { EducationSection } from "@/components/sections/education";
import { GithubSection } from "@/components/sections/github";
import { ContactSection } from "@/components/sections/contact";
import { Home, User, Code2, FolderGit2, GraduationCap, Mail, Layers } from "lucide-react";
import { GithubIcon } from "@/components/ui/icons";

export default function Portfolio() {
  const navItems = [
    { name: "Home", link: "#home", icon: <Home className="w-4 h-4" /> },
    { name: "About", link: "#about", icon: <User className="w-4 h-4" /> },
    { name: "Evenite", link: "#evenite", icon: <Layers className="w-4 h-4" /> },
    { name: "Skills", link: "#skills", icon: <Code2 className="w-4 h-4" /> },
    { name: "Projects", link: "#projects", icon: <FolderGit2 className="w-4 h-4" /> },
    { name: "Education", link: "#education", icon: <GraduationCap className="w-4 h-4" /> },
    { name: "GitHub", link: "#github", icon: <GithubIcon className="w-4 h-4" /> },
    { name: "Contact", link: "#contact", icon: <Mail className="w-4 h-4" /> },
  ];

  return (
    <main className="relative bg-[#050505] w-full flex justify-center flex-col overflow-hidden">
      <HeroSectionV2 />
      <AboutSection />
      <EveniteSection />
      <SkillsSection />
      <ProjectsSection />
      <EducationSection />
      <GithubSection />
      <ContactSection />
    </main>
  );
}

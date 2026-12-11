import { useEffect, useState } from 'react';
import { App as AntApp, ConfigProvider, theme } from 'antd';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import EducationSection from './components/EducationSection';
import ExperienceSection from './components/ExperienceSection';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import ProjectDrawer from './components/ProjectDrawer';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import { getAntTheme } from './theme/antTheme';

function PortfolioShell({ isDark, onToggleTheme }) {
  const { token } = theme.useToken();
  const [activeProject, setActiveProject] = useState(null);
  const [selectedSkill, setSelectedSkill] = useState(null);

  const handleToggleSkill = (skill) => {
    setSelectedSkill((prev) => (prev?.name === skill.name ? null : skill));
  };

  return (
    <div
      id="top"
      className="relative min-h-screen overflow-x-clip"
      style={{
        backgroundColor: token.colorBgBase,
        color: token.colorText,
        fontFamily: token.fontFamily,
      }}
    >
      {/* Subtle Radial Top-Light Wash Behind Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px]"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse 80% 55% at 50% -12%, rgba(99, 102, 241, 0.14), rgba(99, 102, 241, 0.03) 52%, transparent 78%)'
            : 'radial-gradient(ellipse 80% 55% at 50% -12%, rgba(79, 70, 229, 0.08), rgba(79, 70, 229, 0.02) 52%, transparent 78%)',
        }}
      />

      <Navbar isDark={isDark} onToggleTheme={onToggleTheme} />

      <main className="relative">
        <HeroSection isDark={isDark} />
        <AboutSection isDark={isDark} />
        <SkillsSection
          isDark={isDark}
          selectedSkill={selectedSkill}
          onSelectSkill={handleToggleSkill}
          onClearSkill={() => setSelectedSkill(null)}
        />
        <ExperienceSection isDark={isDark} />
        <ProjectsSection
          onSelectProject={setActiveProject}
          isDark={isDark}
          selectedSkill={selectedSkill}
          onClearSkill={() => setSelectedSkill(null)}
        />
        <EducationSection isDark={isDark} />
        <ContactSection isDark={isDark} />
      </main>

      <ProjectDrawer
        project={activeProject}
        open={Boolean(activeProject)}
        onClose={() => setActiveProject(null)}
        isDark={isDark}
      />
    </div>
  );
}

export default function App() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  return (
    <ConfigProvider theme={getAntTheme(isDark)}>
      <AntApp>
        <PortfolioShell
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
        />
      </AntApp>
    </ConfigProvider>
  );
}

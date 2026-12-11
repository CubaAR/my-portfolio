import { useEffect, useState } from 'react';
import { MenuOutlined, MoonOutlined, SunOutlined } from '@ant-design/icons';
import { Button, Drawer, theme } from 'antd';
import { profile } from '../data/profile';

const navLinks = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export default function Navbar({ isDark, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('about');
  const [scrollProgress, setScrollProgress] = useState(0);
  const { token } = theme.useToken();

  useEffect(() => {
    const sectionElements = navLinks
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (sectionElements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -60% 0px',
        threshold: [0, 0.2, 0.5],
      }
    );

    sectionElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let rafId = null;

    const updateProgress = () => {
      rafId = null;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      const ratio = Math.min(1, Math.max(0, window.scrollY / docHeight));
      setScrollProgress(ratio);

      if (window.scrollY < 100) {
        setActiveId('about');
      } else if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
        setActiveId('contact');
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const closeDrawer = () => setMobileOpen(false);

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-150 ${
        isDark
          ? 'border-[#1f2937] bg-[#0a0d14]/85'
          : 'border-[#e5e7eb] bg-[#fafafa]/85'
      }`}
    >
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-5 sm:px-8">
        {/* Clean Monospace Wordmark */}
        <a
          href="#top"
          className="inline-flex items-center font-mono text-sm font-semibold tracking-tight no-underline transition-opacity duration-150 hover:opacity-75"
          style={{ color: token.colorText }}
        >
          <span style={{ color: token.colorPrimary }}>&lt;</span>
          <span>{profile.brandHandle}</span>
          <span style={{ color: token.colorPrimary }}>&nbsp;/&gt;</span>
        </a>

        {/* Desktop Navigation with Scroll-Spy */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
          {navLinks.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 text-sm font-medium no-underline transition-colors duration-150"
                style={{
                  color: isActive ? token.colorPrimary : token.colorTextSecondary,
                }}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full transition-transform duration-150 ${
                    isDark ? 'bg-indigo-400' : 'bg-indigo-600'
                  } ${isActive ? 'scale-x-100' : 'scale-x-0'}`}
                />
              </a>
            );
          })}

          <Button
            type="text"
            onClick={onToggleTheme}
            aria-label="Toggle dark or light theme"
            icon={
              isDark ? (
                <SunOutlined style={{ fontSize: 15 }} />
              ) : (
                <MoonOutlined style={{ fontSize: 15 }} />
              )
            }
            className="!flex !h-8 !w-8 !items-center !justify-center !rounded-lg !p-0"
            style={{
              color: token.colorTextSecondary,
              border: `1px solid ${token.colorBorderSecondary}`,
              backgroundColor: token.colorBgContainer,
            }}
          />
        </nav>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <Button
            type="text"
            onClick={onToggleTheme}
            aria-label="Toggle dark or light theme"
            icon={
              isDark ? (
                <SunOutlined style={{ fontSize: 15 }} />
              ) : (
                <MoonOutlined style={{ fontSize: 15 }} />
              )
            }
            className="!flex !h-8 !w-8 !items-center !justify-center !rounded-lg !p-0"
            style={{
              color: token.colorTextSecondary,
              border: `1px solid ${token.colorBorderSecondary}`,
              backgroundColor: token.colorBgContainer,
            }}
          />
          <Button
            type="text"
            icon={<MenuOutlined style={{ fontSize: 16 }} />}
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className="!flex !h-8 !w-8 !items-center !justify-center !rounded-lg !p-0"
            style={{
              color: token.colorText,
              border: `1px solid ${token.colorBorderSecondary}`,
              backgroundColor: token.colorBgContainer,
            }}
          />
        </div>
      </div>

      {/* Hairline Scroll Progress Indicator */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] overflow-hidden"
      >
        <div
          className={`h-full w-full origin-left ${
            isDark ? 'bg-indigo-400' : 'bg-indigo-600'
          }`}
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Mobile Navigation Drawer */}
      <Drawer
        placement="right"
        size={260}
        open={mobileOpen}
        onClose={closeDrawer}
        title={
          <span className="font-mono text-sm font-semibold tracking-tight">
            <span style={{ color: token.colorPrimary }}>&lt;</span>
            <span>{profile.brandHandle}</span>
            <span style={{ color: token.colorPrimary }}>&nbsp;/&gt;</span>
          </span>
        }
      >
        <div className="flex flex-col gap-1">
          {navLinks.map((item) => {
            const isActive = activeId === item.id;
            return (
              <Button
                key={item.href}
                type="text"
                size="middle"
                block
                href={item.href}
                onClick={closeDrawer}
                className="!h-10 !justify-start !rounded-lg !text-sm !font-medium"
                style={{
                  color: isActive ? token.colorPrimary : token.colorText,
                  backgroundColor: isActive
                    ? isDark
                      ? 'rgba(99, 102, 241, 0.12)'
                      : 'rgba(79, 70, 229, 0.08)'
                    : 'transparent',
                }}
              >
                {item.label}
              </Button>
            );
          })}
        </div>
      </Drawer>
    </header>
  );
}

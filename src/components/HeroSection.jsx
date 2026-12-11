import { ArrowRightOutlined, FileTextOutlined } from '@ant-design/icons';
import { Button, theme } from 'antd';
import { profile } from '../data/profile';
import SocialButtons from './SocialButtons';

export default function HeroSection({ isDark }) {
  const { token } = theme.useToken();

  return (
    <section className="mx-auto max-w-5xl px-5 py-20 sm:px-8 md:py-24">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left Column: Editorial Intro & Compact Action Row */}
        <div className="space-y-6 lg:col-span-7">
          <div className="space-y-3">
            <p
              className={`m-0 font-mono text-xs font-semibold uppercase tracking-widest ${
                isDark ? 'text-indigo-400' : 'text-indigo-600'
              }`}
            >
              {profile.eyebrow}
            </p>

            <h1
              className="m-0 text-4xl font-bold tracking-tight leading-[1.12] sm:text-5xl"
              style={{ color: token.colorText }}
            >
              {profile.headline}
            </h1>
          </div>

          <p
            className={`m-0 max-w-2xl text-base leading-relaxed sm:text-lg ${
              isDark ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            {profile.bio}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button
              type="primary"
              href="#projects"
              icon={<ArrowRightOutlined />}
              iconPlacement="end"
              className="!h-9 !px-4 !text-sm !font-medium"
            >
              Explore Work
            </Button>

            <Button
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              icon={<FileTextOutlined />}
              className="!h-9 !px-4 !text-sm !font-medium"
              style={{
                backgroundColor: token.colorBgContainer,
                borderColor: token.colorBorderSecondary,
                color: token.colorText,
              }}
            >
              Resume
            </Button>

            <span
              aria-hidden="true"
              className={`mx-1 hidden h-5 w-px sm:inline-block ${
                isDark ? 'bg-[#1f2937]' : 'bg-[#e5e7eb]'
              }`}
            />

            <SocialButtons isDark={isDark} />
          </div>
        </div>

        {/* Right Column: Quick Context Rail */}
        <div className="lg:col-span-5">
          <aside
            aria-label="Quick context"
            className="rounded-xl border p-6"
            style={{
              backgroundColor: token.colorBgContainer,
              borderColor: token.colorBorderSecondary,
            }}
          >
            <div
              className={`mb-4 flex items-center justify-between border-b pb-3 ${
                isDark ? 'border-[#1f2937]' : 'border-[#e5e7eb]'
              }`}
            >
              <span
                className="text-sm font-semibold tracking-tight"
                style={{ color: token.colorText }}
              >
                {profile.fullName}
              </span>
              <span
                className={`font-mono text-[11px] uppercase tracking-widest ${
                  isDark ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                Context
              </span>
            </div>

            <dl
              className={`m-0 divide-y ${
                isDark ? 'divide-[#1f2937]' : 'divide-[#e5e7eb]'
              }`}
            >
              {profile.heroSummary.map((item) => (
                <div key={item.label} className="py-3.5 first:pt-0 last:pb-0">
                  <dt
                    className={`font-mono text-[11px] uppercase tracking-wider ${
                      isDark ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    {item.label}
                  </dt>
                  <dd
                    className="m-0 mt-1 text-sm font-medium"
                    style={{ color: token.colorText }}
                  >
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}

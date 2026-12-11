import { theme } from 'antd';
import { profile } from '../data/profile';

export default function AboutSection({ isDark }) {
  const { token } = theme.useToken();

  return (
    <section
      id="about"
      className={`scroll-mt-16 border-t py-16 md:py-20 ${
        isDark ? 'border-[#1f2937]' : 'border-[#e5e7eb]'
      }`}
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="mb-8 space-y-2">
          <p
            className={`m-0 font-mono text-xs font-semibold uppercase tracking-widest ${
              isDark ? 'text-indigo-400' : 'text-indigo-600'
            }`}
          >
            About
          </p>
          <h2
            className="m-0 text-2xl font-bold tracking-tight sm:text-3xl"
            style={{ color: token.colorText }}
          >
            Modular UI architecture &amp; production craft
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-4 lg:col-span-7">
            {profile.about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={`m-0 text-sm leading-relaxed sm:text-base ${
                  isDark ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="space-y-3 lg:col-span-5">
            {profile.about.snapshots.map((item) => (
              <div
                key={item.id}
                className="flex items-start justify-between gap-4 rounded-xl border p-4 transition-colors duration-150 hover:border-indigo-500/40"
                style={{
                  backgroundColor: token.colorBgContainer,
                  borderColor: token.colorBorderSecondary,
                }}
              >
                <div className="min-w-0">
                  <div
                    className="text-sm font-semibold"
                    style={{ color: token.colorText }}
                  >
                    {item.title}
                  </div>
                  <div
                    className={`mt-0.5 text-xs ${
                      isDark ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    {item.subtitle}
                  </div>
                </div>
                <span
                  className={`shrink-0 rounded-md px-2 py-0.5 font-mono text-[11px] font-medium ${
                    isDark
                      ? 'bg-indigo-500/12 text-indigo-300'
                      : 'bg-indigo-50 text-indigo-700'
                  }`}
                >
                  {item.metric}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

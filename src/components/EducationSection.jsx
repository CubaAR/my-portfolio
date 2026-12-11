import { theme } from 'antd';
import { profile } from '../data/profile';

export default function EducationSection({ isDark }) {
  const { token } = theme.useToken();

  return (
    <section
      id="education"
      className={`scroll-mt-16 border-t py-16 md:py-20 ${
        isDark ? 'border-[#1f2937]' : 'border-[#e5e7eb]'
      }`}
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="mb-10 space-y-2">
          <p
            className={`m-0 font-mono text-xs font-semibold uppercase tracking-widest ${
              isDark ? 'text-indigo-400' : 'text-indigo-600'
            }`}
          >
            Education
          </p>
          <h2
            className="m-0 text-2xl font-bold tracking-tight sm:text-3xl"
            style={{ color: token.colorText }}
          >
            Academic Background
          </h2>
        </div>

        {/* 2-Column Scannable Timeline */}
        <div
          className={`divide-y ${
            isDark ? 'divide-[#1f2937]' : 'divide-[#e5e7eb]'
          }`}
        >
          {profile.education.map((edu) => (
            <div key={edu.id} className="py-2 first:pt-0 last:pb-0">
              <div
                className={`-mx-4 grid grid-cols-1 gap-2 rounded-xl p-4 transition-colors md:grid-cols-12 md:items-baseline md:gap-8 ${
                  isDark ? 'hover:bg-slate-800/40' : 'hover:bg-slate-100/60'
                }`}
              >
                {/* Left Column: Monospace Date Range */}
                <div className="md:col-span-3">
                  <span
                    className={`font-mono text-xs font-medium tracking-wide ${
                      isDark ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    {edu.period}
                  </span>
                </div>

                {/* Right Column: Credential & Institution */}
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline md:col-span-9">
                  <div>
                    <h3
                      className="m-0 text-base font-semibold tracking-tight"
                      style={{ color: token.colorText }}
                    >
                      {edu.credential}
                    </h3>
                    <p
                      className={`mt-1 mb-0 text-sm ${
                        isDark ? 'text-slate-400' : 'text-slate-600'
                      }`}
                    >
                      {edu.institution}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 text-xs ${
                      isDark ? 'text-slate-500' : 'text-slate-400'
                    }`}
                  >
                    {edu.location}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

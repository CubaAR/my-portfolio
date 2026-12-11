import { theme } from 'antd';
import { experienceRole } from '../data/experience';

export default function ExperienceSection({ isDark }) {
  const { token } = theme.useToken();

  return (
    <section
      id="experience"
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
            Experience
          </p>
          <h2
            className="m-0 text-2xl font-bold tracking-tight sm:text-3xl"
            style={{ color: token.colorText }}
          >
            Work History &amp; Production Delivery
          </h2>
        </div>

        {/* 2-Column Scannable Timeline Row */}
        <div
          className={`-mx-4 rounded-xl p-4 transition-colors ${
            isDark ? 'hover:bg-slate-800/40' : 'hover:bg-slate-100/60'
          }`}
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-8">
            {/* Left Column: Monospace Date Range */}
            <div className="md:col-span-3 md:pt-1">
              <div
                className={`font-mono text-xs font-medium tracking-wide ${
                  isDark ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                {experienceRole.period}
              </div>
              <div
                className={`mt-1 text-xs ${
                  isDark ? 'text-slate-500' : 'text-slate-400'
                }`}
              >
                {experienceRole.location}
              </div>
            </div>

            {/* Right Column: Role, Organization & Production Systems */}
            <div className="space-y-6 md:col-span-9">
              <div>
                <h3
                  className="m-0 text-lg font-bold tracking-tight sm:text-xl"
                  style={{ color: token.colorText }}
                >
                  {experienceRole.role}
                </h3>
                <p
                  className={`mt-1 mb-0 text-sm font-medium ${
                    isDark ? 'text-indigo-400' : 'text-indigo-600'
                  }`}
                >
                  {experienceRole.company}
                </p>
                <p
                  className={`mt-3 mb-0 text-sm leading-relaxed ${
                    isDark ? 'text-slate-400' : 'text-slate-600'
                  }`}
                >
                  {experienceRole.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                {experienceRole.projects.map((proj) => (
                  <article
                    key={proj.id}
                    className={`flex flex-col justify-between gap-5 rounded-xl border p-5 transition-colors duration-150 hover:border-indigo-500/40 ${
                      isDark
                        ? 'border-[#1f2937] bg-[#111622]'
                        : 'border-[#e5e7eb] bg-white'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium ${
                            isDark
                              ? 'border-slate-800 bg-slate-900/70 text-slate-300'
                              : 'border-slate-200 bg-slate-50 text-slate-700'
                          }`}
                        >
                          {proj.badge}
                        </span>
                        <span
                          className={`font-mono text-[11px] ${
                            isDark ? 'text-slate-400' : 'text-slate-500'
                          }`}
                        >
                          {proj.scope}
                        </span>
                      </div>

                      <h4
                        className="m-0 text-base font-bold tracking-tight"
                        style={{ color: token.colorText }}
                      >
                        {proj.name}
                      </h4>

                      <ul className="m-0 list-none space-y-2 p-0">
                        {proj.highlights.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-xs sm:text-sm"
                          >
                            <span
                              aria-hidden="true"
                              className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                                isDark ? 'bg-indigo-400' : 'bg-indigo-600'
                              }`}
                            />
                            <span
                              className={`leading-relaxed ${
                                isDark ? 'text-slate-400' : 'text-slate-600'
                              }`}
                            >
                              {item.text ? (
                                item.text
                              ) : (
                                <>
                                  {item.prefix}
                                  <strong
                                    className="font-semibold"
                                    style={{ color: token.colorText }}
                                  >
                                    {item.emphasis}
                                  </strong>
                                  {item.suffix}
                                </>
                              )}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div
                      className={`flex flex-wrap gap-1.5 border-t pt-3.5 ${
                        isDark ? 'border-[#1f2937]' : 'border-[#e5e7eb]'
                      }`}
                    >
                      {proj.stack.map((tech) => (
                        <span
                          key={tech}
                          className={`rounded-md border px-2 py-0.5 font-mono text-[11px] ${
                            isDark
                              ? 'border-slate-800 bg-slate-900/70 text-slate-300'
                              : 'border-slate-200 bg-slate-50 text-slate-700'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

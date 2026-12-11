import { CloseOutlined } from '@ant-design/icons';
import { Button, Tooltip, theme } from 'antd';
import { engineeringHighlights, skillGroups } from '../data/skills';

export default function SkillsSection({
  isDark,
  selectedSkill,
  onSelectSkill,
  onClearSkill,
}) {
  const { token } = theme.useToken();

  return (
    <section
      id="skills"
      className={`scroll-mt-16 border-t py-16 md:py-20 ${
        isDark ? 'border-[#1f2937]' : 'border-[#e5e7eb]'
      }`}
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p
              className={`m-0 font-mono text-xs font-semibold uppercase tracking-widest ${
                isDark ? 'text-indigo-400' : 'text-indigo-600'
              }`}
            >
              Skills
            </p>
            <h2
              className="m-0 text-2xl font-bold tracking-tight sm:text-3xl"
              style={{ color: token.colorText }}
            >
              Technical Stack &amp; Capabilities
            </h2>
            <p
              className={`m-0 max-w-xl text-sm ${
                isDark ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              Select any skill to filter matching projects below.
            </p>
          </div>

          {selectedSkill && (
            <Button
              size="small"
              icon={<CloseOutlined />}
              onClick={onClearSkill}
              style={{
                backgroundColor: token.colorBgContainer,
                borderColor: token.colorBorderSecondary,
                color: token.colorText,
              }}
            >
              Filter: {selectedSkill.name}
            </Button>
          )}
        </div>

        {/* 3-Column Architectural Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {skillGroups.map((group) => (
            <div
              key={group.id}
              className={`rounded-xl border p-6 transition-colors duration-150 hover:border-indigo-500/40 ${
                isDark
                  ? 'border-[#1f2937] bg-[#111622]'
                  : 'border-[#e5e7eb] bg-white'
              }`}
            >
              <div
                className={`mb-4 flex items-center justify-between gap-2 border-b pb-3 ${
                  isDark ? 'border-[#1f2937]' : 'border-[#e5e7eb]'
                }`}
              >
                <h3
                  className="m-0 text-sm font-semibold tracking-tight"
                  style={{ color: token.colorText }}
                >
                  {group.title}
                </h3>
                <span
                  className={`rounded-md border px-2 py-0.5 font-mono text-[11px] ${
                    isDark
                      ? 'border-slate-800 bg-slate-900/70 text-slate-400'
                      : 'border-slate-200 bg-slate-50 text-slate-600'
                  }`}
                >
                  {group.badge}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => {
                  const isSelected = selectedSkill?.name === skill.name;
                  return (
                    <Tooltip key={skill.name} title={skill.usage}>
                      <button
                        type="button"
                        onClick={() => onSelectSkill(skill)}
                        className={`cursor-pointer rounded-md border px-2.5 py-1 font-mono text-xs transition-colors duration-150 ${
                          isSelected
                            ? 'border-indigo-600 bg-indigo-600 text-white'
                            : isDark
                              ? 'border-slate-800 bg-slate-900/80 text-slate-300 hover:border-indigo-500/40 hover:text-white'
                              : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-500/40 hover:text-gray-900'
                        }`}
                      >
                        {skill.name}
                      </button>
                    </Tooltip>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Architectural Engineering Principles */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {engineeringHighlights.map((item) => (
            <div
              key={item.label}
              className={`rounded-xl border p-4 transition-colors duration-150 hover:border-indigo-500/40 ${
                isDark
                  ? 'border-[#1f2937] bg-[#111622]'
                  : 'border-[#e5e7eb] bg-white'
              }`}
            >
              <div
                className="text-sm font-semibold tracking-tight"
                style={{ color: token.colorText }}
              >
                {item.label}
              </div>
              <p
                className={`mt-1.5 mb-0 text-xs leading-relaxed ${
                  isDark ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

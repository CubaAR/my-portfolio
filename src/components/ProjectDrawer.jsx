import { ExportOutlined, GithubOutlined } from '@ant-design/icons';
import { Button, Drawer, Tag, theme } from 'antd';

export default function ProjectDrawer({ project, open, onClose, isDark }) {
  const { token } = theme.useToken();

  return (
    <Drawer
      open={open}
      onClose={onClose}
      size={540}
      title={project ? project.title : 'Project Details'}
    >
      {project && (
        <div className="space-y-6">
          <div
            className={`overflow-hidden rounded-xl border ${
              isDark ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-slate-50'
            }`}
          >
            <img
              src={project.coverImage}
              alt={project.title}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Tag color="geekblue" className="!m-0 !font-mono !text-xs">
              {project.category}
            </Tag>
            <Tag className="!m-0 !font-mono !text-xs">{project.year}</Tag>
          </div>

          <p
            className="m-0 text-sm leading-relaxed"
            style={{ color: token.colorTextSecondary }}
          >
            {project.tagline}
          </p>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div
              className="rounded-xl border p-4"
              style={{
                backgroundColor: token.colorBgLayout,
                borderColor: token.colorBorderSecondary,
              }}
            >
              <div
                className="mb-1 font-mono text-[11px] font-semibold uppercase tracking-wider"
                style={{ color: token.colorTextSecondary }}
              >
                Problem
              </div>
              <p
                className="m-0 text-xs leading-relaxed"
                style={{ color: token.colorText }}
              >
                {project.problem}
              </p>
            </div>

            <div
              className="rounded-xl border p-4"
              style={{
                backgroundColor: token.colorBgLayout,
                borderColor: token.colorBorderSecondary,
              }}
            >
              <div
                className="mb-1 font-mono text-[11px] font-semibold uppercase tracking-wider"
                style={{ color: token.colorTextSecondary }}
              >
                Solution
              </div>
              <p
                className="m-0 text-xs leading-relaxed"
                style={{ color: token.colorText }}
              >
                {project.solution}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <div
              className="font-mono text-xs font-semibold uppercase tracking-wider"
              style={{ color: token.colorPrimary }}
            >
              Architecture Note
            </div>
            <p
              className="m-0 text-sm leading-relaxed"
              style={{ color: token.colorTextSecondary }}
            >
              {project.architectureNote}
            </p>
          </div>

          <div className="space-y-2">
            <div
              className="font-mono text-xs font-semibold uppercase tracking-wider"
              style={{ color: token.colorPrimary }}
            >
              Key Highlights
            </div>
            <ul className="m-0 list-none space-y-2 p-0">
              {project.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500"
                  />
                  <span
                    className="leading-relaxed"
                    style={{ color: token.colorTextSecondary }}
                  >
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <div
              className="font-mono text-xs font-semibold uppercase tracking-wider"
              style={{ color: token.colorPrimary }}
            >
              Impact &amp; Metrics
            </div>
            <ul className="m-0 list-none space-y-1.5 p-0">
              {project.metrics.map((metric, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500"
                  />
                  <span style={{ color: token.colorText }}>{metric}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <Tag key={tech} className="!m-0 !font-mono !text-xs">
                {tech}
              </Tag>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            {project.repoUrl && (
              <Button
                type="primary"
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                icon={<GithubOutlined />}
              >
                View Repository
              </Button>
            )}
            {project.liveUrl && (
              <Button
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                icon={<ExportOutlined />}
              >
                Live Demo
              </Button>
            )}
          </div>
        </div>
      )}
    </Drawer>
  );
}

import { ArrowRightOutlined, GithubOutlined } from '@ant-design/icons';
import { Button, Card, Tag, theme } from 'antd';

export default function ProjectCard({ project, onSelect, isDark }) {
  const { token } = theme.useToken();

  return (
    <Card
      hoverable
      className="flex h-full flex-col overflow-hidden"
      styles={{
        body: {
          padding: 20,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          flex: 1,
          gap: 16,
        },
      }}
      style={{
        backgroundColor: token.colorBgContainer,
        borderColor: token.colorBorderSecondary,
      }}
      cover={
        <div
          className={`aspect-[16/9] overflow-hidden border-b ${
            isDark ? 'border-slate-800 bg-slate-900' : 'border-slate-100 bg-slate-50'
          }`}
        >
          <img
            src={project.coverImage}
            alt={project.title}
            className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
          />
        </div>
      }
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <Tag color="geekblue" className="!m-0 !font-mono !text-[11px]">
            {project.category}
          </Tag>
          <span
            className="font-mono text-xs"
            style={{ color: token.colorTextSecondary }}
          >
            {project.year}
          </span>
        </div>

        <div>
          <h3
            className="m-0 text-lg font-bold tracking-tight"
            style={{ color: token.colorText }}
          >
            {project.title}
          </h3>
          <p
            className="mt-1.5 mb-0 text-xs leading-relaxed sm:text-sm"
            style={{ color: token.colorTextSecondary }}
          >
            {project.tagline}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.stack.map((tech) => (
            <Tag key={tech} className="!m-0 !font-mono !text-[11px]">
              {tech}
            </Tag>
          ))}
        </div>
      </div>

      <div
        className={`flex items-center justify-between gap-2 border-t pt-3 ${
          isDark ? 'border-slate-800' : 'border-slate-100'
        }`}
      >
        <Button
          type="link"
          size="small"
          onClick={() => onSelect(project)}
          icon={<ArrowRightOutlined />}
          iconPlacement="end"
          className="!px-0 !font-semibold"
        >
          Case Study
        </Button>

        {project.repoUrl && (
          <Button
            type="text"
            size="small"
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            icon={<GithubOutlined />}
          >
            Code
          </Button>
        )}
      </div>
    </Card>
  );
}

import { useMemo, useState } from 'react';
import { CloseOutlined } from '@ant-design/icons';
import { Button, Empty, Segmented, theme } from 'antd';
import { projects } from '../data/projects';
import ProjectCard from './ProjectCard';

export default function ProjectsSection({
  onSelectProject,
  isDark,
  selectedSkill,
  onClearSkill,
}) {
  const { token } = theme.useToken();
  const [category, setCategory] = useState('All');

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory = category === 'All' || project.category === category;
      if (!matchesCategory) return false;

      if (!selectedSkill) return true;
      const haystack = [
        ...project.stack,
        project.category,
        project.tagline,
        project.architectureNote,
      ]
        .join(' ')
        .toLowerCase();

      return selectedSkill.matchTerms.some((term) =>
        haystack.includes(term.toLowerCase())
      );
    });
  }, [category, selectedSkill]);

  return (
    <section
      id="projects"
      className={`scroll-mt-16 border-t py-16 ${
        isDark ? 'border-slate-800/70' : 'border-slate-200/80'
      }`}
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p
              className="font-mono text-xs font-semibold uppercase tracking-widest"
              style={{ color: token.colorPrimary }}
            >
              Projects
            </p>
            <h2
              className="text-2xl font-bold tracking-tight sm:text-3xl"
              style={{ color: token.colorText }}
            >
              Selected Work &amp; Case Studies
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {selectedSkill && (
              <Button
                size="small"
                icon={<CloseOutlined />}
                onClick={onClearSkill}
              >
                {selectedSkill.name}
              </Button>
            )}
            <Segmented
              value={category}
              onChange={setCategory}
              options={['All', 'Frontend', 'Full-Stack']}
            />
          </div>
        </div>

        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={onSelectProject}
                isDark={isDark}
              />
            ))}
          </div>
        ) : (
          <div className="py-10">
            <Empty description="No projects match the current filter.">
              {selectedSkill && (
                <Button type="primary" size="small" onClick={onClearSkill}>
                  Clear Skill Filter
                </Button>
              )}
            </Empty>
          </div>
        )}
      </div>
    </section>
  );
}

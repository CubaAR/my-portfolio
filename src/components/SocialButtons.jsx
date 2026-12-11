import {
  GithubOutlined,
  LinkedinOutlined,
  MailOutlined,
} from '@ant-design/icons';
import { Tooltip } from 'antd';
import { profile } from '../data/profile';

const socialItems = [
  {
    key: 'github',
    label: 'GitHub',
    href: profile.github,
    external: true,
    icon: <GithubOutlined style={{ fontSize: 15 }} />,
  },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    href: profile.linkedin,
    external: true,
    icon: <LinkedinOutlined style={{ fontSize: 15 }} />,
  },
  {
    key: 'email',
    label: profile.email,
    href: `mailto:${profile.email}`,
    external: false,
    icon: <MailOutlined style={{ fontSize: 15 }} />,
  },
];

export default function SocialButtons({ isDark = false, className = '' }) {
  const buttonThemeClass = isDark
    ? 'border-[#1f2937] bg-[#111622] text-slate-300 hover:border-slate-600 hover:text-white'
    : 'border-[#e5e7eb] bg-white text-gray-600 hover:border-gray-400 hover:text-gray-900';

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      {socialItems.map((item) => (
        <Tooltip key={item.key} title={item.label}>
          <a
            href={item.href}
            target={item.external ? '_blank' : undefined}
            rel={item.external ? 'noopener noreferrer' : undefined}
            aria-label={item.label}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 ${buttonThemeClass}`}
          >
            {item.icon}
          </a>
        </Tooltip>
      ))}
    </div>
  );
}

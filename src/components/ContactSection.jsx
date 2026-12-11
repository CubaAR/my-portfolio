import { CopyOutlined, MailOutlined } from '@ant-design/icons';
import { App as AntApp, Button, theme } from 'antd';
import { profile } from '../data/profile';
import SocialButtons from './SocialButtons';

export default function ContactSection({ isDark }) {
  const { token } = theme.useToken();
  const { message } = AntApp.useApp();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      message.success(`Copied ${profile.email}`);
    } catch {
      message.info(`Email: ${profile.email}`);
    }
  };

  return (
    <section
      id="contact"
      className={`scroll-mt-16 border-t pt-16 md:pt-20 ${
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
            Contact
          </p>
          <h2
            className="m-0 text-2xl font-bold tracking-tight sm:text-3xl"
            style={{ color: token.colorText }}
          >
            Get in Touch
          </h2>
        </div>

        <div
          className={`mb-16 rounded-xl border p-6 sm:p-8 ${
            isDark
              ? 'border-[#1f2937] bg-[#111622]'
              : 'border-[#e5e7eb] bg-white'
          }`}
        >
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="space-y-4">
              <p
                className={`m-0 max-w-xl text-sm leading-relaxed sm:text-base ${
                  isDark ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                Always glad to connect on frontend architecture, web engineering, or
                interesting technical problems.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Button
                  type="primary"
                  href={`mailto:${profile.email}`}
                  icon={<MailOutlined />}
                  className="!h-9 !px-4 !text-sm !font-medium"
                >
                  {profile.email}
                </Button>
                <Button
                  icon={<CopyOutlined />}
                  onClick={handleCopyEmail}
                  className="!h-9 !px-4 !text-sm !font-medium"
                  style={{
                    backgroundColor: token.colorBgContainer,
                    borderColor: token.colorBorderSecondary,
                    color: token.colorText,
                  }}
                >
                  Copy Email
                </Button>
              </div>
            </div>

            <SocialButtons isDark={isDark} />
          </div>
        </div>

        <footer
          className={`flex flex-col items-center justify-between gap-2 border-t py-6 text-xs sm:flex-row ${
            isDark
              ? 'border-[#1f2937] text-slate-400'
              : 'border-[#e5e7eb] text-slate-500'
          }`}
        >
          <span>© 2026 {profile.fullName}</span>
          <a
            href="#top"
            className="no-underline transition-opacity duration-150 hover:opacity-75"
            style={{ color: token.colorTextSecondary }}
          >
            Back to top ↑
          </a>
        </footer>
      </div>
    </section>
  );
}

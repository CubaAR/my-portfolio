import { theme } from 'antd';

export function getAntTheme(isDark) {
  return {
    algorithm: isDark ? theme.darkAlgorithm : theme.defaultAlgorithm,
    token: {
      colorPrimary: isDark ? '#6366f1' : '#4f46e5',
      colorSuccess: '#10b981',
      colorInfo: isDark ? '#818cf8' : '#4f46e5',
      borderRadius: 10,
      fontFamily:
        "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      fontFamilyCode:
        "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
      colorBgBase: isDark ? '#0a0d14' : '#fafafa',
      colorBgLayout: isDark ? '#0f1420' : '#f4f4f5',
      colorBgContainer: isDark ? '#111622' : '#ffffff',
      colorBgElevated: isDark ? '#161d2d' : '#ffffff',
      colorTextBase: isDark ? '#f8fafc' : '#111827',
      colorTextSecondary: isDark ? '#9ca3af' : '#4b5563',
      colorBorder: isDark ? '#1f2937' : '#e5e7eb',
      colorBorderSecondary: isDark ? '#1f2937' : '#e5e7eb',
    },
    components: {
      Card: {
        borderRadiusLG: 12,
      },
      Button: {
        borderRadius: 8,
        borderRadiusLG: 10,
        borderRadiusSM: 6,
        fontWeight: 500,
      },
      Tag: {
        borderRadiusSM: 6,
      },
      Segmented: {
        borderRadius: 8,
        trackBg: isDark ? '#111622' : '#f3f4f6',
      },
      Tabs: {
        inkBarColor: isDark ? '#818cf8' : '#4f46e5',
        itemActiveColor: isDark ? '#818cf8' : '#4f46e5',
        itemSelectedColor: isDark ? '#818cf8' : '#4f46e5',
      },
    },
  };
}

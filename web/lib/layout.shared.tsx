import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { BrandMark } from '@/components/brand-mark';
import { FontSizeSwitch } from '@/components/font-size-switch';
import { ThemeSwitch } from '@/components/theme-switch';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: <BrandMark compact linked={false} />,
      children: (
        <FontSizeSwitch className="sinai-font-size-switch--sidebar-header me-1" />
      ),
    },
    links: [
      {
        text: 'Volver al centro de ayuda',
        url: '/',
        active: 'none',
      },
    ],
    slots: {
      themeSwitch: ThemeSwitch,
    },
  };
}

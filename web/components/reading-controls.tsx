'use client';

import { FontSizeSwitch } from '@/components/font-size-switch';
import { ThemeSwitch } from '@/components/theme-switch';

export function ReadingControls() {
  return (
    <div className="snet-reading-controls">
      <FontSizeSwitch className="sinai-welcome-font-size-switch" />
      <ThemeSwitch />
    </div>
  );
}

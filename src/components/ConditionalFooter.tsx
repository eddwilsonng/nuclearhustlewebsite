'use client';

import { usePathname } from 'next/navigation';

const HIDE_FOOTER_PREFIXES = [
  '/dashboard',
  '/prototypes',
  '/login',
  '/signup',
  '/onboarding',
  '/forgot-password',
  '/reset-password',
];

export function ConditionalFooter({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const hide = HIDE_FOOTER_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );

  if (hide) return null;
  return children;
}

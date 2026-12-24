'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Small switch between the current site and the archived first version at /v1. */
export default function VersionToggle() {
  const pathname = usePathname();
  const isV1 = pathname === '/v1' || pathname.startsWith('/v1/');
  const page = isV1 ? pathname.slice(3) || '/' : pathname;
  const versions = [
    { label: 'V1', title: 'View the previous site', href: page === '/' ? '/v1' : `/v1${page}`, active: isV1 },
    { label: 'V2', title: 'View the current site', href: page, active: !isV1 },
  ];

  return (
    <nav className="version-toggle" aria-label="Site version">
      {versions.map((v) => (
        <Link key={v.label} href={v.href} title={v.title} prefetch={false} aria-current={v.active ? 'true' : undefined}>
          {v.label}
        </Link>
      ))}
    </nav>
  );
}

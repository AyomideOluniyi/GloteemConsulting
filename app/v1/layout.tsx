import type { Metadata } from 'next';
import Navigation from '@/v1/components/Navigation';
import Footer from '@/v1/components/Footer';
import VersionToggle from '@/components/VersionToggle';

// Archived first version of the site. Kept out of search results so it does
// not compete with the current pages.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function V1Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <Navigation />
      {children}
      <Footer />
      <VersionToggle />
    </>
  );
}

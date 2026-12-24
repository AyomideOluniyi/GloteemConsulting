import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import VersionToggle from '@/components/VersionToggle';

// Loaded with a link tag because the build drops the @import in globals.css.
const FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Inter:wght@300;400;500;600;700&display=swap';

export default function MainLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <link rel="stylesheet" href={FONTS_URL} precedence="default" />
      <Navigation />
      {children}
      <Footer />
      <VersionToggle />
    </>
  );
}

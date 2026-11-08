import Link from 'next/link';
import Container from '@/components/Container';
import { FadeIn } from '@/components/animations/FadeIn';
import { FlipLogo } from '@/components/animations/FlipLogo';
import { ThemeToggle } from '@/components/ThemeToggle';

// The top padding shrinks on pages with a breadcrumb (see `.site-header` in tailwind.css)
export default function Header() {
  return (
    <header className="site-header">
      <Container className="pt-24 pb-8 transition-all duration-500">
        <FadeIn className="flex items-center justify-between">
          <Link href="/" className="block h-12 w-12">
            <div className="sr-only">Go to homepage</div>
            <FlipLogo />
          </Link>
          <ThemeToggle />
        </FadeIn>
      </Container>
    </header>
  );
}

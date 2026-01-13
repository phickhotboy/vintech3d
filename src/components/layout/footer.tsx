import Link from 'next/link';
import VTLogo from '@/components/vt-logo';
import SocialIcons from '@/components/social-icons';

const footerLinks = [
  { href: '#', label: 'About' },
  { href: '#support', label: 'Support' },
  { href: '#', label: 'Privacy Policy' },
  { href: '#', label: 'Terms' },
];

export default function Footer() {
  return (
    <footer className="bg-black text-muted-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex-shrink-0">
            <Link href="/" aria-label="Home">
                <VTLogo className="text-white"/>
            </Link>
          </div>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {footerLinks.map((link) => (
              <Link key={link.label} href={link.href} className="text-sm hover:text-foreground transition-colors">
                {link.label}
              </Link>
            ))}
          </div>
          <SocialIcons />
        </div>
        <div className="mt-8 border-t border-border pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} VT Corporation. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}

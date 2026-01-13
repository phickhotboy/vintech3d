import { Youtube, Instagram, Facebook } from 'lucide-react';
import Link from 'next/link';

const socialLinks = [
  { href: '#', icon: Youtube, label: 'YouTube' },
  { href: '#', icon: Instagram, label: 'Instagram' },
  { href: '#', icon: Facebook, label: 'Facebook' },
];

// A custom X/Twitter icon as it's not in older lucide-react versions
const XIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
socialLinks.splice(2, 0, { href: '#', icon: XIcon, label: 'X/Twitter'});


export default function SocialIcons() {
  return (
    <div className="flex items-center space-x-6 text-muted-foreground">
      {socialLinks.map((social) => (
        <Link key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label}>
          <social.icon className="w-5 h-5 hover:text-foreground transition-colors" />
        </Link>
      ))}
    </div>
  );
}

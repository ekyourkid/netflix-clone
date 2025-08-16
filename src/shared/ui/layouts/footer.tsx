'use client'
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import { usePathname } from 'next/navigation';
const Footer = () => {
  const pathName = usePathname()
  const footerLinks = [
    'Audio Description',
    'Help Center',
    'Gift Cards',
    'Media Center',
    'Investor Relations',
    'Jobs',
    'Terms of Use',
    'Privacy',
    'Legal Notices',
    'Cookie Preferences',
    'Corporate Information',
    'Contact Us',
  ];

  return (
    <>
      {pathName === '/' ? (
      <></>
      ) : (<footer className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8 text-gray-400 mt-16">
      <div className="flex space-x-4 mb-6">
        <a href="#" aria-label="Facebook">
          <Facebook className="w-6 h-6 hover:text-white" />
        </a>
        <a href="#" aria-label="Instagram">
          <Instagram className="w-6 h-6 hover:text-white" />
        </a>
        <a href="#" aria-label="Twitter">
          <Twitter className="w-6 h-6 hover:text-white" />
        </a>
        <a href="#" aria-label="Youtube">
          <Youtube className="w-6 h-6 hover:text-white" />
        </a>
      </div>
      <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 text-sm">
        {footerLinks.map((link) => (
          <li key={link}>
            <a href="#" className="hover:underline">
              {link}
            </a>
          </li>
        ))}
      </ul>
      <button className="text-sm border border-gray-500 py-1 px-2 my-6 hover:text-white hover:border-white">
        Service Code
      </button>
      <p className="text-xs">&copy; 1997-2024 Netflix, Inc.</p>
    </footer>)}
      </>
    
  );
};

export default Footer;

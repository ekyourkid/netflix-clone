'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Search, Bell, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Header = () => {
  const pathName = usePathname()
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return (
    <>
      {pathName === '/' ? (
      <></>
      ):(<header
      className={`fixed w-full top-0 left-0 right-0 z-40 transition-colors duration-300 px-20 ${
        isScrolled
          ? 'bg-[#141414]'
          : 'bg-transparent bg-gradient-to-b from-black/70 to-transparent'
      }`}
    >
      <div className="px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <div className="flex items-center space-x-8">
          <Link href={'/'} aria-label="Netflix Home">
            <Image
              src={'/images/netflix-logo.svg'}
              alt="Netflix"
              width={100}
              height={80}
            />
          </Link>
          <nav className="hidden lg:block" aria-label="Main navigation">
            <ul className="flex space-x-4">
              <li>
                <Link
                  href="/home"
                  className="text-white text-base hover:text-gray-300 transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link href={"/tvshow"} className="text-white text-base hover:text-gray-300 transition-colors">
                  TV Shows
                </Link>
              </li>
              <li>
                <button className="text-white text-base hover:text-gray-300 transition-colors">
                  Movies
                </button>
              </li>
              <li>
                <button className="text-white text-base hover:text-gray-300 transition-colors">
                  New & Popular
                </button>
              </li>
              <li>
                <Link
                  href={'/my-list'}
                  className="text-white text-base hover:text-gray-300 transition-colors"
                >
                  My List
                </Link>
              </li>
            </ul>
          </nav>
        </div>
        <div className="flex items-center space-x-4">
          <Link href={'/search'} aria-label="Search">
            <Search className="w-5 h-5 text-white" />
          </Link>
          <button aria-label="Notifications">
            <Bell className="w-5 h-5 text-white" />
          </button>
          <div className="flex items-center space-x-2 cursor-pointer">
            <Image
              src="/images/account.png"
              alt="Profile icon"
              width={32}
              height={32}
              className="rounded"
            />
            <ChevronDown className="w-4 h-4 text-white hidden sm:block" />
          </div>
        </div>
      </div>
    </header>)}
    
    </>
  );
};

export default Header;

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, Search, X, ChevronDown, CheckCircle2 } from 'lucide-react';
import { Button } from './ui/button';
import { AdvancedSearch } from './AdvancedSearch';
import { useApp } from '../contexts/AppContext';
import  ImageWithFallback from './ImageWithFallback';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

export function Header() {
  const { setIsSearchOpen } = useApp();
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Committees', href: '/committees' },
  ];

  const isActivePage = (href: string) => pathname === href || (href !== '/' && pathname?.startsWith(href));
  const isProgramActive = () => pathname?.startsWith('/program') || pathname?.startsWith('/speakers') || pathname?.startsWith('/venue');
  const isCallsActive = () => pathname?.startsWith('/paper-topics') || pathname?.startsWith('/accepted-papers');
  const isSubmissionsActive = () => pathname?.startsWith('/abstract') || pathname?.startsWith('/paper-submit');

  const handleSearch = () => {
    setIsSearchOpen(true);
  };

  const handleNavigation = (href: string) => {
    router.push(href);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Reusable dropdown trigger styles
  const baseTrigger =
    "px-3 py-2 rounded-md border transition-all flex items-center gap-1 whitespace-nowrap";
  const defaultTrigger =
    "text-foreground border-transparent hover:border-blue-300 hover:bg-blue-50";
  const activeTrigger =
    "text-white border-transparent";
  const activeBg = "bg-[#0aa7d2]";

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
        <div className="container mx-auto px-4">
          <div className="flex h-20 items-center justify-between gap-4">
            {/* Logo */}
            <div className="flex items-center flex-shrink-0">
              <Link
                href="/"
                className="flex items-center transition-opacity hover:opacity-80"
              >
                <ImageWithFallback
                  src="/ACEWM_logo.png"
                  alt="ACEWM Logo"
                  height={20}
                  width={60}
                  className={'object-cover'}
                />
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center flex-1 justify-center min-w-0">
              <nav className="flex items-center space-x-2 flex-wrap justify-center">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-3 py-2 rounded-md border transition-all whitespace-nowrap
                    ${isActivePage(item.href)
                      ? 'bg-[#0aa7d2] text-white '
                      : 'text-foreground border-transparent hover:border-blue-300 hover:bg-blue-50'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
                {/* Program Dropdown */}
                <DropdownMenu>
                  <DropdownMenuTrigger
                    className={`${baseTrigger} ${
                      isProgramActive() ? `${activeTrigger} ${activeBg}` : defaultTrigger
                    }`}
                  >
                    Program <ChevronDown className="h-4 w-4" />
                  </DropdownMenuTrigger>

                  <DropdownMenuContent align="start">
                    <DropdownMenuItem asChild>
                      <Link
                        href="/speakers"
                        className="block w-full px-3 py-2 rounded-md transition-colors hover:bg-red-500"
                      >
                        Keynote Speakers
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link
                        href="/program"
                        className="block w-full px-3 py-2 rounded-md transition-colors hover:bg-red-500"
                      >
                        Schedule
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link
                        href="/program/sponsor-registration"
                        className="block w-full px-3 py-2 rounded-md transition-colors hover:bg-red-500"
                      >
                        Sponsor Registration
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link
                        href="/venue"
                        className="block w-full px-3 py-2 rounded-md transition-colors hover:bg-red-500"
                      >
                        Venue & Travel
                      </Link>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                {/* Calls Dropdown */}
                <DropdownMenu>
                  <DropdownMenuTrigger
                    className={`${baseTrigger} ${
                      isCallsActive() ? `${activeTrigger} ${activeBg}` : defaultTrigger
                    }`}
                  >
                    Calls <ChevronDown className="h-4 w-4" />
                  </DropdownMenuTrigger>

                  <DropdownMenuContent align="start">
                    <DropdownMenuItem asChild>
                      <Link
                        href="/paper-topics"
                        className="block w-full px-3 py-2 rounded-md transition-colors hover:bg-red-500"
                      >
                        Paper Submission
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link
                        href="/accepted-papers"
                        className="block w-full px-3 py-2 rounded-md transition-colors hover:bg-red-500"
                      >
                        Accepted Papers
                      </Link>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                {/* Submissions Dropdown */}
                <DropdownMenu>
                  <DropdownMenuTrigger
                    className={`${baseTrigger} ${
                      isSubmissionsActive() ? `${activeTrigger} ${activeBg}` : defaultTrigger
                    }`}
                  >
                    Submissions <ChevronDown className="h-4 w-4" />
                  </DropdownMenuTrigger>

                  <DropdownMenuContent align="start">
                    <DropdownMenuItem asChild>
                      <Link
                        href="/abstract"
                        className="block w-full px-3 py-2 rounded-md transition-colors hover:bg-red-500"
                      >
                        Abstract Submissions
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link
                        href="/paper-submit"
                        className="block w-full px-3 py-2 rounded-md transition-colors hover:bg-red-500"
                      >
                        Paper Submission
                      </Link>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>



                {/* Registration Button - Always Blue */}
                <Button
                  asChild
                  className="bg-[#0aa7d2] hover:bg-[#0a96c0] focus:bg-[#0a96c0] focus:ring-2 focus:ring-[#0aa7d2]/30 text-white ml-4 transition-all duration-200"
                >
                  <Link href="/registration">Registration</Link>
                </Button>

                {/* FAQ Button */}
                <Link
                  href="/faq"
                  className={`px-3 py-2 rounded-md transition-colors whitespace-nowrap ${
                    isActivePage('/faq')
                      ? 'bg-primary text-primary-foreground'
                      : 'text-foreground hover:bg-muted'
                  }`}
                >
                  FAQ
                </Link>
              </nav>
            </div>

            {/* Right Side Items */}
            <div className="flex items-center space-x-2 flex-shrink-0">

              {/* AAU Logo */}
              <div className="hidden md:flex items-center">
                <ImageWithFallback
                  src="/Picture3-removebg-preview.png"
                  alt="AAU Logo"
                  width ={50}
                  height ={50}
                  className={'object-cover'}
                />
              </div>

              {/* Search Button */}
              <Button
                variant="ghost"
                size="icon"
                onClick={handleSearch}
                className="hidden md:flex"
              >
                <Search className="h-5 w-5" />
              </Button>

              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </Button>
            </div>
          </div>

        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="fixed top-20 right-0 bottom-0 w-[300px] sm:w-[400px] bg-white z-50 shadow-xl lg:hidden overflow-y-auto">
            <nav className="flex flex-col space-y-2 p-6">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-4 py-3 rounded-md text-left transition-colors ${
                    isActivePage(item.href)
                      ? 'bg-primary text-primary-foreground'
                      : 'text-foreground hover:bg-muted'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              
              {/* Program Dropdown (Mobile) */}
              <div className="px-4 py-2">
                <p className="text-sm font-semibold text-muted-foreground mb-2">Program</p>
                <div className="flex flex-col space-y-1 pl-4">
                  <Link
                    href="/speakers"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`px-4 py-2 rounded-md text-left transition-colors ${
                      isActivePage('/speakers')
                        ? 'bg-primary text-primary-foreground'
                        : 'text-foreground hover:bg-muted'
                    }`}
                  >
                    Keynote Speakers
                  </Link>
                  <Link
                    href="/program"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`px-4 py-2 rounded-md text-left transition-colors ${
                      isActivePage('/program')
                        ? 'bg-primary text-primary-foreground'
                        : 'text-foreground hover:bg-muted'
                    }`}
                  >
                    Schedule
                  </Link>
                      <Link
                        href="/program/sponsor-registration"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`px-4 py-2 rounded-md text-left transition-colors ${
                          isActivePage('/program/sponsor-registration')
                            ? 'bg-primary text-primary-foreground'
                            : 'text-foreground hover:bg-muted'
                        }`}
                      >
                        Sponsor Registration
                      </Link>
                  <Link
                    href="/venue"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`px-4 py-2 rounded-md text-left transition-colors ${
                      isActivePage('/venue')
                        ? 'bg-primary text-primary-foreground'
                        : 'text-foreground hover:bg-muted'
                    }`}
                  >
                    Venue & Travel
                  </Link>
                </div>
              </div>

              {/* Calls Dropdown (Mobile) */}
              <div className="px-4 py-2">
                <p className="text-sm font-semibold text-muted-foreground mb-2">Calls</p>
                <div className="flex flex-col space-y-1 pl-4">
                  <Link
                    href="/paper-topics"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`px-4 py-2 rounded-md text-left transition-colors ${
                      isActivePage('/paper-topics')
                        ? 'bg-primary text-primary-foreground'
                        : 'text-foreground hover:bg-muted'
                    }`}
                  >
                    Paper Submission
                  </Link>
                  <Link
                    href="/accepted-papers"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`px-4 py-2 rounded-md text-left transition-colors ${
                      isActivePage('/accepted-papers')
                        ? 'bg-primary text-primary-foreground'
                        : 'text-foreground hover:bg-muted'
                    }`}
                  >
                    Accepted Papers
                  </Link>
                </div>
              </div>

              {/* Submissions Dropdown (Mobile) */}
              <div className="px-4 py-2">
                <p className="text-sm font-semibold text-muted-foreground mb-2">Submissions</p>
                <div className="flex flex-col space-y-1 pl-4">
                  <Link
                    href="/abstract"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`px-4 py-2 rounded-md text-left transition-colors ${
                      isActivePage('/abstract')
                        ? 'bg-primary text-primary-foreground'
                        : 'text-foreground hover:bg-muted'
                    }`}
                  >
                    Abstract Submissions
                  </Link>
                  <Link
                    href="/paper-submit"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`px-4 py-2 rounded-md text-left transition-colors ${
                      isActivePage('/paper-submit')
                        ? 'bg-primary text-primary-foreground'
                        : 'text-foreground hover:bg-muted'
                    }`}
                  >
                    Paper Submission
                  </Link>
                </div>
              </div>

              {/* Registration Button (Mobile) - Always Blue */}
              <Link
                href="/registration"
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-4 py-3 rounded-md text-left transition-all duration-200 bg-[#0aa7d2] hover:bg-[#0a96c0] focus:bg-[#0a96c0] focus:ring-2 focus:ring-[#0aa7d2]/30 text-white"
              >
                Registration
              </Link>

              {/* FAQ Button (Mobile) */}
              <Link
                href="/faq"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`px-4 py-3 rounded-md text-left transition-colors mt-2 ${
                  isActivePage('/faq')
                    ? 'bg-primary text-primary-foreground'
                    : 'text-foreground hover:bg-muted'
                }`}
              >
                FAQ
              </Link>
            </nav>
          </div>
        </>
      )}

      {/* Advanced Search Modal */}
      <AdvancedSearch />
    </>
  );
}

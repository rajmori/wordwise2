import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { BookOpen, Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  const isHomePage = location === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    console.log(`Scroll to ${id}`);
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  return (
    <header 
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled 
          ? 'bg-background/95 backdrop-blur-sm shadow-sm' 
          : 'bg-transparent'
      }`}
      role="banner"
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer hover-elevate rounded-md px-2 py-1 -ml-2">
              <BookOpen className={`w-6 h-6 ${isScrolled ? 'text-primary' : 'text-white'}`} />
              <span className={`text-xl font-bold ${isScrolled ? 'text-foreground' : 'text-white'}`}>
                WordWise
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {isHomePage ? (
              <>
                <button 
                  onClick={() => scrollToSection('why-verbs')}
                  className={`font-medium hover-elevate transition-colors ${
                    isScrolled ? 'text-foreground' : 'text-white'
                  }`}
                  data-testid="link-why-verbs"
                >
                  Why Verbs
                </button>
                <button 
                  onClick={() => scrollToSection('verb-playground')}
                  className={`font-medium hover-elevate transition-colors ${
                    isScrolled ? 'text-foreground' : 'text-white'
                  }`}
                  data-testid="link-playground"
                >
                  Playground
                </button>
              </>
            ) : (
              <Link href="/">
                <button 
                  className={`font-medium hover-elevate transition-colors ${
                    isScrolled ? 'text-foreground' : 'text-white'
                  }`}
                  data-testid="link-home"
                >
                  Home
                </button>
              </Link>
            )}
            <Link href="/blog">
              <button 
                className={`font-medium hover-elevate transition-colors ${
                  isScrolled ? 'text-foreground' : 'text-white'
                }`}
                data-testid="link-blog"
              >
                Blog
              </button>
            </Link>
            <Link href="/contact">
              <button 
                className={`font-medium hover-elevate transition-colors ${
                  isScrolled ? 'text-foreground' : 'text-white'
                }`}
                data-testid="link-contact"
              >
                Contact
              </button>
            </Link>
            <ThemeToggle variant={isScrolled ? 'default' : 'light'} />
          </nav>

          <button
            className={`md:hidden ${isScrolled ? 'text-foreground' : 'text-white'}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-mobile-menu"
            aria-label="Toggle mobile menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 space-y-3 animate-in fade-in duration-200" aria-label="Mobile navigation">
            {isHomePage ? (
              <>
                <button
                  onClick={() => scrollToSection('why-verbs')}
                  className="block w-full text-left py-2 text-foreground font-medium hover-elevate"
                  data-testid="link-mobile-why-verbs"
                >
                  Why Verbs
                </button>
                <button
                  onClick={() => scrollToSection('verb-playground')}
                  className="block w-full text-left py-2 text-foreground font-medium hover-elevate"
                  data-testid="link-mobile-playground"
                >
                  Playground
                </button>
              </>
            ) : (
              <Link href="/">
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full text-left py-2 text-foreground font-medium hover-elevate"
                  data-testid="link-mobile-home"
                >
                  Home
                </button>
              </Link>
            )}
            <Link href="/blog">
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="block w-full text-left py-2 text-foreground font-medium hover-elevate"
                data-testid="link-mobile-blog"
              >
                Blog
              </button>
            </Link>
            <Link href="/contact">
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="block w-full text-left py-2 text-foreground font-medium hover-elevate"
                data-testid="link-mobile-contact"
              >
                Contact
              </button>
            </Link>
            <div className="pt-2">
              <ThemeToggle variant="default" />
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}

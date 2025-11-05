import { BookOpen, Mail, Twitter, Linkedin, Github } from "lucide-react";
import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border" role="contentinfo">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="w-6 h-6 text-primary" />
              <span className="text-xl font-bold text-card-foreground">WordWise</span>
            </div>
            <p className="text-muted-foreground max-w-md">
              Empowering students and professionals to achieve English fluency through verb mastery for IELTS, TOEFL, and beyond.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-card-foreground mb-3">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/">
                  <button className="text-muted-foreground hover-elevate" data-testid="link-footer-home">
                    Home
                  </button>
                </Link>
              </li>
              <li>
                <Link href="/blog">
                  <button className="text-muted-foreground hover-elevate" data-testid="link-footer-blog">
                    Blog
                  </button>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <button className="text-muted-foreground hover-elevate" data-testid="link-footer-contact">
                    Contact
                  </button>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-card-foreground mb-3">Connect</h3>
            <div className="flex gap-3">
              <button 
                className="w-9 h-9 rounded-lg bg-muted hover-elevate flex items-center justify-center"
                data-testid="link-twitter"
              >
                <Twitter className="w-4 h-4" />
              </button>
              <button 
                className="w-9 h-9 rounded-lg bg-muted hover-elevate flex items-center justify-center"
                data-testid="link-linkedin"
              >
                <Linkedin className="w-4 h-4" />
              </button>
              <button 
                className="w-9 h-9 rounded-lg bg-muted hover-elevate flex items-center justify-center"
                data-testid="link-github"
              >
                <Github className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2025 WordWise. All rights reserved.
          </p>
          <div className="flex gap-6">
            <button className="text-sm text-muted-foreground hover-elevate" data-testid="link-privacy">
              Privacy Policy
            </button>
            <button className="text-sm text-muted-foreground hover-elevate" data-testid="link-terms">
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

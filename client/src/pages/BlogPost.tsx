import { useEffect, useState, useMemo } from 'react';
import { useRoute, Link } from 'wouter';
import { ArrowLeft, Calendar, Clock, User, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { blogPosts } from '@/data/blogPosts';
import type { BlogPost as BlogPostType } from '@/data/blogPosts';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function BlogPost() {
  const [, params] = useRoute('/blog/:slug');
  const [activeSection, setActiveSection] = useState<string>('');
  
  const post = useMemo(() => {
    return blogPosts.find(p => p.slug === params?.slug);
  }, [params?.slug]);

  const headings = useMemo(() => {
    if (!post) return [];
    return post.content
      .filter(item => item.type === 'heading')
      .map((item, index) => ({
        id: `section-${index}`,
        text: item.text
      }));
  }, [post]);

  useEffect(() => {
    if (post) {
      document.title = `${post.title} | WordWise Blog`;
      
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute('content', post.excerpt);
      }

      const ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) {
        ogTitle.setAttribute('content', `${post.title} | WordWise Blog`);
      }

      const ogDescription = document.querySelector('meta[property="og:description"]');
      if (ogDescription) {
        ogDescription.setAttribute('content', post.excerpt);
      }
    }
  }, [post]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;
      
      for (let i = headings.length - 1; i >= 0; i--) {
        const element = document.getElementById(headings[i].id);
        if (element && element.offsetTop <= scrollPosition) {
          setActiveSection(headings[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [headings]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.offsetTop - offset;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  };

  if (!post) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex items-center justify-center" style={{ minHeight: 'calc(100vh - 200px)' }}>
          <div className="text-center">
            <h1 className="text-3xl font-bold text-foreground mb-4">Post Not Found</h1>
            <Link href="/blog">
              <Button variant="default">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Blog
              </Button>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-7xl mx-auto px-6 py-8">
        <Link href="/blog">
          <Button 
            variant="ghost" 
            className="mb-6"
            data-testid="button-back-to-blog"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blog
          </Button>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <article className="lg:col-span-3">
            <header className="mb-8">
              <div className="flex flex-wrap gap-2 mb-4">
                {post.tags.map(tag => (
                  <Badge 
                    key={tag} 
                    variant="secondary"
                    data-testid={`badge-tag-${tag.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <Tag className="w-3 h-3 mr-1" />
                    {tag}
                  </Badge>
                ))}
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
                {post.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  <span>{post.author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{post.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{post.readTime}</span>
                </div>
              </div>
            </header>

            <div className="prose prose-lg max-w-none">
              {post.content.map((section, index) => {
                const headingIndex = post.content
                  .slice(0, index)
                  .filter(item => item.type === 'heading').length;
                
                switch (section.type) {
                  case 'heading':
                    return (
                      <h2 
                        key={index} 
                        id={`section-${headingIndex}`}
                        className="text-3xl font-bold text-foreground mt-12 mb-4 scroll-mt-20"
                      >
                        {section.text}
                      </h2>
                    );
                  
                  case 'subheading':
                    return (
                      <h3 
                        key={index}
                        className="text-2xl font-semibold text-foreground mt-8 mb-3"
                      >
                        {section.text}
                      </h3>
                    );
                  
                  case 'paragraph':
                    return (
                      <p 
                        key={index}
                        className="text-foreground/90 mb-4 leading-relaxed"
                      >
                        {section.text}
                      </p>
                    );
                  
                  case 'list':
                    return (
                      <div key={index} className="mb-6">
                        {section.text && (
                          <p className="text-foreground font-semibold mb-2">
                            {section.text}
                          </p>
                        )}
                        <ul className="list-disc list-inside space-y-2 ml-4">
                          {section.items?.map((item, i) => (
                            <li key={i} className="text-foreground/90">
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  
                  case 'example':
                    return (
                      <Card key={index} className="mb-6 bg-muted/30">
                        <CardContent className="p-6">
                          <pre className="whitespace-pre-wrap font-sans text-sm text-foreground/90">
                            {section.text}
                          </pre>
                        </CardContent>
                      </Card>
                    );
                  
                  case 'callout':
                    return (
                      <Card key={index} className="mb-6 border-l-4 border-l-primary bg-primary/5">
                        <CardContent className="p-6">
                          <p className="text-foreground/90 font-medium">
                            {section.text}
                          </p>
                        </CardContent>
                      </Card>
                    );
                  
                  default:
                    return null;
                }
              })}
            </div>

            <div className="mt-16 pt-8 border-t border-border">
              <Card className="bg-primary/5">
                <CardContent className="p-8 text-center">
                  <h3 className="text-2xl font-bold text-foreground mb-4">
                    Ready to Master Your English Communication?
                  </h3>
                  <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                    Start your journey with our interactive tools and expert guidance.
                  </p>
                  <div className="flex flex-wrap gap-4 justify-center">
                    <Link href="/">
                      <Button variant="default" size="lg" data-testid="button-cta-home">
                        Explore Tools
                      </Button>
                    </Link>
                    <Link href="/blog">
                      <Button variant="outline" size="lg" data-testid="button-cta-more-articles">
                        Read More Articles
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>
          </article>

          <aside className="lg:col-span-1">
            <div className="sticky top-24 z-40">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-foreground mb-4">
                    Table of Contents
                  </h3>
                  <nav>
                    <ul className="space-y-2">
                      {headings.map(heading => (
                        <li key={heading.id}>
                          <button
                            onClick={() => scrollToSection(heading.id)}
                            className={`text-sm text-left w-full hover-elevate rounded-md px-3 py-2 transition-colors ${
                              activeSection === heading.id
                                ? 'bg-primary/10 text-primary font-medium'
                                : 'text-muted-foreground'
                            }`}
                            data-testid={`button-toc-${heading.id}`}
                          >
                            {heading.text}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </CardContent>
              </Card>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
}

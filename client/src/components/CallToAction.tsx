import { Button } from "@/components/ui/button";
import { BookOpen, Mail } from "lucide-react";

export default function CallToAction() {
  const handleBlogClick = () => {
    console.log('Navigate to blog');
  };

  const handleContactClick = () => {
    console.log('Navigate to contact');
  };

  return (
    <section className="py-20 md:py-28 bg-gradient-to-br from-primary/10 via-accent/20 to-primary/5">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
          Ready to Transform Your English?
        </h2>
        <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
          Start your journey to fluency today. Explore our blog for expert tips or get in touch to learn more about our comprehensive verb mastery program.
        </p>
        
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button 
            size="lg"
            onClick={handleBlogClick}
            data-testid="button-read-blog"
          >
            <BookOpen className="w-5 h-5 mr-2" />
            Read Our Blog
          </Button>
          <Button 
            size="lg"
            variant="outline"
            onClick={handleContactClick}
            data-testid="button-contact"
          >
            <Mail className="w-5 h-5 mr-2" />
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  );
}

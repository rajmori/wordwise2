import { Button } from "@/components/ui/button";
import { BookOpen, Sparkles } from "lucide-react";
import heroImage from "@assets/generated_images/Diverse_students_studying_together_b3ff8669.png";

export default function Hero() {
  const handleExploreClick = () => {
    console.log('Explore clicked');
    document.getElementById('verb-playground')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleLearnMoreClick = () => {
    console.log('Learn more clicked');
    document.getElementById('why-verbs')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/60 to-black/50" />
      </div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-6 py-20 text-center">
        <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm border border-primary/30 rounded-full px-4 py-2 mb-6">
          <Sparkles className="w-4 h-4 text-primary-foreground" />
          <span className="text-sm font-medium text-primary-foreground">For IELTS, TOEFL & Professional Success</span>
        </div>
        
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
          Master Verbs.<br />Unlock Fluent English.
        </h1>
        
        <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
          Transform your English communication with the power of verbs. Strong verb mastery is the secret to clarity, confidence, and success in exams and professional settings.
        </p>
        
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button 
            size="lg"
            onClick={handleExploreClick}
            className="bg-primary hover-elevate active-elevate-2"
            data-testid="button-explore-tools"
          >
            <BookOpen className="w-5 h-5 mr-2" />
            Explore Tools
          </Button>
          <Button 
            size="lg"
            variant="outline"
            onClick={handleLearnMoreClick}
            className="bg-background/10 backdrop-blur-sm border-white/30 text-white hover-elevate active-elevate-2"
            data-testid="button-learn-more"
          >
            Learn More
          </Button>
        </div>
      </div>
    </section>
  );
}

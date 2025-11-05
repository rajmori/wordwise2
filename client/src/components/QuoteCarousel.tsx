import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";

const quotes = [
  {
    text: "The limits of my language mean the limits of my world.",
    author: "Ludwig Wittgenstein",
    role: "Philosopher"
  },
  {
    text: "Well done is better than well said.",
    author: "Benjamin Franklin",
    role: "Founding Father"
  },
  {
    text: "Language is the road map of a culture.",
    author: "Rita Mae Brown",
    role: "Writer"
  },
  {
    text: "It is through language that we understand.",
    author: "Nelson Mandela",
    role: "Leader"
  },
  {
    text: "Language shapes the way we think, and determines what we can think about.",
    author: "Benjamin Lee Whorf",
    role: "Linguist"
  }
];

export default function QuoteCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % quotes.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isPaused]);

  const goToNext = () => {
    console.log('Next quote');
    setCurrentIndex((prev) => (prev + 1) % quotes.length);
  };

  const goToPrevious = () => {
    console.log('Previous quote');
    setCurrentIndex((prev) => (prev - 1 + quotes.length) % quotes.length);
  };

  const goToSlide = (index: number) => {
    console.log(`Go to quote ${index}`);
    setCurrentIndex(index);
  };

  return (
    <section className="py-16 md:py-20 bg-card">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Words of Wisdom</h2>
          <p className="text-muted-foreground">Inspiration from great minds about language and communication</p>
        </div>

        <div 
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <Card className="p-8 md:p-12 shadow-lg">
            <div className="flex items-start mb-6">
              <Quote className="w-10 h-10 text-primary flex-shrink-0 mr-4" />
              <blockquote className="flex-1">
                <p className="text-xl md:text-2xl font-serif italic text-card-foreground leading-relaxed mb-6">
                  {quotes[currentIndex].text}
                </p>
                <footer className="text-right">
                  <cite className="not-italic">
                    <div className="font-semibold text-foreground text-lg">{quotes[currentIndex].author}</div>
                    <div className="text-muted-foreground text-sm">{quotes[currentIndex].role}</div>
                  </cite>
                </footer>
              </blockquote>
            </div>
          </Card>

          <div className="flex items-center justify-between mt-6">
            <Button
              size="icon"
              variant="outline"
              onClick={goToPrevious}
              data-testid="button-previous-quote"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>

            <div className="flex gap-2">
              {quotes.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex 
                      ? 'bg-primary w-8' 
                      : 'bg-muted hover-elevate'
                  }`}
                  data-testid={`button-quote-dot-${index}`}
                  aria-label={`Go to quote ${index + 1}`}
                />
              ))}
            </div>

            <Button
              size="icon"
              variant="outline"
              onClick={goToNext}
              data-testid="button-next-quote"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

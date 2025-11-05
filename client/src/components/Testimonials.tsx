import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "IELTS Student",
    location: "Singapore",
    testimonial: "The verb conjugator helped me ace my writing test. I finally understood when to use present perfect vs. simple past!",
    rating: 5
  },
  {
    name: "Miguel Rodriguez",
    role: "MBA Applicant",
    location: "Mexico",
    testimonial: "My essays became so much clearer after focusing on strong verbs. Got into my top choice business school!",
    rating: 5
  },
  {
    name: "Priya Sharma",
    role: "TOEFL Candidate",
    location: "India",
    testimonial: "The daily verb feature kept me motivated. I learned 200+ verbs in just two months and scored 110 on TOEFL!",
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Success Stories</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of students who've transformed their English with verb mastery
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index} 
              className="p-6 hover-elevate transition-all duration-300"
              data-testid={`card-testimonial-${index}`}
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-card-foreground leading-relaxed mb-6 italic">
                "{testimonial.testimonial}"
              </p>
              <div className="border-t border-border pt-4">
                <div className="font-semibold text-foreground">{testimonial.name}</div>
                <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                <div className="text-xs text-muted-foreground">{testimonial.location}</div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

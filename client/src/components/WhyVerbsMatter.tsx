import { Card } from "@/components/ui/card";
import { Zap, Clock, Shield } from "lucide-react";

const reasons = [
  {
    icon: Zap,
    title: "Action & Clarity",
    description: "Strong verbs make your point fast—no fluff.",
    detail: "Cut through confusion with precise action words that eliminate unnecessary adjectives and adverbs."
  },
  {
    icon: Clock,
    title: "Tense & Time",
    description: "Choose the right verb form to place events precisely.",
    detail: "Master past, present, and future forms to communicate exactly when actions happen in your narrative."
  },
  {
    icon: Shield,
    title: "Confidence",
    description: "Sound decisive in essays, interviews, and emails.",
    detail: "Project authority and professionalism with well-chosen verbs that command attention and respect."
  }
];

export default function WhyVerbsMatter() {
  return (
    <section id="why-verbs" className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Why Verbs Matter</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Verbs are the engines of English sentences. Master them to transform your communication.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <Card 
                key={index} 
                className="p-6 md:p-8 hover-elevate transition-all duration-300"
                data-testid={`card-reason-${index}`}
              >
                <div className="mb-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary">
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-card-foreground mb-3">{reason.title}</h3>
                <p className="text-muted-foreground mb-3 font-medium">{reason.description}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{reason.detail}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

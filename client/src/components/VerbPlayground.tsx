import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Search } from "lucide-react";

const verbOfTheDay = {
  verb: "Accomplish",
  pronunciation: "/əˈkʌmplɪʃ/",
  meaning: "To successfully complete or achieve something",
  examples: [
    "She accomplished her goal of learning 100 new verbs this month.",
    "We can accomplish great things when we practice consistently.",
    "He accomplished the task ahead of schedule."
  ]
};

const irregularVerbs: Record<string, { present: string; past: string; pastParticiple: string }> = {
  be: { present: "am/is/are", past: "was/were", pastParticiple: "been" },
  have: { present: "have/has", past: "had", pastParticiple: "had" },
  do: { present: "do/does", past: "did", pastParticiple: "done" },
  go: { present: "go/goes", past: "went", pastParticiple: "gone" },
  see: { present: "see/sees", past: "saw", pastParticiple: "seen" },
  take: { present: "take/takes", past: "took", pastParticiple: "taken" },
  get: { present: "get/gets", past: "got", pastParticiple: "gotten" },
  make: { present: "make/makes", past: "made", pastParticiple: "made" },
  know: { present: "know/knows", past: "knew", pastParticiple: "known" },
  think: { present: "think/thinks", past: "thought", pastParticiple: "thought" },
  come: { present: "come/comes", past: "came", pastParticiple: "come" },
  give: { present: "give/gives", past: "gave", pastParticiple: "given" },
  run: { present: "run/runs", past: "ran", pastParticiple: "run" },
  write: { present: "write/writes", past: "wrote", pastParticiple: "written" },
  speak: { present: "speak/speaks", past: "spoke", pastParticiple: "spoken" },
  break: { present: "break/breaks", past: "broke", pastParticiple: "broken" },
  eat: { present: "eat/eats", past: "ate", pastParticiple: "eaten" },
  fall: { present: "fall/falls", past: "fell", pastParticiple: "fallen" },
  find: { present: "find/finds", past: "found", pastParticiple: "found" },
  feel: { present: "feel/feels", past: "felt", pastParticiple: "felt" },
  begin: { present: "begin/begins", past: "began", pastParticiple: "begun" },
  bring: { present: "bring/brings", past: "brought", pastParticiple: "brought" },
  buy: { present: "buy/buys", past: "bought", pastParticiple: "bought" },
  choose: { present: "choose/chooses", past: "chose", pastParticiple: "chosen" },
  drink: { present: "drink/drinks", past: "drank", pastParticiple: "drunk" },
  drive: { present: "drive/drives", past: "drove", pastParticiple: "driven" },
  forget: { present: "forget/forgets", past: "forgot", pastParticiple: "forgotten" },
  grow: { present: "grow/grows", past: "grew", pastParticiple: "grown" },
  hear: { present: "hear/hears", past: "heard", pastParticiple: "heard" },
  keep: { present: "keep/keeps", past: "kept", pastParticiple: "kept" },
  leave: { present: "leave/leaves", past: "left", pastParticiple: "left" },
  lose: { present: "lose/loses", past: "lost", pastParticiple: "lost" },
  meet: { present: "meet/meets", past: "met", pastParticiple: "met" },
  pay: { present: "pay/pays", past: "paid", pastParticiple: "paid" },
  read: { present: "read/reads", past: "read", pastParticiple: "read" },
  ride: { present: "ride/rides", past: "rode", pastParticiple: "ridden" },
  ring: { present: "ring/rings", past: "rang", pastParticiple: "rung" },
  rise: { present: "rise/rises", past: "rose", pastParticiple: "risen" },
  say: { present: "say/says", past: "said", pastParticiple: "said" },
  sell: { present: "sell/sells", past: "sold", pastParticiple: "sold" },
  send: { present: "send/sends", past: "sent", pastParticiple: "sent" },
  sing: { present: "sing/sings", past: "sang", pastParticiple: "sung" },
  sit: { present: "sit/sits", past: "sat", pastParticiple: "sat" },
  sleep: { present: "sleep/sleeps", past: "slept", pastParticiple: "slept" },
  stand: { present: "stand/stands", past: "stood", pastParticiple: "stood" },
  steal: { present: "steal/steals", past: "stole", pastParticiple: "stolen" },
  swim: { present: "swim/swims", past: "swam", pastParticiple: "swum" },
  teach: { present: "teach/teaches", past: "taught", pastParticiple: "taught" },
  tell: { present: "tell/tells", past: "told", pastParticiple: "told" },
  throw: { present: "throw/throws", past: "threw", pastParticiple: "thrown" },
  understand: { present: "understand/understands", past: "understood", pastParticiple: "understood" },
  wear: { present: "wear/wears", past: "wore", pastParticiple: "worn" },
  win: { present: "win/wins", past: "won", pastParticiple: "won" },
};

function conjugateVerb(verb: string) {
  const lowerVerb = verb.toLowerCase().trim();
  
  if (irregularVerbs[lowerVerb]) {
    return irregularVerbs[lowerVerb];
  }
  
  const base = lowerVerb;
  let present = `${base}/${base}s`;
  let past = base;
  let pastParticiple = base;
  
  if (base.endsWith('e')) {
    past = `${base}d`;
    pastParticiple = `${base}d`;
  } else if (base.match(/[^aeiou][aeiou][^aeiou]$/)) {
    const doubled = base + base[base.length - 1];
    past = `${doubled}ed`;
    pastParticiple = `${doubled}ed`;
  } else if (base.endsWith('y') && !base.match(/[aeiou]y$/)) {
    past = `${base.slice(0, -1)}ied`;
    pastParticiple = `${base.slice(0, -1)}ied`;
  } else {
    past = `${base}ed`;
    pastParticiple = `${base}ed`;
  }
  
  return { present, past, pastParticiple };
}

export default function VerbPlayground() {
  const [inputVerb, setInputVerb] = useState("");
  const [conjugation, setConjugation] = useState<{ present: string; past: string; pastParticiple: string } | null>(null);

  const handleConjugate = () => {
    if (inputVerb.trim()) {
      console.log(`Conjugating: ${inputVerb}`);
      const result = conjugateVerb(inputVerb);
      setConjugation(result);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleConjugate();
    }
  };

  return (
    <section id="verb-playground" className="py-16 md:py-24 bg-accent/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Verb Playground</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Practice and explore with our interactive verb tools
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="p-6 md:p-8">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-primary" />
              <Badge variant="default" className="text-xs">Daily Pick</Badge>
            </div>
            <h3 className="text-2xl font-bold text-card-foreground mb-2">Verb of the Day</h3>
            <div className="mb-4">
              <div className="text-3xl font-bold text-primary mb-1">{verbOfTheDay.verb}</div>
              <div className="text-sm text-muted-foreground mb-3">{verbOfTheDay.pronunciation}</div>
              <p className="text-card-foreground font-medium mb-4">{verbOfTheDay.meaning}</p>
            </div>
            <div className="space-y-3">
              <p className="text-sm font-semibold text-foreground">Examples:</p>
              {verbOfTheDay.examples.map((example, index) => (
                <div key={index} className="pl-4 border-l-2 border-primary/30">
                  <p className="text-sm text-muted-foreground leading-relaxed">{example}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6 md:p-8">
            <div className="flex items-center gap-2 mb-4">
              <Search className="w-5 h-5 text-primary" />
              <h3 className="text-2xl font-bold text-card-foreground">Quick Conjugator</h3>
            </div>
            <p className="text-muted-foreground mb-6">
              Enter any verb to see its conjugation forms instantly
            </p>
            
            <div className="flex gap-2 mb-6">
              <Input
                type="text"
                placeholder="Enter a verb (e.g., run, write, study)"
                value={inputVerb}
                onChange={(e) => setInputVerb(e.target.value)}
                onKeyPress={handleKeyPress}
                className="flex-1"
                data-testid="input-verb"
              />
              <Button 
                onClick={handleConjugate}
                data-testid="button-conjugate"
              >
                Conjugate
              </Button>
            </div>

            {conjugation && (
              <div className="space-y-4 animate-in fade-in duration-300">
                <div className="grid grid-cols-1 gap-3">
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <div className="text-xs font-semibold text-muted-foreground mb-1">Simple Present</div>
                    <div className="text-lg font-semibold text-foreground" data-testid="text-present">
                      {conjugation.present}
                    </div>
                  </div>
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <div className="text-xs font-semibold text-muted-foreground mb-1">Simple Past</div>
                    <div className="text-lg font-semibold text-foreground" data-testid="text-past">
                      {conjugation.past}
                    </div>
                  </div>
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <div className="text-xs font-semibold text-muted-foreground mb-1">Past Participle</div>
                    <div className="text-lg font-semibold text-foreground" data-testid="text-participle">
                      {conjugation.pastParticiple}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>
    </section>
  );
}

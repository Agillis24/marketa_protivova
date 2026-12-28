import { ChevronDown } from 'lucide-react';

const questions = [
  {
    question: 'Jaké právní služby poskytujete?',
    answer:
      'Zaměřuji se na občanské právo včetně převodů nemovitostí a darovacích smluv, trestní právo (obhajoba i zastupování poškozených) a rozvodové právo (rozvody, úprava péče o děti a výživného, vypořádání společného jmění manželů). Zakládám také společnosti a družstva včetně převodů podílů a poskytuji advokátní úschovy peněz a listin.',
  },
  {
    question: 'Kolik právní služby stojí?',
    answer:
      'Odměna se řídí naší dohodou, nejčastěji je hodinová nebo paušální. Pokud si ji nesjednáme, platí advokátní tarif (vyhláška č. 177/1996 Sb.). Vedle odměny mi náleží náhrada hotových výdajů a náhrada za promeškaný čas. Mohu požádat o přiměřenou zálohu.',
  },
  {
    question: 'Kde máte kancelář?',
    answer:
      'Kancelář mám v Praze na adrese Politických vězňů 1531/9, Praha 1 – Nové Město. Sídlo je v Kladně na adrese Vašatova 1499. Osobní schůzku si prosím domluvte předem telefonicky nebo e-mailem.',
  },
  {
    question: 'Je možná konzultace online?',
    answer: 'Ano, konzultace probíhají osobně i online.',
  },
  {
    question: 'Jak vás mohu kontaktovat?',
    answer:
      'Telefonicky na čísle +420 602 662 167, e-mailem na protivova@volny.cz nebo přes kontaktní formulář na této stránce.',
  },
];

// Strukturovaná data vznikají ze stejných textů, takže vždy odpovídají tomu, co návštěvník vidí.
const structuredData = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: questions.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
}).replace(/</g, '\\u003c');

export function Faq() {
  return (
    <section id="caste-dotazy" className="py-12 md:py-20 px-4 bg-white">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12 space-y-4">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-primary px-4">Časté dotazy</h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full" />
        </div>

        {/* <details> funguje i bez JavaScriptu a prohlížeč v něm umí hledat. */}
        <div className="space-y-3">
          {questions.map(({ question, answer }) => (
            <details
              key={question}
              className="group rounded-xl border border-border/50 bg-muted/20 open:border-accent/50 transition-colors"
            >
              <summary className="flex items-center justify-between gap-4 p-4 md:p-5 cursor-pointer list-none rounded-xl font-medium text-base md:text-lg text-primary [&::-webkit-details-marker]:hidden">
                {question}
                <ChevronDown
                  className="w-5 h-5 text-accent flex-shrink-0 transition-transform motion-reduce:transition-none group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="px-4 md:px-5 pb-4 md:pb-5 text-sm md:text-base text-foreground/70 leading-relaxed">{answer}</p>
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} />
    </section>
  );
}

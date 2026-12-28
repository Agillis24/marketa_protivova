import { type FormEvent, useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Checkbox } from './ui/checkbox';
import { Label } from './ui/label';

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    consent: false,
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitted(false);
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const form = e.currentTarget;
      const payload = Object.fromEntries(new FormData(form));

      // Endpoint /ajax/ vrací JSON s výsledkem. Běžný endpoint vrací HTML stránku
      // se stavem 200 i ve chvíli, kdy se e-mail neodeslal (např. neaktivovaný formulář).
      const response = await fetch('https://formsubmit.co/ajax/protivova@volny.cz', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result: { success?: string | boolean } | null = await response.json().catch(() => null);
      if (!response.ok || String(result?.success) !== 'true') {
        throw new Error('Nepodařilo se odeslat formulář.');
      }

      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        message: '',
        consent: false,
      });
    } catch {
      setSubmitError('Odeslání se nepodařilo. Zkuste to prosím znovu, nebo mi zavolejte na +420 602 662 167.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="kontakt" className="py-12 md:py-20 px-4 bg-white">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12 space-y-4">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-primary px-4">
            Napište mi, ozvu se co nejdříve
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full" />
          <p className="text-base md:text-lg text-foreground/70 mt-6 px-4">
            Krátce popište svůj právní problém nebo dotaz.
          </p>
        </div>

        {/* Form */}
        <form 
          onSubmit={handleSubmit}
          className="space-y-5 md:space-y-6 bg-muted/20 p-6 md:p-8 lg:p-10 rounded-2xl border border-border/50"
          aria-label="Kontaktní formulář"
        >
          {/* FormSubmit Configuration */}
          <input type="hidden" name="_captcha" value="false" />
          <input type="hidden" name="_subject" value="Nový dotaz z webu marketaprotivova.cz" />
          <input type="hidden" name="_template" value="table" />
          <input type="text" name="_honey" autoComplete="off" style={{ display: 'none' }} tabIndex={-1} aria-hidden="true" />
          
          {/* Name */}
          <div className="space-y-2">
            <Label htmlFor="name" className="text-sm md:text-base">
              Jméno a příjmení *
            </Label>
            <Input
              id="name"
              name="name"
              autoComplete="name"
              type="text"
              required
              placeholder="Jan Novák"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="bg-white border-border/50 focus:border-accent h-11 md:h-12 text-base"
            />
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm md:text-base">
              E-mail *
            </Label>
            <Input
              id="email"
              name="email"
              autoComplete="email"
              type="email"
              required
              placeholder="jan.novak@email.cz"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="bg-white border-border/50 focus:border-accent h-11 md:h-12 text-base"
            />
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <Label htmlFor="phone" className="text-sm md:text-base">
              Telefon
            </Label>
            <Input
              id="phone"
              name="phone"
              autoComplete="tel"
              type="tel"
              placeholder="+420 123 456 789"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="bg-white border-border/50 focus:border-accent h-11 md:h-12 text-base"
            />
          </div>

          {/* Message */}
          <div className="space-y-2">
            <Label htmlFor="message" className="text-sm md:text-base">
              Zpráva *
            </Label>
            <Textarea
              id="message"
              name="message"
              required
              placeholder="Popište stručně svůj právní problém (např. rozvod, trestní řízení, smlouva, dluhy)…"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="bg-white border-border/50 focus:border-accent min-h-[120px] md:min-h-[150px] text-base resize-none"
            />
          </div>

          {/* Consent Checkbox */}
          <div className="flex items-start gap-3 pt-2">
            <Checkbox
              id="consent"
              name="consent"
              required
              checked={formData.consent}
              onCheckedChange={(checked) => setFormData({ ...formData, consent: checked === true })}
              className="mt-1 border-primary/60"
            />
            <div className="space-y-1 text-xs md:text-sm text-foreground/70">
              <Label htmlFor="consent" className="text-xs md:text-sm cursor-pointer leading-relaxed">
                Souhlasím se zpracováním osobních údajů za účelem zodpovězení mého dotazu. *
              </Label>
              {/* V novém okně, aby návštěvník nepřišel o rozepsanou zprávu. */}
              <a
                href="/ochrana-osobnich-udaju/"
                target="_blank"
                rel="noopener"
                className="inline-block text-primary underline decoration-accent underline-offset-2 hover:decoration-primary"
              >
                Zásady ochrany osobních údajů<span className="sr-only"> (otevře se v novém okně)</span>
              </a>
            </div>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting}
            className="w-full bg-accent hover:bg-accent/90 text-accent-foreground py-5 md:py-6 text-base md:text-lg rounded-xl shadow-lg hover:shadow-xl transition-all mt-6 md:mt-8"
          >
            <Send className="mr-2 h-4 w-4 md:h-5 md:w-5" />
            {isSubmitting ? 'Odesílám...' : 'Odeslat zprávu'}
          </Button>

          {/* Stav odeslání: pod tlačítkem, takže nic nad ním neposkakuje */}
          <div aria-live="polite" aria-atomic="true">
            {isSubmitted && (
              <div className="p-5 bg-green-50 border border-green-200 rounded-xl">
                <div className="flex items-center gap-3 text-green-800">
                  <CheckCircle2 className="w-6 h-6 flex-shrink-0" />
                  <p className="text-base font-medium">
                    Děkuji, zpráva byla odeslána. Ozvu se vám co nejdříve.
                  </p>
                </div>
              </div>
            )}

            {submitError && (
              <div className="p-5 bg-red-50 border border-red-200 rounded-xl">
                <p className="text-base font-medium text-red-800">
                  {submitError}
                </p>
              </div>
            )}
          </div>

          {/* Info Note */}
          <div className="flex items-start gap-2 pt-4">
            <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5 text-accent flex-shrink-0 mt-0.5" />
            <p className="text-xs md:text-sm text-foreground/70">
              Formulář je odesílán šifrovaně. Odpovím vám v nejbližším možném termínu.
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}

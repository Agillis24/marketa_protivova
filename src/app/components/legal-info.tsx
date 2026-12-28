import { LegalPage } from './legal-page';

export function LegalInfo() {
  return (
    <LegalPage title="Právní informace">
      {/* A. Úvodní ustanovení */}
      <section className="space-y-3">
        <h2 className="font-semibold text-lg md:text-xl text-primary">
          A. Úvodní ustanovení
        </h2>
        <p>
          Mgr. Markéta Protivová, advokátka, IČO: 66243831, se sídlem Vašatova 1499, 272 01 Kladno (dále jen „advokát“), je zapsána v seznamu advokátů vedeném Českou advokátní komorou pod evidenčním č. 04874 a je tak v souladu se zákonem č. 85/1996 Sb., o advokacii, v platném znění, oprávněna k poskytování právních služeb.
        </p>
      </section>

      {/* B. Mimosoudní řešení sporů */}
      <section className="space-y-3">
        <h2 className="font-semibold text-lg md:text-xl text-primary">
          B. Mimosoudní řešení sporů
        </h2>
        <p>
          Pověřeným subjektem mimosoudního řešení spotřebitelských sporů pro oblast sporů mezi advokátem a klientem (spotřebitelem) ze smluv o poskytování právních služeb je na základě zákona č. 634/1992 Sb., o ochraně spotřebitele, v platném znění, Česká advokátní komora. Více informací o tomto způsobu řešení sporů je k dispozici na internetových stránkách pověřeného subjektu{' '}
          <a
            href="https://www.cak.cz"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline decoration-accent underline-offset-2 hover:decoration-primary"
          >
            www.cak.cz
          </a>
          . Uvedené neplatí pro klienty, kteří jsou podnikateli.
        </p>
      </section>

      {/* C. Odměna */}
      <section className="space-y-3">
        <h2 className="font-semibold text-lg md:text-xl text-primary">
          C. Odměna
        </h2>
        <p>
          Právní služby jsou advokátem poskytovány klientům zpravidla za odměnu s tím, že advokát může od klientů žádat složení přiměřené zálohy. Odměna advokáta, resp. její výše, se řídí smlouvou s klientem (nejčastěji se sjednává jako hodinová či paušální), případně, nebyla-li sjednána, řídí se příslušnými ustanoveními vyhlášky Ministerstva spravedlnosti č. 177/1996 Sb., advokátního tarifu, v platném znění. Vedle odměny za poskytování právních služeb advokátovi náleží též náhrada hotových výdajů a náhrada za promeškaný čas.
        </p>
      </section>

      {/* D. Obsah stránek */}
      <section className="space-y-3">
        <h2 className="font-semibold text-lg md:text-xl text-primary">
          D. Obsah stránek
        </h2>
        <p>
          Advokát nijak neručí za správnost a úplnost informací uvedených na těchto webových stránkách. Jejich obsah je výlučně obecné informativní povahy, nenahrazuje placené právní služby a nelze jej v žádném případě považovat za právní či odbornou radu ve smyslu § 2950 zákona č. 89/2012 Sb., občanský zákoník, v platném znění. V případě, že potřebujete odbornou právní radu pro váš individuální případ, obraťte se prosím na adresu{' '}
          <a
            href="mailto:protivova@volny.cz"
            className="text-primary underline decoration-accent underline-offset-2 hover:decoration-primary"
          >
            protivova@volny.cz
          </a>
          .
        </p>
      </section>

      {/* E. Duševní vlastnictví */}
      <section className="space-y-3">
        <h2 className="font-semibold text-lg md:text-xl text-primary">
          E. Duševní vlastnictví
        </h2>
        <p>
          Obsah těchto webových stránek může být chráněn právem duševního vlastnictví dle platných právních předpisů České republiky. S žádostí o jeho využití se můžete obrátit na adresu{' '}
          <a
            href="mailto:protivova@volny.cz"
            className="text-primary underline decoration-accent underline-offset-2 hover:decoration-primary"
          >
            protivova@volny.cz
          </a>
          .
        </p>
      </section>
    </LegalPage>
  );
}

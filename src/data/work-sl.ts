import type { Category, WorkText } from "./work-content";

export const slWork = {

  "delohub-si": {
    summary: "Slovenski zaposlitveni portal povezuje iskanje zaposlitev, prijave kandidatov in objavo delovnih mest.",
    status: "Preverjeno v CI · preizkus gostovanja še čaka",
    verification: "Decembrsko preverjanje po združitvi sprememb je zajelo preizkuse zaledja in vmesnika, pogodbene preizkuse, preizkuse v brskalniku in zagon produkcijskega vsebnika. Opravila v ozadju, pošta, zasebna hramba in obnova v gostovanem preizkusnem okolju še čakajo na preverjanje.",
    problem: "Kandidati iščejo delo po slovenskih regijah in občinah, spremljajo prijave ter nadzorujejo dostop do življenjepisov. Delodajalci potrebujejo objavo oglasov in pregled prijav.",
    solution: "Vmesnik Vue uporablja API v Laravelu za iskanje zaposlitev, profile kandidatov, objavo oglasov, pregled prijav in moderiranje. PostgreSQL hrani podatke portala. Ločen proces izvaja opravila iz čakalne vrste, API pa nadzoruje dostop do zasebne hrambe življenjepisov.",
    decisions: ["Pravice kandidatov, delodajalcev in skrbnikov se preverjajo s pravili v Laravelu.", "Življenjepisi so zasebni, dostop pa je omejen na pripadajočo prijavo.", "Preizkusi v brskalniku uporabljajo vzorčne račune in dokumente.", "Pred objavo v preizkusnem okolju CI preveri zagon produkcijskega vsebnika in izvajalca opravil."],
    architecture: ["Vmesnik Vue", "Laravel API in Sanctum", "PostgreSQL in zasebna hramba", "Redis in izvajalec opravil"],
    imageAlt: "Začetna stran DeloHubSI z iskalnikom zaposlitev in regionalnimi filtri",
    imageCaption: "Iskanje zaposlitev na začetni strani DeloHubSI.",
  },
  wtfcode: {
    summary: "Zemljevidi repozitorijev z navedbami iz kode pomagajo razvijalcem razumeti neznan projekt pred spremembami.",
    status: "Pilot preizkušen v vsebniku · gostovani pilot še čaka",
    verification: "Decembrski pilot v CI je preveril uvoz javnega repozitorija, obdelavo v ozadju ter izvoz in izbris računa. Gostovana podatkovna zbirka je neaktivna. Preverjanje gostovanega okolja in preostalih varnostnih opozoril za slike vsebnikov še čaka.",
    problem: "Pri delu z neznano kodo razvijalec potrebuje pregled povezav med deli sistema in sklice na izvorno kodo.",
    solution: "Aplikacija PHP koordinira statično analizo v ločenih, omejenih procesih PHP in Node. Rezultati se prikažejo kot grafi odvisnosti, zemljevidi poti in podlaga za presojo vpliva sprememb.",
    decisions: ["Uvožena koda se obravnava kot nezaupanja vreden vhod brez namestitve odvisnosti ali zagona kode.", "Daljše analize tečejo prek trajne čakalne vrste z začasnim prevzemom opravila in omejenimi ponovitvami.", "Podatki za povezavo z zbirko in ključi GitHub App ostanejo na strežniku.", "Opravila obdeluje ločen nadzorovan proces."],
    architecture: ["Spletni vmesnik PHP", "Čakalna vrsta v PostgreSQL", "Nadzorovan izvajalec opravil", "Ločeni statični analizatorji"],
    imageAlt: "Vmesnik WTFCode s pregledom analiziranega repozitorija",
    imageCaption: "Shranjena analiza vmesnika RealWorld API v lokalnem primeru WTFCode.",
  },
  borza: {
    summary: "Finančno izobraževanje z vajami odločanja in obvladovanja tveganja v simuliranem okolju.",
    status: "Javna stran · zaledje ni na voljo",
    verification: "Preverjanje 14. oktobra 2026 je potrdilo javno objavo vmesnika s popravljenim naslovom API-ja na Renderju. Varnostni popravek zaledja je prestal CI in slika se zgradi. Za zagon API-ja manjka dostop do obstoječe podatkovne zbirke. Funkcije z uporabniškim računom še niso preverjene.",
    problem: "Začetniki potrebujejo povezavo med finančno teorijo in odločitvami, ki jih vadijo, ter jasne meje pri razlagi tveganja in simuliranih rezultatov.",
    solution: "Večjezični vmesnik Next.js povezuje učne vsebine, kvize, kalkulatorje in ponovljive scenarije. FastAPI upravlja napredek uporabnikov. SQLAlchemy in Alembic skrbita za podatkovni sloj in migracije.",
    decisions: ["Učne vsebine so pod nadzorom različic.", "Postopek in obvladovanje tveganja se ocenjujeta ločeno od dobička in izgube.", "Javne vaje so ločene od podatkov prijavljenih uporabnikov.", "Spremembe sheme potekajo prek migracij, ločeno od zagona aplikacije."],
    architecture: ["Next.js na Vercelu", "FastAPI na Renderju", "SQLAlchemy in Alembic", "Supabase PostgreSQL"],
    imageAlt: "Nemška javna začetna stran Borza Academy",
    imageCaption: "Javna začetna stran akademije v nemščini.",
    demoLabel: "Odprite javno stran",
  },
  "avtonet-garage": {
    "summary": "Shranjevanje avtomobilskih oglasov in primerjava cen skozi čas.",
    "status": "Razširitev za Chrome",
    "verification": "Repozitorij loči objavljeni paket od nadgradnje. Objava nadgradnje še ni potrjena.",
    "problem": "Pri več shranjenih oglasih je spremembe cen težko opaziti.",
    "solution": "Razširitev v brskalniku lokalno hrani oglase in zgodovino cen.",
    "decisions": [
      "Vsak oglas ima svojo zgodovino.",
      "Shranjena cena je ločena od trenutne."
    ],
    "architecture": [
      "Oglas",
      "Razširitev",
      "Lokalna garaža",
      "Zgodovina cen"
    ],
    "imageAlt": "Shranjeni oglasi v razširitvi AvtoNetGaraža"
  },
  "youtube-focus": {
    "summary": "Skrijte moteče elemente na YouTubu in časovno omejite ogled.",
    "status": "Razširitev za Chrome",
    "verification": "Repozitorij opisuje objavljeni paket. Novejše možnosti so del ločene nadgradnje.",
    "problem": "Ogled enega videa se hitro spremeni v dolgotrajno brskanje.",
    "solution": "Razširitev skrije izbrane elemente in začasno omeji ogled.",
    "decisions": [
      "Omejitev je časovno določena.",
      "Nastavitve se shranijo lokalno."
    ],
    "architecture": [
      "Nastavitve",
      "Shramba razširitve",
      "Prikaz strani"
    ],
    "imageAlt": "Začetna stran YouTuba brez motečih elementov"
  },
  "recepti": {
    "summary": "Družinska kuharska knjiga z recepti, fotografijami in predpomnilnikom za delo brez povezave.",
    "status": "Aplikacija PWA z orodjem Vite",
    "verification": "V lokalnem preizkusu v Chromiumu smo po aktivaciji storitvenega delavca brez povezave znova odprli seznam in recept. Pravice gospodinjstev in sinhronizacija fotografij še niso preverjene.",
    "problem": "Recept mora biti pri roki tudi ob prekinitvi povezave.",
    "solution": "Aplikacija povezuje zbirko receptov, fotografije, prijavo in predpomnjenje v brskalniku.",
    "decisions": [
      "Zbirka receptov je del aplikacije.",
      "Prijava je ločena od obdelave fotografij."
    ],
    "architecture": [
      "Vite in TypeScript",
      "Recepti",
      "Service worker",
      "Supabase Auth"
    ],
    "imageAlt": "Iskalnik, kategorije in fotografije receptov",
    "imageCaption": "Kuharska knjiga v lokalnem okolju Vite v brskalniku Chromium."
  },
} satisfies Record<string, WorkText>;

export type WorkSlug = keyof typeof slWork;
export const categoriesBySlug: Record<WorkSlug, Category> = {
  recepti: "household",
  "delohub-si": "marketplace",
  wtfcode: "tools",
  borza: "learning",
  "avtonet-garage": "extensions",
  "youtube-focus": "extensions",
};

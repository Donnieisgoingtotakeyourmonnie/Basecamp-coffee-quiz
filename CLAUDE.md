# Basecamp Coffee — Project Context

Je werkt als nieuwe manager bij **Basecamp Coffee**, een regionaal koffieketen.
Je missie: het falende loyaliteitsprogramma in 3 maanden omdraaien.

---

## Het Probleem

Het loyaliteitsprogramma heeft geen persoonlijkheid. Het is een generieke puntenteller
die klanten niet betrokken houdt. Campagnes mislukten keer op keer omdat ze de
mechanica van concurrenten kopieerden zonder de emotionele basis te begrijpen.

**Kern diagnose:**
> "Basecamp verwisselde mechanica met betekenis."
> "Your coffee has personality. Your rewards program doesn't."

---

## De Alarmerende Metrics

| Metric | Start | Nu | Trend |
|--------|-------|----|-------|
| Maandelijks actieve gebruikers | 1.200 | 480 | ↓ -60% |
| 30-dagen retentie | 45% | 27% | ↓ -40% |
| 90-dagen retentie | 28% | 14% | ↓ -50% |
| ROI programma | 1,8x | 0,5x | ↓ bijna negatief |
| Kosten per lid | €8,50 | €14,50 | ↑ +70% |
| Leden in laagste tier | 72% | 89% | niemand klimt op |
| Brand NPS | 67 | — | sterk |
| Rewards NPS | 12 | — | zwak |

**De kloof van 55 punten tussen Brand NPS en Rewards NPS is het bewijs:
de koffie werkt. Het programma niet.**

---

## De Oplossing: Coffee Personality Quiz

Maak van Basecamp Rewards geen punten-app — maak het een **koffie-ontdekkingsreis**.

**Kernidee:** Klanten ontdekken wie zij zijn als koffiedrinker. Het programma past
zich aan op hun persoonlijkheid, niet andersom.

**Bouwstenen:**
1. **Koffie-persoonlijkheidsquiz** bij inschrijving → profiel (bijv. "The Explorer", "The Ritualist", "The Purist")
2. **Gepersonaliseerde rewards** op basis van profiel
3. **Coffee Passport** — ontdekkingsbadges voor nieuwe origines/bereidingen
4. **Verdiende artefacten** bij mijlpalen (keramische beker bij 50 drankjes, tas bij 100)
5. **Community challenges** per seizoen
6. **"Jouw Koffiejaar"** — jaarlijkse Spotify Wrapped-stijl samenvatting

**Waarom dit werkt:**
- Geen enkele concurrent doet dit (lokaal noch nationaal)
- Klanten vragen er letterlijk om: "Help me mijn signature drink vinden"
- Barista's kunnen het gesprek al voeren — de quiz formaliseert wat ze al doen
- Goedkoop te testen, schaalbaar als het werkt

---

## Stakeholders

| Persoon | Rol | Prioriteit |
|---------|-----|-----------|
| **Dana** | Leidinggevende — wil ROI en meetbare resultaten | Hoog |
| **Store managers** | Uitvoering op de werkvloer | Medium |
| **Barista's** | Klantcontact — moeten het programma kunnen uitleggen | Hoog |
| **Klanten** | 4.120 leden, 83% niet betrokken | Kern |

---

## Brand Voice

- Warm, authentiek, persoonlijk — geen corporate taal
- Koffie als ontdekkingsreis, niet als transactie
- Barista's als gidsen, niet als kassiers
- Toon: vriendelijk expert, nieuwsgierig, uitnodigend

Zie `company-context/BRAND-VOICE.md` voor de volledige brand guide.

---

## Wat Er Al Gedaan Is

### Analyse (in `organized/` en `analysis/`)
- `action-items.md` — Marcus' notities gestructureerd
- `feedback-synthesis.md` — 4 maanden klantfeedback samengevat
- `leadership-update.md` — Leadership update voor Dana
- `loyalty-best-practices-actieplan.md` — Best practices + actieplan (web research)
- `trends.md` — Concurrent-analyse (Dutch Bros, Starbucks, Peet's, Evergreen, Roast & Co.)
- `campagne-findings.md` — 10 oude campagnes beoordeeld (7x ❌, 3x ⚠️ misschien)
- `comprehensive-research-synthesis.md` — Grote cross-analyse van alle bronnen
- `state-of-loyalty-program.md` — Strategisch memo voor Dana

### Reviews (in `organized/`)
- `review-sub-agents.md` — Feedback van Exec, Product Designer en Barista Lead

### Sub-agents (in `.claude/agents/`)
- `exec.md` — Leadership perspectief, ROI-gedreven
- `product-designer.md` — UX/emotie perspectief
- `barista-lead.md` — Werkvloer perspectief

---

## Next Steps

- [ ] **Pilot opzetten** — kleine test van de quiz (budget <€3K, 4-6 weken)
- [ ] **Target stellen** — 40% 30-dagen retentie als eerste mijlpaal
- [ ] **Quiz bouwen** — Module 2 van deze cursus
- [ ] **Barista training** — hoe het gesprek voeren aan de toonbank
- [ ] **Dana briefen** — state-of-loyalty-program presenteren

---

## Bestandsstructuur

```
cc4e-course/
├── CLAUDE.md                  ← Dit bestand
├── company-context/           ← Brand voice, bedrijfsinfo
├── inherited-chaos/           ← Geërfde chaos: data, feedback, campagnes
│   ├── member-data-summary.csv
│   ├── customer-feedback/     ← jan/feb/mar/apr feedback
│   ├── competitor-research/   ← Dutch Bros, Starbucks, Peet's, locals
│   └── old-campaigns/         ← 10 oude campagnes
├── organized/                 ← Onze analyses en outputs
├── analysis/                  ← Cross-analyses
├── reviews/                   ← Sub-agent feedback
├── templates/                 ← Leadership update template
└── .claude/agents/            ← Sub-agents: exec, product-designer, barista-lead
```

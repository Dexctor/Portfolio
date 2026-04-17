# DESIGN BRIEF V2 — BERTRAND ROSE
## Filmmaker Portfolio — Dernier cri 2026
## Guide pas-à-pas pour Claude Code (Agent Teams)

---

> **8 étapes indépendantes. Une étape = un agent ou un prompt.**
> Ne jamais tout envoyer d'un coup.

---

## VISION

Le site de Bertrand n'est pas un portfolio. C'est une **expérience cinématique interactive**.

Le visiteur doit ressentir la même énergie qu'en regardant un de ses recaps — du rythme, du mouvement, de la tension visuelle. Chaque scroll, chaque hover, chaque transition raconte quelque chose.

Inspirations directes :
- **Vercel.com** — la clarté, les grids, le noir absolu
- **Linear.app** — les gradients subtils, les blur effects, la typographie chirurgicale
- **Aceternity UI** — les hover effects dramatiques, les spotlights, les cards 3D
- **Magic UI** — les shimmer borders, les number tickers, les text reveals
- **Awwwards Film & TV** — les sites primés de réalisateurs (Gavin Schneider, Jason Bergh, 1820 Productions)

Le but reste double : **impressionner** (le site est une démo reel en soi) et **convertir** (contact en 3 clics).

---

## DIRECTION ARTISTIQUE

### Palette

```css
:root {
  --bg:            #000000;    /* Noir pur — pas de gris, du vrai noir */
  --bg-elevated:   #0A0A0A;    /* Surfaces surélevées, cards */
  --bg-subtle:     #111111;    /* Hover states, bordures actives */
  --border:        #1A1A1A;    /* Bordures par défaut */
  --border-hover:  #2A2A2A;    /* Bordures au hover */
  --text-primary:  #EDEDED;    /* Texte principal */
  --text-secondary:#888888;    /* Labels, métadonnées */
  --text-tertiary: #555555;    /* Texte très discret */
  --accent:        #C8A97E;    /* Or doux — CTAs uniquement */
  --accent-hover:  #D4B88A;    /* Or hover */
  --gradient-1:    #1a1a2e;    /* Pour gradients subtils */
  --gradient-2:    #16213e;    /* Bleu très sombre, presque invisible */
  --spotlight:     rgba(200, 169, 126, 0.08); /* Glow or derrière les éléments hero */
}
```

### Typographie

**UNE seule famille : Helvetica / Helvetica Neue.**

| Usage | Font | Weight | Tracking |
|---|---|---|---|
| Hero name "BERTRAND ROSE" | Helvetica Neue | 700 (Bold) | 0.15em |
| Titres de pages | Helvetica Neue | 500 (Medium) | 0.05em |
| Sous-titres, labels | Helvetica Neue | 300 (Light) | 0.1em, uppercase |
| Body text | Helvetica Neue | 300 (Light) | 0 |
| Boutons, CTAs | Helvetica Neue | 500 (Medium) | 0.12em, uppercase |
| Compteurs, chiffres | Helvetica Neue | 700 (Bold) | -0.02em |

> Helvetica n'est pas sur Google Fonts. Utiliser la stack système :
> `font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;`
> Ça charge instantanément (0 requête réseau pour les fonts).

### Effets signature du site

1. **Spotlight cursor** — pas un cercle qui suit la souris. Un gradient radial lumineux (200px, accent or très dilué) qui suit la souris et éclaire subtilement la zone. Comme un projecteur de scène. Desktop only.

2. **Grain cinéma** — overlay noise SVG, opacity 0.03, mix-blend-mode overlay, plein écran. Subtil mais donne la texture film.

3. **Gradient mesh backgrounds** — certaines sections ont un gradient mesh très sombre (noir → bleu nuit → noir) en fond, presque invisible mais qui donne de la profondeur.

4. **Reveal animations** — tout apparaît au scroll avec des animations GSAP. Rien n'est statique. Mais tout est smooth — ease "power3.out", rien de brusque.

5. **Magnetic buttons** — les boutons CTA suivent légèrement le curseur quand on s'en approche (GSAP magnetic effect).

6. **Smooth page transitions** — fade to black entre chaque page, 0.4s.

---

## COMPOSANTS 21st.dev / ACETERNITY / MAGIC UI

### Installation préalable (shadcn)

```bash
# Les composants essentiels à installer
pnpm dlx shadcn@latest add "https://21st.dev/r/magicui/number-ticker"
pnpm dlx shadcn@latest add "https://21st.dev/r/magicui/marquee"
pnpm dlx shadcn@latest add "https://21st.dev/r/magicui/blur-fade"
pnpm dlx shadcn@latest add "https://21st.dev/r/magicui/shimmer-button"
pnpm dlx shadcn@latest add "https://21st.dev/r/magicui/border-beam"
pnpm dlx shadcn@latest add "https://21st.dev/r/aceternity/spotlight"
pnpm dlx shadcn@latest add "https://21st.dev/r/aceternity/focus-cards"
pnpm dlx shadcn@latest add "https://21st.dev/r/aceternity/animated-testimonials"
pnpm dlx shadcn@latest add "https://21st.dev/r/aceternity/text-generate-effect"
pnpm dlx shadcn@latest add "https://21st.dev/r/aceternity/lamp"
```

> **POST-INSTALL** : ouvrir chaque composant, retirer Framer Motion, remplacer par GSAP.

### Mapping composants → sections

| Section | Composant | Effet |
|---|---|---|
| Hero — fond | `spotlight` (Aceternity) | Glow animé derrière le nom, donne un effet "sous les projecteurs" |
| Hero — titre | `text-generate-effect` (Aceternity) | Le nom apparaît lettre par lettre, pas un simple fade |
| Hero — CTA | `shimmer-button` (MagicUI) | Bouton avec effet shimmer lumineux qui parcourt la bordure |
| Vidéos — grid | `focus-cards` (Aceternity) | Hover = les voisines se blur/dim, la survolée prend le focus |
| Vidéos — cards | `border-beam` (MagicUI) | Bordure lumineuse animée autour de la carte hover |
| Presskit — chiffres | `number-ticker` (MagicUI) | Compteur animé 0 → valeur au scroll |
| Presskit — logos | `marquee` (MagicUI) | Défilement infini horizontal |
| Presskit — témoignages | `animated-testimonials` (Aceternity) | Carrousel avec photo + texte mot par mot |
| Presskit — section titre | `lamp` (Aceternity) | Effet lampe/glow au-dessus du titre de section |
| Toutes — text reveal | `blur-fade` (MagicUI) | Texte qui apparaît du flou au net au scroll |

---

## ÉTAPE 1 — SETUP + LAYOUT GLOBAL

### Fichiers à créer/modifier :

```
app/layout.tsx
app/globals.css
components/layout/SpotlightCursor.tsx
components/layout/GrainOverlay.tsx
components/layout/PageTransition.tsx
lib/gsap.ts
lib/utils.ts
tailwind.config.ts
```

### SpotlightCursor.tsx (remplace le cercle custom) :

```
- Div fixe plein écran, pointer-events none, z-index 50
- Background : radial-gradient(circle 200px, var(--spotlight), transparent)
- Position : suit la souris via GSAP .to avec duration 0.3, ease "power2.out"
- Le gradient se déplace avec un léger delay = effet projecteur smooth
- Quand la souris quitte la fenêtre, opacity → 0
- Mobile : masqué (inutile sans souris)
- PAS de cursor:none sur le body — on garde le curseur natif, le spotlight est un bonus visuel
```

### GrainOverlay.tsx :

```
- Position fixed, inset 0, z-index 9999, pointer-events none
- Background : SVG noise pattern inline en base64
- Opacity : 0.03
- Mix-blend-mode : overlay
```

### globals.css — Design tokens :

```css
/* Couleurs du site */
:root {
  --bg: #000000;
  --bg-elevated: #0A0A0A;
  --bg-subtle: #111111;
  --border: #1A1A1A;
  --border-hover: #2A2A2A;
  --text-primary: #EDEDED;
  --text-secondary: #888888;
  --text-tertiary: #555555;
  --accent: #C8A97E;
  --accent-hover: #D4B88A;
}

/* Forcer dark mode partout */
html { background: var(--bg); color: var(--text-primary); }

/* Smooth scroll */
html { scroll-behavior: smooth; }

/* Sélection texte en accent */
::selection { background: var(--accent); color: var(--bg); }
```

### layout.tsx :

```
- <html lang="fr" className="dark">
- <body> avec font-family stack Helvetica
- Inclure SpotlightCursor + GrainOverlay
- Meta : "Bertrand Rose — Réalisateur & Vidéaste"
```

### lib/gsap.ts :

```
- Enregistrer ScrollTrigger
- Exporter une fonction registerGSAP() appelée une fois dans le layout
```

### Résultat attendu :

Page noire avec le grain subtil, le spotlight qui suit la souris, scroll smooth. Fondation prête.

---

## ÉTAPE 2 — MENU BURGER

### Design :

```
FERMÉ :
- Coin haut droite (pas gauche — plus moderne), padding 32px
- Texte "MENU" en Helvetica 300, 12px, uppercase, letter-spacing 0.15em
- Pas de lignes burger classiques — juste le mot "MENU"
- Hover : le texte shift légèrement vers la gauche (x: -4px), opacity 1
- À côté : un petit cercle 8px rempli qui pulse (GSAP, scale 1→1.2→1, repeat -1)

OUVERT :
- Overlay plein écran, fond #000000 opacity 0.98
- Le mot "MENU" devient "FERMER" avec un crossfade
- Le contenu apparaît centré verticalement :

  RÉALISATIONS
    Recap
    Full Set
    Clip
  PHOTOS
  PRESSKIT
  CONTACT

- Chaque item : Helvetica 500, taille clamp(32px, 5vw, 64px)
- Sous-items : Helvetica 300, taille clamp(16px, 2vw, 22px), indent gauche 40px
- Couleur par défaut : var(--text-secondary)
- Hover : var(--text-primary) + slide-right 8px + une ligne horizontale
  qui s'étend de 0 à 40px à gauche du texte (GSAP width 0→40, 0.3s)
- Numérotation : chaque item principal a un numéro
  01 RÉALISATIONS
  02 PHOTOS
  03 PRESSKIT
  04 CONTACT
  Numéros en var(--text-tertiary), Helvetica 300, 14px

- En bas du menu : liens sociaux sur une ligne
  INSTAGRAM · YOUTUBE
  Helvetica 300, 12px, uppercase, letter-spacing 0.15em
  Couleur var(--text-tertiary), hover var(--accent)
```

### Animations GSAP :

```
OUVERTURE (0.8s total) :
1. Fond : clip-path circle(0% at top right) → circle(150% at top right)
   Duration 0.6s, ease "power4.inOut"
   (l'overlay s'ouvre comme un cercle qui s'expand depuis le bouton MENU)
2. Items : stagger fade-in + y: 40 → 0, opacity 0 → 1
   Stagger 0.06s, ease "power3.out", début après 0.3s
3. Numéros : apparaissent 0.05s avant chaque item text
4. Liens sociaux : fade-in après tous les items

FERMETURE (0.5s) :
1. Items : stagger inverse, y: 0 → -20, opacity → 0
2. Fond : clip-path circle(150%) → circle(0% at top right)
```

---

## ÉTAPE 3 — HERO ACCUEIL

### Design :

```
┌─────────────────────────────────────────────────┐
│                                         MENU ●  │
│                                                 │
│                                                 │
│                                                 │
│                                                 │
│                                                 │
│        BERTRAND                                 │  ← Helvetica Bold, clamp(48px, 10vw, 120px)
│        ROSE.                                    │     Aligné à gauche, pas centré
│                                                 │     Le point "." est en var(--accent)
│                                                 │
│        Réalisateur & Vidéaste événementiel       │  ← Helvetica Light, 16px, uppercase
│        Basé en France · Disponible partout       │     letter-spacing 0.1em, var(--text-secondary)
│                                                 │
│                                                 │
│        [ VOIR LE SHOWREEL ▶ ]                   │  ← shimmer-button (MagicUI)
│                                                 │     shimmer accent or sur les bords
│        [ ME CONTACTER ]                          │  ← Ghost button, border var(--border)
│                                                 │     hover border var(--accent), magnetic effect
│                                                 │
│                                                 │
│                                                 │
│  ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓  │
│  ▓▓▓▓ VIDÉO FOND ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓  │  ← Derrière tout
│  ▓▓▓▓ opacity 0.15, pas de blur ▓▓▓▓▓▓▓▓▓▓▓▓  │     Très sombre mais on devine le mouvement
│  ▓▓▓▓ grayscale(1) ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓  │     Grayscale pour pas distraire
│  ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓  │
│                                                 │
│  ────────────── Scroll ──────────────           │  ← Ligne horizontale qui s'anime
│                                                 │     au lieu d'un chevron
└─────────────────────────────────────────────────┘
```

### Spotlight derrière le nom :

Utiliser le composant `spotlight` d'Aceternity. Un glow or très dilué (var(--spotlight)) derrière "BERTRAND ROSE." qui pulse lentement (GSAP opacity 0.05 → 0.12, duration 3s, yoyo, repeat -1). Ça donne l'impression d'être sous les projecteurs d'une scène.

### Titre — text-generate-effect :

```
"BERTRAND" apparaît lettre par lettre (text-generate-effect Aceternity)
Puis "ROSE." apparaît 0.3s après, même effet
Le "." final est en var(--accent) — c'est la signature
Duration par lettre : 0.05s
Duration totale : ~0.8s
```

### Vidéo de fond :

```css
.hero-video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.15;
  filter: grayscale(1);
  z-index: 0;
}
```

PAS de blur cette fois. On veut voir le mouvement subtilement. Le grayscale empêche les couleurs de distraire. L'opacity basse fait que c'est une texture, pas une vidéo.

### CTA "VOIR LE SHOWREEL" :

```
- shimmer-button de MagicUI — effet shimmer lumineux qui parcourt la bordure
- Au click : ouvre un player vidéo overlay plein écran (le showreel complet)
- Player : fond noir, vidéo centrée, contrôles natifs, bouton fermer ✕
- Animation ouverture : scale 0.95 → 1, opacity 0 → 1, 0.4s
```

### Scroll indicator :

```
Pas un chevron — une ligne horizontale centrée (60px de large, 1px, var(--text-tertiary))
avec le mot "SCROLL" au-dessus en 10px, uppercase, letter-spacing 0.2em
La ligne pulse en largeur (60px → 80px → 60px, GSAP, repeat -1)
Disparaît après scrollY > 100px
```

---

## ÉTAPE 4 — PAGE RÉALISATIONS / RECAP

### Layout :

```
En-tête de page :
- "RECAP" en Helvetica Medium, clamp(32px, 5vw, 56px)
- Sous-titre : "Récapitulatifs événementiels" en Light, 14px, var(--text-secondary)
- Un compteur : "06 vidéos" aligné à droite, même style que sous-titre

Grid :
- 2 colonnes desktop (gap 24px), 1 colonne mobile
- Chaque carte : ratio 16:9
- Max-width : 1200px, centré, padding 80px horizontal
```

### Carte vidéo — focus-cards + border-beam :

```
ÉTAT NORMAL :
- Thumbnail image, ratio 16:9, border-radius 4px (à peine visible)
- Sous l'image : titre (Helvetica 500, 16px) + client (Helvetica 300, 13px, var(--text-secondary))
- Border : 1px solid var(--border)

ÉTAT HOVER :
- border-beam : une lumière (accent or) parcourt la bordure de la carte (MagicUI)
- L'image scale 1.03, transition 0.6s
- Les AUTRES cartes : opacity 0.3 + blur(2px) (focus-cards Aceternity)
- Sous l'image, le texte du client slide-up et un texte "▶ Regarder" apparaît en var(--accent)

ÉTAT CLICK :
- Ouvre VideoPlayer overlay plein écran
- Animation : la carte elle-même "s'expand" vers le plein écran
  (GSAP : on clone la position de la carte, puis on anime vers inset:0 en 0.5s)
- Player avec contrôles, fond noir
- Fermeture : ✕ en haut droite, Escape, click extérieur
- Animation retour : le player se "rétracte" vers la position de la carte
```

### Données mockées (6 vidéos) :

```typescript
const MOCK_VIDEOS = [
  { id: 1, title: "Summer Festival 2024", client: "Festival de Lille", category: "recap" },
  { id: 2, title: "Écho Lyrique — Saison 1", client: "Écho Lyrique", category: "recap" },
  { id: 3, title: "Nuit Électronique", client: "Warehouse Club", category: "recap" },
  { id: 4, title: "Mariage C & T", client: "Privé", category: "recap" },
  { id: 5, title: "Corporate Day", client: "Entreprise X", category: "recap" },
  { id: 6, title: "Concert Acoustique", client: "Artiste Y", category: "recap" },
];
```

### Scroll reveal :

```
Chaque carte : GSAP ScrollTrigger
- y: 80 → 0, opacity 0 → 1, duration 0.8s, stagger 0.12s
- ease "power3.out"
- trigger : quand le haut de la carte atteint 85% du viewport
```

---

## ÉTAPE 5 — FULL SET + CLIP

### Full Set `/realisations/full-set`

Liste verticale, design épuré type Linear :

```
┌─────────────────────────────────────────────────┐
│                                                 │
│  FULL SET                         04 captations │
│                                                 │
│  ┌─────────────────────────────────────────┐    │
│  │ 01                                      │    │
│  │ Summer Festival 2024 — Main Stage       │    │ Helvetica 500, 18px
│  │ Festival de Lille · 45min               │    │ Helvetica 300, 13px, gris
│  │                              YouTube ↗  │    │ Hover : toute la ligne bg #111
│  └─────────────────────────────────────────┘    │ + border-left 2px accent
│  ┌─────────────────────────────────────────┐    │
│  │ 02                                      │    │
│  │ ...                                     │    │
│  └─────────────────────────────────────────┘    │
│                                                 │
└─────────────────────────────────────────────────┘
```

Chaque item est un lien externe → YouTube, nouvel onglet.
Animation : border-left s'étend de 0 à 2px au hover (GSAP width).
Numérotation en var(--text-tertiary).

### Clip `/realisations/clip`

Même grid que Recap (focus-cards) mais :
- Sous chaque carte, en plus du titre/client :
  ```
  IG ↗  ·  YT ↗
  ```
  Icônes SVG 16px, var(--text-tertiary), hover var(--text-primary)
  Cliquables → ouvrent dans un nouvel onglet

---

## ÉTAPE 6 — PAGE PHOTOS

### Vue albums `/photos`

```
Grid 2 colonnes (desktop), 1 colonne (mobile), gap 16px
Chaque album :
- Cover image, ratio 3:2
- Overlay gradient du bas (transparent → noir 60%)
- Sur l'overlay : titre de l'album + "24 photos"
- Hover : overlay s'assombrit davantage + scale image 1.05
  + un trait horizontal apparaît sous le titre (GSAP width 0 → 60px)
- Pas de border-radius
```

### Vue album `/photos/[slug]`

```
- Titre de l'album en haut + bouton "← Retour" en haut à gauche
- Grid masonry : CSS columns, 3col desktop / 2 tablette / 1 mobile
- Gap 8px (serré, comme un contact sheet photo)
- Chaque photo : hover scale 1.02 + brightness 1.1
- Click → lightbox plein écran
```

### Lightbox :

```
- Fond noir pur
- Photo centrée, object-fit contain, max 90vw / 90vh
- Navigation : flèches clavier ← →, swipe mobile, boutons < > sur les côtés
- Compteur : "3 / 24" en bas centré, Helvetica 300, 12px
- Transition entre photos : opacity crossfade 0.3s
- Fermeture : ✕, Escape, click hors photo
```

---

## ÉTAPE 7 — PAGE PRESSKIT

C'est la page qui convertit. Elle vend Bertrand sans avoir l'air de vendre.

### Section 1 — Identity (lamp effect)

```
- Composant lamp (Aceternity) : glow en haut de la section qui illumine le titre
- "BERTRAND ROSE" en Helvetica Bold, 48px
- "Réalisateur & Vidéaste événementiel" en Light, 16px, var(--text-secondary)
- Deux colonnes en-dessous :
  Gauche : photo portrait (placeholder div gris 400x500px)
  Droite : bio courte en 4-5 lignes, Helvetica Light, 16px, line-height 1.8
  Texte qui apparaît avec blur-fade (MagicUI) au scroll
- GSAP : photo slide-in gauche, texte slide-in droite, ScrollTrigger
```

### Section 2 — Chiffres (number-ticker)

```
3 colonnes centrées :
  +150          +30          +5
  événements    artistes     ans d'expérience

- number-ticker MagicUI : animation 0 → valeur, 2.5s, ease out
- Trigger : ScrollTrigger quand la section entre dans le viewport
- Le "+" est en var(--accent)
- Labels en Helvetica 300, 13px, uppercase, var(--text-secondary)
- Chiffres en Helvetica Bold, clamp(48px, 6vw, 72px)
```

### Section 3 — Clients (marquee)

```
- marquee MagicUI : défilement horizontal infini
- 8 rectangles placeholder (120x40px, border 1px var(--border), border-radius 4px)
  avec le texte du nom du client dedans en var(--text-tertiary)
- Vitesse lente, pause au hover
- Deux rangées qui scrollent en sens opposés
```

### Section 4 — Témoignages (animated-testimonials)

```
- animated-testimonials Aceternity
- 3 témoignages mockés avec :
  - Photo : div ronde 60px gris placeholder
  - Citation : 2-3 lignes max
  - Nom + contexte (événement)
- Navigation dots en bas
- Animation texte mot par mot au changement
```

### Section 5 — Services

```
4 services, affichés en grid 2x2 (desktop) ou stack (mobile) :
Chaque service est une "card" :
  ┌──────────────────────────┐
  │ 01                       │ ← numéro en accent
  │                          │
  │ Recap événementiel       │ ← Helvetica 500, 20px
  │                          │
  │ Captation et montage     │ ← Helvetica 300, 14px, gris
  │ de vos événements en     │
  │ vidéo dynamique.         │
  └──────────────────────────┘
- Border 1px var(--border), hover border var(--border-hover)
- Hover : le numéro scale 1.2 (GSAP), la carte translate-y -4px
```

### Section 6 — CTA final

```
Centré, max-width 600px :
"Convaincu ?"                    ← Helvetica Bold, 40px
"Parlons de votre prochain       ← Helvetica Light, 16px, gris
 projet."

[ CONTACTEZ-MOI → ]             ← shimmer-button MagicUI, accent
[ TÉLÉCHARGER LE PRESSKIT ↓ ]   ← ghost button, border
```

---

## ÉTAPE 8 — PAGE CONTACT

### Design :

```
┌─────────────────────────────────────────────────┐
│                                         MENU ●  │
│                                                 │
│                                                 │
│  DISCUTONS DE                                   │  ← Helvetica Bold, clamp(36px, 6vw, 56px)
│  VOTRE PROJET.                                  │     Le "." en accent
│                                                 │
│  Un événement, un clip, une captation ?         │  ← Helvetica Light, 16px, gris
│  Décrivez votre projet, je reviens              │
│  vers vous sous 24h.                            │
│                                                 │
│                                                 │
│  ┌──────────────────────┐ ┌──────────────────┐  │
│  │ Nom / Prénom *       │ │ Nom de scène     │  │  ← Grid 2 colonnes
│  │ ________________     │ │ ________________ │  │     sur desktop
│  └──────────────────────┘ └──────────────────┘  │
│                                                 │
│  ┌──────────────────────┐ ┌──────────────────┐  │
│  │ Email *              │ │ Téléphone *      │  │
│  │ ________________     │ │ ________________ │  │
│  └──────────────────────┘ └──────────────────┘  │
│                                                 │
│  Type de projet                                 │
│  ┌──────┐ ┌──────────┐ ┌──────┐ ┌──────┐      │
│  │ Recap│ │ Full Set  │ │ Clip │ │Photo │      │  ← Pill buttons, pas des radios
│  └──────┘ └──────────┘ └──────┘ └──────┘      │     Click = toggle selected
│  ┌──────┐                                      │     Selected : bg accent, text noir
│  │Autre │                                      │     Default : border var(--border)
│  └──────┘                                      │
│                                                 │
│  ┌──────────────────────┐ ┌──────────────────┐  │
│  │ Date approximative   │ │ Lieu             │  │
│  │ ________________     │ │ ________________ │  │
│  └──────────────────────┘ └──────────────────┘  │
│                                                 │
│  ┌─────────────────────────────────────────┐    │
│  │ Votre message                           │    │
│  │                                         │    │
│  │ ______________________________________ │    │  ← Textarea, min-height 120px
│  │                                         │    │
│  └─────────────────────────────────────────┘    │
│                                                 │
│           [ ENVOYER → ]                         │  ← shimmer-button accent
│                                                 │
│                                                 │
│  ─────────────────────────────────────────      │
│                                                 │
│  Ou directement                                 │
│                                                 │
│  Instagram    @brfilmmaker ↗                    │  ← Hover accent
│  Email        contact@bertrandrose.fr ↗         │
│  YouTube      Bertrand Rose ↗                   │
│                                                 │
└─────────────────────────────────────────────────┘
```

### Style des inputs :

```css
input, textarea {
  background: transparent;
  border: none;
  border-bottom: 1px solid var(--border);
  color: var(--text-primary);
  font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
  font-weight: 300;
  font-size: 15px;
  padding: 14px 0;
  width: 100%;
  transition: border-color 0.3s ease;
}

input:focus, textarea:focus {
  outline: none;
  border-bottom-color: var(--accent);  /* Or au focus, pas blanc */
}

label {
  font-size: 12px;
  font-weight: 300;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-tertiary);
}
```

### Pill buttons (type de projet) :

```css
.pill {
  padding: 8px 20px;
  border: 1px solid var(--border);
  border-radius: 100px;
  font-size: 13px;
  font-weight: 300;
  letter-spacing: 0.05em;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.3s;
}

.pill:hover {
  border-color: var(--border-hover);
  color: var(--text-primary);
}

.pill.selected {
  background: var(--accent);
  border-color: var(--accent);
  color: var(--bg);
  font-weight: 500;
}
```

### Fonctionnel :

```
- React Hook Form pour la gestion du formulaire
- Validation : nom, email (format), téléphone requis
- API route app/api/contact/route.ts → console.log(data) + return { ok: true }
- Après envoi : le formulaire fade-out, remplacé par :
  "Merci [prénom]. Votre message a bien été envoyé.
   Je reviens vers vous sous 24h."
  En Helvetica Light, 18px, centré
  Avec un bouton "← Retour à l'accueil"
```

---

## RÉCAPITULATIF AGENT TEAM

| Agent | Étape(s) | Fichiers scope | Dépendance |
|---|---|---|---|
| layout | 1 | globals.css, SpotlightCursor, GrainOverlay, lib/gsap.ts, layout.tsx, tailwind.config | Aucune |
| menu-hero | 2 + 3 | BurgerMenu, HeroVideo, page.tsx | layout |
| videos-photos | 4 + 5 + 6 | VideoGrid, VideoCard, VideoPlayer, AlbumGrid, Lightbox, toutes les pages realisations/ et photos/ | layout |
| presskit-contact | 7 + 8 | Bio, Stats, ClientLogos, Testimonials, ContactForm, pages presskit/ contact/ api/contact/ | layout |

---

## NOTES CLAUDE CODE

- **Helvetica** : stack système, PAS de Google Fonts, PAS de @import. Juste `font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;`
- **Composants 21st.dev** : les installer AVANT de lancer les agents, puis chaque agent les customise
- **GSAP partout** — retirer Framer Motion de chaque composant 21st.dev installé
- **Données mockées** — pas de CMS, tout est hardcodé
- **Vidéo placeholder** : div noire ou vidéo locale, jamais de lien cassé
- **Mobile responsive** : toujours coder mobile first
- **Pas de border-radius excessif** — 4px max, souvent 0. C'est sharp, pas bubbly.
- **Pas d'emoji, pas de couleurs vives, pas de gradients arc-en-ciel** — le site est monochrome + accent or

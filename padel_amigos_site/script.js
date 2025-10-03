/*
 * Common JavaScript for Padel Amigos website
 *
 * Provides language switching between French and English, FAQ
 * collapsible functionality and smooth scroll behaviour for
 * same‑page anchors. All translatable elements must include a
 * `data-i18n` attribute with a translation key. Inputs or
 * textareas that require translated placeholders should include
 * `data-i18n-placeholder`.
 */

const translations = {
  fr: {
    navHome: "Accueil",
    navVision: "Notre vision",
    navClubs: "Clubs",
    navPartners: "Partenaires",
    navFAQ: "FAQ",
    navContact: "Contact",
    heroTitleIndex: "Optimise urban space through sports",
    heroCTA1: "Proposer un rooftop",
    heroCTA2: "Voir des exemples",
    visionHeroBadge: "Vision",
    visionHeroTitle: "Pourquoi le padel rooftop est indispensable en ville",
    visionHeroLead:
      "Le padel est le sport qui croît le plus vite en Europe. Les métropoles recherchent des expériences sportives et sociales inédites. Les toits et parkings sous-utilisés deviennent les clubs premium de demain : urbains, spectaculaires, vibrants.",
    visionInsight1Title: "Le padel, sport n°1 en croissance",
    visionInsight1Text:
      "Un phénomène mondial de Madrid à Stockholm. Un rooftop positionne la ville au cœur d’une culture sportive moderne, inclusive et créatrice de valeur.",
    visionInsight2Title: "Jouer au-dessus de la ville",
    visionInsight2Text:
      "Air frais, lumière naturelle, skyline : chaque match devient une expérience signature et métamorphose les toits en scènes spectaculaires.",
    visionInsight3Title: "Optimisation de l’espace urbain",
    visionInsight3Text:
      "Aucun foncier supplémentaire : nous activons toits, parkings aériens, terrasses et hangars pour en faire des destinations sportives durables.",
    visionInsight4Title: "Social, fun et addictif",
    visionInsight4Text:
      "Facile à apprendre, rapide, fédérateur : le padel crée un nouveau point de rencontre pour amis, familles, collègues et compétiteurs.",
    visionSeasonsTitle: "Une expérience rooftop adaptée à toutes les saisons",
    visionSeasonsIntro:
      "Des technologies éprouvées convertissent les toits en clubs confortables, sûrs et performants toute l’année.",
    visionSeason1Title: "Air frais & ciel ouvert",
    visionSeason1Text:
      "L’énergie du jeu fusionne avec la vue urbaine : chaque session devient un moment emblématique pour la ville.",
    visionSeason2Title: "Météo maîtrisée",
    visionSeason2Text:
      "Structures fixes ou rétractables (Portico Sport, SkyPadel, Unixpadel) maintiennent le jeu sous pluie, soleil ou neige légère.",
    visionSeason3Title: "Vent sous contrôle",
    visionSeason3Text:
      "Parois vitrées continues et filets renforcés (NX Padel, Padelgalis) garantissent confort et sécurité en hauteur.",
    visionSeason4Title: "Design climatique",
    visionSeason4Text:
      "Des courts modulaires s’ajustent aux spécificités climatiques de chaque métropole, saison après saison.",
    visionCTA:
      "Avec Padel Amigos, toits et parkings deviennent plus que des infrastructures : des espaces de sport, de communauté et d’innovation, réplicables dans toutes les grandes métropoles.",
    homeVisionBadge: "Vision & Mission",
    homeVisionCardVisionTitle: "Vision",
    homeVisionCardVisionText:
      "Réinventer les toits urbains en destinations sportives et sociales vibrantes, accessibles à tous, au cœur des grandes métropoles.",
    homeVisionCardMissionTitle: "Mission",
    homeVisionCardMissionText:
      "Donner une nouvelle vie aux espaces inexploités en offrant aux citadins des lieux uniques où sport, convivialité et innovation se rencontrent.",
    homeVisionCardAmbitionTitle: "Ambition",
    homeVisionCardAmbitionText:
      "Créer le premier réseau international de clubs de padel premium sur les toits, en commençant par la France et en s'étendant vers l'Europe et au-delà.",
    homeVisionCardValuesTitle: "Valeurs",
    homeVisionCardValuesText:
      "Innover pour transformer l’ordinaire en extraordinaire, créer du lien social par le sport, bâtir des projets durables et offrir une expérience premium et mémorable.",
    missionTitle: "Mission",
    missionParagraph1: "Le padel est plus qu'un sport — c'est un mouvement. Rapide, social, et terriblement addictif, il conquiert l'Europe et s'élève... jusqu'aux toits.",
    missionParagraph2: "Chez Padel Amigos, nous voulons transformer des toits et parkings sous‑utilisés en terrains de padel à ciel ouvert avec des vues incroyables. Pourquoi construire en périphérie quand l'avenir du sport est juste au‑dessus de nos têtes ?",
    missionParagraph3: "Ce projet est en développement ; nous recherchons des lieux et des partenaires pour écrire cette histoire ensemble.",
    approachTitle: "Notre approche",
    approach1Title: "Activation d'actifs",
    approach1Text: "Nous louons des toits et parkings et les transformons grâce à des investissements maîtrisés (fit‑out, équipement, insonorisation).",
    approach2Title: "Expérience unique",
    approach2Text: "Vue panoramique, ambiance conviviale et pratique sportive accessible à tous : un club premium au cœur de la ville.",
    approach3Title: "Scalable",
    approach3Text: "Un modèle réplicable dans toutes les grandes métropoles : actif léger, rapidité de déploiement et marque forte.",
    whyRooftopsTitle: "Pourquoi des rooftops ?",
    whyRooftopsUrbanRareTitle: "Foncier urbain rare",
    whyRooftopsUrbanRareList1: "Les terrains disponibles en ville sont rares et chers.",
    whyRooftopsUrbanRareList2: "Les toits et parkings sont des espaces sous‑utilisés.",
    whyRooftopsUrbanRareList3: "Offrir une activité sportive crée de la valeur et de l'attractivité.",
    whyRooftopsTechTitle: "Tech & ingénierie",
    whyRooftopsTechList1: "Études de charges et structure pour garantir la sécurité.",
    whyRooftopsTechList2: "Protection contre le vent, le bruit et l'eau.",
    whyRooftopsTechList3: "Accès logistique, éclairage et normes.",
    clubsTitle: "Clubs existants (exemples)",
    club1Title: "Padellounge – Graz, Autriche",
    club1Desc: "Terrains de padel installés sur le parking rooftop d’un magasin Intersport.",
    club2Title: "TIO TIO Hub – Berlin, Allemagne",
    club2Desc: "5 terrains panoramiques sur le toit, avec bar, espace social et boutique.",
    club3Title: "Garrincha/Decathlon – Charleroi, Belgique",
    club3Desc: "5 terrains de padel sur le toit du magasin Decathlon.",
    club4Title: "NK Padel & Social – Stockholm, Suède",
    club4Desc: "Terrains de padel sur le rooftop du centre commercial NK Parkaden.",
    club5Title: "La Azotea – Las Palmas, Espagne",
    club5Desc: "Courts de padel sur la terrasse rooftop du Beats Sports Club.",
    linkText: "Voir le site",
    businessTitle: "Faits techniques concrets",
    businessFactSize: "Taille d’un terrain : ≈200 m²",
    businessFactWeight: "Poids d’un terrain : ≈3 tonnes avec ancrage / ≈7 tonnes en autoportant (≈35 kg/m²)",
    businessFactWind: "Résistance au vent : certifiée jusqu’à 187 km/h",
    businessFactNoise: "Bruit : verre ComfortGlass, réduction de 30 dB, match ≈64 dB (vs 90+ ailleurs)",
    partnersBadge: "Partenaires",
    partnersHeroTitle: "PARTENAIRES — Faisons grimper la valeur de vos espaces",
    partnersHeroLead:
      "Nous transformons des toits, parkings et terrasses sous-utilisés en clubs de padel premium. Objectif : créer du flux, de l’image et de la valeur — sans complexifier vos opérations.",
    partnersWhoTitle: "Qui nous recherchons",
    partnersWhoIntro:
      "Nous unissons les acteurs immobiliers et urbains qui souhaitent activer leurs espaces avec une expérience sportive iconique.",
    partnersWhoItem1: "Propriétaires & foncières (bureaux, retail, mixed-use)",
    partnersWhoItem2: "Centres commerciaux & retail parks",
    partnersWhoItem3: "Opérateurs de parkings (aériens, silos)",
    partnersWhoItem4: "Collectivités, transports & SEM (gares, pôles d’échanges)",
    partnersWhoItem5: "Sites privés (campus, sièges, hôtellerie, sport & loisirs)",
    partnersSitesTitle: "Types de sites adaptés",
    partnersSitesIntro:
      "Des structures robustes et accessibles suffisent. Nous adaptons chaque concept à la morphologie du lieu et au voisinage.",
    partnersSiteItem1: "Toits plats d’immeubles de bureaux",
    partnersSiteItem2: "Parkings aériens / silos (dalles robustes, rampes larges)",
    partnersSiteItem3: "Terrasses de malls",
    partnersSiteItem4: "Hangars ouverts ou terrasses techniques solides",
    partnersTechIntro:
      "Des performances prouvées qui rassurent propriétaires, bureaux d’études et autorités sur la solidité du concept rooftop.",
    partnersValueTitle: "Ce que nous apportons",
    partnersValueIntro:
      "Un accompagnement clé-en-main, modulable selon votre horizon d’investissement et vos enjeux opérationnels.",
    partnersValueItem1: "Diagnostic express du site (photos/plan, accès, portance, voisinage, contraintes).",
    partnersValueItem2:
      "3 scénarios sur-mesure (pop-up, semi-permanent, permanent) avec implantation, flux, expérience client.",
    partnersValueItem3:
      "Ingénierie & conformité : charges/structure, vent, acoustique, étanchéité, sécurité, accessibilité.",
    partnersValueItem4:
      "Design d’expérience : terrains, club-house léger, signalétique, végétalisation, options F&B et solaire.",
    partnersValueItem5:
      "Parcours autorisations : coordination technique/juridique, syndic/ASL, gestion des nuisances.",
    partnersValueItem6: "Exécution légère : chantier maîtrisé, livraison rapide, réversibilité.",
    partnersValueItem7:
      "Opérations & marque : exploitation clé-en-main ou co-exploitation, standards qualité, community & événements.",
    partnersValueItem8: "Mesure d’impact : trafic incrémental, satisfaction usagers, indicateurs ESG.",
    faqTitle: "FAQ",
    faqQ1: "Qu’est‑ce que le padel ?",
    faqA1: "Le padel est un sport de raquette hybride entre le tennis et le squash, se jouant principalement en double sur un terrain plus petit, entouré de parois vitrées et grillagées.",
    faqQ2: "Pourquoi installer des terrains de padel sur des toits ?",
    faqA2: "Les toits et parkings en ville sont des espaces sous‑utilisés qui offrent un fort potentiel : pas de terrain à détruire, des vues uniques et un complément de revenus pour les propriétaires.",
    faqQ3: "Comment gérez‑vous la sécurité et le bruit ?",
    faqA3: "Nous réalisons des études de charges et d’ingénierie pour garantir la solidité des structures. Des systèmes d’insonorisation et de brise‑vent sont installés pour limiter le bruit et les rafales.",
    faqQ4: "Quel est le modèle économique ?",
    faqA4: "Nous louons les toits, investissons dans l’aménagement et générons des revenus via les réservations de terrains, le bar/lounge et l’organisation d’événements. La rentabilité dépend du coût du loyer et du taux d’occupation.",
    faqQ5: "Comment puis‑je rejoindre le projet ?",
    faqA5: "Contactez‑nous via le formulaire (page Contact) pour proposer un toit ou envisager un partenariat financier. Nous étudierons ensemble la faisabilité.",
    contactTitle: "Contactez‑nous",
    contactSubtitle: "Remplissez ce formulaire pour proposer un toit, poser une question ou entamer une collaboration.",
    namePlaceholder: "Votre nom",
    emailPlaceholder: "Votre e‑mail",
    messagePlaceholder: "Votre message",
    contactSubmit: "Envoyer",
    contactWhatsApp: "Contact direct via WhatsApp",
    contactDisclaimer: "En envoyant ce formulaire, vous acceptez d’être recontacté par Padel Amigos."
  },
  en: {
    navHome: "Home",
    navVision: "Vision",
    navClubs: "Clubs",
    navPartners: "Partners",
    navFAQ: "FAQ",
    navContact: "Contact",
    heroTitleIndex: "Optimise urban space through sports",
    heroCTA1: "Propose a rooftop",
    heroCTA2: "See examples",
    visionHeroBadge: "Vision",
    visionHeroTitle: "Why Rooftop Padel Matters in Every City",
    visionHeroLead:
      "Padel is the fastest-growing sport across Europe. Cities crave fresh social-sport experiences, and unused rooftops become tomorrow’s premium clubs: urban, spectacular, and full of energy.",
    visionInsight1Title: "The fastest-growing sport",
    visionInsight1Text:
      "From Madrid to Stockholm, padel is booming. A rooftop club places your city at the centre of a modern, inclusive sports culture.",
    visionInsight2Title: "Play above the skyline",
    visionInsight2Text:
      "Fresh air, daylight, sweeping views—every match turns into an unforgettable urban moment.",
    visionInsight3Title: "Smart urban reuse",
    visionInsight3Text:
      "No new land required: we activate rooftops, parking decks, terraces and hangars into vibrant, sustainable destinations.",
    visionInsight4Title: "Social, fun, addictive",
    visionInsight4Text:
      "Easy to pick up, quick to play, loved by everyone. A rooftop padel club becomes the new gathering spot for friends, families and colleagues.",
    visionSeasonsTitle: "A rooftop experience built for every season",
    visionSeasonsIntro:
      "Proven engineering keeps rooftop courts comfortable, safe and high-performing year-round.",
    visionSeason1Title: "Fresh air & open skies",
    visionSeason1Text:
      "The energy of the game meets iconic city views—each session feels extraordinary.",
    visionSeason2Title: "Weather ready",
    visionSeason2Text:
      "Fixed or retractable canopies from Portico Sport, SkyPadel and Unixpadel keep play going through rain, sun or light snow.",
    visionSeason3Title: "Wind under control",
    visionSeason3Text:
      "Continuous glass and reinforced mesh solutions (NX Padel, Padelgalis) deliver comfort and safety at altitude.",
    visionSeason4Title: "Climate-conscious design",
    visionSeason4Text:
      "Modular courts adapt to each city’s climate profile, season after season.",
    visionCTA:
      "With Padel Amigos, rooftops and parking decks become more than infrastructure—they become hubs for sport, community and innovation across major cities.",
    homeVisionBadge: "Vision & Mission",
    homeVisionCardVisionTitle: "Vision",
    homeVisionCardVisionText:
      "Reimagine urban rooftops as vibrant sports and social destinations, accessible to everyone in the heart of major cities.",
    homeVisionCardMissionTitle: "Mission",
    homeVisionCardMissionText:
      "Give new life to underused spaces by offering city dwellers unique places where sport, conviviality and innovation meet.",
    homeVisionCardAmbitionTitle: "Ambition",
    homeVisionCardAmbitionText:
      "Build the first international network of premium rooftop padel clubs, starting in France and expanding across Europe and beyond.",
    homeVisionCardValuesTitle: "Values",
    homeVisionCardValuesText:
      "Innovate to turn the ordinary into the extraordinary, build social bonds through sport, deliver sustainable projects, and craft a premium, memorable experience for every player.",
    missionTitle: "Mission",
    missionParagraph1: "Padel is more than a sport — it's a movement. Fast‑paced, social and wildly addictive, it's sweeping across Europe and rising... to the rooftops.",
    missionParagraph2: "At Padel Amigos, we want to transform underused rooftops and parking decks into open‑air padel courts with incredible views. Why build on green land when the future of sport is right above our heads?",
    missionParagraph3: "This project is in development; we’re scouting locations and partners to write this story together.",
    approachTitle: "Our approach",
    approach1Title: "Asset activation",
    approach1Text: "We lease rooftops and parking decks and transform them through controlled investments (fit‑out, equipment, soundproofing).",
    approach2Title: "Unique experience",
    approach2Text: "Panoramic view, friendly atmosphere and accessible sport: a premium club in the heart of the city.",
    approach3Title: "Scalable",
    approach3Text: "A replicable model for major cities: asset‑light, fast to deploy and a strong brand.",
    whyRooftopsTitle: "Why rooftops?",
    whyRooftopsUrbanRareTitle: "Scarce urban land",
    whyRooftopsUrbanRareList1: "Available plots in the city are scarce and expensive.",
    whyRooftopsUrbanRareList2: "Rooftops and parking decks are underused spaces.",
    whyRooftopsUrbanRareList3: "Offering a sports activity adds value and attractiveness.",
    whyRooftopsTechTitle: "Tech & engineering",
    whyRooftopsTechList1: "Load and structural studies to guarantee safety.",
    whyRooftopsTechList2: "Protection against wind, noise and water.",
    whyRooftopsTechList3: "Logistics access, lighting and standards.",
    clubsTitle: "Existing clubs (examples)",
    club1Title: "Padellounge – Graz, Austria",
    club1Desc: "Padel courts installed on the rooftop parking of an Intersport store.",
    club2Title: "TIO TIO Hub – Berlin, Germany",
    club2Desc: "Five panoramic courts on the roof, with bar, social space and shop.",
    club3Title: "Garrincha/Decathlon – Charleroi, Belgium",
    club3Desc: "Five padel courts on the roof of the Decathlon store.",
    club4Title: "NK Padel & Social – Stockholm, Sweden",
    club4Desc: "Padel courts on the rooftop of the NK Parkaden shopping centre.",
    club5Title: "La Azotea – Las Palmas, Spain",
    club5Desc: "Padel courts on the rooftop terrace of the Beats Sports Club.",
    linkText: "Visit site",
    businessTitle: "Concrete technical facts",
    businessFactSize: "Court footprint: ≈200 m²",
    businessFactWeight: "Court weight: ≈3 tons with anchoring / ≈7 tons self-supporting (≈35 kg/m²)",
    businessFactWind: "Wind resistance: certified up to 187 km/h",
    businessFactNoise: "Noise: ComfortGlass panels, 30 dB reduction, match ≈64 dB (vs 90+ elsewhere)",
    partnersBadge: "Partners",
    partnersHeroTitle: "PARTNERS — Unlock the value of your rooftop assets",
    partnersHeroLead:
      "We convert underused rooftops, parking decks and terraces into premium padel clubs that drive footfall, brand appeal and asset value—without adding operational complexity.",
    partnersWhoTitle: "Who we team up with",
    partnersWhoIntro:
      "We connect real-estate owners and city makers eager to activate their assets with an iconic sports experience.",
    partnersWhoItem1: "Owners & real-estate funds (office, retail, mixed-use)",
    partnersWhoItem2: "Shopping centres & retail parks",
    partnersWhoItem3: "Parking operators (open-air decks, silos)",
    partnersWhoItem4: "Municipalities, transport hubs & public entities",
    partnersWhoItem5: "Private campuses (HQs, hospitality, sport & leisure)",
    partnersSitesTitle: "Sites that work best",
    partnersSitesIntro:
      "Robust, accessible structures are all it takes. Each concept is tailored to the site’s footprint and neighbourhood context.",
    partnersSiteItem1: "Flat office rooftops",
    partnersSiteItem2: "Parking decks / silos with strong slabs and wide ramps",
    partnersSiteItem3: "Mall terraces",
    partnersSiteItem4: "Open hangars or reinforced technical terraces",
    partnersTechIntro:
      "Hard data that reassures owners, engineers and authorities about the robustness of rooftop padel.",
    partnersValueTitle: "What we deliver",
    partnersValueIntro:
      "A turnkey, modular partnership calibrated to your investment horizon and operational goals.",
    partnersValueItem1:
      "Rapid site diagnosis (photos/plans, access, load capacity, neighbours, constraints).",
    partnersValueItem2:
      "Three bespoke scenarios (pop-up, semi-permanent, permanent) detailing layout, flow and guest experience.",
    partnersValueItem3:
      "Engineering & compliance: structural loads, wind, acoustics, waterproofing, safety, accessibility.",
    partnersValueItem4:
      "Experience design: court mix, light club-house, signage, landscaping, F&B and solar options.",
    partnersValueItem5:
      "Permissions journey: technical/legal coordination, condominium bodies, impact mitigation.",
    partnersValueItem6: "Light-touch build: controlled works, swift delivery, full reversibility.",
    partnersValueItem7:
      "Operations & brand: turnkey ops or co-management, quality standards, community & events.",
    partnersValueItem8:
      "Impact tracking: incremental traffic, user satisfaction, ESG indicators.",
    faqTitle: "FAQ",
    faqQ1: "What is padel?",
    faqA1: "Padel is a racket sport blending tennis and squash, played mainly in doubles on a smaller court surrounded by glass and mesh walls.",
    faqQ2: "Why install padel courts on rooftops?",
    faqA2: "City rooftops and parking decks are underused spaces with strong potential: no land clearing, unique views and an additional revenue stream for owners.",
    faqQ3: "How do you manage safety and noise?",
    faqA3: "We carry out structural and engineering studies to guarantee structural integrity. Noise‑reducing and wind‑break systems are installed to limit noise and gusts.",
    faqQ4: "What is the business model?",
    faqA4: "We lease rooftops, invest in fit‑out and generate revenue through court bookings, the bar/lounge and events. Profitability depends on rent levels and occupancy.",
    faqQ5: "How can I join the project?",
    faqA5: "Contact us via the form (Contact page) to propose a rooftop or explore a financial partnership. We will study feasibility together.",
    contactTitle: "Contact us",
    contactSubtitle: "Fill out this form to propose a rooftop, ask a question or start a collaboration.",
    namePlaceholder: "Your name",
    emailPlaceholder: "Your email",
    messagePlaceholder: "Your message",
    contactSubmit: "Send",
    contactWhatsApp: "Contact via WhatsApp",
    contactDisclaimer: "By sending this form, you agree to be contacted by Padel Amigos."
  }
};

/**
 * Update the content of the page according to the given language.
 * Elements with a `data-i18n` attribute will have their innerHTML
 * replaced with the corresponding translation. Inputs or textareas
 * with `data-i18n-placeholder` will have their placeholder attribute
 * updated.
 *
 * @param {string} lang The language code ('fr' or 'en').
 */
function setLanguage(lang) {
  // Update text content
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const translation = translations[lang] && translations[lang][key];
    if (translation) {
      el.innerHTML = translation;
    }
  });
  // Update placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    const translation = translations[lang] && translations[lang][key];
    if (translation) {
      el.setAttribute('placeholder', translation);
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  let currentLang = 'fr';
  // Set initial language attribute
  document.documentElement.lang = currentLang;
  // Reference to language switch button (if present)
  const switcher = document.getElementById('lang-switch');
  if (switcher) {
    switcher.innerText = currentLang.toUpperCase();
    switcher.addEventListener('click', () => {
      currentLang = currentLang === 'fr' ? 'en' : 'fr';
      switcher.innerText = currentLang.toUpperCase();
      document.documentElement.lang = currentLang;
      setLanguage(currentLang);
    });
  }
  // Apply initial translations
  setLanguage(currentLang);

  // Smooth scroll for anchors starting with '#'
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      // If target is on this page
      const targetId = this.getAttribute('href');
      const current = window.location.pathname;
      if (targetId.length > 1 && current.indexOf('index') > -1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });
  // FAQ toggles
  document.querySelectorAll('.faq-question').forEach((question) => {
    question.addEventListener('click', () => {
      const answer = question.nextElementSibling;
      if (!answer) return;
      if (answer.style.maxHeight) {
        answer.style.maxHeight = null;
      } else {
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
});

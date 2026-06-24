# Site démo — boutique / concept store (fictif)

## But
Démo vitrine à montrer en prospection. Doit donner envie ("wow sobre")
SANS sacrifier la vitesse.

## Stack
Astro + Tailwind. Pas de framework JS lourd. Pas de 3D.

## Contraintes
- Mobile-first, Lighthouse > 90 partout
- Code SIMPLE et commenté (niveau étudiant, pas sur-architecturé)
- Contenu en français

## Règle motion
Animations légères uniquement (smooth scroll Lenis + apparitions au scroll
GSAP ScrollTrigger). Rien qui ralentisse le mobile.

## Configuration par client
`src/config.ts` centralise les variables personnalisables :
NOM, TELEPHONE, ADRESSE, LIEN_INSTAGRAM, LIEN_WHATSAPP,
LIEN_BOUTIQUE_EN_LIGNE, FORMSPREE_ID.
Le CTA principal est "Shop en ligne" (lien externe vers la boutique
e-commerce du client, configurable). Le second bouton "Nos collections"
est une ancre interne vers #services.
Le formulaire de contact (#contact) est connecté à Formspree.

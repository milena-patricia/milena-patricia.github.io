# Maintenir le portfolio

Chaque modification envoyée sur la branche `main` est vérifiée puis publiée automatiquement, en quelques minutes :

```bash
git add .
git commit -m "Mise à jour du contenu"
git push
```

Le résultat est visible dans l'onglet **Actions** du dépôt GitHub. Si une étape échoue, la version en ligne ne change pas.

## Ajouter ou modifier un projet

1. Ouvrir `content/projects.ts` et copier un projet existant.
2. Changer le `slug` (il forme l'adresse : minuscules, chiffres et tirets), puis les textes.
3. Choisir `status` : `en-ligne`, `realise`, `en-cours` ou `futur`.
4. Choisir une ou plusieurs `categories` : `cyber`, `dev`, `devsecops`, `recherche`, `mobile`.

La fiche, les filtres et le plan du site se mettent à jour seuls. L'ordre du fichier est l'ordre d'affichage. Sur l'accueil, les grands panneaux sont les `<Panel>` de `app/page.tsx` et la liste « Je sais aussi construire » est la constante `built`, en haut du même fichier.

### Ajouter une capture d'écran

```bash
node scripts/images.mjs chemin/vers/capture.png nom-du-projet
```

Puis, dans le projet : `shot: { src: "nom-du-projet", alt: "…", caption: "…" }`. Masquer d'abord toute donnée personnelle ou interne. Sans `shot`, le projet s'affiche simplement en texte.

## Ajouter ou remplacer le CV

Déposer le PDF dans `public/cv/` sous le nom `CV-Milena-Nana-Ngongang.pdf`. Le bouton « Télécharger mon CV » apparaît à la publication suivante. Le fichier est public : retirer l'adresse postale et le numéro de téléphone si vous ne voulez pas les diffuser.

## Modifier les coordonnées

Dans `content/site.ts` : `email`, `linkedin`, `github`. La valeur `null` masque l'élément.

## Ajouter des dates, une certification

Dans `content/profile.ts` :

- `period` de chaque expérience, par exemple `"Mars 2026 à aujourd'hui"` ;
- `themes` : les thèmes d'un stage ;
- `certifications` : ajouter une ligne, déposer le justificatif dans `public/certificats/` et indiquer son nom dans `file`.

## Recevoir les messages sans passer par la messagerie du visiteur

Par défaut, le formulaire prépare un e-mail dans la messagerie du visiteur. Pour un envoi direct, créer une clé d'accès sur https://web3forms.com avec votre adresse, vérifier les conditions de l'offre gratuite, puis la placer dans `web3formsKey` (`content/site.ts`). Cette clé est conçue pour être publique ; restreindre le domaine autorisé si l'offre le permet.

## Passer sur Vercel plus tard

1. Créer un compte sur https://vercel.com/signup avec « Continue with GitHub ».
2. Importer le dépôt. Les réglages sont déjà dans `vercel.json`.
3. Ajouter la variable `NEXT_PUBLIC_SITE_URL` avec l'adresse obtenue, sans `/` final, puis redéployer.

## Sécurité

- Content Security Policy par page, avec l'empreinte de chaque script (`scripts/csp.mjs`).
- Formulaire : validation, champ piège et délai minimal contre les robots.
- `npm audit` à chaque publication : elle échoue si une dépendance a une faille grave connue. Mettre à jour avec `npm update`.

## Limites de GitHub Pages

- Les en-têtes HTTP ne sont pas réglables. La CSP est donc dans les pages, et la protection contre l'affichage dans un cadre (`frame-ancestors`) n'est pas disponible. Elle l'est sur Vercel grâce à `vercel.json`.
- Le dépôt doit être public avec un compte gratuit.
- Limites indicatives de GitHub : site de 1 Go, 100 Go de trafic par mois. Ce site pèse quelques mégaoctets.

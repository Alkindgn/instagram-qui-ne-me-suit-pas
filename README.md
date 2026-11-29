# Qui ne me suit pas — Instagram

Petit outil pour lister les comptes Instagram que tu suis mais qui ne te suivent pas en retour. Tout tourne dans ton navigateur : pas de serveur, pas de mot de passe demandé, rien n'est envoyé ailleurs qu'à Instagram.

## Trois façons de l'utiliser

### 1. Favori automatique (le plus rapide)
1. Ouvre `index.html` et clique sur **Copier le favori**.
2. Crée un favori (Ctrl+D) et colle le code dans le champ **URL**.
3. Va sur [instagram.com](https://www.instagram.com/) en étant connecté, puis clique sur le favori.

Le code du favori est dans [`bookmarklet.js`](bookmarklet.js). Tu peux aussi le coller dans la console du navigateur (F12).

### 2. Liste exportée par une extension
Dépose les fichiers CSV, JSON ou texte de tes abonnés et de tes abonnements dans `index.html` (ou colle les listes), puis clique sur **Comparer**.

### 3. Export officiel Instagram
Espace Comptes → Vos informations et autorisations → Télécharger vos informations → **Followers et suivis**, au format JSON. Dépose le .zip dans `index.html`.

## Comment marche le favori
- Il lit ton identifiant dans le cookie `ds_user_id` de ta session déjà ouverte.
- Il appelle les mêmes adresses internes que le site (`/api/v1/friendships/<id>/followers/` et `/following/`), par pages d'environ 50 comptes.
- Il fait une pause de 1 à 2 s entre chaque page, et d'une minute si Instagram répond 429 (trop de requêtes).
- Il compare les deux listes et affiche le résultat dans un encadré par-dessus Instagram.

Il ne fait que lire : il ne désabonne personne et ne conserve rien.

## Limites
- Ces adresses sont internes et non documentées : Instagram peut les modifier, et le favori cessera alors de fonctionner.
- Évite de le lancer plusieurs fois de suite : Instagram limite temporairement les requêtes.
- Les comptes désactivés ou restreints peuvent apparaître comme « ne te suivant pas ».

Outil personnel, non affilié à Instagram ni à Meta.

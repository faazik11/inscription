# Inscriptions – Centre de Loisirs

Formulaire d'inscription (GitHub Pages) + page de gestion, branchés sur le projet Supabase **Appli GDC**.

## Fichiers
- `index.html` : le formulaire pour les parents (lien à diffuser)
- `admin.html` : la gestion des inscriptions, protégée par un **code** (bouton « 🔒 Admin » en bas de la page d'accueil)
- `rib.png` : **à ajouter toi-même**, c'est l'image du RIB affichée à l'étape Paiement
- `formulaire.js` : **la seule config à modifier** : session, textes, questions

## Mise en ligne
1. Dans le dépôt `inscription`, dépose `index.html`, `admin.html`, `formulaire.js` et `rib.png` à la racine.
2. Settings → Pages → Deploy from branch → `main` / root.
3. Lien parents : `https://<ton-pseudo>.github.io/inscription/`
   Lien admin : `https://<ton-pseudo>.github.io/inscription/admin.html`

## Côté Supabase (déjà en place)
- Table `centre_inscriptions` : RLS active, aucune lecture possible depuis le navigateur.
- Fonction Edge `centre-admin` : toutes les actions admin (liste, statut, suppression, liens des documents, changement de code) ; vérifie le code et bloque 15 min après 10 erreurs.
- Code admin stocké chiffré (bcrypt) dans `centre_config` ; modifiable depuis l'admin (« Changer le code »).
- Fonction `centre_inscrire(...)` : seul moyen pour les parents d'enregistrer ; vérifie que les 3 documents ont bien été déposés.
- Bucket privé `centre-documents` : PDF et PNG, 10 Mo max ; les parents peuvent seulement déposer (pas lire, pas lister, pas remplacer).

## Nouvelle session
Dans `formulaire.js` : change `SESSION`, les textes de `PRESENTATION` et `TEXTE_DECLARATION`. Les anciennes inscriptions restent visibles dans l'admin (filtre par session).
Pour fermer les inscriptions : `INSCRIPTIONS_OUVERTES = false`.

## Ajouter une question
Ajoute une ligne dans `ETAPES`, par exemple :
```js
{ id: 'taille_tshirt', label: 'Taille de t-shirt', type: 'radio', options: ['6 ans', '8 ans', '10 ans', '12 ans'], req: true },
```
Types : `text`, `tel`, `email`, `date`, `textarea`, `radio`, `checkbox` (+ `autre: true`), `file` (PDF), `consent`, `signature`.
Question conditionnelle : `si: { champ: 'allergies', egal: 'Oui' }`. Elle n'apparaît, et n'est obligatoire, que dans ce cas.
L'admin et l'export CSV prennent automatiquement en compte les nouvelles questions.

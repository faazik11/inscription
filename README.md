# Inscriptions – Centre de Loisirs

Formulaire d'inscription (GitHub Pages) + page de gestion, branchés sur le projet Supabase **Appli GDC**.

## Fichiers
- `index.html` : le formulaire pour les parents (lien à diffuser)
- `admin.html` : la gestion des inscriptions, protégée par un **code** (bouton « 🔒 Admin » en bas de la page d'accueil)
- `formulaire.js` : version de départ du formulaire + chargement de la version publiée depuis l'admin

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

## Modifier le formulaire
Tout se fait dans l'admin, onglet **« ✏️ Modifier le formulaire »** :
- session, ouverture/fermeture des inscriptions, textes de présentation, téléphone ;
- étapes : renommer, déplacer, ajouter, supprimer ;
- questions : texte, type de réponse, obligatoire ou non, choix possibles, condition d'affichage (« seulement si… »), déplacement, suppression ;
- image du RIB (étape Paiement) : bouton « Ajouter une image ».

Rien n'est visible par les parents avant **« Enregistrer et publier »**. La version publiée est stockée dans Supabase (`centre_config`, clé `formulaire`). `formulaire.js` ne contient plus que la version de départ, utilisée tant que rien n'a été publié.

Les questions « Nom de l'enfant » et « E-mail » sont verrouillées : elles servent à identifier les dossiers.
Les réponses aux questions supprimées restent visibles dans les anciennes inscriptions (rubrique « Autres réponses »).

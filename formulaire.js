// =====================================================================
//  CONFIGURATION DU FORMULAIRE
//  Le formulaire se modifie depuis l'espace admin (onglet « Modifier le
//  formulaire »). Les valeurs ci-dessous ne servent que tant qu'aucune
//  version n'a été enregistrée depuis l'admin.
// =====================================================================

const SUPABASE_URL = 'https://mqeiqlqwmktrrgjzrshz.supabase.co';
const SUPABASE_KEY = 'sb_publishable_0mt-3rvdmw0FUYRd8CZuUg_qyTkU0Ey';
const BUCKET = 'centre-documents';

const OUI_NON = ['Oui', 'Non'];

const FORMULAIRE_DEFAUT = {
  session: 'Décembre 2026',
  ouvert: true,
  presentation: {
    titre: 'Inscription au Centre de Loisirs',
    sousTitre: 'Vacances de décembre 2026',
    infos: [
      ['👧👦', 'Enfants de 6 à 12 ans'],
      ['📅', 'Du lundi 21 au dimanche 27 décembre 2026'],
      ['⏰', 'De 9h à 16h'],
      ['🍽️', 'Repas sur place entre 12h et 14h : repas froid fourni par les parents'],
      ['🍪', "Goûter offert par l'association"],
      ['💰', 'Tarif : 60 € la semaine'],
    ],
    programme: [
      ['🎨', 'Activités manuelles pour laisser parler leur créativité'],
      ['🧁', 'Activités culinaires pour mettre la main à la pâte'],
      ['🔎', 'Grande chasse au trésor avec énigmes et défis'],
      ['🏹', "Activités sportives : tir à l'arc, football, basket et initiation à la lutte"],
      ['🦁', 'Une journée entière à la Réserve Africaine de Sigean !'],
    ],
    texte: "Notre envie est simple : offrir à vos enfants de véritables vacances, leur permettre de découvrir de nouvelles activités, de développer leur créativité, de se dépenser, de partager et de repartir avec de beaux souvenirs !",
    avertissements: [
      'Tous les documents doivent être envoyés au format PDF.',
      'Le dossier est validé uniquement à réception du paiement.',
    ],
    telephone: '06 51 03 79 74',
  },
  // Types : text, tel, email, date, textarea, radio, checkbox, file (PDF), signature, consent, info
  // req: obligatoire · si: { champ, egal } = affiché (et obligatoire) seulement dans ce cas
  etapes: [
    { titre: "L'enfant", champs: [
      { id: 'enfant_nom', label: "Nom et prénom de l'enfant", type: 'text', req: true },
      { id: 'enfant_naissance', label: 'Date de naissance', type: 'date', req: true },
      { id: 'enfant_genre', label: 'Genre', type: 'radio', options: ['Masculin', 'Féminin'], req: true },
      { id: 'adresse', label: 'Adresse complète (numéro, rue, code postal, ville)', type: 'textarea', req: true },
    ]},
    { titre: 'Les parents', champs: [
      { id: 'pere_nom', label: 'Nom et prénom du père / tuteur 1', type: 'text', req: true },
      { id: 'pere_tel', label: 'Téléphone du père / tuteur 1', type: 'tel', req: true },
      { id: 'pere_adresse', label: 'Adresse postale du père / tuteur 1', type: 'text', req: true },
      { id: 'pere_profession', label: 'Profession du père / tuteur 1', type: 'text', req: true },
      { id: 'mere_nom', label: 'Nom et prénom de la mère / tuteur 2', type: 'text', req: true },
      { id: 'mere_tel', label: 'Téléphone de la mère / tuteur 2', type: 'tel', req: true },
      { id: 'mere_adresse', label: 'Adresse postale de la mère / tuteur 2', type: 'text', req: true },
      { id: 'mere_profession', label: 'Profession de la mère / tuteur 2', type: 'text', req: true },
      { id: 'email', label: 'Adresse e-mail de contact', type: 'email', req: true },
    ]},
    { titre: 'Santé et urgences', champs: [
      { id: 'urgence_nom', label: "Personne à contacter en cas d'urgence (si différente des parents)", type: 'text', req: true },
      { id: 'urgence_tel', label: 'Numéro de cette personne', type: 'tel', req: true },
      { id: 'personnes_autorisees', label: "Personne(s) autorisée(s) à récupérer l'enfant + numéro", type: 'textarea' },
      { id: 'part_seul', label: "L'enfant est-il autorisé à quitter le centre de loisirs seul ?", type: 'radio', options: OUI_NON, req: true },
      { id: 'allergies', label: "L'enfant a-t-il des allergies ?", type: 'radio', options: OUI_NON, req: true },
      { id: 'allergies_details', label: 'Détails des allergies', type: 'textarea', si: { champ: 'allergies', egal: 'Oui' } },
      { id: 'medecin_nom', label: 'Nom du médecin traitant', type: 'text', req: true },
      { id: 'medecin_tel', label: 'Numéro du médecin traitant', type: 'tel', req: true },
      { id: 'num_secu', label: 'Numéro de sécurité sociale', type: 'text', req: true },
      { id: 'traitement', label: "L'enfant suit-il un traitement médical ?", type: 'radio', options: OUI_NON, req: true },
      { id: 'traitement_details', label: 'Lequel ?', type: 'text', si: { champ: 'traitement', egal: 'Oui' } },
      { id: 'vaccins_a_jour', label: "L'enfant est-il à jour de ses vaccinations obligatoires ?", type: 'radio', options: OUI_NON, req: true },
      { id: 'maladies', label: "Maladies que l'enfant a déjà eues", type: 'checkbox', req: true, autre: true,
        options: ['Rubéole', 'Coqueluche', 'Varicelle', 'Otite', 'Angine', 'Rougeole', 'Oreillons', 'Scarlatine', 'Asthme', 'Rhumatisme articulaire aigu', 'Aucune'] },
      { id: 'antecedents', label: "L'enfant a-t-il des antécédents médicaux (maladies, accidents, crise convulsive, hospitalisation, rééducation) ?", type: 'radio', options: OUI_NON, req: true },
      { id: 'antecedents_details', label: 'Précisez', type: 'textarea', si: { champ: 'antecedents', egal: 'Oui' } },
    ]},
    { titre: 'Autres informations', champs: [
      { id: 'mange_sur_place', label: "L'enfant mangera-t-il sur place entre 12h et 14h ?", type: 'radio', options: OUI_NON, req: true },
      { id: 'recommandations', label: 'Recommandations utiles des parents', type: 'textarea' },
      { id: 'droit_image', label: "Autorisation de droit à l'image (photos / vidéos)", type: 'radio', req: true, options: [
        "J'autorise l'équipe à prendre des photos/vidéos de mon enfant pour la communication interne et externe",
        'Je refuse que mon enfant soit photographié ou filmé',
      ]},
    ]},
    { titre: 'Documents et signature', champs: [
      { id: 'assurance', label: 'Attestation d’assurance extra-scolaire (PDF)', type: 'file', req: true },
      { id: 'vaccination', label: 'Carnet de vaccination, toutes les pages (PDF)', type: 'file', req: true },
      { id: 'declarant_nom', label: 'Nom et prénom du parent qui signe', type: 'text', req: true },
      { id: 'declaration', type: 'consent', req: true,
        label: "Je déclare exacts les renseignements portés sur le dossier d'inscription et autorise la directrice du centre de loisirs à donner mes informations au corps médical, afin que celui-ci puisse me joindre en cas d'urgence. J'autorise mon enfant à participer au centre de loisirs organisé par sports11even du 21 au 27 décembre 2026." },
      { id: 'signature', label: 'Signature', type: 'signature', req: true },
    ]},
    { titre: 'Paiement', champs: [
      { id: 'paiement_info', type: 'info', image: 'rib.png',
        texte: "Le paiement de 60 € se fait par virement. Merci d'indiquer en libellé le nom et le prénom de l'enfant. Le dossier sera validé à réception du paiement." },
    ]},
  ],
};

// ---- Valeurs utilisées par les pages (remplacées par la version enregistrée dans l'admin)
let FORMULAIRE, SESSION, INSCRIPTIONS_OUVERTES, PRESENTATION, ETAPES, CHAMPS, PAIEMENT;

function appliquerFormulaire(f) {
  FORMULAIRE = f;
  SESSION = f.session;
  INSCRIPTIONS_OUVERTES = f.ouvert !== false && !(f.fermeture && Date.now() >= Date.parse(f.fermeture));
  PRESENTATION = { infos: [], programme: [], avertissements: [], texte: '', telephone: '', titre: '', sousTitre: '', ...f.presentation };
  ETAPES = f.etapes;
  CHAMPS = ETAPES.flatMap(e => e.champs);
  const p = CHAMPS.find(c => c.type === 'info' && c.id === 'paiement_info') || {};
  PAIEMENT = { texte: p.texte || '', image: p.image || '' };
}
const TEXTE_DECLARATION = () => (CHAMPS.find(c => c.type === 'consent') || {}).label || '';

async function chargerFormulaire() {
  try {
    const r = await fetch(SUPABASE_URL + '/rest/v1/rpc/centre_lire_formulaire', {
      method: 'POST', headers: { apikey: SUPABASE_KEY, 'Content-Type': 'application/json' }, body: '{}', cache: 'no-store',
    });
    const f = r.ok ? await r.json() : null;
    if (f && Array.isArray(f.etapes)) { appliquerFormulaire(f); return true; }
  } catch (e) {}
  return false;
}

appliquerFormulaire(JSON.parse(JSON.stringify(FORMULAIRE_DEFAUT)));

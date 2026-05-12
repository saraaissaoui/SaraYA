// ===========================
//  SARAYA — Quiz Logic
// ===========================

// Base de données des suggestions de voile
// Format : { couleur_tenue, style, occasion } → suggestions[]
const suggestions = {
  // TONS NEUTRES
  noir: {
    professionnel: ['Blanc ivoire', 'Beige nude', 'Gris perle', 'Bleu poudré'],
    casual:        ['Blanc cassé', 'Vieux rose', 'Lavande', 'Caramel'],
    occasion:      ['Or champagne', 'Blanc pur', 'Rose poudré', 'Prune'],
    etudiante:     ['Gris clair', 'Blanc ivoire', 'Bleu ciel', 'Mint'],
  },
  blanc: {
    professionnel: ['Bleu marine', 'Gris perle', 'Beige nude', 'Caramel'],
    casual:        ['Jean denim', 'Lavande', 'Vieux rose', 'Vert sauge'],
    occasion:      ['Or champagne', 'Rose gold', 'Ivoire', 'Bordeaux'],
    etudiante:     ['Bleu ciel', 'Jaune pastel', 'Mint', 'Corail doux'],
  },
  beige: {
    professionnel: ['Marron chocolat', 'Caramel', 'Blanc ivoire', 'Olive'],
    casual:        ['Terracotta', 'Vieux rose', 'Rouille', 'Blanc'],
    occasion:      ['Or champagne', 'Bronze', 'Bordeaux', 'Prune'],
    etudiante:     ['Blanc cassé', 'Mint', 'Bleu ciel', 'Corail'],
  },
  bleu: {
    professionnel: ['Blanc ivoire', 'Gris perle', 'Bleu ciel', 'Beige'],
    casual:        ['Blanc', 'Jaune pastel', 'Corail doux', 'Mint'],
    occasion:      ['Argenté', 'Blanc pur', 'Or pâle', 'Lavande'],
    etudiante:     ['Blanc', 'Gris clair', 'Jaune pastel', 'Turquoise'],
  },
  vert: {
    professionnel: ['Beige nude', 'Blanc ivoire', 'Caramel', 'Gris'],
    casual:        ['Blanc', 'Terracotta', 'Jaune moutarde', 'Corail'],
    occasion:      ['Or champagne', 'Ivoire', 'Bronze', 'Caramel doré'],
    etudiante:     ['Blanc', 'Jaune pastel', 'Corail', 'Beige'],
  },
  rose: {
    professionnel: ['Blanc ivoire', 'Gris perle', 'Beige', 'Mauve'],
    casual:        ['Blanc', 'Mauve', 'Bordeaux doux', 'Crème'],
    occasion:      ['Or rose', 'Blanc pur', 'Champagne', 'Prune'],
    etudiante:     ['Blanc', 'Lavande', 'Menthe', 'Pêche'],
  },
  bordeaux: {
    professionnel: ['Blanc ivoire', 'Beige nude', 'Gris perle', 'Caramel'],
    casual:        ['Blanc cassé', 'Crème', 'Vieux rose', 'Rouille'],
    occasion:      ['Or champagne', 'Ivoire', 'Bronze', 'Rose poudré'],
    etudiante:     ['Blanc', 'Beige', 'Gris', 'Crème'],
  },
  marron: {
    professionnel: ['Beige nude', 'Blanc ivoire', 'Caramel', 'Crème'],
    casual:        ['Terracotta', 'Rouille', 'Blanc cassé', 'Moutarde'],
    occasion:      ['Or champagne', 'Bronze', 'Ivoire', 'Caramel doré'],
    etudiante:     ['Blanc', 'Beige', 'Pêche', 'Corail'],
  },
  gris: {
    professionnel: ['Blanc ivoire', 'Bleu marine', 'Noir', 'Mauve'],
    casual:        ['Blanc', 'Lavande', 'Bleu ciel', 'Vieux rose'],
    occasion:      ['Argenté', 'Blanc pur', 'Prune', 'Rose gold'],
    etudiante:     ['Blanc', 'Jaune pastel', 'Mint', 'Bleu ciel'],
  },
};

// Matières recommandées selon l'occasion
const matieres = {
  professionnel: ['Crêpe', 'Jersey Premium', 'Soie satinée'],
  casual:        ['Jersey doux', 'Coton', 'Viscose'],
  occasion:      ['Mousseline', 'Soie', 'Chiffon'],
  etudiante:     ['Jersey', 'Coton', 'Modal'],
};

// Façons de nouer selon l'occasion
const nœuds = {
  professionnel: 'Noué simple et épuré — une épingle au menton, drapé sur l\'épaule. Sobre et élégant.',
  casual:        'Style turban relaxé ou nœud côté — léger, pratique et chic sans effort.',
  occasion:      'Vol en mousseline avec plis — volume et légèreté pour sublimer ta tenue.',
  etudiante:     'Wrap simple ou semi-turban — confortable pour la journée, reste en place.',
};

// ---- ÉTAT DU QUIZ ----
let state = {
  etape: 1,
  couleur: '',
  occasion: '',
  style: '',
};

// ---- NAVIGATION ÉTAPES ----
function allerEtape(n) {
  document.querySelectorAll('.quiz-step').forEach(el => el.classList.remove('active'));
  const step = document.getElementById(`step-${n}`);
  if (step) {
    step.classList.add('active');
    state.etape = n;
    updateProgress(n);
  }
}

function updateProgress(n) {
  const total = 3;
  const pct = ((n - 1) / total) * 100;
  const bar = document.getElementById('progress-bar');
  if (bar) bar.style.width = pct + '%';

  document.querySelectorAll('.step-indicator').forEach((el, i) => {
    el.classList.toggle('done', i < n - 1);
    el.classList.toggle('active', i === n - 1);
  });
}

// ---- SÉLECTION OPTIONS ----
function selectOption(type, value, el) {
  // Désélectionner les autres dans le même groupe
  el.closest('.options-grid').querySelectorAll('.option-card').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  state[type] = value;

  // Auto-avancer après 400ms
  setTimeout(() => {
    if (type === 'couleur') allerEtape(2);
    if (type === 'occasion') allerEtape(3);
  }, 400);
}

// ---- GÉNÉRATION DU RÉSULTAT ----
function genererResultat() {
  const { couleur, occasion, style } = state;

  // Normaliser
  const c = couleur.toLowerCase();
  const o = occasion.toLowerCase();

  const data = suggestions[c] || suggestions['noir'];
  const voiles = (data[o] || data['casual']).slice(0, 3);
  const mats = matieres[o] || matieres['casual'];
  const nœud = nœuds[o] || nœuds['casual'];

  // Afficher les résultats
  const voilesEl = document.getElementById('result-voiles');
  const matiereEl = document.getElementById('result-matiere');
  const nœudEl = document.getElementById('result-nœud');
  const recapEl = document.getElementById('result-recap');

  if (recapEl) recapEl.textContent = `${style || 'Ton look'} ${couleur} · ${occasion}`;

  if (voilesEl) {
    voilesEl.innerHTML = voiles.map(v =>
      `<span class="voile-chip">✦ ${v}</span>`
    ).join('');
  }

  if (matiereEl) {
    matiereEl.innerHTML = mats.map(m =>
      `<span class="matiere-chip">${m}</span>`
    ).join('');
  }

  if (nœudEl) nœudEl.textContent = nœud;

  allerEtape(4);
}

// ---- RESET ----
function recommencer() {
  state = { etape: 1, couleur: '', occasion: '', style: '' };
  document.querySelectorAll('.option-card').forEach(c => c.classList.remove('selected'));
  allerEtape(1);
}

// ---- INIT ----
document.addEventListener('DOMContentLoaded', () => {
  allerEtape(1);
});

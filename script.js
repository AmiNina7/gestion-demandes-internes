// Données sauvegardées dans le navigateur
let demandes  = JSON.parse(localStorage.getItem('demandes') || '[]');
let idCourant = null;

const STATUTS = {
  en_attente: { label: 'En attente', cls: 'b-attente' },
  en_cours:   { label: 'En cours',   cls: 'b-cours'   },
  traite:     { label: 'Traité',     cls: 'b-traite'  },
  rejete:     { label: 'Rejeté',     cls: 'b-rejete'  },
};

// Sauvegarder
function sauver() {
  localStorage.setItem('demandes', JSON.stringify(demandes));
}

// Formater la date JJ/MM/AAAA
function formatDate(d) {
  if (!d) return '';
  const [y, m, j] = d.split('-');
  return j + '/' + m + '/' + y;
}

// Afficher la liste
function afficher() {
  const tbody = document.getElementById('tbody');

  if (demandes.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" class="vide">Aucune demande pour l\'instant.</td></tr>';
    return;
  }

  tbody.innerHTML = demandes.map(d => {
    const s    = STATUTS[d.statut] || STATUTS.en_attente;
    const desc = d.desc.length > 40 ? d.desc.slice(0, 40) + '...' : d.desc;
    return `<tr>
      <td><strong>${d.nom}</strong></td>
      <td>${d.dept}</td>
      <td>${desc}</td>
      <td>${formatDate(d.date)}</td>
      <td><span class="badge ${s.cls}">${s.label}</span></td>
      <td>
        <button class="btn-modifier" onclick="openModifier(${d.id})">Modifier</button>
        <button class="btn-suppr"    onclick="supprimer(${d.id})">Supprimer</button>
      </td>
    </tr>`;
  }).join('');
}

// Ouvrir modal ajout
function openModal() {
  idCourant = null;
  document.getElementById('modal-titre').textContent = 'Nouvelle demande';
  document.getElementById('btn-submit').textContent  = 'Ajouter';
  document.getElementById('f-nom').value             = '';
  document.getElementById('f-dept').value            = '';
  document.getElementById('f-desc').value            = '';
  document.getElementById('f-date').valueAsDate      = new Date();
  document.getElementById('f-statut').value          = 'en_attente';
  document.getElementById('modal').style.display     = 'flex';
}

// Ouvrir modal modification
function openModifier(id) {
  const d = demandes.find(x => x.id === id);
  if (!d) return;
  idCourant = id;
  document.getElementById('modal-titre').textContent = 'Modifier la demande';
  document.getElementById('btn-submit').textContent  = 'Enregistrer';
  document.getElementById('f-nom').value             = d.nom;
  document.getElementById('f-dept').value            = d.dept;
  document.getElementById('f-desc').value            = d.desc;
  document.getElementById('f-date').value            = d.date;
  document.getElementById('f-statut').value          = d.statut;
  document.getElementById('modal').style.display     = 'flex';
}

// Fermer modal
function closeModal() {
  document.getElementById('modal').style.display = 'none';
  idCourant = null;
}

// Soumettre formulaire
function soumettre() {
  const nom  = document.getElementById('f-nom').value.trim();
  const dept = document.getElementById('f-dept').value;
  const desc = document.getElementById('f-desc').value.trim();
  const date = document.getElementById('f-date').value;
  const stat = document.getElementById('f-statut').value;

  if (!nom || !dept || !desc || !date) {
    alert('Veuillez remplir tous les champs obligatoires.');
    return;
  }

  if (idCourant === null) {
    // Ajout
    demandes.unshift({ id: Date.now(), nom, dept, desc, date, statut: stat });
  } else {
    // Modification
    const d    = demandes.find(x => x.id === idCourant);
    d.nom      = nom;
    d.dept     = dept;
    d.desc     = desc;
    d.date     = date;
    d.statut   = stat;
  }

  sauver();
  afficher();
  closeModal();
}

// Supprimer
function supprimer(id) {
  if (!confirm('Supprimer cette demande ?')) return;
  demandes = demandes.filter(d => d.id !== id);
  sauver();
  afficher();
}

// Démarrage
afficher();

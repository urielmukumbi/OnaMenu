// Variable dynamique du Taux
let exchangeRate = 2350;
let currentUser = null; // Utilisateur gestionnaire connecté

// Base de données initiales (12 établissements)
let places = [
  {
    id: 1,
    ownerEmail: "patron1@onamenu.cd",
    name: "Le Buffet",
    category: "restaurant",
    address: "Av. Moero, Lubumbashi",
    phone: "+243 97 00 00 001",
    openTime: "11:00",
    closeTime: "23:00",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500",
    photos: [
      { id: 101, title: "Kamundele Boeuf", url: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=300", desc: "Brochettes de bœuf assaisonnées aux épices locales, servies avec allocos.", views: 48 },
      { id: 102, title: "Capitaine Grillé", url: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=300", desc: "Poisson entier grillé au charbon avec chikwangue.", views: 22 }
    ]
  },
  {
    id: 2,
    ownerEmail: "patron1@onamenu.cd",
    name: "Chez Mama Katanga",
    category: "restaurant",
    address: "Av. Kapenda, Lubumbashi",
    phone: "+243 82 11 22 334",
    openTime: "08:00",
    closeTime: "21:00",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500",
    photos: [
      { id: 103, title: "Fufu & Sauce Gombo", url: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300", desc: "Plat traditionnel avec de la viande de chèvre.", views: 79 }
    ]
  },
  {
    id: 3,
    ownerEmail: "patron1@onamenu.cd",
    name: "Quick Bites Fast Food",
    category: "fast-food",
    address: "Boulevard Kamanyola, Lubumbashi",
    phone: "+243 99 88 77 665",
    openTime: "09:00",
    closeTime: "22:30",
    image: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=500",
    photos: []
  },
  {
    id: 4,
    ownerEmail: "patron2@onamenu.cd",
    name: "Le Rooftop Lounge",
    category: "resto-bar",
    address: "Av. Ukrani, Lubumbashi",
    phone: "+243 85 44 33 221",
    openTime: "16:00",
    closeTime: "03:00",
    image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=500",
    photos: [
      { id: 104, title: "Cocktail Lubum Sunset", url: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=300", desc: "Mélange fruité frais avec ou sans alcool.", views: 112 }
    ]
  },
  {
    id: 5,
    ownerEmail: "patron2@onamenu.cd",
    name: "Chill & Beer Bar",
    category: "bar",
    address: "Chaussée M'siri, Lubumbashi",
    phone: "+243 90 11 22 333",
    openTime: "17:00",
    closeTime: "04:00",
    image: "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=500",
    photos: []
  },
  {
    id: 6,
    ownerEmail: "patron2@onamenu.cd",
    name: "Burger Express Golf",
    category: "fast-food",
    address: "Quartier Golf, Lubumbashi",
    phone: "+243 81 99 00 112",
    openTime: "10:00",
    closeTime: "23:00",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500",
    photos: [
      { id: 105, title: "Double Cheese Katanga", url: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=300", desc: "Double steak de bœuf avec frites fraîches.", views: 95 }
    ]
  },
  {
    id: 7,
    ownerEmail: "patron3@onamenu.cd",
    name: "La Saveur Italienne",
    category: "restaurant",
    address: "Av. Likasi, Lubumbashi",
    phone: "+243 97 12 34 567",
    openTime: "12:00",
    closeTime: "22:00",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500",
    photos: []
  },
  {
    id: 8,
    ownerEmail: "patron3@onamenu.cd",
    name: "Kebab & Tacos Center",
    category: "fast-food",
    address: "Av. Sendwe, Lubumbashi",
    phone: "+243 82 99 88 777",
    openTime: "11:00",
    closeTime: "01:00",
    image: "https://images.unsplash.com/photo-1529003600303-bd51f39627fb?w=500",
    photos: []
  },
  {
    id: 9,
    ownerEmail: "patron3@onamenu.cd",
    name: "Night Pub Lubum",
    category: "bar",
    address: "Route Likasi, Lubumbashi",
    phone: "+243 89 00 11 223",
    openTime: "18:00",
    closeTime: "05:00",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=500",
    photos: []
  },
  {
    id: 10,
    ownerEmail: "hotelier@onamenu.cd",
    name: "Grand Hôtel Karavia",
    category: "hotel",
    address: "Route Golf, Lubumbashi",
    phone: "+243 81 00 00 002",
    openTime: "00:00",
    closeTime: "23:59",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500",
    photos: [
      { id: 106, title: "Suite Executive Lac", url: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=300", desc: "Lit King Size, climatisation, accès piscine et petit-déjeuner.", views: 160 }
    ]
  },
  {
    id: 11,
    ownerEmail: "hotelier@onamenu.cd",
    name: "Hôtel Pullman Lubumbashi",
    category: "hotel",
    address: "Av. Lufira, Lubumbashi",
    phone: "+243 84 55 66 778",
    openTime: "00:00",
    closeTime: "23:59",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=500",
    photos: []
  },
  {
    id: 12,
    ownerEmail: "hotelier@onamenu.cd",
    name: "Auberge de la Paix",
    category: "hotel",
    address: "Quartier Baudouin, Lubumbashi",
    phone: "+243 99 11 00 223",
    openTime: "06:00",
    closeTime: "23:00",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=500",
    photos: []
  }
];

// DOM
const btnClient = document.getElementById('btn-client');
const btnAdmin = document.getElementById('btn-admin');
const body = document.body;
const clientView = document.getElementById('client-view');
const adminView = document.getElementById('admin-view');
const heroTitle = document.getElementById('hero-title');
const heroDescription = document.getElementById('hero-description');
const liveRateDisplay = document.getElementById('live-rate-display');
const rateBadgeHero = document.getElementById('rate-badge-hero');
const inputRate = document.getElementById('input-rate');
const updateRateBtn = document.getElementById('update-rate-btn');
const searchInput = document.getElementById('search-input');
const catBtns = document.querySelectorAll('.cat-btn');

// Swapping Client / Admin
btnClient.addEventListener('click', () => {
  btnClient.classList.add('active');
  btnAdmin.classList.remove('active');
  clientView.classList.remove('hidden');
  adminView.classList.add('hidden');
  heroTitle.textContent = "Découvrez les menus de Lubumbashi";
  heroDescription.textContent = "Recherchez restaurants, fast-foods, bars et hôtels. Les prix s’affichent en USD et en CDF, mis à jour en temps réel.";
});

btnAdmin.addEventListener('click', () => {
  btnAdmin.classList.add('active');
  btnClient.classList.remove('active');
  adminView.classList.remove('hidden');
  clientView.classList.add('hidden');
  heroTitle.textContent = "Gérez vos établissements et menus";
  heroDescription.textContent = "Ajoutez ou modifiez vos établissements et ajustez le taux de change USD / CDF instantanément.";
});

// Mise à jour du taux en direct
updateRateBtn.addEventListener('click', () => {
  const newRate = parseFloat(inputRate.value);
  if (newRate && newRate > 0) {
    exchangeRate = newRate;
    liveRateDisplay.textContent = `1 USD = ${exchangeRate.toLocaleString()} CDF`;
    rateBadgeHero.textContent = `1 USD = ${exchangeRate.toLocaleString()} CDF`;
    alert("Taux de change mis à jour !");
  }
});

// Calcul Dynamique Ouvert/Fermé
function checkIsOpen(openTime, closeTime) {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  const [openH, openM] = openTime.split(':').map(Number);
  const [closeH, closeM] = closeTime.split(':').map(Number);

  const startMinutes = openH * 60 + openM;
  let endMinutes = closeH * 60 + closeM;

  // Prise en compte des fermetures après minuit (ex: 18:00 - 04:00)
  if (endMinutes <= startMinutes) {
    return currentMinutes >= startMinutes || currentMinutes <= endMinutes;
  }

  return currentMinutes >= startMinutes && currentMinutes <= endMinutes;
}

function getCurrentTimeString() {
  const now = new Date();
  return now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

// Rendu des Cartes Client
const placesGrid = document.getElementById('places-grid');
let activeCategory = 'all';
let searchQuery = '';

function renderPlaces() {
  placesGrid.innerHTML = '';

  const filtered = places.filter(p => {
    const matchCat = activeCategory === 'all' || p.category === activeCategory;
    const cleanSearch = searchQuery.trim().toLowerCase();
    const matchSearch = p.name.toLowerCase().includes(cleanSearch) || 
                        p.address.toLowerCase().includes(cleanSearch);
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    placesGrid.innerHTML = '<p style="grid-column: 1/-1; text-align:center; color:#94A3B8; padding:30px;">Aucun établissement ne correspond à votre recherche.</p>';
    return;
  }

  filtered.forEach(place => {
    const isOpened = checkIsOpen(place.openTime, place.closeTime);
    const card = document.createElement('div');
    card.className = 'place-card';

    let photosHTML = place.photos.map(p => `
      <div class="dish-thumb" onclick="openPhotoViewer(${place.id}, ${p.id})">
        <img src="${p.url}" alt="${p.title}">
        <span class="dish-views">👁️ ${p.views}</span>
      </div>
    `).join('');

    card.innerHTML = `
      <div class="card-img-wrapper">
        ${place.image ? `<img src="${place.image}" alt="${place.name}">` : ''}
        <span class="badge-cat">${place.category.toUpperCase()}</span>
        <span class="status-badge ${isOpened ? 'open' : 'closed'}">
          ${isOpened ? 'OUVERT' : 'FERMÉ'}
        </span>
      </div>
      <div class="card-details">
        <h3>${place.name}</h3>
        <p class="card-info">
          <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
          ${place.address}
        </p>
        <p class="card-info">
          <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/></svg>
          Horaire : ${place.openTime} - ${place.closeTime}
        </p>

        <div class="realtime-clock-box">
          <span>Heure actuelle :</span>
          <span class="live-clock">${getCurrentTimeString()}</span>
        </div>
        
        <div class="dishes-gallery">
          ${photosHTML || '<span style="font-size:0.75rem; color:#94A3B8;">Aucune photo publiée</span>'}
        </div>
      </div>
    `;
    placesGrid.appendChild(card);
  });
}

// Actualisation automatique des heures et des statuts (Ouvert/Fermé) chaque seconde
setInterval(() => {
  document.querySelectorAll('.live-clock').forEach(el => el.textContent = getCurrentTimeString());
  renderPlaces(); // Maintient l'état Ouvert/Fermé à jour en temps réel
}, 1000);

// Écouteurs pour la Recherche et les Filtres
if (searchInput) {
  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderPlaces();
  });
}

catBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    catBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeCategory = btn.getAttribute('data-cat');
    renderPlaces();
  });
});

renderPlaces();

// Modale d'affichage photo (Client)
const viewPhotoModal = document.getElementById('view-photo-modal');
const viewerImg = document.getElementById('viewer-img');
const viewerTitle = document.getElementById('viewer-title');
const viewerDesc = document.getElementById('viewer-desc');
const viewerCount = document.getElementById('viewer-count');
const closeViewModal = document.getElementById('close-view-modal');

window.openPhotoViewer = function(placeId, photoId) {
  const place = places.find(p => p.id === placeId);
  const photo = place.photos.find(p => p.id === photoId);

  photo.views += 1;
  viewerImg.src = photo.url;
  viewerTitle.textContent = photo.title;
  viewerDesc.textContent = photo.desc || "Aucune description fournie.";
  viewerCount.textContent = photo.views;

  viewPhotoModal.classList.remove('hidden');
  renderPlaces();
};

closeViewModal.addEventListener('click', () => viewPhotoModal.classList.add('hidden'));

// Authentification Gestionnaire
const googleBtn = document.getElementById('google-btn');
const loginForm = document.getElementById('login-form');
const authCard = document.getElementById('auth-card');
const dashboard = document.getElementById('dashboard');
const managedPlacesList = document.getElementById('managed-places-list');
const logoutBtn = document.getElementById('logout-btn');

function handleLogin(email) {
  currentUser = email;
  authCard.classList.add('hidden');
  dashboard.classList.remove('hidden');
  renderManagedPlaces();
}

googleBtn.addEventListener('click', () => handleLogin("compte.google@gmail.com"));
loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  handleLogin(document.getElementById('login-email').value);
});

logoutBtn.addEventListener('click', () => {
  currentUser = null;
  dashboard.classList.add('hidden');
  authCard.classList.remove('hidden');
});

// Enregistrement & Publication Directe d'Établissements
const addPlaceForm = document.getElementById('add-place-form');
const editPlaceIdInput = document.getElementById('edit-place-id');
const formSubmitBtn = document.getElementById('form-submit-btn');
const cancelEditBtn = document.getElementById('cancel-edit-btn');

addPlaceForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const idToEdit = editPlaceIdInput.value;

  if (idToEdit) {
    const place = places.find(p => p.id == idToEdit);
    if (place) {
      place.name = document.getElementById('place-name').value;
      place.category = document.getElementById('place-category').value;
      place.address = document.getElementById('place-address').value;
      place.phone = document.getElementById('place-phone').value;
      place.openTime = document.getElementById('place-open-time').value;
      place.closeTime = document.getElementById('place-close-time').value;
      place.image = document.getElementById('place-image').value || '';
    }
  } else {
    const newPlace = {
      id: Date.now(),
      ownerEmail: currentUser,
      name: document.getElementById('place-name').value,
      category: document.getElementById('place-category').value,
      address: document.getElementById('place-address').value,
      phone: document.getElementById('place-phone').value,
      openTime: document.getElementById('place-open-time').value,
      closeTime: document.getElementById('place-close-time').value,
      image: document.getElementById('place-image').value || '',
      photos: []
    };
    places.push(newPlace);
  }

  resetForm();
  renderManagedPlaces();
  renderPlaces(); // Publication directe côté client
});

function resetForm() {
  addPlaceForm.reset();
  editPlaceIdInput.value = '';
  formSubmitBtn.textContent = '💾 Enregistrer & Publier';
  cancelEditBtn.classList.add('hidden');
}

cancelEditBtn.addEventListener('click', resetForm);

// Dashboard Gestionnaire
function renderManagedPlaces() {
  managedPlacesList.innerHTML = '';
  const myPlaces = places.filter(p => p.ownerEmail === currentUser);

  if (myPlaces.length === 0) {
    managedPlacesList.innerHTML = '<p style="color:#64748B; margin-top:15px; text-align:center;">Vous n\'avez encore aucun établissement publié.</p>';
    return;
  }

  myPlaces.forEach(place => {
    const item = document.createElement('div');
    item.className = 'managed-item';
    item.innerHTML = `
      <div>
        <strong style="color:#1E293B;">${place.name}</strong> <span style="font-size:0.8rem; color:#64748B;">(${place.category})</span>
      </div>
      <div class="managed-actions">
        <button class="btn-secondary" title="Modifier" onclick="editPlace(${place.id})">✏️ Éditer</button>
        <button class="btn-dark" onclick="openPhotoModal(${place.id})">📷 Photos</button>
        <button class="btn-danger" onclick="deletePlace(${place.id})">🗑️</button>
      </div>
    `;
    managedPlacesList.appendChild(item);
  });
}

window.editPlace = function(id) {
  const place = places.find(p => p.id === id);
  if (!place) return;

  editPlaceIdInput.value = place.id;
  document.getElementById('place-name').value = place.name;
  document.getElementById('place-category').value = place.category;
  document.getElementById('place-address').value = place.address;
  document.getElementById('place-phone').value = place.phone || '';
  document.getElementById('place-open-time').value = place.openTime;
  document.getElementById('place-close-time').value = place.closeTime;
  document.getElementById('place-image').value = place.image || '';

  formSubmitBtn.textContent = '🔄 Mettre à jour & Publier';
  cancelEditBtn.classList.remove('hidden');
};

window.deletePlace = function(id) {
  if (confirm("Voulez-vous vraiment supprimer cet établissement ?")) {
    places = places.filter(p => p.id !== id);
    renderManagedPlaces();
    renderPlaces(); // Mise à jour directe côté client
  }
};

// Modal Gestion des Photos
const photoModal = document.getElementById('photo-modal');
const closePhotoModal = document.getElementById('close-photo-modal');
const addPhotoForm = document.getElementById('add-photo-form');
const publishedPhotosList = document.getElementById('published-photos-list');
let currentPlaceForPhotos = null;

window.openPhotoModal = function(id) {
  currentPlaceForPhotos = id;
  renderPublishedPhotos();
  photoModal.classList.remove('hidden');
};

closePhotoModal.addEventListener('click', () => photoModal.classList.add('hidden'));

addPhotoForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const place = places.find(p => p.id === currentPlaceForPhotos);

  place.photos.push({
    id: Date.now(),
    title: document.getElementById('photo-title').value,
    url: document.getElementById('photo-url').value,
    desc: document.getElementById('photo-desc').value,
    views: 0
  });

  addPhotoForm.reset();
  renderPublishedPhotos();
  renderPlaces(); // Publication directe côté client
});

function renderPublishedPhotos() {
  const place = places.find(p => p.id === currentPlaceForPhotos);
  publishedPhotosList.innerHTML = '';
  place.photos.forEach(p => {
    const img = document.createElement('img');
    img.src = p.url;
    publishedPhotosList.appendChild(img);
  });
}
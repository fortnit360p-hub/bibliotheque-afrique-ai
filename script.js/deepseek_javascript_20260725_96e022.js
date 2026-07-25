// ===== PARTIE 3.1 : DONNÉES =====
const livresData = [
    { id: 1, title: "Tome I - Méthodologie et préhistoire", director: "Joseph Ki-Zerbo", pages: "893", year: "1980", icon: "📘", color: "#8b0000" },
    { id: 2, title: "Tome II - Afrique ancienne", director: "Gamal Mokhtar", pages: "925", year: "1980", icon: "📗", color: "#1a5276" },
    { id: 3, title: "Tome III - Afrique du VIIe-XIe s.", director: "Mohammed El Fasi", pages: "954", year: "1990", icon: "📕", color: "#6c3483" },
    { id: 4, title: "Tome IV - Afrique du XIIe-XVIe s.", director: "D.T. Niane", pages: "890", year: "1995", icon: "📙", color: "#0e6655" },
    { id: 5, title: "Tome V - Afrique du XVIe-XVIIIe s.", director: "B.A. Ogot", pages: "912", year: "1998", icon: "📘", color: "#7b241c" },
    { id: 6, title: "Tome VI - Afrique du XIXe s.", director: "J.F. Ade Ajayi", pages: "936", year: "1996", icon: "📕", color: "#1c2833" },
    { id: 7, title: "Tome VII - Domination coloniale", director: "Albert Adu Boahen", pages: "937", year: "1987", icon: "📗", color: "#935116" }
];

const dossiersData = [
    { id: 1, name: "Photos historiques", desc: "Images d'archives de l'Afrique", files: "124 photos" },
    { id: 2, name: "Cartes anciennes", desc: "Cartes géographiques historiques", files: "42 cartes" },
    { id: 3, name: "Documents UNESCO", desc: "Textes intégraux des tomes", files: "7 documents" },
    { id: 4, name: "Portraits", desc: "Personnalités africaines", files: "56 portraits" },
    { id: 5, name: "Lieux historiques", desc: "Images des sites mémoriels", files: "83 images" }
];

const paysData = [
    { name: "Ghana", flag: "🇬🇭", desc: "Indépendant en 1957, premier pays d'Afrique subsaharienne", events: "1957: Indépendance - 1966: Coup d'État - 1992: Constitution" },
    { name: "Sénégal", flag: "🇸🇳", desc: "Indépendant en 1960, berceau de la négritude", events: "1960: Indépendance - 1981: Démocratie - 2000: Alternance" },
    { name: "Mali", flag: "🇲🇱", desc: "Empire du Mali (1230-1600), Soundiata Keïta", events: "1230: Empire du Mali - 1960: Indépendance - 2012: Crise" },
    { name: "Côte d'Ivoire", flag: "🇨🇮", desc: "Royaumes précoloniaux (Kong, Baoulé)", events: "1960: Indépendance - 2002: Crise - 2011: Réconciliation" },
    { name: "Afrique du Sud", flag: "🇿🇦", desc: "Histoire de l'apartheid et lutte pour la liberté", events: "1910: Union - 1948: Apartheid - 1994: Mandela" },
    { name: "Algérie", flag: "🇩🇿", desc: "Guerre d'indépendance (1954-1962)", events: "1954: Guerre - 1962: Indépendance - 2019: Hirak" },
    { name: "Kenya", flag: "🇰🇪", desc: "Indépendant en 1963, révolte des Mau-Mau", events: "1952: Mau-Mau - 1963: Indépendance - 2007: Crise" },
    { name: "Égypte", flag: "🇪🇬", desc: "La plus ancienne civilisation d'Afrique", events: "3100: Pharaons - 1952: Révolution - 2011: Printemps" },
    { name: "Nigeria", flag: "🇳🇬", desc: "Le pays le plus peuplé d'Afrique", events: "1960: Indépendance - 1967: Biafra - 1999: Démocratie" },
    { name: "RDC", flag: "🇨🇩", desc: "Congo belge, indépendant en 1960", events: "1885: Congo belge - 1960: Indépendance - 1996: Guerre" }
];

const eventsData = [
    { year: "~3 000 000 av. J.-C.", title: "Préhistoire africaine", desc: "L'Afrique est le berceau de l'humanité. Découverte des premiers hominidés (Lucy, Toumaï)." },
    { year: "~3100 av. J.-C.", title: "Égypte antique", desc: "Naissance de la première civilisation majeure d'Afrique. Pyramides, hiéroglyphes, pharaons." },
    { year: "~300 av. J.-C.", title: "Empire de Koush", desc: "Civilisation nubienne puissante, conquérante de l'Égypte." },
    { year: "300 - 1200", title: "Empire du Ghana", desc: "Premier grand empire d'Afrique de l'Ouest, contrôlant le commerce de l'or et du sel." },
    { year: "1230 - 1600", title: "Empire du Mali", desc: "Soundiata Keïta fonde l'empire. Mansa Musa, le plus riche homme de l'histoire." },
    { year: "1464 - 1591", title: "Empire Songhaï", desc: "Le plus grand empire d'Afrique de l'Ouest avec Tombouctou comme centre intellectuel." },
    { year: "1884 - 1885", title: "Conférence de Berlin", desc: "Partage de l'Afrique entre puissances européennes. Début de la colonisation systématique." },
    { year: "1957 - 1975", title: "Indépendances", desc: "Vague de décolonisation. Ghana (1957), Algérie (1962), Kenya (1963), etc." },
    { year: "1994", title: "Fin de l'apartheid", desc: "Nelson Mandela devient président de l'Afrique du Sud. Fin du régime raciste." }
];

const personnagesData = [
    { name: "Soundiata Keïta", role: "Fondateur de l'Empire du Mali (1230)", country: "Mali", emoji: "⚔️" },
    { name: "Mansa Moussa", role: "Empereur du Mali (1312-1337), l'homme le plus riche", country: "Mali", emoji: "👑" },
    { name: "Kwame Nkrumah", role: "1er président du Ghana (1957), panafricaniste", country: "Ghana", emoji: "✊" },
    { name: "Léopold S. Senghor", role: "1er président du Sénégal (1960), père de la négritude", country: "Sénégal", emoji: "📝" },
    { name: "Patrice Lumumba", role: "1er PM du Congo (1960), symbole d'indépendance", country: "RDC", emoji: "🕊️" },
    { name: "Nelson Mandela", role: "Président d'Afrique du Sud (1994), lutte anti-apartheid", country: "Afrique du Sud", emoji: "🤝" },
    { name: "Ahmed Ben Bella", role: "1er président de l'Algérie (1962)", country: "Algérie", emoji: "⭐" },
    { name: "Samori Touré", role: "Leader de la résistance anti-coloniale (1882-1898)", country: "Guinée", emoji: "🛡️" },
    { name: "Haile Selassie", role: "Empereur d'Éthiopie (1930-1974), symbole de résistance", country: "Éthiopie", emoji: "👑" }
];

const galerieData = [
    { title: "Pyramides d'Égypte", img: "https://via.placeholder.com/200x140/8b0000/ffffff?text=Pyramides" },
    { title: "Caravanes du Sahara", img: "https://via.placeholder.com/200x140/8b0000/ffffff?text=Sahara" },
    { title: "Tombouctou - Mali", img: "https://via.placeholder.com/200x140/8b0000/ffffff?text=Tombouctou" },
    { title: "Conférence de Berlin", img: "https://via.placeholder.com/200x140/8b0000/ffffff?text=Berlin" },
    { title: "Indépendance du Ghana", img: "https://via.placeholder.com/200x140/8b0000/ffffff?text=Ghana" },
    { title: "Nelson Mandela", img: "https://via.placeholder.com/200x140/8b0000/ffffff?text=Mandela" },
    { title: "Résistance anticoloniale", img: "https://via.placeholder.com/200x140/8b0000/ffffff?text=Resistance" },
    { title: "Afrique moderne", img: "https://via.placeholder.com/200x140/8b0000/ffffff?text=Afrique" }
];

// ===== PARTIE 3.2 : CHARGEMENT DES DONNÉES =====
function loadBooks() {
    const container = document.getElementById('books-container');
    container.innerHTML = livresData.map(book => `
        <div class="book-card" style="border-top: 4px solid ${book.color};">
            <div class="book-icon">${book.icon}</div>
            <h4>${book.title}</h4>
            <p><strong>Directeur :</strong> ${book.director}</p>
            <p>${book.pages} pages - ${book.year}</p>
            <button class="btn-download" onclick="alert('📥 Téléchargement de ${book.title} (PDF)')">📥 Télécharger</button>
        </div>
    `).join('');
}

function loadDossiers() {
    const container = document.getElementById('dossiers-container');
    container.innerHTML = dossiersData.map(dossier => `
        <div class="dossier-card">
            <div class="dossier-icon">📁</div>
            <h4>${dossier.name}</h4>
            <p>${dossier.desc}</p>
            <div class="dossier-files">
                <span>📄 ${dossier.files}</span>
                <span onclick="alert('📂 Ouverture du dossier ${dossier.name}')" style="cursor:pointer;">📂 Ouvrir</span>
            </div>
        </div>
    `).join('');
}

function loadPays() {
    const container = document.getElementById('pays-container');
    container.innerHTML = paysData.map(pays => `
        <div class="pays-card">
            <div class="pays-drapeau">${pays.flag}</div>
            <h4>${pays.name}</h4>
            <p class="pays-desc">${pays.desc}</p>
            <div class="pays-events">
                <strong>Événements marquants :</strong><br>
                ${pays.events}
            </div>
        </div>
    `).join('');
}

function loadEvents() {
    const container = document.getElementById('events-container');
    container.innerHTML = eventsData.map(event => `
        <div class="timeline-item">
            <div class="year">${event.year}</div>
            <div class="event-title">${event.title}</div>
            <div class="event-desc">${event.desc}</div>
        </div>
    `).join('');
}

function loadPersonnages() {
    const container = document.getElementById('personnages-container');
    container.innerHTML = personnagesData.map(p => `
        <div class="personnage-card">
            <div class="personnage-avatar">${p.emoji}</div>
            <h5>${p.name}</h5>
            <p>${p.role}</p>
            <span class="personnage-pays">${p.country}</span>
        </div>
    `).join('');
}

function loadGalerie() {
    const container = document.getElementById('galerie-container');
    container.innerHTML = galerieData.map(img => `
        <div class="galerie-item">
            <img src="${img.img}" alt="${img.title}" onclick="window.open(this.src)">
            <p>${img.title}</p>
        </div>
    `).join('');
}

// ===== PARTIE 3.3 : CONNEXION =====
function loginGmail() {
    const user = "Utilisateur Gmail";
    document.getElementById('user-status').style.display = 'block';
    document.getElementById('user-name').textContent = user;
    document.querySelector('.login-required').style.opacity = '0.7';
    alert('🔐 Connecté avec succès via Gmail !');
}

function loginIos() {
    const user = "Utilisateur IOS";
    document.getElementById('user-status').style.display = 'block';
    document.getElementById('user-name').textContent = user;
    document.querySelector('.login-required').style.opacity = '0.7';
    alert('🍎 Connecté avec succès via IOS !');
}

function loginWindows() {
    const user = "Utilisateur Windows";
    document.getElementById('user-status').style.display = 'block';
    document.getElementById('user-name').textContent = user;
    document.querySelector('.login-required').style.opacity = '0.7';
    alert('🪟 Connecté avec succès via Windows !');
}

function showRegister() {
    document.getElementById('creer-compte').style.display = 'block';
    document.getElementById('creer-compte').scrollIntoView({ behavior: 'smooth' });
}

function closeRegister() {
    document.getElementById('creer-compte').style.display = 'none';
}

function registerGmail() {
    alert('📝 Compte créé avec Gmail !\n\n✅ Bienvenue dans la Bibliothèque de l\'Afrique !');
    closeRegister();
    document.getElementById('user-status').style.display = 'block';
    document.getElementById('user-name').textContent = 'Nouveau membre Gmail';
}

function registerIos() {
    alert('📝 Compte créé avec IOS !\n\n✅ Bienvenue dans la Bibliothèque de l\'Afrique !');
    closeRegister();
    document.getElementById('user-status').style.display = 'block';
    document.getElementById('user-name').textContent = 'Nouveau membre IOS';
}

function registerWindows() {
    alert('📝 Compte créé avec Windows !\n\n✅ Bienvenue dans la Bibliothèque de l\'Afrique !');
    closeRegister();
    document.getElementById('user-status').style.display = 'block';
    document.getElementById('user-name').textContent = 'Nouveau membre Windows';
}

// ===== PARTIE 3.4 : NAVIGATION ACTIVE =====
document.querySelectorAll('.library-nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        document.querySelectorAll('.library-nav a').forEach(l => l.classList.remove('active'));
        this.classList.add('active');
    });
});

// ===== PARTIE 3.5 : INITIALISATION =====
document.addEventListener('DOMContentLoaded', function() {
    loadBooks();
    loadDossiers();
    loadPays();
    loadEvents();
    loadPersonnages();
    loadGalerie();
});
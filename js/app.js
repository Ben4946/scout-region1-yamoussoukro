// Contrôleur et Routeur principal du site - Scouts Région 1 Yamoussoukro

// Attente du chargement complet du DOM
document.addEventListener("DOMContentLoaded", () => {
  // Initialisation des données
  getScoutData();
  
  // Lancement du routeur
  initRouter();
  
  // Initialisation des écouteurs globaux (menu mobile, lightbox, etc.)
  initGlobalListeners();

  // Scroll effect for sticky navbar
  const header = document.querySelector("header");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });
});

// ==========================================
// 1. ROUTEUR CLIENT & NAVIGATION
// ==========================================
function initRouter() {
  // Surveille les changements de hash d'URL
  window.addEventListener("hashchange", handleRouting);
  
  // Déclenche le routage initial
  handleRouting();
}

function handleRouting() {
  const hash = window.location.hash || "#accueil";
  const contentDiv = document.getElementById("app-content");
  
  // Ferme le menu mobile systématiquement lors du changement de page
  document.getElementById("mobile-nav").classList.remove("active");
  
  // Gestion du scroll automatique vers le haut
  window.scrollTo(0, 0);

  // Analyse du hash et des paramètres éventuels (ex: #actualites-detail?id=news-1)
  const parts = hash.split("?");
  const route = parts[0];
  const params = {};
  
  if (parts[1]) {
    parts[1].split("&").forEach(param => {
      const kv = param.split("=");
      params[kv[0]] = decodeURIComponent(kv[1]);
    });
  }

  // Mise à jour de l'état actif dans les menus de navigation
  updateActiveLinks(route);

  // Routage vers la fonction de rendu appropriée
  switch(route) {
    case "#accueil":
      renderAccueil(contentDiv);
      break;
    case "#a-propos":
      renderAbout(contentDiv);
      break;
    case "#organisation":
      renderOrganisation(contentDiv);
      break;
    case "#districts-groupes":
      renderDistrictsGroupes(contentDiv, params);
      break;
    case "#activities":
      renderActivites(contentDiv);
      break;
    case "#activities-detail":
      renderActivitesDetail(contentDiv, params.id);
      break;
    case "#news":
      renderActualites(contentDiv);
      break;
    case "#news-detail":
      renderActualitesDetail(contentDiv, params.id);
      break;
    case "#gallery":
      renderGalerie(contentDiv);
      break;
    case "#documents":
      renderDocuments(contentDiv);
      break;
    case "#contact":
      renderContact(contentDiv);
      break;
    case "#admin":
      renderAdmin(contentDiv);
      break;
    default:
      renderAccueil(contentDiv);
  }
  
  // Initialisation des animations après le rendu de la page
  setTimeout(initAnimations, 100);
}

function updateActiveLinks(route) {
  const links = document.querySelectorAll(".nav-menu a, .mobile-nav-menu a");
  links.forEach(link => {
    if (link.getAttribute("href") === route) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}

// ==========================================
// 2. FONCTIONS DE RENDU (VUES PUBLIQUES)
// ==========================================

// --- PAGE D'ACCUEIL ---
function renderAccueil(container) {
  const data = getScoutData();
  
  // Tri des activités futures (À venir)
  const upcoming = data.activities
    .filter(a => a.status === "À venir")
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 3);

  // Tri des actualités les plus récentes
  const recentNews = data.news
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 3);

  let upcomingHtml = "";
  if (upcoming.length === 0) {
    upcomingHtml = "<p class='text-muted'>Aucune activité prévue pour le moment.</p>";
  } else {
    upcoming.forEach(act => {
      const d = new Date(act.date);
      const day = d.getDate();
      const month = d.toLocaleDateString('fr-FR', { month: 'short' }).toUpperCase().replace('.', '');
      upcomingHtml += `
        <a href="#activities-detail?id=${act.id}" class="widget-item">
          <div class="widget-date"><span>${day}</span>${month}</div>
          <div class="widget-info">
            <h4>${escapeHtml(act.title)}</h4>
            <p><i class="bi bi-geo-alt-fill"></i> ${escapeHtml(act.location)}</p>
          </div>
        </a>
      `;
    });
  }

  let newsHtml = "";
  recentNews.forEach(item => {
    newsHtml += `
      <div class="news-card">
        <div class="news-img">
          <img src="${item.image || 'img/hero.png'}" alt="${escapeHtml(item.title)}">
        </div>
        <div class="news-content">
          <div class="news-date">${formatDate(item.date)}</div>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.summary)}</p>
          <div class="news-footer" style="margin-top:auto;">
            <span>Par ${escapeHtml(item.author)}</span>
            <a href="#news-detail?id=${item.id}" class="btn btn-outline-primary btn-sm">Lire la suite <i class="bi bi-arrow-right"></i></a>
          </div>
        </div>
      </div>
    `;
  });

  container.innerHTML = `
    <!-- Hero Banner -->
    <div class="hero" style="background-image: url('img/hero.png')">
      <div class="container">
        <div class="hero-content">
          <h1>Grandir ensemble, servir avec <span>foi et responsabilité</span></h1>
          <p>Bienvenue sur le site officiel des scouts de la Région 1 – Division de Yamoussoukro. Découvrez notre engagement dans l'éducation des jeunes.</p>
          <div class="hero-actions">
            <a href="#a-propos" class="btn btn-accent">Découvrir la région <i class="bi bi-compass"></i></a>
            <a href="#activities" class="btn btn-outline">Voir les activités <i class="bi bi-calendar-event"></i></a>
          </div>
        </div>
      </div>
    </div>

    <!-- Barre de statistiques -->
    <div class="container" style="position: relative; z-index: 10;">
      <div class="stats-bar">
        <div class="stat-item reveal reveal-delay-1">
          <div class="stat-icon"><i class="bi bi-map"></i></div>
          <div class="stat-info">
            <div class="number number-counter" data-target="${data.stats.districts}">0</div>
            <div class="label">Districts</div>
          </div>
        </div>
        <div class="stat-item reveal reveal-delay-2">
          <div class="stat-icon"><i class="bi bi-house"></i></div>
          <div class="stat-info">
            <div class="number number-counter" data-target="${data.stats.groups}">0</div>
            <div class="label">Groupes</div>
          </div>
        </div>
        <div class="stat-item reveal reveal-delay-3">
          <div class="stat-icon"><i class="bi bi-people"></i></div>
          <div class="stat-info">
            <div class="number number-counter" data-target="${data.stats.leaders}">0</div>
            <div class="label">Chefs & Cheftaines</div>
          </div>
        </div>
        <div class="stat-item reveal reveal-delay-4">
          <div class="stat-icon"><i class="bi bi-person-check"></i></div>
          <div class="stat-info">
            <div class="number number-counter" data-target="${data.stats.members}">0</div>
            <div class="label">Éléments Scouts</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Présentation rapide & widget activités -->
    <section class="reveal">
      <div class="container">
        <div class="home-split">
          <div class="about-summary">
            <h3>À propos de la Région 1</h3>
            <p>${escapeHtml(data.about.presentation)}</p>
            <p>Le scoutisme propose une éthique de vie, un esprit de camaraderie et un apprentissage continu de techniques utiles, dans le respect de l'environnement et le dévouement spirituel et social.</p>
            <div>
              <a href="#a-propos" class="btn btn-primary">En savoir plus <i class="bi bi-plus-circle"></i></a>
            </div>
          </div>
          
          <div class="upcoming-widget">
            <h3>Prochaines activités</h3>
            <div class="widget-list">
              ${upcomingHtml}
            </div>
            <div style="margin-top: 25px; text-align: center;">
              <a href="#activities" class="btn btn-outline-primary btn-sm" style="width: 100%;">Voir toutes les activités</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section Valeurs -->
    <section class="reveal" style="background-color: var(--color-bg-light); border-top: 1px solid var(--color-border); border-bottom: 1px solid var(--color-border);">
      <div class="container">
        <div class="section-header">
          <h2>Nos valeurs fondamentales</h2>
          <p>Le scoutisme repose sur des principes solides qui guident les jeunes vers la citoyenneté active et le respect de la promesse.</p>
        </div>
        <div class="values-grid">
          ${data.values.map(val => `
            <div class="value-card">
              <div class="value-icon"><i class="bi ${val.icon}"></i></div>
              <h3>${escapeHtml(val.title)}</h3>
              <p>${escapeHtml(val.desc)}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- Section Dernières Actualités -->
    <section class="reveal">
      <div class="container">
        <div class="section-header">
          <h2>Dernières Actualités</h2>
          <p>Restez informé des communiqués officiels, des réalisations et de la vie de notre Région.</p>
        </div>
        <div class="news-grid">
          ${newsHtml}
        </div>
        <div style="margin-top: 50px; text-align: center;">
          <a href="#news" class="btn btn-primary">Toutes les actualités <i class="bi bi-newspaper"></i></a>
        </div>
      </div>
    </section>

    <!-- Call to action rapide -->
    <section class="cta-section">
      <div class="container">
        <h2>Rejoignez le mouvement scout !</h2>
        <p>Parents, vous souhaitez inscrire votre enfant ? Anciens, vous souhaitez soutenir nos actions ou redevenir bénévoles ?</p>
        <a href="#contact" class="btn btn-accent">Nous contacter <i class="bi bi-chat-dots"></i></a>
      </div>
    </section>
  `;
}

// --- PAGE A PROPOS ---
function renderAbout(container) {
  const data = getScoutData();
  
  container.innerHTML = `
    <div class="page-banner">
      <div class="container">
        <h1>À propos de nous</h1>
        <div class="breadcrumb">
          <a href="#accueil">Accueil</a> / <span>À propos</span>
        </div>
      </div>
    </div>

    <section>
      <div class="container">
        <div class="about-sections">
          
          <div class="about-row">
            <div class="about-text">
              <h3>Qui sommes-nous ?</h3>
              <p>${escapeHtml(data.about.presentation)}</p>
              <p>Par l'engagement volontaire de chefs et de cheftaines bénévoles formés, nous proposons des activités de plein air, des projets de développement et un encadrement solide structuré autour de branches d'âges adaptées.</p>
            </div>
            <div class="about-img-container">
              <img src="img/training.png" alt="Scouts de Yamoussoukro">
            </div>
          </div>

          <div class="about-row reverse">
            <div class="about-img-container">
              <img src="img/campfire.png" alt="Feu de camp scout">
            </div>
            <div class="about-text">
              <h3>Notre histoire</h3>
              <p>${escapeHtml(data.about.history)}</p>
              <p>Au cœur de la Côte d'Ivoire, à Yamoussoukro, le scoutisme a grandi main dans la main avec le développement de la ville, marquant le cœur des fidèles et des citoyens de toutes confessions.</p>
            </div>
          </div>

          <div class="about-row">
            <div class="about-text">
              <h3>Notre Mission & Vision</h3>
              <div style="margin-bottom: 20px;">
                <h4 style="color: var(--color-primary); font-weight: 700; margin-bottom: 5px;"><i class="bi bi-flag-fill"></i> Mission</h4>
                <p style="font-size: 0.95rem;">${escapeHtml(data.about.mission)}</p>
              </div>
              <div>
                <h4 style="color: var(--color-primary); font-weight: 700; margin-bottom: 5px;"><i class="bi bi-eye-fill"></i> Vision</h4>
                <p style="font-size: 0.95rem;">${escapeHtml(data.about.vision)}</p>
              </div>
            </div>
            <div class="about-img-container" style="height: 300px;">
              <img src="img/hero.png" alt="Mission scoute">
            </div>
          </div>

        </div>

        <!-- Mot du Responsable Régional -->
        <div class="leader-card">
          <div class="leader-quote">
            <i class="bi bi-quote quote-icon"></i>
            <p>"${escapeHtml(data.about.leaderQuote)}"</p>
            <div class="leader-name">${escapeHtml(data.about.leaderName)}</div>
            <div class="leader-title">${escapeHtml(data.about.leaderTitle)}</div>
          </div>
          <div class="about-img-container" style="height: 280px; max-width: 280px; margin: 0 auto; border-radius: 50%;">
            <img src="${data.about.leaderPhoto || 'img/hero.png'}" alt="${escapeHtml(data.about.leaderName)}" style="border-radius: 50%;">
          </div>
        </div>

      </div>
    </section>
  `;
}

// --- PAGE ORGANISATION ---
function renderOrganisation(container) {
  const data = getScoutData();

  container.innerHTML = `
    <div class="page-banner">
      <div class="container">
        <h1>Notre Organisation</h1>
        <div class="breadcrumb">
          <a href="#accueil">Accueil</a> / <span>Organisation</span>
        </div>
      </div>
    </div>

    <section>
      <div class="container">
        <div class="section-header">
          <h2>Structure de la Région 1</h2>
          <p>La Région 1 est organisée de manière à assurer une éducation de qualité et un encadrement efficace des jeunes.</p>
        </div>

        <!-- Organigramme interactif en CSS -->
        <div class="org-schema-section">
          <div class="org-tree">
            <div class="tree-node region">
              <i class="bi bi-globe"></i><br>
              <strong>RÉGION 1</strong><br>
              <span style="font-size: 0.8rem; font-weight: 500;">Yamoussoukro</span>
            </div>
            <div class="tree-vertical-line"></div>
            
            <div class="tree-row">
              ${data.districts.map(d => `
                <div class="tree-node district" style="margin: 10px 0;">
                  <i class="bi bi-map"></i><br>
                  <strong>${escapeHtml(d.name.split(' - ')[0])}</strong><br>
                  <span style="font-size: 0.8rem; color: var(--color-text-muted);">${d.groupCount} Groupes</span>
                </div>
              `).join('')}
            </div>
            
            <div class="tree-vertical-line"></div>
            <div class="tree-node region" style="background-color: var(--color-accent); color: var(--color-text-dark);">
              <i class="bi bi-house-door-fill"></i><br>
              <strong>Groupes Scouts</strong><br>
              <span style="font-size: 0.8rem; font-weight: 500;">Unités locales</span>
            </div>
            
            <div class="tree-vertical-line"></div>
            <div class="tree-node region" style="background-color: #6f42c1; color: white;">
              <i class="bi bi-people-fill"></i><br>
              <strong>Unités & Éléments</strong><br>
              <span style="font-size: 0.8rem; font-weight: 500;">Meutes, Troupes, Clans</span>
            </div>
          </div>
        </div>

        <!-- Description des Niveaux -->
        <div class="section-header" style="margin-top: 60px; margin-bottom: 40px;">
          <h3>Niveaux d'organisation</h3>
        </div>
        <div class="org-levels-grid">
          ${data.organization.levels.map(level => `
            <div class="org-level-card">
              <i class="bi ${level.icon}"></i>
              <h4>${escapeHtml(level.name)}</h4>
              <p>${escapeHtml(level.desc)}</p>
            </div>
          `).join('')}
        </div>

      </div>
    </section>
  `;
}

// --- PAGE DISTRICTS & GROUPES ---
function renderDistrictsGroupes(container, params) {
  const data = getScoutData();
  const selectedDistrictId = params.district || "all";

  // Boutons de filtre de districts
  let filterButtonsHtml = `
    <button class="filter-btn ${selectedDistrictId === 'all' ? 'active' : ''}" onclick="window.location.hash = '#districts-groupes?district=all'">
      Tous les Districts
    </button>
  `;
  data.districts.forEach(d => {
    filterButtonsHtml += `
      <button class="filter-btn ${selectedDistrictId === d.id ? 'active' : ''}" onclick="window.location.hash = '#districts-groupes?district=${d.id}'">
        ${escapeHtml(d.name.split(' - ')[0])}
      </button>
    `;
  });

  // Liste des districts à afficher
  const districtsToDisplay = selectedDistrictId === "all" 
    ? data.districts 
    : data.districts.filter(d => d.id === selectedDistrictId);

  let districtsHtml = "";
  districtsToDisplay.forEach(dist => {
    // Récupérer les groupes appartenant à ce district
    const districtGroups = data.groups.filter(g => g.districtId === dist.id);
    
    let groupsHtml = "";
    if (districtGroups.length === 0) {
      groupsHtml = "<p class='text-muted' style='grid-column: 1/-1;'>Aucun groupe renseigné publiquement pour ce district.</p>";
    } else {
      districtGroups.forEach(grp => {
        groupsHtml += `
          <div class="group-card">
            <div class="group-header">
              <h4>${escapeHtml(grp.name)}</h4>
              <span class="group-badge">${escapeHtml(grp.districtName.split(' - ')[0])}</span>
            </div>
            <div class="group-body">
              <div><i class="bi bi-bank"></i> Paroisse: <strong>${escapeHtml(grp.parish)}</strong></div>
              <div><i class="bi bi-person-badge"></i> Chef de groupe: <strong>${escapeHtml(grp.leader)}</strong></div>
              <div><i class="bi bi-diagram-3"></i> Branches: <strong>${escapeHtml(grp.units)}</strong></div>
              <div><i class="bi bi-geo-alt"></i> Localisation: <strong>${escapeHtml(grp.location)}</strong></div>
            </div>
            <p style="font-size: 0.8rem; color: var(--color-text-muted); line-height: 1.4; border-top: 1px solid var(--color-border); padding-top: 10px; margin-top: 5px;">
              ${escapeHtml(grp.description)}
            </p>
          </div>
        `;
      });
    }

    districtsHtml += `
      <div style="margin-bottom: 50px; background-color: var(--color-secondary); border-radius: var(--radius-md); padding: 30px; box-shadow: var(--shadow-sm);">
        <div style="border-bottom: 2px solid var(--color-primary); padding-bottom: 15px; margin-bottom: 25px;">
          <h3 style="color: var(--color-primary); font-size: 1.5rem; font-weight: 700; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap: 10px;">
            <span><i class="bi bi-map-fill"></i> ${escapeHtml(dist.name)}</span>
            <span style="font-size: 0.9rem; background-color: rgba(15, 81, 50, 0.08); padding: 4px 12px; border-radius: var(--radius-lg);">Responsable : ${escapeHtml(dist.leader)}</span>
          </h3>
          <p style="color: var(--color-text-muted); font-size: 0.9rem; margin-top: 8px;">${escapeHtml(dist.description)}</p>
        </div>
        
        <h4 class="groups-section-title" style="margin-top:0;"><i class="bi bi-house-door"></i> Groupes rattachés</h4>
        <div class="groups-grid">
          ${groupsHtml}
        </div>
      </div>
    `;
  });

  container.innerHTML = `
    <div class="page-banner">
      <div class="container">
        <h1>Districts & Groupes</h1>
        <div class="breadcrumb">
          <a href="#accueil">Accueil</a> / <span>Districts & Groupes</span>
        </div>
      </div>
    </div>

    <section>
      <div class="container">
        <div class="section-header">
          <h2>Nos implantations territoriales</h2>
          <p>La Région 1 de Yamoussoukro s'étend sur 4 districts comptant 28 groupes scouts paroissiaux et scolaires.</p>
        </div>

        <div class="filter-bar">
          ${filterButtonsHtml}
        </div>

        <div style="margin-top: 40px;">
          ${districtsHtml}
        </div>
      </div>
    </section>
  `;
}

// --- PAGE ACTIVITES ---
let activeActivityFilter = "all";
function renderActivites(container) {
  const data = getScoutData();
  
  // Fonction interne de filtrage et rendu de la grille des activités
  function renderGrid() {
    const gridContainer = document.getElementById("activities-grid-container");
    if (!gridContainer) return;

    let filtered = data.activities;
    if (activeActivityFilter !== "all") {
      filtered = data.activities.filter(act => act.type.toLowerCase() === activeActivityFilter.toLowerCase());
    }

    if (filtered.length === 0) {
      gridContainer.innerHTML = "<p class='text-muted' style='grid-column: 1/-1; text-align: center; padding: 40px;'>Aucune activité trouvée dans cette catégorie.</p>";
      return;
    }

    let cardsHtml = "";
    filtered.forEach(act => {
      // Détermination du badge statut
      let statusClass = "status-upcoming";
      if (act.status === "En cours") statusClass = "status-ongoing";
      if (act.status === "Terminée") statusClass = "status-completed";
      if (act.status === "Annulée") statusClass = "status-cancelled";

      // Badge type
      let typeClass = "regional";
      if (act.type === "District") typeClass = "district";
      if (act.type === "Groupe") typeClass = "group";
      if (act.type === "Unités") typeClass = "unit";

      cardsHtml += `
        <div class="activity-card">
          <div class="activity-img">
            <img src="${act.image || 'img/training.png'}" alt="${escapeHtml(act.title)}">
            <span class="activity-badge ${typeClass}">${escapeHtml(act.type)}</span>
            <span class="activity-status ${statusClass}">${escapeHtml(act.status)}</span>
          </div>
          <div class="activity-content">
            <div class="activity-meta">
              <span><i class="bi bi-calendar3"></i> ${formatDate(act.date)}</span>
              <span><i class="bi bi-geo-alt"></i> ${escapeHtml(act.location)}</span>
            </div>
            <h3>${escapeHtml(act.title)}</h3>
            <p>${escapeHtml(act.description.substring(0, 120))}...</p>
            <div style="margin-top: auto;">
              <a href="#activities-detail?id=${act.id}" class="btn btn-outline-primary btn-sm" style="width: 100%;">Détails de l'activité</a>
            </div>
          </div>
        </div>
      `;
    });
    gridContainer.innerHTML = cardsHtml;
  }

  // Rendu de la structure globale de la page
  container.innerHTML = `
    <div class="page-banner">
      <div class="container">
        <h1>Activités régionales et locales</h1>
        <div class="breadcrumb">
          <a href="#accueil">Accueil</a> / <span>Activités</span>
        </div>
      </div>
    </div>

    <section>
      <div class="container">
        <div class="section-header">
          <h2>Découvrez nos événements</h2>
          <p>Suivez les camps, journées d'amitié, formations et rassemblements officiels de notre Région.</p>
        </div>

        <div class="filter-bar" id="activity-filters">
          <button class="filter-btn ${activeActivityFilter === 'all' ? 'active' : ''}" data-filter="all">Toutes</button>
          <button class="filter-btn ${activeActivityFilter === 'régionale' ? 'active' : ''}" data-filter="régionale">Régionales</button>
          <button class="filter-btn ${activeActivityFilter === 'district' ? 'active' : ''}" data-filter="district">Districts</button>
          <button class="filter-btn ${activeActivityFilter === 'groupe' ? 'active' : ''}" data-filter="groupe">Groupes</button>
          <button class="filter-btn ${activeActivityFilter === 'unités' ? 'active' : ''}" data-filter="unités">Unités</button>
        </div>

        <div class="activities-grid" id="activities-grid-container">
          <!-- Injecté dynamiquement -->
        </div>
      </div>
    </section>
  `;

  // Écouteurs de clics pour les filtres d'activités
  const filterBtns = container.querySelectorAll("#activity-filters .filter-btn");
  filterBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
      filterBtns.forEach(b => b.classList.remove("active"));
      e.target.classList.add("active");
      activeActivityFilter = e.target.getAttribute("data-filter");
      renderGrid();
    });
  });

  // Rendu initial de la grille
  renderGrid();
}

// --- DETAIL D'UNE ACTIVITE ---
function renderActivitesDetail(container, id) {
  const data = getScoutData();
  const act = data.activities.find(a => a.id === id);

  if (!act) {
    container.innerHTML = `
      <div class="container" style="padding: 100px 20px; text-align: center;">
        <h2>Activité introuvable</h2>
        <p class="text-muted" style="margin: 20px 0;">L'activité demandée n'existe pas ou a été retirée par l'administrateur.</p>
        <a href="#activities" class="btn btn-primary">Retour aux activités</a>
      </div>
    `;
    return;
  }

  // Détermination du badge statut
  let statusClass = "status-upcoming";
  if (act.status === "En cours") statusClass = "status-ongoing";
  if (act.status === "Terminée") statusClass = "status-completed";
  if (act.status === "Annulée") statusClass = "status-cancelled";

  // Badge type
  let typeClass = "regional";
  if (act.type === "District") typeClass = "district";
  if (act.type === "Groupe") typeClass = "group";
  if (act.type === "Unités") typeClass = "unit";

  container.innerHTML = `
    <div class="page-banner">
      <div class="container">
        <h1>${escapeHtml(act.title)}</h1>
        <div class="breadcrumb">
          <a href="#accueil">Accueil</a> / <a href="#activities">Activités</a> / <span>Détails</span>
        </div>
      </div>
    </div>

    <section>
      <div class="container">
        <div style="display: grid; grid-template-columns: 1.5fr 1fr; gap: 40px; align-items: start;">
          <div>
            <div class="about-img-container" style="height: 400px; margin-bottom: 30px;">
              <img src="${act.image || 'img/training.png'}" alt="${escapeHtml(act.title)}">
            </div>
            <h3 style="color: var(--color-primary); font-size: 1.8rem; font-weight:700; margin-bottom: 20px;">Présentation de l'activité</h3>
            <p style="color: var(--color-text-dark); white-space: pre-line; font-size:1.05rem; line-height:1.7;">${escapeHtml(act.description)}</p>
          </div>

          <div style="background-color: var(--color-secondary); border-radius: var(--radius-md); padding: 30px; box-shadow: var(--shadow-md); border-top: 4px solid var(--color-primary);">
            <h3 style="color: var(--color-primary); font-size: 1.3rem; font-weight:700; margin-bottom: 20px; border-bottom: 2px solid var(--color-border); padding-bottom: 10px;">Informations Pratiques</h3>
            
            <div style="display: flex; flex-direction: column; gap: 20px;">
              <div style="display: flex; align-items: center; gap: 15px;">
                <div class="stat-icon" style="width:40px; height:40px; font-size: 1.1rem;"><i class="bi bi-calendar-event"></i></div>
                <div>
                  <div style="font-size: 0.75rem; color: var(--color-text-muted); font-weight: 500;">Date de l'événement</div>
                  <div style="font-size: 0.95rem; font-weight: 700; color: var(--color-text-dark);">${formatDate(act.date)} ${act.endDate && act.endDate !== act.date ? ' au ' + formatDate(act.endDate) : ''}</div>
                </div>
              </div>

              <div style="display: flex; align-items: center; gap: 15px;">
                <div class="stat-icon" style="width:40px; height:40px; font-size: 1.1rem;"><i class="bi bi-geo-alt"></i></div>
                <div>
                  <div style="font-size: 0.75rem; color: var(--color-text-muted); font-weight: 500;">Lieu</div>
                  <div style="font-size: 0.95rem; font-weight: 700; color: var(--color-text-dark);">${escapeHtml(act.location)}</div>
                </div>
              </div>

              <div style="display: flex; align-items: center; gap: 15px;">
                <div class="stat-icon" style="width:40px; height:40px; font-size: 1.1rem;"><i class="bi bi-person-badge"></i></div>
                <div>
                  <div style="font-size: 0.75rem; color: var(--color-text-muted); font-weight: 500;">Organisateur / Responsable</div>
                  <div style="font-size: 0.95rem; font-weight: 700; color: var(--color-text-dark);">${escapeHtml(act.leader)}</div>
                </div>
              </div>

              <div style="display: flex; align-items: center; gap: 15px;">
                <div class="stat-icon" style="width:40px; height:40px; font-size: 1.1rem;"><i class="bi bi-flag"></i></div>
                <div>
                  <div style="font-size: 0.75rem; color: var(--color-text-muted); font-weight: 500;">Type d'activité</div>
                  <div><span class="activity-badge ${typeClass}" style="position:static; display: inline-block;">${escapeHtml(act.type)}</span></div>
                </div>
              </div>

              <div style="display: flex; align-items: center; gap: 15px;">
                <div class="stat-icon" style="width:40px; height:40px; font-size: 1.1rem;"><i class="bi bi-info-circle"></i></div>
                <div>
                  <div style="font-size: 0.75rem; color: var(--color-text-muted); font-weight: 500;">Statut</div>
                  <div><span class="activity-status ${statusClass}" style="position:static; display: inline-block;">${escapeHtml(act.status)}</span></div>
                </div>
              </div>
            </div>

            <div style="margin-top: 30px;">
              <a href="#activities" class="btn btn-outline-primary btn-sm" style="width: 100%;"><i class="bi bi-arrow-left"></i> Retour aux activités</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

// --- PAGE ACTUALITES ---
function renderActualites(container) {
  const data = getScoutData();
  
  // Tri par date décroissante
  const sortedNews = data.news.sort((a, b) => new Date(b.date) - new Date(a.date));

  let cardsHtml = "";
  if (sortedNews.length === 0) {
    cardsHtml = "<p class='text-muted' style='grid-column: 1/-1; text-align: center; padding: 40px;'>Aucune actualité publiée pour le moment.</p>";
  } else {
    sortedNews.forEach(item => {
      cardsHtml += `
        <div class="news-card">
          <div class="news-img">
            <img src="${item.image || 'img/hero.png'}" alt="${escapeHtml(item.title)}">
          </div>
          <div class="news-content">
            <div class="news-date"><i class="bi bi-calendar3"></i> ${formatDate(item.date)}</div>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.summary)}</p>
            <div class="news-footer" style="margin-top:auto;">
              <span>Par ${escapeHtml(item.author)}</span>
              <a href="#news-detail?id=${item.id}" class="btn btn-outline-primary btn-sm">Lire la suite <i class="bi bi-arrow-right"></i></a>
            </div>
          </div>
        </div>
      `;
    });
  }

  container.innerHTML = `
    <div class="page-banner">
      <div class="container">
        <h1>Actualités & Communiqués</h1>
        <div class="breadcrumb">
          <a href="#accueil">Accueil</a> / <span>Actualités</span>
        </div>
      </div>
    </div>

    <section>
      <div class="container">
        <div class="section-header">
          <h2>Annonces officielles</h2>
          <p>Restez informé des communiqués, événements marquants et comptes-rendus d'activités régionales.</p>
        </div>

        <div class="news-grid">
          ${cardsHtml}
        </div>
      </div>
    </section>
  `;
}

// --- DETAIL D'UNE ACTUALITE ---
function renderActualitesDetail(container, id) {
  const data = getScoutData();
  const item = data.news.find(n => n.id === id);

  if (!item) {
    container.innerHTML = `
      <div class="container" style="padding: 100px 20px; text-align: center;">
        <h2>Actualité introuvable</h2>
        <p class="text-muted" style="margin: 20px 0;">L'article demandé n'existe pas ou a été retiré.</p>
        <a href="#news" class="btn btn-primary">Retour aux actualités</a>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="page-banner">
      <div class="container">
        <h1 style="font-size:2rem; max-width: 800px; margin: 0 auto;">${escapeHtml(item.title)}</h1>
        <div class="breadcrumb" style="margin-top: 15px;">
          <a href="#accueil">Accueil</a> / <a href="#news">Actualités</a> / <span>Détails</span>
        </div>
      </div>
    </div>

    <section>
      <div class="container" style="max-width: 800px;">
        <div style="margin-bottom: 30px; font-size: 0.9rem; color: var(--color-text-muted); display:flex; justify-content:space-between; border-bottom: 1px solid var(--color-border); padding-bottom: 15px;">
          <span><i class="bi bi-calendar3"></i> Publié le : <strong>${formatDate(item.date)}</strong></span>
          <span><i class="bi bi-person-badge"></i> Auteur : <strong>${escapeHtml(item.author)}</strong></span>
        </div>

        <div class="about-img-container" style="height: 400px; margin-bottom: 40px;">
          <img src="${item.image || 'img/hero.png'}" alt="${escapeHtml(item.title)}">
        </div>

        <div style="font-size: 1.1rem; line-height: 1.8; color: var(--color-text-dark); white-space: pre-line; margin-bottom: 40px;">
          ${escapeHtml(item.content)}
        </div>

        <div style="border-top: 1px solid var(--color-border); padding-top: 30px; text-align: center;">
          <a href="#news" class="btn btn-primary"><i class="bi bi-arrow-left"></i> Retour aux actualités</a>
        </div>
      </div>
    </section>
  `;
}

// --- PAGE GALERIE ---
let activeGalleryFilter = "all";
let activeGalleryYear = "all";
function renderGalerie(container) {
  const data = getScoutData();
  
  // Récupérer la liste des années uniques disponibles
  const years = [...new Set(data.gallery.map(img => img.year))].sort((a,b) => b - a);

  function renderGrid() {
    const gridContainer = document.getElementById("gallery-grid-container");
    if (!gridContainer) return;

    let filtered = data.gallery;
    
    // Filtre de catégorie
    if (activeGalleryFilter !== "all") {
      filtered = filtered.filter(img => img.type.toLowerCase() === activeGalleryFilter.toLowerCase());
    }
    
    // Filtre d'année
    if (activeGalleryYear !== "all") {
      filtered = filtered.filter(img => img.year === activeGalleryYear);
    }

    if (filtered.length === 0) {
      gridContainer.innerHTML = "<p class='text-muted' style='grid-column: 1/-1; text-align: center; padding: 40px;'>Aucune photo trouvée avec ces filtres.</p>";
      return;
    }

    let cardsHtml = "";
    filtered.forEach(img => {
      cardsHtml += `
        <div class="gallery-card" onclick="openLightbox('${img.url}', '${escapeJS(img.title)}')">
          <img src="${img.url}" alt="${escapeHtml(img.title)}">
          <div class="gallery-overlay">
            <h4>${escapeHtml(img.title)}</h4>
            <span><i class="bi bi-calendar3"></i> ${formatDate(img.date)}</span>
          </div>
        </div>
      `;
    });
    gridContainer.innerHTML = cardsHtml;
  }

  container.innerHTML = `
    <div class="page-banner">
      <div class="container">
        <h1>Galerie Photos</h1>
        <div class="breadcrumb">
          <a href="#accueil">Accueil</a> / <span>Galerie</span>
        </div>
      </div>
    </div>

    <section>
      <div class="container">
        <div class="section-header">
          <h2>Souvenirs d'activités</h2>
          <p>Retrouvez en images l'ambiance chaleureuse de nos camps, veillées, formations et rencontres fraternelles.</p>
        </div>

        <!-- Filtres Catégories -->
        <div class="filter-bar" id="gallery-cat-filters">
          <button class="filter-btn ${activeGalleryFilter === 'all' ? 'active' : ''}" data-filter="all">Toutes</button>
          <button class="filter-btn ${activeGalleryFilter === 'régionales' ? 'active' : ''}" data-filter="régionales">Régionales</button>
          <button class="filter-btn ${activeGalleryFilter === 'districts' ? 'active' : ''}" data-filter="districts">Districts</button>
          <button class="filter-btn ${activeGalleryFilter === 'groupes' ? 'active' : ''}" data-filter="groupes">Groupes</button>
          <button class="filter-btn ${activeGalleryFilter === 'unités' ? 'active' : ''}" data-filter="unités">Unités</button>
        </div>

        <!-- Filtres Années -->
        <div class="filter-bar" id="gallery-year-filters" style="margin-top:-20px; margin-bottom: 40px;">
          <button class="filter-btn btn-sm ${activeGalleryYear === 'all' ? 'active' : ''}" data-year="all">Toutes les années</button>
          ${years.map(yr => `
            <button class="filter-btn btn-sm ${activeGalleryYear === yr ? 'active' : ''}" data-year="${yr}">${yr}</button>
          `).join('')}
        </div>

        <div class="gallery-grid" id="gallery-grid-container">
          <!-- Injecté dynamiquement -->
        </div>
      </div>
    </section>
  `;

  // Gestion des clics filtres catégories
  const catBtns = container.querySelectorAll("#gallery-cat-filters .filter-btn");
  catBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
      catBtns.forEach(b => b.classList.remove("active"));
      e.target.classList.add("active");
      activeGalleryFilter = e.target.getAttribute("data-filter");
      renderGrid();
    });
  });

  // Gestion des clics filtres années
  const yrBtns = container.querySelectorAll("#gallery-year-filters .filter-btn");
  yrBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
      yrBtns.forEach(b => b.classList.remove("active"));
      e.target.classList.add("active");
      activeGalleryYear = e.target.getAttribute("data-year");
      renderGrid();
    });
  });

  renderGrid();
}

// --- PAGE DOCUMENTS PUBLICS ---
function renderDocuments(container) {
  const data = getScoutData();

  let rowsHtml = "";
  if (data.documents.length === 0) {
    rowsHtml = `
      <div style="padding: 30px; text-align: center; color: var(--color-text-muted);">
        Aucun document disponible pour le moment.
      </div>
    `;
  } else {
    data.documents.forEach(doc => {
      rowsHtml += `
        <div class="doc-row">
          <div class="doc-title">
            <i class="bi bi-file-earmark-pdf-fill"></i>
            <span>${escapeHtml(doc.title)}</span>
          </div>
          <div class="doc-type">${escapeHtml(doc.type)}</div>
          <div class="doc-size">${escapeHtml(doc.size)}</div>
          <div class="doc-date">${formatDate(doc.date)}</div>
          <div style="text-align: right;">
            <button class="btn btn-primary btn-sm" onclick="downloadDocument('${escapeJS(doc.title)}')">
              <i class="bi bi-download"></i> Télécharger
            </button>
          </div>
        </div>
      `;
    });
  }

  container.innerHTML = `
    <div class="page-banner">
      <div class="container">
        <h1>Documents publics</h1>
        <div class="breadcrumb">
          <a href="#accueil">Accueil</a> / <span>Documents</span>
        </div>
      </div>
    </div>

    <section>
      <div class="container">
        <div class="section-header">
          <h2>Téléchargements autorisés</h2>
          <p>Consultez et téléchargez les calendriers, règlements intérieurs et fiches d'autorisation parentale officiels.</p>
        </div>

        <div class="docs-list">
          <div class="doc-row header-row">
            <div class="doc-title">Titre du document</div>
            <div class="doc-type">Catégorie</div>
            <div class="doc-size">Taille</div>
            <div class="doc-date">Date de publication</div>
            <div style="text-align: right;">Action</div>
          </div>
          ${rowsHtml}
        </div>
      </div>
    </section>
  `;
}

// --- PAGE CONTACT ---
function renderContact(container) {
  const data = getScoutData();
  
  // Générer des chiffres aléatoires simples pour le captcha anti-spam
  const num1 = Math.floor(Math.random() * 6) + 1;
  const num2 = Math.floor(Math.random() * 6) + 1;
  const captchaAnswer = num1 + num2;

  container.innerHTML = `
    <div class="page-banner">
      <div class="container">
        <h1>Contactez-nous</h1>
        <div class="breadcrumb">
          <a href="#accueil">Accueil</a> / <span>Contact</span>
        </div>
      </div>
    </div>

    <section>
      <div class="container">
        <div class="section-header">
          <h2>Restons en contact</h2>
          <p>Une question ? Un projet de partenariat ? N'hésitez pas à envoyer un message à nos commissaires.</p>
        </div>

        <div class="contact-grid">
          
          <div class="contact-info">
            <div class="contact-card">
              <i class="bi bi-geo-alt-fill"></i>
              <div>
                <h4>Adresse du Secrétariat</h4>
                <p>${escapeHtml(data.contact.address)}</p>
              </div>
            </div>

            <div class="contact-card">
              <i class="bi bi-telephone-fill"></i>
              <div>
                <h4>Téléphone</h4>
                <p><a href="tel:${data.contact.phone.split('/')[0].trim()}">${escapeHtml(data.contact.phone)}</a></p>
              </div>
            </div>

            <div class="contact-card">
              <i class="bi bi-envelope-fill"></i>
              <div>
                <h4>E-mail Officiel</h4>
                <p><a href="mailto:${data.contact.email}">${escapeHtml(data.contact.email)}</a></p>
              </div>
            </div>

            <div class="contact-card">
              <i class="bi bi-clock-fill"></i>
              <div>
                <h4>Horaires d'ouverture</h4>
                <p>${escapeHtml(data.contact.hours)}</p>
              </div>
            </div>

            <div style="text-align: center; margin-top:10px;">
              <h4 style="color: var(--color-primary); font-weight:700; margin-bottom: 15px;">Suivez-nous sur les réseaux</h4>
              <div class="social-links" style="justify-content: center;">
                <a href="${data.contact.facebook}" target="_blank" class="social-icon"><i class="bi bi-facebook"></i></a>
                <a href="${data.contact.twitter}" target="_blank" class="social-icon"><i class="bi bi-twitter-x"></i></a>
                <a href="${data.contact.instagram}" target="_blank" class="social-icon"><i class="bi bi-instagram"></i></a>
              </div>
            </div>
          </div>

          <div class="contact-form-container">
            <h3>Envoyer un message</h3>
            <div id="contact-alert-placeholder"></div>
            
            <form id="contact-form" onsubmit="handleContactSubmit(event, ${captchaAnswer})">
              <div class="form-group">
                <label for="contact-name">Nom complet *</label>
                <input type="text" id="contact-name" class="form-control" placeholder="Votre nom et prénom" required>
              </div>

              <div class="form-group">
                <label for="contact-email">Adresse e-mail *</label>
                <input type="email" id="contact-email" class="form-control" placeholder="Votre email" required>
              </div>

              <div class="form-group">
                <label for="contact-phone">Numéro de téléphone</label>
                <input type="tel" id="contact-phone" class="form-control" placeholder="Ex: +225 07 00 00 00 00">
              </div>

              <div class="form-group">
                <label for="contact-subject">Sujet du message *</label>
                <input type="text" id="contact-subject" class="form-control" placeholder="Sujet de votre demande" required>
              </div>

              <div class="form-group">
                <label for="contact-message">Message *</label>
                <textarea id="contact-message" class="form-control" rows="5" placeholder="Votre message détaillé..." required></textarea>
              </div>

              <div class="form-group">
                <label for="contact-captcha">Sécurité anti-spam : Combien font ${num1} + ${num2} ? *</label>
                <input type="number" id="contact-captcha" class="form-control" placeholder="Entrez le résultat" required>
              </div>

              <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 10px;">
                <i class="bi bi-send-fill"></i> Envoyer le message
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  `;
}

// Soumission du formulaire de contact public
function handleContactSubmit(event, correctAnswer) {
  event.preventDefault();
  const alertPlaceholder = document.getElementById("contact-alert-placeholder");
  const form = document.getElementById("contact-form");
  
  const name = document.getElementById("contact-name").value.trim();
  const captchaInput = parseInt(document.getElementById("contact-captcha").value);

  if (captchaInput !== correctAnswer) {
    alertPlaceholder.innerHTML = `
      <div class="alert alert-danger">
        <i class="bi bi-exclamation-triangle-fill"></i> Le calcul anti-spam est incorrect. Veuillez réessayer.
      </div>
    `;
    return;
  }

  // Simulation d'envoi SMTP avec affichage de succès et réinitialisation des champs
  alertPlaceholder.innerHTML = `
    <div class="alert alert-success">
      <i class="bi bi-check-circle-fill"></i> Merci <strong>${escapeHtml(name)}</strong> ! Votre message a été transmis avec succès aux responsables régionaux. Nous vous répondrons dans les plus brefs délais.
    </div>
  `;
  form.reset();
}

// Simuler le téléchargement d'un fichier avec une alerte premium
function downloadDocument(docTitle) {
  alert(`Téléchargement de "${docTitle}"...\nLe fichier PDF factice est en cours de transfert.`);
}


// ==========================================
// 3. ECOUTEURS GLOBAUX & EFFETS VISUELS
// ==========================================
function initGlobalListeners() {
  // Gestionnaire d'affichage du menu mobile (bouton hamburger)
  const burger = document.getElementById("burger-btn");
  const mobileNav = document.getElementById("mobile-nav");
  const closeMobileNav = document.getElementById("close-mobile-nav");
  
  if (burger && mobileNav) {
    burger.addEventListener("click", () => {
      mobileNav.classList.add("active");
    });
  }
  
  if (closeMobileNav && mobileNav) {
    closeMobileNav.addEventListener("click", () => {
      mobileNav.classList.remove("active");
    });
  }

  // Fermer la Lightbox
  const lightbox = document.getElementById("lightbox-modal");
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target.id === "lightbox-modal" || e.target.closest(".lightbox-close")) {
        lightbox.classList.remove("active");
      }
    });
  }

  // Fermer le login modal
  const loginModal = document.getElementById("login-modal");
  if (loginModal) {
    loginModal.addEventListener("click", (e) => {
      if (e.target.id === "login-modal" || e.target.closest(".modal-close")) {
        loginModal.classList.remove("active");
      }
    });
  }
}

// Fonctions d'ouverture de la Lightbox Galerie
function openLightbox(url, title) {
  const lightbox = document.getElementById("lightbox-modal");
  const img = lightbox.querySelector(".lightbox-img");
  const caption = lightbox.querySelector(".lightbox-title");
  
  img.src = url;
  caption.textContent = title;
  lightbox.classList.add("active");
}


// ==========================================
// 4. INTERFACE D'ADMINISTRATION (CRUD LOCAL)
// ==========================================
let currentAdminTab = "news";
let activeEditId = null; // Stocke l'ID de l'objet en cours d'édition

function renderAdmin(container) {
  const isLoggedIn = sessionStorage.getItem("admin_logged_in") === "true";
  
  if (!isLoggedIn) {
    renderAdminLogin(container);
    return;
  }

  // Rendu de l'espace dashboard administrateur connecté
  container.innerHTML = `
    <div class="page-banner">
      <div class="container">
        <h1>Panneau d'administration</h1>
        <p>Gérez le contenu public du site en temps réel</p>
      </div>
    </div>

    <section>
      <div class="container">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 25px;">
          <h2 style="color: var(--color-primary); font-size:1.6rem; font-weight:700;"><i class="bi bi-speedometer2"></i> Tableau de bord</h2>
          <button class="btn btn-outline-primary btn-sm" onclick="handleAdminLogout()"><i class="bi bi-box-arrow-right"></i> Se déconnecter</button>
        </div>

        <div class="admin-container">
          <div class="admin-sidebar">
            <button class="admin-tab-btn ${currentAdminTab === 'news' ? 'active' : ''}" onclick="switchAdminTab('news')"><i class="bi bi-newspaper"></i> Actualités</button>
            <button class="admin-tab-btn ${currentAdminTab === 'activities' ? 'active' : ''}" onclick="switchAdminTab('activities')"><i class="bi bi-calendar-event"></i> Activités</button>
            <button class="admin-tab-btn ${currentAdminTab === 'gallery' ? 'active' : ''}" onclick="switchAdminTab('gallery')"><i class="bi bi-images"></i> Galerie photos</button>
            <button class="admin-tab-btn ${currentAdminTab === 'documents' ? 'active' : ''}" onclick="switchAdminTab('documents')"><i class="bi bi-file-earmark-pdf"></i> Documents</button>
            <button class="admin-tab-btn ${currentAdminTab === 'texts' ? 'active' : ''}" onclick="switchAdminTab('texts')"><i class="bi bi-pencil-square"></i> Infos & Textes</button>
          </div>

          <div class="admin-content" id="admin-tab-content">
            <!-- Rendu dynamique du tableau spécifique -->
          </div>
        </div>
      </div>
    </section>
  `;

  // Rendu du contenu de l'onglet actif
  renderAdminTabContent();
}

function switchAdminTab(tabName) {
  currentAdminTab = tabName;
  const btns = document.querySelectorAll(".admin-tab-btn");
  btns.forEach(btn => btn.classList.remove("active"));
  
  // Met à jour la classe CSS active
  const activeBtn = Array.from(btns).find(btn => btn.getAttribute("onclick").includes(`'${tabName}'`));
  if (activeBtn) activeBtn.classList.add("active");

  renderAdminTabContent();
}

// Affiche la liste des éléments correspondants à l'onglet sélectionné
function renderAdminTabContent() {
  const contentArea = document.getElementById("admin-tab-content");
  if (!contentArea) return;

  const data = getScoutData();

  switch(currentAdminTab) {
    case "news":
      renderAdminNewsList(contentArea, data.news);
      break;
    case "activities":
      renderAdminActivitiesList(contentArea, data.activities);
      break;
    case "gallery":
      renderAdminGalleryList(contentArea, data.gallery);
      break;
    case "documents":
      renderAdminDocumentsList(contentArea, data.documents);
      break;
    case "texts":
      renderAdminTextsEditor(contentArea, data);
      break;
  }
}

// Rendu du formulaire de connexion admin
function renderAdminLogin(container) {
  container.innerHTML = `
    <div style="min-height: calc(100vh - 280px); display:flex; align-items:center; justify-content:center; padding: 40px 20px;">
      <div class="contact-form-container" style="max-width: 420px; width: 100%;">
        <div style="text-align: center; margin-bottom: 25px;">
          <i class="bi bi-lock-fill" style="font-size: 3rem; color: var(--color-primary);"></i>
          <h2 style="color: var(--color-primary); font-weight:700; margin-top: 10px;">Accès Administrateur</h2>
          <p class="text-muted" style="font-size:0.85rem;">Entrez le code d'accès de la Région 1</p>
        </div>

        <div id="login-alert-placeholder"></div>
        
        <form onsubmit="handleAdminLoginSubmit(event)">
          <div class="form-group">
            <label for="admin-pass">Mot de passe de sécurité *</label>
            <input type="password" id="admin-pass" class="form-control" placeholder="Entrez le mot de passe" required>
          </div>
          <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 10px;">
            <i class="bi bi-shield-lock-fill"></i> Se connecter
          </button>
        </form>
      </div>
    </div>
  `;
}

function handleAdminLoginSubmit(event) {
  event.preventDefault();
  const password = document.getElementById("admin-pass").value;
  const alertPlaceholder = document.getElementById("login-alert-placeholder");

  // Vérification simple du mot de passe
  if (password === "scout123") {
    sessionStorage.setItem("admin_logged_in", "true");
    window.location.hash = "#admin";
    handleRouting();
  } else {
    alertPlaceholder.innerHTML = `
      <div class="alert alert-danger" style="padding:10px 15px; margin-bottom: 15px;">
        <i class="bi bi-exclamation-octagon-fill"></i> Mot de passe incorrect.
      </div>
    `;
  }
}

function handleAdminLogout() {
  sessionStorage.removeItem("admin_logged_in");
  window.location.hash = "#accueil";
  handleRouting();
}

// ----------------------------------------------------
// ACTUALITÉS - LISTE ET GESTION (CRUD)
// ----------------------------------------------------
function renderAdminNewsList(container, newsList) {
  let rows = "";
  newsList.forEach(item => {
    rows += `
      <tr>
        <td><strong>${escapeHtml(item.title)}</strong></td>
        <td>${formatDate(item.date)}</td>
        <td>${escapeHtml(item.author)}</td>
        <td>
          <div class="admin-actions-cell">
            <button class="btn-icon btn-icon-edit" onclick="openEditNewsModal('${item.id}')"><i class="bi bi-pencil-fill"></i></button>
            <button class="btn-icon btn-icon-delete" onclick="handleDeleteNews('${item.id}')"><i class="bi bi-trash-fill"></i></button>
          </div>
        </td>
      </tr>
    `;
  });

  container.innerHTML = `
    <div class="admin-content-header">
      <h3>Gestion des Actualités</h3>
      <button class="btn btn-primary btn-sm" onclick="openAddNewsModal()"><i class="bi bi-plus-lg"></i> Ajouter</button>
    </div>
    <div class="admin-table-wrapper">
      <table class="admin-table">
        <thead>
          <tr>
            <th>Titre</th>
            <th>Date</th>
            <th>Auteur</th>
            <th style="width: 100px;">Actions</th>
          </tr>
        </thead>
        <tbody>
          ${newsList.length === 0 ? '<tr><td colspan="4" style="text-align:center;">Aucune actualité présente.</td></tr>' : rows}
        </tbody>
      </table>
    </div>
  `;
}

// ----------------------------------------------------
// ACTIVITÉS - LISTE ET GESTION (CRUD)
// ----------------------------------------------------
function renderAdminActivitiesList(container, actList) {
  let rows = "";
  actList.forEach(act => {
    rows += `
      <tr>
        <td><strong>${escapeHtml(act.title)}</strong></td>
        <td>${formatDate(act.date)}</td>
        <td>${escapeHtml(act.location)}</td>
        <td>${escapeHtml(act.status)}</td>
        <td>
          <div class="admin-actions-cell">
            <button class="btn-icon btn-icon-edit" onclick="openEditActModal('${act.id}')"><i class="bi bi-pencil-fill"></i></button>
            <button class="btn-icon btn-icon-delete" onclick="handleDeleteAct('${act.id}')"><i class="bi bi-trash-fill"></i></button>
          </div>
        </td>
      </tr>
    `;
  });

  container.innerHTML = `
    <div class="admin-content-header">
      <h3>Gestion des Activités</h3>
      <button class="btn btn-primary btn-sm" onclick="openAddActModal()"><i class="bi bi-plus-lg"></i> Ajouter</button>
    </div>
    <div class="admin-table-wrapper">
      <table class="admin-table">
        <thead>
          <tr>
            <th>Titre</th>
            <th>Date</th>
            <th>Lieu</th>
            <th>Statut</th>
            <th style="width: 100px;">Actions</th>
          </tr>
        </thead>
        <tbody>
          ${actList.length === 0 ? '<tr><td colspan="5" style="text-align:center;">Aucune activité présente.</td></tr>' : rows}
        </tbody>
      </table>
    </div>
  `;
}

// ----------------------------------------------------
// GALERIE PHOTO - LISTE ET GESTION (CRUD)
// ----------------------------------------------------
function renderAdminGalleryList(container, galleryList) {
  let rows = "";
  galleryList.forEach(img => {
    rows += `
      <tr>
        <td><img src="${img.url}" style="width: 50px; height: 50px; object-fit: cover; border-radius: var(--radius-sm);"></td>
        <td><strong>${escapeHtml(img.title)}</strong></td>
        <td>${escapeHtml(img.type)}</td>
        <td>${img.year}</td>
        <td>
          <div class="admin-actions-cell">
            <button class="btn-icon btn-icon-delete" onclick="handleDeleteGallery('${img.id}')"><i class="bi bi-trash-fill"></i></button>
          </div>
        </td>
      </tr>
    `;
  });

  container.innerHTML = `
    <div class="admin-content-header">
      <h3>Gestion de la Galerie Photos</h3>
      <button class="btn btn-primary btn-sm" onclick="openAddGalleryModal()"><i class="bi bi-plus-lg"></i> Ajouter</button>
    </div>
    <div class="admin-table-wrapper">
      <table class="admin-table">
        <thead>
          <tr>
            <th style="width:70px;">Aperçu</th>
            <th>Titre</th>
            <th>Catégorie</th>
            <th>Année</th>
            <th style="width: 80px;">Actions</th>
          </tr>
        </thead>
        <tbody>
          ${galleryList.length === 0 ? '<tr><td colspan="5" style="text-align:center;">Aucune photo présente.</td></tr>' : rows}
        </tbody>
      </table>
    </div>
  `;
}

// ----------------------------------------------------
// DOCUMENTS PUBLICS - LISTE ET GESTION (CRUD)
// ----------------------------------------------------
function renderAdminDocumentsList(container, docList) {
  let rows = "";
  docList.forEach(doc => {
    rows += `
      <tr>
        <td><strong>${escapeHtml(doc.title)}</strong></td>
        <td>${escapeHtml(doc.type)}</td>
        <td>${escapeHtml(doc.size)}</td>
        <td>${formatDate(doc.date)}</td>
        <td>
          <div class="admin-actions-cell">
            <button class="btn-icon btn-icon-delete" onclick="handleDeleteDoc('${doc.id}')"><i class="bi bi-trash-fill"></i></button>
          </div>
        </td>
      </tr>
    `;
  });

  container.innerHTML = `
    <div class="admin-content-header">
      <h3>Gestion des Documents</h3>
      <button class="btn btn-primary btn-sm" onclick="openAddDocModal()"><i class="bi bi-plus-lg"></i> Ajouter</button>
    </div>
    <div class="admin-table-wrapper">
      <table class="admin-table">
        <thead>
          <tr>
            <th>Titre</th>
            <th>Catégorie</th>
            <th>Taille</th>
            <th>Publication</th>
            <th style="width: 80px;">Actions</th>
          </tr>
        </thead>
        <tbody>
          ${docList.length === 0 ? '<tr><td colspan="5" style="text-align:center;">Aucun document présent.</td></tr>' : rows}
        </tbody>
      </table>
    </div>
  `;
}

// ----------------------------------------------------
// INFOS & TEXTES GENERAUX - EDITION DIRECTE
// ----------------------------------------------------
function renderAdminTextsEditor(container, data) {
  container.innerHTML = `
    <div class="admin-content-header">
      <h3>Configuration des Textes et Contacts</h3>
    </div>
    
    <div id="texts-alert-placeholder"></div>

    <form onsubmit="handleSaveTexts(event)">
      <h4 style="color:var(--color-primary); font-weight:700; margin-bottom: 15px; border-bottom: 1px solid var(--color-border); padding-bottom: 5px;">Textes "À Propos"</h4>
      
      <div class="form-group">
        <label for="cfg-presentation">Présentation rapide (Accueil / À propos) *</label>
        <textarea id="cfg-presentation" class="form-control" rows="3" required>${escapeHtml(data.about.presentation)}</textarea>
      </div>

      <div class="form-group">
        <label for="cfg-history">Historique complet *</label>
        <textarea id="cfg-history" class="form-control" rows="3" required>${escapeHtml(data.about.history)}</textarea>
      </div>

      <div class="form-group">
        <label for="cfg-mission">Mission scoute de la région *</label>
        <textarea id="cfg-mission" class="form-control" rows="2" required>${escapeHtml(data.about.mission)}</textarea>
      </div>

      <div class="form-group">
        <label for="cfg-vision">Vision scoute *</label>
        <textarea id="cfg-vision" class="form-control" rows="2" required>${escapeHtml(data.about.vision)}</textarea>
      </div>

      <h4 style="color:var(--color-primary); font-weight:700; margin-top:30px; margin-bottom: 15px; border-bottom: 1px solid var(--color-border); padding-bottom: 5px;">Mot du Responsable Régional</h4>
      
      <div class="form-group">
        <label for="cfg-leaderName">Nom du responsable *</label>
        <input type="text" id="cfg-leaderName" class="form-control" value="${escapeHtml(data.about.leaderName)}" required>
      </div>

      <div class="form-group">
        <label for="cfg-leaderTitle">Titre officiel du responsable *</label>
        <input type="text" id="cfg-leaderTitle" class="form-control" value="${escapeHtml(data.about.leaderTitle)}" required>
      </div>

      <div class="form-group">
        <label for="cfg-leaderQuote">Message / Citation *</label>
        <textarea id="cfg-leaderQuote" class="form-control" rows="3" required>${escapeHtml(data.about.leaderQuote)}</textarea>
      </div>

      <h4 style="color:var(--color-primary); font-weight:700; margin-top:30px; margin-bottom: 15px; border-bottom: 1px solid var(--color-border); padding-bottom: 5px;">Informations de Contact</h4>
      
      <div class="form-group">
        <label for="cfg-address">Adresse physique *</label>
        <input type="text" id="cfg-address" class="form-control" value="${escapeHtml(data.contact.address)}" required>
      </div>

      <div class="form-group">
        <label for="cfg-phone">Numéro(s) de téléphone *</label>
        <input type="text" id="cfg-phone" class="form-control" value="${escapeHtml(data.contact.phone)}" required>
      </div>

      <div class="form-group">
        <label for="cfg-email">Adresse e-mail *</label>
        <input type="email" id="cfg-email" class="form-control" value="${escapeHtml(data.contact.email)}" required>
      </div>

      <div class="form-group">
        <label for="cfg-hours">Horaires d'ouverture *</label>
        <input type="text" id="cfg-hours" class="form-control" value="${escapeHtml(data.contact.hours)}" required>
      </div>

      <button type="submit" class="btn btn-primary" style="margin-top: 15px;">
        <i class="bi bi-save2-fill"></i> Enregistrer les modifications
      </button>
    </form>
  `;
}

function handleSaveTexts(event) {
  event.preventDefault();
  const data = getScoutData();

  // Mise à jour de l'objet de données
  data.about.presentation = document.getElementById("cfg-presentation").value.trim();
  data.about.history = document.getElementById("cfg-history").value.trim();
  data.about.mission = document.getElementById("cfg-mission").value.trim();
  data.about.vision = document.getElementById("cfg-vision").value.trim();
  
  data.about.leaderName = document.getElementById("cfg-leaderName").value.trim();
  data.about.leaderTitle = document.getElementById("cfg-leaderTitle").value.trim();
  data.about.leaderQuote = document.getElementById("cfg-leaderQuote").value.trim();
  
  data.contact.address = document.getElementById("cfg-address").value.trim();
  data.contact.phone = document.getElementById("cfg-phone").value.trim();
  data.contact.email = document.getElementById("cfg-email").value.trim();
  data.contact.hours = document.getElementById("cfg-hours").value.trim();

  saveScoutData(data);

  const placeholder = document.getElementById("texts-alert-placeholder");
  placeholder.innerHTML = `
    <div class="alert alert-success">
      <i class="bi bi-check-circle-fill"></i> Les textes généraux et coordonnées ont été enregistrés avec succès.
    </div>
  `;
  
  // Faire défiler vers l'alerte
  placeholder.scrollIntoView({ behavior: 'smooth', block: 'center' });
}


// ==========================================
// 5. OUVERTURE ET TRAITEMENT DES MODALS CRUD
// ==========================================

// --- ACTUALITÉS ---
function openAddNewsModal() {
  activeEditId = null;
  showNewsModal({ title: "", summary: "", content: "", author: "Secrétariat Régional", date: new Date().toISOString().split('T')[0] });
}

function openEditNewsModal(id) {
  const data = getScoutData();
  const item = data.news.find(n => n.id === id);
  if (!item) return;

  activeEditId = id;
  showNewsModal(item);
}

function showNewsModal(newsItem) {
  const modal = document.getElementById("form-modal");
  const modalTitle = modal.querySelector(".modal-title");
  const modalBody = modal.querySelector(".modal-body");
  
  modalTitle.textContent = activeEditId ? "Modifier l'actualité" : "Ajouter une actualité";
  
  modalBody.innerHTML = `
    <form id="crud-news-form" onsubmit="handleNewsSubmit(event)">
      <div class="form-group">
        <label for="news-title">Titre *</label>
        <input type="text" id="news-title" class="form-control" value="${escapeHtml(newsItem.title)}" required>
      </div>

      <div class="form-group">
        <label for="news-date">Date de publication *</label>
        <input type="date" id="news-date" class="form-control" value="${newsItem.date}" required>
      </div>

      <div class="form-group">
        <label for="news-author">Auteur *</label>
        <input type="text" id="news-author" class="form-control" value="${escapeHtml(newsItem.author)}" required>
      </div>

      <div class="form-group">
        <label for="news-image-file">Image (Fichier local)</label>
        <input type="file" id="news-image-file" class="form-control" accept="image/*" onchange="previewImageBase64(this, 'news-img-preview')">
        <input type="hidden" id="news-image-base64" value="${newsItem.image || ''}">
        <div style="margin-top: 10px; text-align: center;">
          <img id="news-img-preview" src="${newsItem.image || 'img/hero.png'}" style="max-height: 120px; border-radius: var(--radius-sm); border: 1px solid var(--color-border);">
        </div>
      </div>

      <div class="form-group">
        <label for="news-summary">Résumé court *</label>
        <input type="text" id="news-summary" class="form-control" value="${escapeHtml(newsItem.summary)}" required placeholder="S'affiche sur les listes">
      </div>

      <div class="form-group">
        <label for="news-content">Contenu complet *</label>
        <textarea id="news-content" class="form-control" rows="5" required placeholder="Contenu détaillé de l'actualité">${escapeHtml(newsItem.content)}</textarea>
      </div>

      <div style="display:flex; justify-content:flex-end; gap: 10px; margin-top:20px;">
        <button type="button" class="btn btn-outline-primary btn-sm" onclick="closeCrudModal()">Annuler</button>
        <button type="submit" class="btn btn-primary btn-sm">Enregistrer</button>
      </div>
    </form>
  `;

  modal.classList.add("active");
}

function handleNewsSubmit(event) {
  event.preventDefault();
  const data = getScoutData();

  const title = document.getElementById("news-title").value.trim();
  const date = document.getElementById("news-date").value;
  const author = document.getElementById("news-author").value.trim();
  const summary = document.getElementById("news-summary").value.trim();
  const content = document.getElementById("news-content").value.trim();
  const image = document.getElementById("news-image-base64").value || 'img/hero.png';

  if (activeEditId) {
    // Modification
    const index = data.news.findIndex(n => n.id === activeEditId);
    if (index !== -1) {
      data.news[index] = { ...data.news[index], title, date, author, summary, content, image };
    }
  } else {
    // Création
    const newId = "news-" + Date.now();
    data.news.push({ id: newId, title, date, author, summary, content, image });
  }

  saveScoutData(data);
  closeCrudModal();
  renderAdminTabContent();
}

function handleDeleteNews(id) {
  if (!confirm("Voulez-vous vraiment supprimer cette actualité ?")) return;

  const data = getScoutData();
  data.news = data.news.filter(n => n.id !== id);
  
  saveScoutData(data);
  renderAdminTabContent();
}


// --- ACTIVITÉS ---
function openAddActModal() {
  activeEditId = null;
  showActModal({ title: "", date: new Date().toISOString().split('T')[0], endDate: "", location: "", description: "", leader: "", type: "Régionale", status: "À venir", image: "" });
}

function openEditActModal(id) {
  const data = getScoutData();
  const act = data.activities.find(a => a.id === id);
  if (!act) return;

  activeEditId = id;
  showActModal(act);
}

function showActModal(act) {
  const modal = document.getElementById("form-modal");
  const modalTitle = modal.querySelector(".modal-title");
  const modalBody = modal.querySelector(".modal-body");
  
  modalTitle.textContent = activeEditId ? "Modifier l'activité" : "Ajouter une activité";
  
  modalBody.innerHTML = `
    <form id="crud-act-form" onsubmit="handleActSubmit(event)">
      <div class="form-group">
        <label for="act-title">Titre de l'activité *</label>
        <input type="text" id="act-title" class="form-control" value="${escapeHtml(act.title)}" required>
      </div>

      <div class="form-group">
        <label for="act-date">Date de début *</label>
        <input type="date" id="act-date" class="form-control" value="${act.date}" required>
      </div>

      <div class="form-group">
        <label for="act-enddate">Date de fin (Facultative)</label>
        <input type="date" id="act-enddate" class="form-control" value="${act.endDate || ''}">
      </div>

      <div class="form-group">
        <label for="act-location">Lieu *</label>
        <input type="text" id="act-location" class="form-control" value="${escapeHtml(act.location)}" required>
      </div>

      <div class="form-group">
        <label for="act-leader">Responsable / Organisateur *</label>
        <input type="text" id="act-leader" class="form-control" value="${escapeHtml(act.leader)}" required>
      </div>

      <div class="form-group">
        <label for="act-type">Type d'activité *</label>
        <select id="act-type" class="form-control" required>
          <option value="Régionale" ${act.type === 'Régionale' ? 'selected' : ''}>Régionale</option>
          <option value="District" ${act.type === 'District' ? 'selected' : ''}>District</option>
          <option value="Groupe" ${act.type === 'Groupe' ? 'selected' : ''}>Groupe</option>
          <option value="Unités" ${act.type === 'Unités' ? 'selected' : ''}>Unités</option>
        </select>
      </div>

      <div class="form-group">
        <label for="act-status">Statut de l'activité *</label>
        <select id="act-status" class="form-control" required>
          <option value="À venir" ${act.status === 'À venir' ? 'selected' : ''}>À venir</option>
          <option value="En cours" ${act.status === 'En cours' ? 'selected' : ''}>En cours</option>
          <option value="Terminée" ${act.status === 'Terminée' ? 'selected' : ''}>Terminée</option>
          <option value="Annulée" ${act.status === 'Annulée' ? 'selected' : ''}>Annulée</option>
        </select>
      </div>

      <div class="form-group">
        <label for="act-image-file">Affiche ou Image</label>
        <input type="file" id="act-image-file" class="form-control" accept="image/*" onchange="previewImageBase64(this, 'act-img-preview')">
        <input type="hidden" id="act-image-base64" value="${act.image || ''}">
        <div style="margin-top: 10px; text-align: center;">
          <img id="act-img-preview" src="${act.image || 'img/training.png'}" style="max-height: 120px; border-radius: var(--radius-sm); border: 1px solid var(--color-border);">
        </div>
      </div>

      <div class="form-group">
        <label for="act-desc">Description de l'activité *</label>
        <textarea id="act-desc" class="form-control" rows="4" required>${escapeHtml(act.description)}</textarea>
      </div>

      <div style="display:flex; justify-content:flex-end; gap: 10px; margin-top:20px;">
        <button type="button" class="btn btn-outline-primary btn-sm" onclick="closeCrudModal()">Annuler</button>
        <button type="submit" class="btn btn-primary btn-sm">Enregistrer</button>
      </div>
    </form>
  `;

  modal.classList.add("active");
}

function handleActSubmit(event) {
  event.preventDefault();
  const data = getScoutData();

  const title = document.getElementById("act-title").value.trim();
  const date = document.getElementById("act-date").value;
  const endDate = document.getElementById("act-enddate").value || date;
  const location = document.getElementById("act-location").value.trim();
  const leader = document.getElementById("act-leader").value.trim();
  const type = document.getElementById("act-type").value;
  const status = document.getElementById("act-status").value;
  const description = document.getElementById("act-desc").value.trim();
  const image = document.getElementById("act-image-base64").value || 'img/training.png';

  if (activeEditId) {
    // Modification
    const index = data.activities.findIndex(a => a.id === activeEditId);
    if (index !== -1) {
      data.activities[index] = { ...data.activities[index], title, date, endDate, location, leader, type, status, description, image };
    }
  } else {
    // Création
    const newId = "act-" + Date.now();
    data.activities.push({ id: newId, title, date, endDate, location, leader, type, status, description, image });
  }

  saveScoutData(data);
  closeCrudModal();
  renderAdminTabContent();
}

function handleDeleteAct(id) {
  if (!confirm("Voulez-vous vraiment supprimer cette activité ?")) return;

  const data = getScoutData();
  data.activities = data.activities.filter(a => a.id !== id);
  
  saveScoutData(data);
  renderAdminTabContent();
}


// --- GALERIE PHOTO ---
function openAddGalleryModal() {
  const modal = document.getElementById("form-modal");
  const modalTitle = modal.querySelector(".modal-title");
  const modalBody = modal.querySelector(".modal-body");
  
  modalTitle.textContent = "Ajouter une photo à la Galerie";
  
  modalBody.innerHTML = `
    <form id="crud-gal-form" onsubmit="handleGallerySubmit(event)">
      <div class="form-group">
        <label for="gal-title">Titre de la photo *</label>
        <input type="text" id="gal-title" class="form-control" required placeholder="Ex: Veillée de promesses 2024">
      </div>

      <div class="form-group">
        <label for="gal-date">Date de prise de vue *</label>
        <input type="date" id="gal-date" class="form-control" value="${new Date().toISOString().split('T')[0]}" required>
      </div>

      <div class="form-group">
        <label for="gal-type">Catégorie d'activité *</label>
        <select id="gal-type" class="form-control" required>
          <option value="Régionales">Régionales</option>
          <option value="Districts">Districts</option>
          <option value="Groupes">Groupes</option>
          <option value="Unités">Unités</option>
        </select>
      </div>

      <div class="form-group">
        <label for="gal-image-file">Image à téléverser *</label>
        <input type="file" id="gal-image-file" class="form-control" accept="image/*" required onchange="previewImageBase64(this, 'gal-img-preview')">
        <input type="hidden" id="gal-image-base64" value="">
        <div style="margin-top: 10px; text-align: center;">
          <img id="gal-img-preview" src="img/hero.png" style="max-height: 120px; border-radius: var(--radius-sm); border: 1px solid var(--color-border);">
        </div>
      </div>

      <div style="display:flex; justify-content:flex-end; gap: 10px; margin-top:20px;">
        <button type="button" class="btn btn-outline-primary btn-sm" onclick="closeCrudModal()">Annuler</button>
        <button type="submit" class="btn btn-primary btn-sm">Enregistrer</button>
      </div>
    </form>
  `;

  modal.classList.add("active");
}

function handleGallerySubmit(event) {
  event.preventDefault();
  const data = getScoutData();

  const title = document.getElementById("gal-title").value.trim();
  const date = document.getElementById("gal-date").value;
  const type = document.getElementById("gal-type").value;
  const url = document.getElementById("gal-image-base64").value;
  const year = date.split('-')[0];

  if (!url) {
    alert("Veuillez sélectionner une image.");
    return;
  }

  const newId = "img-" + Date.now();
  data.gallery.push({ id: newId, url, title, date, type, year });

  saveScoutData(data);
  closeCrudModal();
  renderAdminTabContent();
}

function handleDeleteGallery(id) {
  if (!confirm("Voulez-vous vraiment retirer cette photo de la galerie ?")) return;

  const data = getScoutData();
  data.gallery = data.gallery.filter(g => g.id !== id);
  
  saveScoutData(data);
  renderAdminTabContent();
}


// --- DOCUMENTS PUBLICS ---
function openAddDocModal() {
  const modal = document.getElementById("form-modal");
  const modalTitle = modal.querySelector(".modal-title");
  const modalBody = modal.querySelector(".modal-body");
  
  modalTitle.textContent = "Mettre à disposition un Document";
  
  modalBody.innerHTML = `
    <form id="crud-doc-form" onsubmit="handleDocSubmit(event)">
      <div class="form-group">
        <label for="doc-title">Titre du document *</label>
        <input type="text" id="doc-title" class="form-control" required placeholder="Ex: Autorisation Parentale Camp 2024">
      </div>

      <div class="form-group">
        <label for="doc-type">Catégorie *</label>
        <select id="doc-type" class="form-control" required>
          <option value="Programme">Programme</option>
          <option value="Règlement">Règlement</option>
          <option value="Formulaire">Formulaire</option>
          <option value="Calendrier">Calendrier</option>
          <option value="Information">Information</option>
        </select>
      </div>

      <div class="form-group">
        <label for="doc-file">Sélectionner le document (PDF uniquement) *</label>
        <input type="file" id="doc-file" class="form-control" accept=".pdf" required onchange="handleDocFileUpload(this)">
        <input type="hidden" id="doc-size-str" value="0.0 Mo">
      </div>

      <div style="display:flex; justify-content:flex-end; gap: 10px; margin-top:20px;">
        <button type="button" class="btn btn-outline-primary btn-sm" onclick="closeCrudModal()">Annuler</button>
        <button type="submit" class="btn btn-primary btn-sm">Mettre en ligne</button>
      </div>
    </form>
  `;

  modal.classList.add("active");
}

function handleDocFileUpload(input) {
  if (input.files && input.files[0]) {
    const file = input.files[0];
    
    // Calcul de la taille lisible
    let sizeStr = "0.0 Mo";
    const sizeInBytes = file.size;
    if (sizeInBytes < 1024 * 1024) {
      sizeStr = (sizeInBytes / 1024).toFixed(0) + " Ko";
    } else {
      sizeStr = (sizeInBytes / (1024 * 1024)).toFixed(1) + " Mo";
    }
    
    document.getElementById("doc-size-str").value = sizeStr;
  }
}

function handleDocSubmit(event) {
  event.preventDefault();
  const data = getScoutData();

  const title = document.getElementById("doc-title").value.trim();
  const type = document.getElementById("doc-type").value;
  const size = document.getElementById("doc-size-str").value;
  const date = new Date().toISOString().split('T')[0];

  const newId = "doc-" + Date.now();
  data.documents.push({ id: newId, title, type, size, date });

  saveScoutData(data);
  closeCrudModal();
  renderAdminTabContent();
}

function handleDeleteDoc(id) {
  if (!confirm("Voulez-vous vraiment supprimer ce document ?")) return;

  const data = getScoutData();
  data.documents = data.documents.filter(d => d.id !== id);
  
  saveScoutData(data);
  renderAdminTabContent();
}

// Fermer les modals d'édition
function closeCrudModal() {
  document.getElementById("form-modal").classList.remove("active");
  activeEditId = null;
}


// ==========================================
// 6. UTILITAIRES D'ENCODAGE ET D'IMAGES
// ==========================================

// Prévisualise et encode une image sélectionnée localement en Base64
function previewImageBase64(inputElement, previewImgId) {
  const file = inputElement.files[0];
  if (!file) return;

  // Validation de la taille (max 1.5 Mo pour localStorage)
  if (file.size > 1.5 * 1024 * 1024) {
    alert("L'image est trop volumineuse (maximum 1.5 Mo autorisé pour le stockage local). Veuillez compresser l'image.");
    inputElement.value = "";
    return;
  }

  const reader = new FileReader();
  reader.onload = function(e) {
    const base64String = e.target.result;
    
    // Met à jour la prévisualisation et le champ caché
    document.getElementById(previewImgId).src = base64String;
    
    // On trouve le champ caché correspondant dans le formulaire
    const form = inputElement.closest("form");
    const hiddenInput = form.querySelector("input[type='hidden']");
    if (hiddenInput) {
      hiddenInput.value = base64String;
    }
  };
  reader.readAsDataURL(file);
}

// Fonction de formatage des dates en français (Ex: 2024-05-12 -> 12 Mai 2024)
function formatDate(dateString) {
  if (!dateString) return "";
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;
  
  return date.toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

// Échappement HTML pour prévenir les failles XSS
function escapeHtml(unsafe) {
  if (!unsafe) return "";
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Échappement pour chaînes JavaScript dans des attributs HTML (onclick)
function escapeJS(str) {
  if (!str) return "";
  return str.replace(/'/g, "\\'").replace(/"/g, '\\"');
}

// ==========================================
// 7. ANIMATIONS (SCROLL & COMPTEURS)
// ==========================================

function initAnimations() {
  const reveals = document.querySelectorAll('.reveal');
  const counters = document.querySelectorAll('.number-counter');
  
  function checkAnimations() {
    const windowHeight = window.innerHeight;
    const elementVisible = 50; // offset en pixels
    
    // 1. Révéler les éléments au scroll
    reveals.forEach(reveal => {
      const elementTop = reveal.getBoundingClientRect().top;
      if (elementTop < windowHeight - elementVisible) {
        reveal.classList.add('active');
      }
    });

    // 2. Animer les compteurs numériques
    counters.forEach(counter => {
      if (counter.classList.contains('counted')) return; // Ne pas animer deux fois
      
      const elementTop = counter.getBoundingClientRect().top;
      if (elementTop < windowHeight - elementVisible) {
        counter.classList.add('counted');
        
        const target = +counter.getAttribute('data-target');
        const duration = 2000; // 2 secondes
        // frame rate assumé ~60fps
        const increment = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
          current += increment;
          if (current < target) {
            counter.innerText = Math.ceil(current);
            requestAnimationFrame(updateCounter);
          } else {
            counter.innerText = target;
          }
        };
        updateCounter();
      }
    });
  }
  
  // Écouter le scroll (seulement si non-ajouté auparavant, mais ici on le lie au document/window)
  window.addEventListener('scroll', checkAnimations);
  
  // Déclencher une première fois pour les éléments déjà visibles
  checkAnimations();
}

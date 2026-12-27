const WHATSAPP_NUMBER = "51905906701";

const categories = [
  "Edición audiovisual y producción musical",
  "Diseño gráfico y presentaciones",
  "Ofimática y documentos",
  "Programación y tecnología",
  "Servicios digitales para estudiantes",
  "Servicios para docentes y profesionales"
];

const categoryDescriptions = [
  "Video, audio y producción de contenido para tus proyectos.",
  "Piezas visuales, diseños digitales y presentaciones claras.",
  "Digitación, conversiones y documentos bien organizados.",
  "Sitios web, formularios y soluciones tecnológicas prácticas.",
  "Recursos de estudio, tutorías y apoyo para aprender.",
  "Materiales educativos y contenido para profesionales."
];

const services = [
  {name:"Edición de videos",category:categories[0],description:"Edición y montaje básico o avanzado según el material.",price:"Desde S/10",delivery:"Se coordina",includes:"Recorte, orden y ajustes acordados"},
  {name:"Edición de audio",category:categories[0],description:"Mejora y preparación de grabaciones.",price:"Desde S/10",delivery:"Se coordina",includes:"Corte y limpieza básica"},
  {name:"Mix de música",category:categories[0],description:"Mezcla de pistas con una necesidad definida.",price:"A cotizar",delivery:"Se coordina",includes:"Mezcla según material recibido"},
  {name:"Animaciones",category:categories[0],description:"Animaciones simples para contenido digital.",price:"A cotizar",delivery:"Se coordina",includes:"Formato acordado"},
  {name:"Subtitulado",category:categories[0],description:"Inserción de subtítulos sincronizados.",price:"A cotizar",delivery:"Se coordina",includes:"Revisión del texto recibido"},
  {name:"Transcripción de audio",category:categories[0],description:"Conversión de grabaciones a texto.",price:"Desde S/8",delivery:"Se coordina",includes:"Texto según calidad del audio"},
  {name:"Limpieza de grabaciones",category:categories[0],description:"Reducción de ruido y preparación del audio.",price:"A cotizar",delivery:"Se coordina",includes:"Proceso según archivo"},
  {name:"Podcasts y reels",category:categories[0],description:"Preparación de episodios y videos cortos.",price:"A cotizar",delivery:"Se coordina",includes:"Edición acorde al formato"},
  {name:"Conversión de formatos",category:categories[0],description:"Conversión de archivos audiovisuales.",price:"A cotizar",delivery:"Se coordina",includes:"Formato solicitado"},

  {name:"Diseño en Canva",category:categories[1],description:"Diseños digitales usando Canva, sin cuentas compartidas.",price:"Desde S/8",delivery:"Se coordina",includes:"Diseño y ajustes acordados"},
  {name:"Presentaciones",category:categories[1],description:"Presentaciones claras en PowerPoint o Canva.",price:"Desde S/12",delivery:"Se coordina",includes:"Diapositivas según contenido"},
  {name:"Infografías",category:categories[1],description:"Representación visual de información.",price:"Desde S/8",delivery:"Se coordina",includes:"Diseño y organización básica"},
  {name:"Mapas conceptuales",category:categories[1],description:"Organización visual de conceptos.",price:"A cotizar",delivery:"Se coordina",includes:"Diseño editable según fuente"},
  {name:"Mapas mentales",category:categories[1],description:"Esquemas visuales para estudiar o explicar.",price:"A cotizar",delivery:"Se coordina",includes:"Jerarquía y distribución"},
  {name:"Afiches y pósteres",category:categories[1],description:"Piezas gráficas para eventos o divulgación.",price:"A cotizar",delivery:"Se coordina",includes:"Diseño según orientación"},
  {name:"Invitaciones digitales",category:categories[1],description:"Diseño de invitaciones adaptadas a redes.",price:"A cotizar",delivery:"Se coordina",includes:"Archivo para compartir"},
  {name:"Diagramas y flujogramas",category:categories[1],description:"Representación visual de procesos.",price:"A cotizar",delivery:"Se coordina",includes:"Diseño según requerimiento"},
  {name:"Catálogos digitales",category:categories[1],description:"Catálogos visuales organizados para compartir.",price:"A cotizar",delivery:"Se coordina",includes:"Diseño según productos"},

  {name:"Digitación",category:categories[2],description:"Transcripción escrita de documentos o apuntes.",price:"Desde S/5",delivery:"Se coordina",includes:"Texto digitalizado"},
  {name:"Formato de documentos",category:categories[2],description:"Orden profesional de documentos Word.",price:"Desde S/10",delivery:"Se coordina",includes:"Márgenes, títulos y estructura"},
  {name:"PDF a Word",category:categories[2],description:"Conversión de documentos PDF a Word.",price:"A cotizar",delivery:"Se coordina",includes:"Conversión según calidad"},
  {name:"Word a PDF",category:categories[2],description:"Conversión y preparación de documentos PDF.",price:"A cotizar",delivery:"Se coordina",includes:"Archivo final PDF"},
  {name:"Índices y numeración",category:categories[2],description:"Organización de índices y numeración.",price:"A cotizar",delivery:"Se coordina",includes:"Configuración básica"},
  {name:"Hojas de cálculo",category:categories[2],description:"Plantillas y organización de datos en Excel.",price:"A cotizar",delivery:"Se coordina",includes:"Formato solicitado"},
  {name:"Presupuestos",category:categories[2],description:"Elaboración de documentos presupuestarios.",price:"A cotizar",delivery:"Se coordina",includes:"Diseño y fórmulas básicas"},
  {name:"Digitalización OCR",category:categories[2],description:"Extracción de texto mediante OCR.",price:"A cotizar",delivery:"Se coordina",includes:"Texto editable según calidad"},

  {name:"Páginas web sencillas",category:categories[3],description:"Sitios informativos estáticos y responsivos.",price:"A cotizar",delivery:"Se coordina",includes:"Diseño y publicación según alcance"},
  {name:"Formularios digitales",category:categories[3],description:"Formularios adaptados a la información requerida.",price:"A cotizar",delivery:"Se coordina",includes:"Implementación básica"},
  {name:"Automatización de tareas",category:categories[3],description:"Scripts sencillos para procesos repetitivos.",price:"A cotizar",delivery:"Se coordina",includes:"Automatización acordada"},
  {name:"Códigos QR",category:categories[3],description:"Creación de códigos QR para enlaces o información.",price:"A cotizar",delivery:"Se coordina",includes:"Código digital"},
  {name:"Soporte básico de software",category:categories[3],description:"Orientación básica para el uso de herramientas.",price:"A cotizar",delivery:"Se coordina",includes:"Resolución dentro del alcance"},

  {name:"Digitalización de apuntes",category:categories[4],description:"Conversión organizada de apuntes a formato digital.",price:"A cotizar",delivery:"Se coordina",includes:"Documento final editable"},
  {name:"Resúmenes de estudio",category:categories[4],description:"Síntesis ordenada para apoyar el aprendizaje.",price:"A cotizar",delivery:"Se coordina",includes:"Resumen basado en material autorizado"},
  {name:"Fichas educativas",category:categories[4],description:"Fichas visuales y organizadas.",price:"Desde S/8",delivery:"Se coordina",includes:"Diseño de fichas"},
  {name:"Flashcards",category:categories[4],description:"Tarjetas de repaso para estudiar.",price:"A cotizar",delivery:"Se coordina",includes:"Formato digital"},
  {name:"Cuestionarios de práctica",category:categories[4],description:"Preparación de preguntas de repaso.",price:"A cotizar",delivery:"Se coordina",includes:"Cuestionario según tema"},
  {name:"Organización de bibliografía",category:categories[4],description:"Orden y formato de referencias.",price:"A cotizar",delivery:"Se coordina",includes:"Formato acordado"},
  {name:"Traducción de textos",category:categories[4],description:"Traducción básica de textos.",price:"A cotizar",delivery:"Se coordina",includes:"Texto traducido"},
  {name:"Tutorías de matemáticas",category:categories[4],description:"Apoyo educativo y resolución guiada.",price:"Desde S/10 por hora",delivery:"Se coordina",includes:"Sesión acordada"},
  {name:"Tutorías de inglés básico",category:categories[4],description:"Práctica y apoyo básico de inglés.",price:"Desde S/10 por hora",delivery:"Se coordina",includes:"Sesión acordada"},

  {name:"Material educativo",category:categories[5],description:"Diseño de recursos didácticos.",price:"A cotizar",delivery:"Se coordina",includes:"Archivo según formato"},
  {name:"Presentaciones para docentes",category:categories[5],description:"Presentaciones para clases y exposiciones.",price:"Desde S/12",delivery:"Se coordina",includes:"Diseño y organización"},
  {name:"Edición de clases grabadas",category:categories[5],description:"Edición audiovisual de material grabado.",price:"A cotizar",delivery:"Se coordina",includes:"Edición según necesidad"},
  {name:"Material publicitario",category:categories[5],description:"Diseño de piezas promocionales digitales.",price:"A cotizar",delivery:"Se coordina",includes:"Diseño y formato final"},
  {name:"Diseño de menús",category:categories[5],description:"Menús digitales o imprimibles.",price:"A cotizar",delivery:"Se coordina",includes:"Diseño y ajustes acordados"},
  {name:"Edición de fotos de productos",category:categories[5],description:"Preparación básica de imágenes.",price:"A cotizar",delivery:"Se coordina",includes:"Ajustes acordados"},
  {name:"Gestión básica de contenido",category:categories[5],description:"Organización de publicaciones y archivos.",price:"A cotizar",delivery:"Se coordina",includes:"Plan básico acordado"},
  {name:"Diseño de páginas web",category:categories[5],description:"Sitios sencillos para profesionales o negocios.",price:"A cotizar",delivery:"Se coordina",includes:"Diseño según alcance"}
];

function createWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function requestService(serviceName, category = "") {
  const serviceSelect = document.getElementById("serviceSelect");
  const categorySelect = document.getElementById("categorySelect");
  const found = services.find(item => item.name === serviceName && (!category || item.category === category));
  if (found) {
    categorySelect.value = found.category;
    updateServiceOptions(found.category);
    serviceSelect.value = found.name;
  } else {
    categorySelect.value = category;
    updateServiceOptions(category);
    const packageOption = document.createElement("option");
    packageOption.value = serviceName;
    packageOption.textContent = serviceName;
    serviceSelect.appendChild(packageOption);
    serviceSelect.value = serviceName;
  }
  document.getElementById("solicitar").scrollIntoView({behavior:"smooth"});
}

function updateServiceOptions(category) {
  const select = document.getElementById("serviceSelect");
  const options = category ? services.filter(item => item.category === category) : services;
  select.innerHTML = `<option value="">Selecciona un servicio</option>` + options.map(item => `<option value="${item.name}">${item.name}</option>`).join("");
}

function renderServices(category = "Todos", query = "") {
  const grid = document.getElementById("servicesGrid");
  const normalizedQuery = query.trim().toLowerCase();
  const filtered = services.filter(item => {
      const queryMatches = !normalizedQuery || `${item.name} ${item.description}`.toLowerCase().includes(normalizedQuery);
      return item.category === category && queryMatches;
  });
  grid.innerHTML = filtered.map(item => `
    <article class="service-card">
        <span class="service-category">Servicio</span>
      <h3>${item.name}</h3>
      <p>${item.description}</p>
      <p class="includes"><strong>Incluye:</strong> ${item.includes}</p>
      <div class="service-meta">
        <span class="service-price">${item.price}</span>
        <span class="delivery">Entrega: ${item.delivery}</span>
      </div>
        <button class="btn btn-secondary" type="button" data-request="${item.name}" data-category="${item.category}">Solicitar este servicio</button>
    </article>
  `).join("");
    document.getElementById("serviceCount").textContent = `${filtered.length} ${filtered.length === 1 ? "servicio disponible" : "servicios disponibles"}`;
  document.getElementById("noResults").hidden = filtered.length !== 0;
}

function categorySlug(category) {
    return category.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function renderCategoryOverview() {
    const overview = document.getElementById("categoryOverview");
    overview.innerHTML = categories.map((category, index) => {
      const count = services.filter(item => item.category === category).length;
      return `
        <a class="category-card" href="#categoria/${categorySlug(category)}">
          <span class="category-number">${String(index + 1).padStart(2, "0")}</span>
          <h3>${category}</h3>
          <p>${categoryDescriptions[index]}</p>
          <span class="category-card-footer">${count} ${count === 1 ? "servicio" : "servicios"} <span aria-hidden="true">→</span></span>
        </a>
      `;
    }).join("");
}

function renderCatalogRoute() {
    const route = window.location.hash.match(/^#categoria\/([a-z0-9-]+)$/);
    const category = route && categories.find(item => categorySlug(item) === route[1]);
    const overview = document.getElementById("categoryOverview");
    const categoryView = document.getElementById("categoryView");

    if (!category) {
      overview.hidden = false;
      categoryView.hidden = true;
      document.getElementById("serviceSearch").value = "";
      return;
    }

    overview.hidden = true;
    categoryView.hidden = false;
    document.getElementById("categoryTitle").textContent = category;
    document.getElementById("categoryDescription").textContent = categoryDescriptions[categories.indexOf(category)];
    document.getElementById("serviceSearch").value = "";
    renderServices(category);
}

function init() {
  document.getElementById("year").textContent = new Date().getFullYear();
  const intro = "Hola, quiero consultar por un servicio de D'Nexus.";
  ["heroWhatsApp","contactWhatsApp","floatingWhatsApp"].forEach(id => {
    document.getElementById(id).href = createWhatsAppUrl(intro);
  });

  const categorySelect = document.getElementById("categorySelect");
  categorySelect.innerHTML = `<option value="">Selecciona una categoría</option>` + categories.map(item => `<option value="${item}">${item}</option>`).join("");
  updateServiceOptions("");
  renderCategoryOverview();
  renderCatalogRoute();
  window.addEventListener("hashchange", renderCatalogRoute);
  document.getElementById("backToCategories").addEventListener("click", () => {
    window.location.hash = "servicios";
  });
  document.getElementById("serviceSearch").addEventListener("input", event => {
    const route = window.location.hash.match(/^#categoria\/([a-z0-9-]+)$/);
    const category = route && categories.find(item => categorySlug(item) === route[1]);
    if (category) renderServices(category, event.target.value);
  });
  document.getElementById("servicesGrid").addEventListener("click", event => {
    const button = event.target.closest("[data-request]");
    if (button) requestService(button.dataset.request, button.dataset.category);
  });
  document.querySelectorAll(".package-request").forEach(button => button.addEventListener("click", () => requestService(button.dataset.service, button.dataset.category)));
  categorySelect.addEventListener("change", event => updateServiceOptions(event.target.value));

  document.getElementById("requestForm").addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(event.target);
    const message = [
      "Hola, quiero solicitar un servicio a D'Nexus.",
      "",
      `Nombre: ${data.get("name")}`,
      `Servicio: ${data.get("service")}`,
      `Categoría: ${data.get("category")}`,
      `Descripción: ${data.get("description")}`,
      `Fecha deseada: ${data.get("date") || "Por coordinar"}`,
      `Presupuesto aproximado: ${data.get("budget") ? "S/" + data.get("budget") : "Por coordinar"}`,
      `Medio de contacto: ${data.get("contact")}`,
      "",
      "Adjuntaré los archivos necesarios por este chat."
    ].join("\n");
    window.open(createWhatsAppUrl(message), "_blank", "noopener");
  });

  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  menuToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  navLinks.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded","false");
  });
}

document.addEventListener("DOMContentLoaded", init);

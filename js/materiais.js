(function () {
  // 2. LISTA DE MATERIAIS E VÍDEOS (ADICIONE NOVOS ITENS AQUI FACILMENTE!)
  const materiaisData = [
    {
      type: "card",
      badge: "Infográfico • CSS3",
      title: "Flexbox CSS: Guia Completo",
      description:
        "Organize seus elementos de forma flexível, simples e responsiva com display: flex, flex-direction, justify-content e align-items.",
      mediaUrl: "assets/Infografico-Completo-CSS-Flexbox.png",
      alt: "Infográfico Completo sobre CSS Flexbox",
      tool: "Card Didático",
    },
    {
      type: "card",
      badge: "Rows • Coluns • Flutter",
      title: "Rows e Columns: Guia Completo",
      description:
        "Organize seus elementos no Flutter de forma flexível, simples e responsiva com Row, Column, MainAxisAlignment e CrossAxisAlignment.",
      mediaUrl: "assets/Linhas_colunas_Flutter.png",
      alt: "Infográfico Completo sobre Flutter Rows e Columns",
      tool: "Card Didático",
    },
    {
      type: "card",
      badge: "Arrays • JS",
      title: "Manipulação de Arrays em JavaScript",
      description:
        "Aprenda a criar, percorrer e transformar arrays em JavaScript com métodos como push, pop, map, filter e reduce.",
      mediaUrl: "assets/manipulacao-de-arrays.png",
      alt: "Infográfico sobre Manipulação de Arrays em JavaScript",
      tool: "Card Didático",
    },
    {
      type: "card",
      badge: "HTML • Semântico",
      title: "Estruturação Semântica em HTML",
      description:
        "Aprenda a criar estruturas semânticas em HTML para melhorar a acessibilidade e o SEO do seu código.",
      mediaUrl: "assets/infografico-html-semantico.png",
      alt: "Infográfico sobre Estruturação Semântica em HTML",
      tool: "Card Didático",
    },
    {
      type: "video",
      badge: "Vídeo • Google Veo",
      title: "Introdução ao Desenvolvimento Web",
      description:
        "Espaço reservado para seu vídeo gerado no Google Veo. Substitua o link no código pelo seu vídeo (.mp4 ou YouTube/Drive embed).",
      thumbUrl:
        "https://placehold.co/960x600/082f49/22d3ee?text=V%C3%ADdeo+%E2%80%A2+Google+Veo",
      mediaUrl: "",
      tool: "Google Veo",
    },
    {
      type: "video",
      badge: "Vídeo • Google Flow / Vids",
      title: "Lógica de Programação na Prática",
      description:
        "Espaço reservado para videoaulas e explicações visuais criadas no Google Flow ou Google Vids.",
      thumbUrl:
        "https://placehold.co/960x600/1e1b4b/818cf8?text=V%C3%ADdeo+%E2%80%A2+Google+Flow+%2F+Vids",
      mediaUrl: "",
      tool: "Google Flow / Vids",
    },
  ];

  const grid = document.getElementById("materiais-grid");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const modalEl = document.getElementById("materialModal");
  const modalTitle = document.getElementById("materialModalLabel");
  const modalBadge = document.getElementById("materialModalBadge");
  const modalBody = document.getElementById("materialModalBody");
  const modalDesc = document.getElementById("materialModalDesc");
  const bsModal = modalEl ? new bootstrap.Modal(modalEl) : null;

  function openModal(item) {
    if (!bsModal) return;
    modalTitle.textContent = item.title;
    modalBadge.textContent = item.badge;
    modalDesc.textContent = item.description;

    if (item.type === "card") {
      modalBody.innerHTML = `<img src="${item.mediaUrl}" alt="${item.alt || item.title}" class="img-fluid w-100">`;
    } else if (item.mediaUrl) {
      if (item.mediaUrl.endsWith(".mp4")) {
        modalBody.innerHTML = `<video src="${item.mediaUrl}" controls autoplay class="w-100" style="max-height:70vh;"></video>`;
      } else {
        modalBody.innerHTML = `<div class="ratio ratio-16x9"><iframe src="${item.mediaUrl}" title="${item.title}" allowfullscreen></iframe></div>`;
      }
    } else {
      modalBody.innerHTML = `<div class="p-5 text-white-50"><i class="fa-solid fa-clapperboard fa-3x mb-3 text-info"></i><p class="mb-0">Vídeo em produção com <strong>${item.tool}</strong>. Assim que publicar, basta colar o link em <code>mediaUrl</code>.</p></div>`;
    }
    bsModal.show();
  }

  if (modalEl) {
    modalEl.addEventListener("hidden.bs.modal", function () {
      modalBody.innerHTML = "";
    });
  }

  function renderMateriais(filter) {
    if (!grid) return;
    grid.innerHTML = "";
    const items =
      filter === "todos"
        ? materiaisData
        : materiaisData.filter((m) => m.type === filter);

    items.forEach((item) => {
      const col = document.createElement("div");
      col.className = "col-md-6 col-lg-4";
      const isVideo = item.type === "video";
      const previewImg = isVideo
        ? item.thumbUrl || item.mediaUrl
        : item.mediaUrl;

      col.innerHTML = `
        <article class="card card-modern material-card h-100 bg-body d-flex flex-column">
          <div class="position-relative">
            <img src="${previewImg}" alt="${item.alt || item.title}" class="material-thumb" onerror="this.src='https://placehold.co/960x600/0f172a/38bdf8?text=Material+Did%C3%A1tico'">
            ${isVideo ? `<span class="position-absolute top-50 start-50 translate-middle rounded-circle bg-dark bg-opacity-75 text-white d-inline-flex align-items-center justify-content-center" style="width:52px;height:52px;"><i class="fa-solid fa-play ms-1"></i></span>` : ""}
          </div>
          <div class="p-4 d-flex flex-column flex-grow-1">
            <div class="d-flex justify-content-between align-items-center mb-2">
              <span class="tech-badge">${item.badge}</span>
            </div>
            <h3 class="h5 fw-bold mb-2">${item.title}</h3>
            <p class="text-body-secondary small lh-lg flex-grow-1 mb-3 text-justify">${item.description}</p>
            <button type="button" class="btn btn-outline-info btn-sm rounded-3 w-100 open-material-btn">
              <i class="fa-solid ${isVideo ? "fa-circle-play" : "fa-expand"} me-1"></i>
              ${isVideo ? "Assistir Vídeo" : "Visualizar Card"}
            </button>
          </div>
        </article>
      `;
      col
        .querySelector(".open-material-btn")
        .addEventListener("click", () => openModal(item));
      grid.appendChild(col);
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      filterBtns.forEach((b) => {
        b.classList.remove("btn-cyan", "active");
        b.classList.add("btn-outline-secondary");
      });
      this.classList.remove("btn-outline-secondary");
      this.classList.add("btn-cyan", "active");
      renderMateriais(this.dataset.filter);
    });
  });

  renderMateriais("todos");
})();

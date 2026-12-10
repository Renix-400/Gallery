// === script.js ===
document.addEventListener("DOMContentLoaded", () => {
  const SHEET_ID = "1E9kc3NsD_TVImoAE3IyWtVY4r3mJLHktVoiirAhBIoA";
  const SHEET_NAME = "Sheet1"; // Change if your tab name is different
  const GVIZ_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent(SHEET_NAME)}`;

  let artworks = {
    art: [],
    animation: [],
    nft: [],
  };

  let currentCategory = "art";
  let currentIndex = 0;
  let searchQuery = "";

  const zoomModal = document.getElementById("zoomModal");
  const zoomStage = document.getElementById("zoomStage");
  const closeZoom = document.getElementById("closeZoom");

  function openZoomModal(mediaEl) {
    if (!zoomModal || !zoomStage || !mediaEl) return;

    const mainVideo = document.querySelector(".art-content video");
    if (mainVideo && mainVideo !== mediaEl) {
      mainVideo.pause();
    }

    zoomStage.innerHTML = "";

    const clone = mediaEl.cloneNode(true);
    if (clone.tagName === "VIDEO") {
      clone.controls = true;
      clone.autoplay = true;
      clone.loop = true;
      clone.muted = false;
    }

    zoomStage.appendChild(clone);
    zoomModal.classList.add("active");
    zoomModal.setAttribute("aria-hidden", "false");
  }

  function closeZoomModal() {
    if (!zoomModal || !zoomStage) return;
    const vid = zoomStage.querySelector("video");
    if (vid) vid.pause();
    zoomModal.classList.remove("active");
    zoomModal.setAttribute("aria-hidden", "true");
    zoomStage.innerHTML = "";
  }

  if (closeZoom) {
    closeZoom.addEventListener("click", closeZoomModal);
  }

  if (zoomModal) {
    zoomModal.addEventListener("click", (e) => {
      if (e.target === zoomModal) {
        closeZoomModal();
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && zoomModal && zoomModal.classList.contains("active")) {
      closeZoomModal();
    }
  });

  const artTitle = document.getElementById("artTitle");
  const artDesc = document.getElementById("artDesc");
  const artMeta = document.getElementById("artMeta");
  const searchInput = document.getElementById("artSearch");

  function updateDynamicBackground(item) {
    const bgEl = document.getElementById("dynamicBg");
    if (!bgEl) return;

    if (item && item.img) {
      bgEl.style.backgroundImage = `url("${item.img}")`;
    } else {
      bgEl.style.backgroundImage = "";
    }
  }

  function getFilteredList() {
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      return artworks[currentCategory] || [];
    }

    const allItems = [
      ...(artworks.art || []),
      ...(artworks.animation || []),
      ...(artworks.nft || []),
    ];

    return allItems.filter((item) => {
      const titleMatch = (item.title || "").toLowerCase().includes(q);
      const descMatch = (item.desc || "").toLowerCase().includes(q);
      return titleMatch || descMatch;
    });
  }

  async function fetchArtworksFromSheet() {
    try {
      const res = await fetch(GVIZ_URL);
      const rawText = await res.text();
      const jsonText = rawText.replace(/^[^(]+\(/, "").replace(/\);?\s*$/, "");
      const data = JSON.parse(jsonText);

      const grouped = { art: [], animation: [], nft: [] };

      const getVal = (row, idx) => {
        const cell = row && row.c && row.c[idx];
        if (!cell) return "";
        const val = cell.v !== null && cell.v !== undefined ? cell.v : cell.f;
        return val !== null && val !== undefined ? String(val).trim() : "";
      };

      data.table.rows.forEach((row) => {
        const rawCat = getVal(row, 0);
        const title = getVal(row, 1);
        const desc = getVal(row, 2);
        const img = getVal(row, 3);
        const video = getVal(row, 4);
        const price = getVal(row, 5);
        const date = getVal(row, 6);
        const opensea = getVal(row, 7);
        const speedpaint = getVal(row, 8);

        // Skip header row if included, or rows missing title or media
        if (!rawCat || rawCat.toLowerCase() === "category") return;
        if (!title || (!img && !video)) return;

        const category = rawCat.toLowerCase();
        const item = { title, desc };

        if (img) item.img = img;
        if (video) item.video = video;
        if (price) item.price = price;
        if (date) item.date = date;
        if (opensea) item.opensea = opensea;
        if (speedpaint) item.speedpaint = speedpaint;

        if (!grouped[category]) grouped[category] = [];
        grouped[category].push(item);
      });

      artworks = grouped;
      currentIndex = 0;
      updateArt();
    } catch (err) {
      console.error("Error loading artworks from Google Sheet:", err);
      artTitle.textContent = "Could not load gallery";
      artDesc.textContent =
        "Check that the Google Sheet is shared publicly and SHEET_ID is set.";
    }
  }

  function updateArt() {
    const content = document.querySelector(".art-content");
    const list = getFilteredList();
    const buyBtn = document.getElementById("buyBtn");
    const speedpaintBtn = document.getElementById("speedpaintBtn");
      if (speedpaintBtn) {
        speedpaintBtn.style.display = "none";
        speedpaintBtn.removeAttribute("href");
      }

    buyBtn.style.display = "none";
    buyBtn.onclick = null;

    if (!list.length) {
      const oldMedia = content.querySelector("img, video");
      if (oldMedia) oldMedia.remove();
      artTitle.textContent = searchQuery.trim()
        ? "No matching pieces found"
        : "No pieces in this category yet";
      artDesc.textContent = "";
      artMeta.innerHTML = "";
      updateDynamicBackground(null);
      return;
    }

    if (currentIndex >= list.length) currentIndex = 0;
    const item = list[currentIndex];

    content.classList.remove("fade-in");

    setTimeout(() => {
      const mediaContainer = document.querySelector(".art-content");
      const oldMedia = mediaContainer.querySelector("img, video");
      if (oldMedia) oldMedia.remove();

      let mediaEl = null;

      if (item.video) {
        const video = document.createElement("video");
        video.src = item.video;
        video.controls = true;
        video.autoplay = true;
        video.loop = true;
        video.muted = true;
        video.style.maxWidth = "100%";
        video.style.marginBottom = "1rem";
        mediaContainer.prepend(video);
        mediaEl = video;
      } else if (item.img) {
        const img = document.createElement("img");
        img.src = item.img;
        img.alt = item.title;
        img.style.maxWidth = "100%";
        img.style.marginBottom = "1rem";
        mediaContainer.prepend(img);
        mediaEl = img;
      }

      if (mediaEl) {
        mediaEl.addEventListener("click", () => openZoomModal(mediaEl));
      }

      updateDynamicBackground(item);

      artTitle.textContent = item.title;
      artDesc.textContent = item.desc;

      artMeta.innerHTML =
        item.price || item.date
          ? `Price: ${item.price || "-"} | Date: ${item.date || "-"}`
          : "";

      if (speedpaintBtn) {
        if (item.speedpaint) {
          speedpaintBtn.href = item.speedpaint;
          speedpaintBtn.style.display = "inline-flex";
        } else {
          speedpaintBtn.removeAttribute("href");
          speedpaintBtn.style.display = "none";
        }
      }

      if (item.price) {
        buyBtn.style.display = "inline-block";
        buyBtn.onclick = () => {
          if (item.opensea) {
            window.open(item.opensea, "_blank");
          } else {
            alert(`Buying: ${item.title} for ${item.price}`);
          }
        };
      }

      content.classList.add("fade-in");
    }, 100);
  }

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value || "";
      currentIndex = 0;
      updateArt();
    });
  }

  document.querySelectorAll(".categories button").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!btn.dataset.category) return;
      currentCategory = btn.dataset.category;
      currentIndex = 0;
      searchQuery = "";
      if (searchInput) searchInput.value = "";
      updateArt();
    });
  });

  document.getElementById("prevBtn").addEventListener("click", () => {
    const list = getFilteredList();
    if (!list.length) return;
    currentIndex = (currentIndex - 1 + list.length) % list.length;
    updateArt();
  });

  document.getElementById("nextBtn").addEventListener("click", () => {
    const list = getFilteredList();
    if (!list.length) return;
    currentIndex = (currentIndex + 1) % list.length;
    updateArt();
  });

  window.addEventListener("load", () => {
    document.body.classList.add("loaded");
  });

  const bgMusic = document.getElementById("bgMusic");
  const musicToggle = document.getElementById("musicToggle");

  let isPlaying = false;

  if (bgMusic && musicToggle) {
    musicToggle.addEventListener("click", async () => {
      try {
        if (!isPlaying) {
          await bgMusic.play();
          isPlaying = true;
          musicToggle.textContent = "🔇";
        } else {
          bgMusic.pause();
          isPlaying = false;
          musicToggle.textContent = "▶️";
        }
      } catch (e) {
        console.warn("Music playback error:", e);
        alert("Please allow audio playback in your browser settings.");
      }
    });
  }

  fetchArtworksFromSheet();

  const connectBtn = document.getElementById("connectBtn");

  connectBtn.addEventListener("click", async () => {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({
          method: "eth_requestAccounts",
        });
        const wallet = accounts[0];
        connectBtn.textContent = `Connected: ${wallet.slice(
          0,
          6
        )}...${wallet.slice(-4)}`;
        connectBtn.disabled = true;
      } catch (err) {
        alert("Connection cancelled or failed.");
        console.error(err);
      }
    } else {
      alert("MetaMask not found. Please install it.");
    }
  });

  const socialBtn = document.getElementById("socialBtn");
  const socialModal = document.getElementById("socialModal");
  const closeModal = document.querySelector(".modal .close");

  socialBtn.addEventListener("click", () => {
    socialModal.style.display = "block";
  });

  closeModal.addEventListener("click", () => {
    socialModal.style.display = "none";
  });

  window.addEventListener("click", (e) => {
    if (e.target === socialModal) {
      socialModal.style.display = "none";
    }
  });

  const openDrop = document.getElementById("openDrop");
  const dropModal = document.getElementById("dropModal");
  const closeDrop = document.querySelector(".close-drop");

  openDrop.addEventListener("click", () => {
    dropModal.classList.add("active");
    dropModal.style.display = "flex";
  });

  closeDrop.addEventListener("click", () => {
    dropModal.style.display = "none";
    dropModal.classList.remove("active");
  });

  window.addEventListener("click", (e) => {
    if (e.target === dropModal) {
      dropModal.style.display = "none";
      dropModal.classList.remove("active");
    }
  });
});

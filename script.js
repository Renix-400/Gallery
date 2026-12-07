// === script.js ===
document.addEventListener("DOMContentLoaded", () => {
  const SHEET_ID = "1E9kc3NsD_TVImoAE3IyWtVY4r3mJLHktVoiirAhBIoA";
  const SHEET_NAME = "Sheet1"; // Change if your tab name is different
  const GVIZ_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent(SHEET_NAME)}`;

  let artworks = {
    anime: [],
    animation: [],
    nft: [],
  };

  let currentCategory = "anime";
  let currentIndex = 0;

  const artTitle = document.getElementById("artTitle");
  const artDesc = document.getElementById("artDesc");
  const artMeta = document.getElementById("artMeta");

  async function fetchArtworksFromSheet() {
    try {
      const res = await fetch(GVIZ_URL);
      const rawText = await res.text();
      const jsonText = rawText.replace(/^[^(]+\(/, "").replace(/\);?\s*$/, "");
      const data = JSON.parse(jsonText);

      const cols = data.table.cols.map((c) => c.label.trim().toLowerCase());
      const grouped = { anime: [], animation: [], nft: [] };

      data.table.rows.forEach((row) => {
        const entry = {};
        cols.forEach((colName, idx) => {
          const cell = row.c[idx];
          entry[colName] =
            cell && cell.v !== null && cell.v !== undefined
              ? String(cell.v).trim()
              : "";
        });

        const category = (entry.category || "anime").toLowerCase();
        if (!entry.title || (!entry.img && !entry.video)) return;

        const item = {
          title: entry.title,
          desc: entry.desc,
        };

        if (entry.img) item.img = entry.img;
        if (entry.video) item.video = entry.video;
        if (entry.price) item.price = entry.price;
        if (entry.date) item.date = entry.date;
        if (entry.opensea) item.opensea = entry.opensea;

        if (!grouped[category]) grouped[category] = [];
        grouped[category].push(item);
      });

      artworks = grouped;
      currentIndex = 0;
      updateArt();
    } catch (err) {
      console.error("Error loading artworks from Google Sheet:", err);
      artTitle.textContent = "Could not load gallery";
      artDesc.textContent = "Check that the Google Sheet is shared publicly and SHEET_ID is set.";
    }
  }

  function updateArt() {
    const content = document.querySelector(".art-content");
    const list = artworks[currentCategory] || [];
    const buyBtn = document.getElementById("buyBtn");

    buyBtn.style.display = "none";
    buyBtn.onclick = null;

    if (!list.length) {
      const oldMedia = content.querySelector("img, video");
      if (oldMedia) oldMedia.remove();
      artTitle.textContent = "No pieces in this category yet";
      artDesc.textContent = "";
      artMeta.innerHTML = "";
      return;
    }

    if (currentIndex >= list.length) currentIndex = 0;
    const item = list[currentIndex];

    content.classList.remove("fade-in");

    setTimeout(() => {
      const mediaContainer = document.querySelector(".art-content");
      const oldMedia = mediaContainer.querySelector("img, video");
      if (oldMedia) oldMedia.remove();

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
      } else if (item.img) {
        const img = document.createElement("img");
        img.src = item.img;
        img.alt = item.title;
        img.style.maxWidth = "100%";
        img.style.marginBottom = "1rem";
        mediaContainer.prepend(img);
      }

      artTitle.textContent = item.title;
      artDesc.textContent = item.desc;

      artMeta.innerHTML =
        item.price || item.date
          ? `Price: ${item.price || "-"} | Date: ${item.date || "-"}`
          : "";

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

  document.querySelectorAll(".categories button").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!btn.dataset.category) return;
      currentCategory = btn.dataset.category;
      currentIndex = 0;
      updateArt();
    });
  });

  document.getElementById("prevBtn").addEventListener("click", () => {
    const list = artworks[currentCategory] || [];
    if (!list.length) return;
    currentIndex = (currentIndex - 1 + list.length) % list.length;
    updateArt();
  });

  document.getElementById("nextBtn").addEventListener("click", () => {
    const list = artworks[currentCategory] || [];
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

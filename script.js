// === script.js ===
document.addEventListener("DOMContentLoaded", () => {
  const artworks = {
    anime: [
      {
        title: "Queen of afterlife",
        desc: "Ruler of Deadland.",
        img: "Queen of Dead.png",
      },
      {
        title: "Miyabi Slash",
        desc: "Her movement can't be seen by human being.",
        img: "Miyabi Slash.png",
      },
      {
        title: "Absolute Matter",
        desc: "Absolute ability with expensive price.",
        img: "Absolute Matter.png",
      },
      {
        title: "Hunting the Legend (Birthday Special)",
        desc: "The next pokemon world champion? No cap.",
        img: "Hunting the Legend (Birthday Special).png",
      },
      {
        title: "The Big Wave",
        desc: "Is this our fate?",
        img: "The Big Wave.png",
      },
      {
        title: "Night in New York City (SpiderMan 2)",
        desc: "The city of symbiote.",
        img: "Night in New York City (SpiderMan 2).png",
      },
      {
        title: "The Moon Haunts You",
        desc: "Khonsu's Fist of Vengeance.",
        img: "The Moon Haunts You.png",
      },
      {
        title: "Eye of Knowledge",
        desc: "The Source of Power, Wealth, and Truth. Start From Your Eyes.",
        img: "Eye of Knowledge.png",
      },
      {
        title: "Christmas OOkami Mio",
        desc: "Christmas Special OOkami Mio.",
        img: "Christmas OOkami Mio.jpg",
      },
      {
        title: "Firefly Date",
        desc: "Just a common date, nothing special.",
        img: "Firefly Date.png",
      },
      {
        title: "Guided by Wind",
        desc: "May the wind be with you.",
        img: "Guided by Wind.png",
      },
      {
        title: "Hidden Sleeping Spot",
        desc: "No way you can find my hidden spot.",
        img: "Hidden Sleeping Spot.png",
      },
      {
        title: "I'am tireeeed...",
        desc: "To lazy to move just peace.",
        img: "I'am tireeeed....jpg",
      },
      {
        title: "L.A.P.L.U.S",
        desc: "When the bird cooler than the owner.",
        img: "L.A.P.L.U.S.jpg",
      },
      {
        title: "Lantern Rite for Keqing",
        desc: "This lantern rite happen because of your effort.",
        img: "Lantern Rite for Keqing.jpg",
      },
      {
        title: "2023 Christmas Present",
        desc: "Here I have a present for you, hope you like it.",
        img: "2023 Christmas Present.png",
      },
      {
        title: "Sea Shark",
        desc: "Sea Shark, or She Shark?.",
        img: "Sea Shark.png",
      },
      {
        title: "Power of Greed",
        desc: "When you use Greedy for good use.",
        img: "Power of Greed.png",
      },
    ],
    animation: [
      {
        title: "Final Floor",
        desc: "When Furina stuck in elevator with Arlechinno.",
        video: "Final Floor.mp4",
      },
      {
        title: "Pentacost",
        desc: "Overcome the death and ascending to Heaven.",
        video: "Ascencion Day.mp4",
      },
      {
        title: "Heaven's Kitchen",
        desc: "What are you!",
        video: "Heaven's Kitchen.mp4",
      },
      {
        title: "Lord Phaeton's Diehard Fan",
        desc: "Random proxy or ...",
        video: "Lord Phaeton's Diehard Fan.mp4",
      },
    ],
    nft: [
      {
        title: "NeonBlock: Glitched Origin (1/1)",
        desc: "The chain’s first pulse was unstable. Fractured neon, distorted energy—this is the raw essence of blockchain’s birth. Glitched and unpredictable, yet full of power. This piece represents the unknown. The genesis spark.",
        img: "NeonBlock (Glitched Origin).png",
        price: "0.0503 WETH",
        date: "2025-05-15",
        opensea:
          "https://opensea.io/assets/matic/0x1cc7c3a6971b2627192e8e1da3ece1d12eb0e9d2/1",
      },
      {
        title: "NeonBlock: Pure Sync (3/3)",
        desc: "When the energy settled, the structure formed. Clear. Clean. Alive. The blockchain aligned into perfect sync, glowing with purpose. This piece represents the calm after the storm. A stable chain.",
        img: "The BlockChain.png",
        price: "0.0101 WETH",
        date: "2025-05-16",
        opensea:
          "https://opensea.io/assets/matic/0x1cc7c3a6971b2627192e8e1da3ece1d12eb0e9d2/2",
      },
      {
        title: "Birth of the Creator (1/1)",
        desc: "In the void of digital chaos, a single thought sparked the chain. The Creator. A masked architect watching quietly as value became code, and code became belief. This is the genesis—raw, unfiltered, eternal.",
        img: "Birth of the Creator.png",
        price: "0.1005 WETH",
        date: "2025-05-17",
        opensea:
          "https://opensea.io/assets/matic/0x1cc7c3a6971b2627192e8e1da3ece1d12eb0e9d2/4",
      },
      {
        title: "Birth of the Creator: Arcade Pulse (5/5)",
        desc: "An echo of the original, interpreted through neon veins and arcade dreams. This remix pulses with energy from a future built on digital faith, where numbers dance and value lights up the dark.",
        img: "Birth of the Creator (Arcade Pulse).png",
        price: "0.0302 WETH",
        date: "2025-05-17",
        opensea:
          "https://opensea.io/assets/matic/0x1cc7c3a6971b2627192e8e1da3ece1d12eb0e9d2/5",
      },
      {
        title: "Birth of the Creator: The Fools (10/10)",
        desc: "The failure, and cheap copy for greater purpose.",
        img: "Birth of the Creator (The Fools).png",
        price: "0.007 WETH",
        date: "2025-05-19",
        opensea:
          "https://opensea.io/assets/matic/0x1cc7c3a6971b2627192e8e1da3ece1d12eb0e9d2/6",
      },
      {
        title: "Adam - The Dust And Divine Breath (1/1)",
        desc: "Born from dust and divine breath, Adam is the first human to walk the Earth—a symbol of purity, wonder, and the untamed potential of mankind. With wide, thoughtful eyes and a calm presence, he explores Eden with a heart full of questions and a soul untainted by time. Before knowledge, before sin—he simply is, in harmony with creation.",
        img: "Adam - The Dust And Divine Breath.png",
        price: "0.005 WETH",
        date: "2025-05-19",
        opensea:
          "https://opensea.io/assets/matic/0x6e6a1e99d4d78feb82cf9624033faa0a103df0bf/1",
      },
      {
        title: "Eve - Adam's Side and Divine Breath (1/1)",
        desc: "Formed from Adam’s side and breathed into life by divine will, Eve is the embodiment of grace, beauty, and boundless curiosity. Her heart beats with the rhythm of life itself, destined to nurture generations to come. In the garden, she is not just a companion—she is a seeker, a catalyst, a mirror to humanity’s deepest questions. Where Adam symbolizes beginning, Eve represents the awakening—the dawn of consciousness and choice.",
        img: "Eve - Adam's Side and Divine Breath.png",
        price: "0.005 WETH",
        date: "2025-05-19",
        opensea:
          "https://opensea.io/assets/matic/0x6e6a1e99d4d78feb82cf9624033faa0a103df0bf/2",
      },
      {
        title: "Alpha: The Creation (1/1)",
        desc: "In the beginning, there was only void… then came Alpha — the spark of Earth, the breath of creation. From dust to oceans, mountains to skies, this is where existence found its name.",
        img: "Alpha - The Creation.png",
        price: "0.005 WETH",
        date: "2025-05-21",
        opensea:
          "https://opensea.io/assets/matic/0x6e6a1e99d4d78feb82cf9624033faa0a103df0bf/3",
      },
      {
        title: "Steel Man: Suit Shotted (3/4)",
        desc: "A mysterious strike from the shadows. Steel Man returns—reborn in motion through a futuristic lens, reshaped from the creator’s original hand-drawn hero. This short loop marks a monumental update in the artist’s personal gallery, blending legacy with evolution. Part of a limited 1-of-4 special collection, this piece captures the spirit of resilience, identity, and transformation in the age of digital art. One edition will remain forever unreleased, reserved only for the artist.",
        video: "SHOT SUIT (1).mp4",
        price: "0.012 WETH",
        date: "2025-06-15",
        opensea:
          "https://opensea.io/assets/matic/0xd1d7878cb58ad61129fca1bd5ef263cf2ed13f00/1",
      },
      {
        title: "The Serpent - Truth Twisted (1/1)",
        desc: "The deceiver coils in silence as the sun sets on innocence. This piece marks the fall — where paradise cracks and destiny shifts. A dark echo from the Garden of Eden, this serpent is not just a creature, but the turning point.",
        img: "The Serpent.png",
        price: "-",
        date: "Coming Soon",
        opensea: "",
      },
    ],
  };

  let currentCategory = "anime";
  let currentIndex = 0;

  const artTitle = document.getElementById("artTitle");
  const artDesc = document.getElementById("artDesc");
  const artMeta = document.getElementById("artMeta");

  function updateArt() {
    const content = document.querySelector(".art-content");
    const item = artworks[currentCategory][currentIndex];
    const buyBtn = document.getElementById("buyBtn");

    content.classList.remove("fade-in");

    // ✅ Hide it first, every time — to avoid the stuck issue
    buyBtn.style.display = "none";
    buyBtn.onclick = null;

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
      } else {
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

      // ✅ Show only if this artwork has price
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
      currentCategory = btn.dataset.category;
      currentIndex = 0;
      updateArt();
    });
  });

  document.getElementById("prevBtn").addEventListener("click", () => {
    currentIndex =
      (currentIndex - 1 + artworks[currentCategory].length) %
      artworks[currentCategory].length;
    updateArt();
  });

  document.getElementById("nextBtn").addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % artworks[currentCategory].length;
    updateArt();
  });

  window.addEventListener("load", () => {
    document.body.classList.add("loaded");
  });

  const bgMusic = document.getElementById("bgMusic");
  const musicToggle = document.getElementById("musicToggle");

  let isPlaying = false;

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

  updateArt();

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

import { FunFusionChat } from "./chat.js";
import { getApiKeys, saveApiKeys, clearApiKeys } from "./api.js";

// Initialize state
const chatEngine = new FunFusionChat();
let currentRecommendations = []; // Track active search results

// DOM Elements
const chatMessagesEl = document.getElementById("chat-messages");
const chatFormEl = document.getElementById("chat-form");
const chatInputEl = document.getElementById("chat-input");
const btnResetEl = document.getElementById("btn-reset");

const recommendationsGridEl = document.getElementById("recommendations-grid");
const gridEmptyStateEl = document.getElementById("grid-empty-state");
const resultsCountEl = document.getElementById("results-count");

// Settings Modal Elements
const settingsModalEl = document.getElementById("settings-modal");
const btnSettingsOpenEl = document.getElementById("btn-settings-open");
const btnSettingsCloseEl = document.getElementById("btn-settings-close");
const btnSettingsClearEl = document.getElementById("btn-settings-clear");
const settingsFormEl = document.getElementById("settings-form");
const inputTmdbKeyEl = document.getElementById("tmdb-key");
const inputRawgKeyEl = document.getElementById("rawg-key");
const inputSpotifyIdEl = document.getElementById("spotify-id");
const inputSpotifySecretEl = document.getElementById("spotify-secret");

// Detail Modal Elements
const detailModalEl = document.getElementById("detail-modal");
const btnDetailCloseEl = document.getElementById("btn-detail-close");
const imgDetailPosterEl = document.getElementById("detail-poster");
const divDetailHeroEl = document.getElementById("detail-hero");
const badgeDetailCategoryEl = document.getElementById("detail-category-badge");
const h2DetailTitleEl = document.getElementById("detail-title");
const spanDetailRatingEl = document.getElementById("detail-rating");
const divDetailYearGenreEl = document.getElementById("detail-year-genre");
const divDetailTagsEl = document.getElementById("detail-tags");
const pDetailDescriptionEl = document.getElementById("detail-description");
const linkDetailExternalEl = document.getElementById("btn-detail-external");

// ----------------------------------------------------
// UI Logic: Init
// ----------------------------------------------------
window.addEventListener("DOMContentLoaded", () => {
  // Render Lucide Icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Load Saved Keys into Form
  const keys = getApiKeys();
  inputTmdbKeyEl.value = keys.tmdbKey;
  inputRawgKeyEl.value = keys.rawgKey;
  inputSpotifyIdEl.value = keys.spotifyId;
  inputSpotifySecretEl.value = keys.spotifySecret;
  
  // Set up listener for settings open
  btnSettingsOpenEl.addEventListener("click", () => {
    settingsModalEl.classList.remove("hidden");
  });

  // Set up listener for settings close
  btnSettingsCloseEl.addEventListener("click", () => {
    settingsModalEl.classList.add("hidden");
  });

  // Settings Save
  settingsFormEl.addEventListener("submit", (e) => {
    e.preventDefault();
    saveApiKeys({
      tmdbKey: inputTmdbKeyEl.value,
      rawgKey: inputRawgKeyEl.value,
      spotifyId: inputSpotifyIdEl.value,
      spotifySecret: inputSpotifySecretEl.value
    });
    settingsModalEl.classList.add("hidden");
    
    // Send a message notifying user that keys were updated
    appendBotMessage("Awesome! I've loaded your API configurations. Real-time live data is now active where applicable. ⚡");
  });

  // Settings Clear
  btnSettingsClearEl.addEventListener("click", () => {
    clearApiKeys();
    inputTmdbKeyEl.value = "";
    inputRawgKeyEl.value = "";
    inputSpotifyIdEl.value = "";
    inputSpotifySecretEl.value = "";
    settingsModalEl.classList.add("hidden");
    
    appendBotMessage("API keys cleared! I am now running in stand-alone Offline Mode using my mock database. ☕");
  });

  // Detail Modal Close
  btnDetailCloseEl.addEventListener("click", () => {
    detailModalEl.classList.add("hidden");
  });

  // Reset Chat
  btnResetEl.addEventListener("click", () => {
    resetApplicationState();
  });

  // Form Submit
  chatFormEl.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = chatInputEl.value.trim();
    if (text) {
      handleUserTextSubmit(text);
    }
  });

  // Suggestion Pills setup
  document.querySelectorAll(".pill-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const category = btn.getAttribute("data-category");
      const names = { movie: "movies", tv: "shows", anime: "anime", music: "music", games: "games" };
      handleUserTextSubmit(`I want to find some ${names[category]}!`);
    });
  });

  // Mood Cards setup
  document.querySelectorAll(".mood-card").forEach(card => {
    card.addEventListener("click", () => {
      const mood = card.getAttribute("data-mood");
      const moodText = {
        cozy: "I'm in the mood for something cozy and warm ☕",
        dark: "Show me something dark and mysterious 🌑",
        "mind-bending": "Give me something mind-bending or twisty 🌀",
        "action-packed": "I want something action-packed and intense ⚡",
        "feel-good": "Show me a feel-good, happy recommendation 🎉"
      }[mood];
      handleUserTextSubmit(moodText);
    });
  });
});

// Reset Chat & Dashboard State
function resetApplicationState() {
  chatEngine.resetContext();
  chatMessagesEl.innerHTML = `
    <div class="message bot-message fade-in">
      <div class="message-avatar">🤖</div>
      <div class="message-content">
        <p>Hey there! I'm <strong>FunFusion AI</strong>, your personal recommendation assistant. 🍿</p>
        <p>I help you discover movies, series, anime, music, or video games based on your mood. What's the plan for today?</p>
      </div>
    </div>
  `;
  currentRecommendations = [];
  resultsCountEl.innerText = "0 Curated Matches";
  recommendationsGridEl.classList.add("hidden");
  gridEmptyStateEl.classList.remove("hidden");
  chatInputEl.value = "";
}

// ----------------------------------------------------
// UI Logic: Message Flow
// ----------------------------------------------------

async function handleUserTextSubmit(text) {
  // Append User message
  appendUserMessage(text);
  chatInputEl.value = "";

  // Append Typing Indicator
  const typingIndicator = appendTypingIndicator();

  try {
    // Process message through Chat Engine
    const response = await chatEngine.handleMessage(text);
    
    // Remove Typing Indicator
    typingIndicator.remove();

    // Append Bot message
    appendBotMessage(response.text);

    // If recommendations returned, display them
    if (response.recommendations && response.recommendations.length > 0) {
      currentRecommendations = response.recommendations;
      renderRecommendations(response.recommendations);
    }

  } catch (err) {
    console.error("Error in message handler", err);
    typingIndicator.remove();
    appendBotMessage("Oops, I encountered a snag trying to process that. Let's start over! 🎬");
  }
}

function appendUserMessage(text) {
  const msgEl = document.createElement("div");
  msgEl.className = "message user-message";
  msgEl.innerHTML = `
    <div class="message-avatar">👤</div>
    <div class="message-content">
      <p>${escapeHTML(text)}</p>
    </div>
  `;
  chatMessagesEl.appendChild(msgEl);
  scrollToBottom();
}

function appendBotMessage(text) {
  const msgEl = document.createElement("div");
  msgEl.className = "message bot-message";
  
  // Convert markdown-like syntax (**bold**, \n) to HTML safely
  const formattedHtml = formatBotResponseText(text);

  msgEl.innerHTML = `
    <div class="message-avatar">🤖</div>
    <div class="message-content">
      ${formattedHtml}
    </div>
  `;
  chatMessagesEl.appendChild(msgEl);
  scrollToBottom();
  
  // Re-init icons if any tags are in response
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function appendTypingIndicator() {
  const indicatorEl = document.createElement("div");
  indicatorEl.className = "message bot-message";
  indicatorEl.innerHTML = `
    <div class="message-avatar">🤖</div>
    <div class="message-content">
      <div class="typing-indicator">
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
      </div>
    </div>
  `;
  chatMessagesEl.appendChild(indicatorEl);
  scrollToBottom();
  return indicatorEl;
}

function scrollToBottom() {
  chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
}

// ----------------------------------------------------
// UI Logic: Recommendation Cards Grid
// ----------------------------------------------------

function renderRecommendations(items) {
  // Update Header badge count
  resultsCountEl.innerText = `${items.length} Curated Matches`;

  // Toggle Visibility
  gridEmptyStateEl.classList.add("hidden");
  recommendationsGridEl.classList.remove("hidden");

  // Populate Grid
  recommendationsGridEl.innerHTML = "";

  items.forEach(item => {
    const card = document.createElement("div");
    card.className = "recommendation-card";
    card.setAttribute("data-id", item.id);

    // Format metadata info
    const meta = item.artist ? item.artist : `${item.year}`;
    const displayCategory = item.type 
      ? (item.type === "tv" ? "TV Show" : item.type.charAt(0).toUpperCase() + item.type.slice(1))
      : "Popular";

    card.innerHTML = `
      <div class="card-image-wrapper">
        <span class="card-category-tag">${displayCategory}</span>
        <span class="card-rating-badge"><i data-lucide="star"></i> ${item.rating || "N/A"}</span>
        <img class="card-image" src="${item.imageUrl}" alt="${escapeHTML(item.title)}" loading="lazy" />
      </div>
      <div class="card-info">
        <h4 class="card-title" title="${escapeHTML(item.title)}">${escapeHTML(item.title)}</h4>
        <p class="card-meta">${escapeHTML(meta)}</p>
        <div class="card-genres">
          ${item.genres.slice(0, 3).map(g => `<span class="genre-tag">${escapeHTML(g)}</span>`).join("")}
        </div>
      </div>
    `;

    card.addEventListener("click", () => {
      openDetailModal(item);
    });

    recommendationsGridEl.appendChild(card);
  });

  // Trigger Lucide on cards
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// ----------------------------------------------------
// UI Logic: Details View Modal
// ----------------------------------------------------

function openDetailModal(item) {
  // Backdrop & Poster
  divDetailHeroEl.style.backgroundImage = `url(${item.imageUrl})`;
  imgDetailPosterEl.src = item.imageUrl;
  imgDetailPosterEl.alt = item.title;

  // Title & Info
  h2DetailTitleEl.innerText = item.title;
  spanDetailRatingEl.innerHTML = `<i data-lucide="star" style="width: 14px; height: 14px; fill: currentColor;"></i> ${item.rating || "N/A"}`;
  
  const displayCategory = item.type 
    ? (item.type === "tv" ? "TV Show" : item.type.charAt(0).toUpperCase() + item.type.slice(1))
    : "Content";
  badgeDetailCategoryEl.innerText = displayCategory;

  divDetailYearGenreEl.innerText = `${item.year} • ${item.genres.join(", ")}`;
  pDetailDescriptionEl.innerText = item.description;

  // Render Category Specific Tags
  divDetailTagsEl.innerHTML = "";
  
  if (item.artist) {
    appendDetailTag(`Artist: ${item.artist}`);
  }
  if (item.duration) {
    appendDetailTag(`Length: ${item.duration}`);
  }
  if (item.studio) {
    appendDetailTag(`Studio: ${item.studio}`);
  }
  if (item.episodes) {
    appendDetailTag(`Episodes: ${item.episodes}`);
  }
  if (item.platforms && item.platforms.length > 0) {
    appendDetailTag(`Platforms: ${item.platforms.join(", ")}`);
  }
  if (item.developer) {
    appendDetailTag(`Dev: ${item.developer}`);
  }
  if (item.cast && item.cast.length > 0) {
    appendDetailTag(`Cast: ${item.cast.join(", ")}`);
  }

  // Link setup
  linkDetailExternalEl.href = item.externalUrl || "#";
  const actionText = item.type === "music" ? "Listen on Spotify" : (item.type === "games" ? "View RAWG Page" : "View TMDB Profile");
  linkDetailExternalEl.innerHTML = `<i data-lucide="external-link"></i> ${actionText}`;

  // Reveal Modal
  detailModalEl.classList.remove("hidden");

  // Re-run icons for modal
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function appendDetailTag(text) {
  const span = document.createElement("span");
  span.className = "detail-tag";
  span.innerText = text;
  divDetailTagsEl.appendChild(span);
}

// ----------------------------------------------------
// Utility Functions
// ----------------------------------------------------

function escapeHTML(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function formatBotResponseText(text) {
  // Safely format line breaks, list tags, and strong tags
  let html = escapeHTML(text);

  // Parse custom Markdown syntax:
  // 1. Double asterisks to strong tags
  html = html.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
  
  // 2. Multi-line breaks into paragraph segments
  html = html.replace(/\n\n/g, "</p><p>");
  html = html.replace(/\n/g, "<br/>");
  
  // 3. Blockquote syntax (lines starting with >)
  html = html.replace(/(?:<br\/>|^)&gt;\s*(.*?)(?=<br\/>|$)/g, "<blockquote>$1</blockquote>");

  // Wrap in opening/closing paragraphs if not already wrapped
  return `<p>${html}</p>`;
}

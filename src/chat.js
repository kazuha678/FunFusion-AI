import { searchMoviesTv, searchAnime, searchMusic, searchGames } from "./api.js";

export class FunFusionChat {
  constructor() {
    this.context = {
      category: null,      // 'movie', 'tv', 'anime', 'music', 'games'
      genre: null,
      mood: null,
      platform: null,
      artist: null,
      query: null,
      step: "start"        // 'start', 'clarifying', 'resolved'
    };
    this.history = [];     // { sender: 'user'|'bot', text: string, recommendations?: [] }
  }

  // Resets search context (but preserves history if needed)
  resetContext() {
    this.context = {
      category: null,
      genre: null,
      mood: null,
      platform: null,
      artist: null,
      query: null,
      step: "start"
    };
  }

  // Parse user text to extract categories, moods, genres, platforms
  parseInput(text) {
    const t = text.toLowerCase();

    // 1. Category extraction
    if (/\b(movie|movies|film|films|cinema|watch tonight)\b/.test(t) && !/\b(anime|show|series|tv)\b/.test(t)) {
      this.context.category = "movie";
    } else if (/\b(show|shows|series|tv show|tv series|television)\b/.test(t)) {
      this.context.category = "tv";
    } else if (/\b(anime|manga|otaku)\b/.test(t)) {
      this.context.category = "anime";
    } else if (/\b(music|song|songs|track|tracks|playlist|listen|artist|spotify)\b/.test(t)) {
      this.context.category = "music";
    } else if (/\b(game|games|gaming|play|console|steam|switch|ps5|xbox)\b/.test(t)) {
      this.context.category = "games";
    }

    // 2. Mood extraction
    const moods = {
      "dark": ["dark", "mysterious", "spooky", "creepy", "gothic", "shadowy"],
      "suspenseful": ["suspense", "thriller", "suspenseful", "tense", "gripping"],
      "cozy": ["cozy", "relaxing", "chill", "calm", "slow", "peaceful", "soft"],
      "mind-bending": ["mind-bending", "twisty", "psychological", "clever", "intellectual", "trippy", "confusing"],
      "action-packed": ["action", "intense", "fast", "fast-paced", "energetic", "hyper", "high-intensity"],
      "feel-good": ["feel-good", "happy", "heartwarming", "uplifting", "comforting", "wholesome", "witty", "funny", "hilarious"]
    };

    for (const [key, keywords] of Object.entries(moods)) {
      if (keywords.some(keyword => t.includes(keyword))) {
        this.context.mood = key;
        break;
      }
    }

    // 3. Genre extraction
    const genres = [
      "action", "adventure", "animation", "comedy", "crime", "documentary", 
      "drama", "family", "fantasy", "horror", "mystery", "romance", 
      "sci-fi", "science fiction", "thriller", "indie", "ambient", "pop", "synthwave"
    ];
    for (const g of genres) {
      const regex = new RegExp(`\\b${g}\\b`);
      if (regex.test(t)) {
        this.context.genre = g;
        break;
      }
    }

    // 4. Platform extraction (Games specific)
    const platforms = {
      "pc": ["pc", "computer", "steam", "windows"],
      "ps5": ["ps5", "playstation 5", "playstation5"],
      "ps4": ["ps4", "playstation 4", "playstation4"],
      "switch": ["switch", "nintendo switch", "nintendo"],
      "xbox": ["xbox", "xbox series", "xbox series x", "xbox series s", "xbox one"],
      "ios": ["ios", "iphone", "ipad"],
      "android": ["android", "mobile", "phone"]
    };

    for (const [key, keywords] of Object.entries(platforms)) {
      if (keywords.some(keyword => t.includes(keyword))) {
        this.context.platform = key;
        break;
      }
    }

    // 5. Query extraction (if user wraps in quotes or says "search for ...")
    const searchMatch = text.match(/(?:search for|find|about|named|called|show me)\s+["']?([^"'\n\r.!?]+)["']?/i);
    if (searchMatch && searchMatch[1]) {
      this.context.query = searchMatch[1].trim();
    } else if (this.isExplicitSearch(text)) {
      // If it looks like a direct name query (not just category requests)
      this.context.query = text.trim();
    }
  }

  // Detects if the text is likely an explicit title search (e.g. "Inception", "Elden Ring")
  isExplicitSearch(text) {
    const wordCount = text.split(/\s+/).length;
    // Short inputs that aren't category keywords or simple greetings are often specific searches
    const clean = text.toLowerCase().trim();
    const commonGreetings = ["hi", "hello", "hey", "hola", "yo", "cineverse", "cineverse ai", "funfusion", "funfusion ai"];
    const commonCategories = ["movie", "movies", "tv", "show", "shows", "anime", "music", "game", "games"];
    const commonMoods = ["dark", "cozy", "chill", "relaxing", "action", "intense", "happy", "feel-good", "funny"];

    if (wordCount <= 3 && 
        !commonGreetings.includes(clean) && 
        !commonCategories.includes(clean) && 
        !commonMoods.includes(clean)) {
      return true;
    }
    return false;
  }

  // Check if we have enough info to run a search
  hasEnoughInfo() {
    // If there is an explicit query, we run immediately
    if (this.context.query) return true;

    // We must have at least a category
    if (!this.context.category) return false;

    // Check specific conditions per category
    if (this.context.category === "games") {
      // For games, platform makes a huge difference
      return !!(this.context.platform || this.context.genre || this.context.mood);
    }

    // For movies, tv, anime, music: having either a genre or mood is enough, or category + query
    return !!(this.context.genre || this.context.mood || this.context.query);
  }

  // Generate clarifying response
  getClarifyingQuestion() {
    this.context.step = "clarifying";
    const cat = this.context.category;

    if (!cat) {
      return {
        text: "I'd love to help you find something awesome! 🎥📺🎭🎵🎮 What are you in the mood for? A movie, TV show, anime, music, or a video game?",
        recommendations: []
      };
    }

    if (cat === "games" && !this.context.platform) {
      return {
        text: "Ooh, gaming mode! 🎮 What platform are we playing on? (PC, Switch, PS5, Xbox, or mobile?) And are we looking for a cozy vibe, a dark adventure, or intense action?",
        recommendations: []
      };
    }

    if (cat === "music" && !this.context.mood && !this.context.genre) {
      return {
        text: "Let's spin some tunes! 🎵 What kind of vibe or genre are you aiming for? (e.g. chill lo-fi, energetic pop, retro synthwave, or ambient focus?)",
        recommendations: []
      };
    }

    // Default general follow up
    const catEmoji = { movie: "🎥", tv: "📺", anime: "🎭", music: "🎵", games: "🎮" }[cat];
    return {
      text: `Let's find some ${cat}s! ${catEmoji} Are you looking for something dark and mysterious, cozy and warm, mind-bending, or intense action? Give me a mood or genre!`,
      recommendations: []
    };
  }

  // Fetch recommendations based on current context
  async executeSearch() {
    this.context.step = "resolved";
    const { category, query, genre, mood, platform, artist } = this.context;
    let results = [];

    try {
      if (category === "movie") {
        results = await searchMoviesTv(query, { type: "movie", genre, mood });
      } else if (category === "tv") {
        results = await searchMoviesTv(query, { type: "tv", genre, mood });
      } else if (category === "anime") {
        results = await searchAnime(query, { genre });
      } else if (category === "music") {
        results = await searchMusic(query, { genre, mood, artist });
      } else if (category === "games") {
        results = await searchGames(query, { genre, platform });
      } else {
        // Broad search across movies/tv if category unspecified
        results = await searchMoviesTv(query, { type: "all", genre, mood });
      }

      // If no results, reset query and fall back to broader categories
      if (results.length === 0) {
        return {
          text: `I searched high and low for those details, but couldn't find a perfect match. 😔 Let's try another angle! Would you like to check out some popular alternatives?`,
          recommendations: []
        };
      }

      // Formulate response text
      const intro = this.getIntroText(category, mood, genre, platform);
      const textResponse = this.formatChatRecommendations(intro, results);

      return {
        text: textResponse,
        recommendations: results
      };

    } catch (err) {
      console.error("[Chat engine search error]", err);
      return {
        text: "Oops! I encountered an error connecting to my library APIs. Let me offer you some cozy fallback recommendations instead! ☕",
        recommendations: []
      };
    }
  }

  // Create friendly intro text based on parameters
  getIntroText(category, mood, genre, platform) {
    let vibe = mood || genre || "";
    let platStr = platform ? ` on ${platform.toUpperCase()}` : "";
    let catStr = category ? `${category}s` : "entertainment";

    if (vibe) {
      vibe = `**${vibe}** `;
    }

    const intros = [
      `Ooh, excellent choice! Here are some top-tier ${vibe}${catStr}${platStr} that hit the spot:`,
      `Here is what is hitting right now for ${vibe}${catStr}${platStr}. You are going to love these:`,
      `I've got you covered! Check out these handpicked ${vibe}${catStr}${platStr} recommendations:`
    ];
    return intros[Math.floor(Math.random() * intros.length)];
  }

  // Format list in chat window
  formatChatRecommendations(intro, items) {
    let text = `${intro}\n\n`;
    items.forEach((item, index) => {
      const indexEmoji = ["1️⃣", "2️⃣", "3️⃣", "4️⃣", "5️⃣"][index] || "🔹";
      const meta = item.artist 
        ? `${item.artist} • ${item.year}` 
        : (item.platforms ? `${item.year} • ${item.platforms.slice(0, 2).join("/")}` : `${item.year}`);
      
      text += `${indexEmoji} **${item.title}** (${meta})\n`;
      text += `> ${item.description}\n`;
      text += `> *Rating/Genre:* ${item.rating} • ${item.genres.slice(0, 2).join(", ")}\n\n`;
    });

    const followUps = [
      "Want something similar but lighter?",
      "Would you like to narrow these down by a different mood?",
      "Should we look into a different category, or does one of these catch your eye?",
      "Let me know if you want more details on any of these!"
    ];
    text += `💡 *${followUps[Math.floor(Math.random() * followUps.length)]}*`;
    return text;
  }

  // Handle incoming message
  async handleMessage(userText) {
    this.history.push({ sender: "user", text: userText });

    // Handle Greetings/Resets
    const cleanText = userText.toLowerCase().trim();
    if (["hi", "hello", "hey", "yo", "start over", "reset", "clear"].includes(cleanText)) {
      this.resetContext();
      const welcome = {
        sender: "bot",
        text: "Hey there! I'm FunFusion AI, your entertainment buddy. 🎥📺🎭🎵🎮\n\nI can help you discover movies, TV shows, anime, music, or video games based on your mood. What's the plan for tonight? (e.g. \"cozy game for Switch\" or \"mind-bending movie\")"
      };
      this.history.push(welcome);
      return welcome;
    }

    // Parse input
    this.parseInput(userText);

    // Run checks
    let response;
    if (this.hasEnoughInfo()) {
      response = await this.executeSearch();
    } else {
      response = this.getClarifyingQuestion();
    }

    const botMessage = {
      sender: "bot",
      text: response.text,
      recommendations: response.recommendations
    };
    this.history.push(botMessage);
    return botMessage;
  }
}

import { searchMockData } from "./mockData.js";

// Retrieve API keys from localStorage
export function getApiKeys() {
  return {
    tmdbKey: localStorage.getItem("FUNFUSION_TMDB_KEY") || "",
    rawgKey: localStorage.getItem("FUNFUSION_RAWG_KEY") || "",
    spotifyId: localStorage.getItem("FUNFUSION_SPOTIFY_ID") || "",
    spotifySecret: localStorage.getItem("FUNFUSION_SPOTIFY_SECRET") || ""
  };
}

// Save API keys to localStorage
export function saveApiKeys({ tmdbKey, rawgKey, spotifyId, spotifySecret }) {
  if (tmdbKey !== undefined) localStorage.setItem("FUNFUSION_TMDB_KEY", tmdbKey.trim());
  if (rawgKey !== undefined) localStorage.setItem("FUNFUSION_RAWG_KEY", rawgKey.trim());
  if (spotifyId !== undefined) localStorage.setItem("FUNFUSION_SPOTIFY_ID", spotifyId.trim());
  if (spotifySecret !== undefined) localStorage.setItem("FUNFUSION_SPOTIFY_SECRET", spotifySecret.trim());
}

// Clear all API keys from localStorage
export function clearApiKeys() {
  localStorage.removeItem("FUNFUSION_TMDB_KEY");
  localStorage.removeItem("FUNFUSION_RAWG_KEY");
  localStorage.removeItem("FUNFUSION_SPOTIFY_ID");
  localStorage.removeItem("FUNFUSION_SPOTIFY_SECRET");
  localStorage.removeItem("FUNFUSION_SPOTIFY_TOKEN");
  localStorage.removeItem("FUNFUSION_SPOTIFY_TOKEN_EXPIRY");
}

// Genre Mappings for TMDB, Jikan, Spotify, RAWG
const GENRE_MAPPINGS = {
  tmdb: {
    "action": 28, "adventure": 12, "animation": 16, "comedy": 35, "crime": 80,
    "documentary": 99, "drama": 18, "family": 10751, "fantasy": 14, "history": 36,
    "horror": 27, "music": 10402, "mystery": 9648, "romance": 10749, "sci-fi": 878,
    "science fiction": 878, "tv movie": 10770, "thriller": 53, "war": 10752, "western": 37
  },
  jikan: {
    "action": 1, "adventure": 2, "comedy": 4, "drama": 8, "fantasy": 10,
    "mystery": 7, "romance": 22, "sci-fi": 24, "supernatural": 37, "slice of life": 36
  },
  rawg: {
    "action": "action", "indie": "indie", "adventure": "adventure", "rpg": "role-playing-games-rpg",
    "role-playing": "role-playing-games-rpg", "shooter": "shooter", "casual": "casual", "simulation": "simulation",
    "puzzle": "puzzle", "arcade": "arcade", "platformer": "platformer", "racing": "racing", "sports": "sports"
  }
};

// Platforms Mapping for RAWG
const PLATFORM_MAPPINGS = {
  "pc": 4, "playstation 5": 187, "ps5": 187, "playstation 4": 18, "ps4": 18,
  "xbox series x/s": 186, "xbox series x": 186, "xbox series s": 186, "xbox series": 186,
  "xbox one": 1, "nintendo switch": 7, "switch": 7, "ios": 3, "android": 21
};

// ----------------------------------------------------
// 1. TMDB API Client (Movies & TV Shows)
// ----------------------------------------------------
export async function searchMoviesTv(query, options = {}) {
  const { tmdbKey } = getApiKeys();
  const { type = "movie", genre, year, mood } = options; // type can be 'movie', 'tv', or 'all'

  // If no API Key configured, fallback to Mock Data
  if (!tmdbKey) {
    console.log(`[TMDB client] No API key, falling back to mock database (type: ${type})`);
    if (type === "all") {
      const movies = searchMockData("movies", { query, genre, mood });
      const tv = searchMockData("tv", { query, genre, mood });
      return [...movies, ...tv].slice(0, 5);
    }
    return searchMockData(type === "tv" ? "tv" : "movies", { query, genre, mood }).slice(0, 5);
  }

  try {
    const genreId = genre ? GENRE_MAPPINGS.tmdb[genre.toLowerCase()] : null;
    let url = "";

    if (query) {
      // Search Endpoint
      url = `https://api.themoviedb.org/3/search/${type === "tv" ? "tv" : "movie"}?api_key=${tmdbKey}&query=${encodeURIComponent(query)}`;
      if (year) {
        url += type === "tv" ? `&first_air_date_year=${year}` : `&primary_release_year=${year}`;
      }
    } else {
      // Discover/Popular Endpoint
      url = `https://api.themoviedb.org/3/discover/${type === "tv" ? "tv" : "movie"}?api_key=${tmdbKey}&sort_by=popularity.desc`;
      if (genreId) url += `&with_genres=${genreId}`;
      if (year) url += type === "tv" ? `&first_air_date_year=${year}` : `&primary_release_year=${year}`;
    }

    const res = await fetch(url);
    if (!res.ok) throw new Error(`TMDB error status: ${res.status}`);
    const data = await res.json();

    if (!data.results || data.results.length === 0) {
      throw new Error("No results from TMDB Live API");
    }

    // Convert results to unified format
    return data.results.slice(0, 5).map(item => {
      const title = item.title || item.name;
      const releaseDate = item.release_date || item.first_air_date || "";
      const relYear = releaseDate ? new Date(releaseDate).getFullYear() : "N/A";
      const rating = item.vote_average ? `${item.vote_average.toFixed(1)}/10` : "N/A";
      const posterPath = item.poster_path 
        ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
        : "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=500&auto=format&fit=crop";

      return {
        id: `tmdb_${type}_${item.id}`,
        title: title,
        year: relYear,
        rating: rating,
        genres: [type.toUpperCase(), "TMDB"],
        description: item.overview || "No description available.",
        imageUrl: posterPath,
        externalUrl: `https://www.themoviedb.org/${type}/${item.id}`,
        type: type
      };
    });

  } catch (err) {
    console.warn("[TMDB client error] Falling back to mock database", err);
    if (type === "all") {
      const movies = searchMockData("movies", { query, genre, mood });
      const tv = searchMockData("tv", { query, genre, mood });
      return [...movies, ...tv].slice(0, 5);
    }
    return searchMockData(type === "tv" ? "tv" : "movies", { query, genre, mood }).slice(0, 5);
  }
}

// ----------------------------------------------------
// 2. Jikan API Client (Anime)
// ----------------------------------------------------
export async function searchAnime(query, options = {}) {
  const { genre, status } = options;

  try {
    const genreId = genre ? GENRE_MAPPINGS.jikan[genre.toLowerCase()] : null;
    let url = "https://api.jikan.moe/v4/anime?";

    if (query) {
      url += `q=${encodeURIComponent(query)}`;
    }
    if (genreId) {
      url += `&genres=${genreId}`;
    }
    if (status) {
      url += `&status=${status}`;
    }

    url += "&limit=5";

    const res = await fetch(url);
    if (!res.ok) throw new Error(`Jikan status error: ${res.status}`);
    const data = await res.json();

    if (!data.data || data.data.length === 0) {
      throw new Error("No data returned from MyAnimeList API");
    }

    return data.data.map(item => {
      const year = item.year || (item.aired && item.aired.prop && item.aired.prop.from && item.aired.prop.from.year) || "N/A";
      const rating = item.score ? `${item.score}/10` : "N/A";
      const imageUrl = item.images && item.images.jpg ? item.images.jpg.image_url : "";
      const studio = item.producers && item.producers.length > 0 ? item.producers[0].name : "N/A";
      const genres = item.genres ? item.genres.map(g => g.name) : [];

      return {
        id: `jikan_${item.mal_id}`,
        title: item.title_english || item.title,
        year: year,
        rating: rating,
        genres: ["Anime", ...genres],
        description: item.synopsis || "No synopsis available.",
        imageUrl: imageUrl || "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=500&auto=format&fit=crop",
        studio: studio,
        episodes: item.episodes || "N/A",
        externalUrl: item.url,
        type: "anime"
      };
    });

  } catch (err) {
    console.warn("[Jikan client error] Falling back to mock database", err);
    return searchMockData("anime", { query, genre }).slice(0, 5);
  }
}

// ----------------------------------------------------
// 3. Spotify API Client (Music)
// ----------------------------------------------------
async function getSpotifyToken(clientId, clientSecret) {
  // Check localStorage for active cached token first
  const cachedToken = localStorage.getItem("FUNFUSION_SPOTIFY_TOKEN");
  const expiry = localStorage.getItem("FUNFUSION_SPOTIFY_TOKEN_EXPIRY");

  if (cachedToken && expiry && Date.now() < Number(expiry)) {
    return cachedToken;
  }

  // Fetch new token
  const res = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      "Authorization": "Basic " + btoa(clientId + ":" + clientSecret)
    },
    body: "grant_type=client_credentials"
  });

  if (!res.ok) throw new Error("Failed to authenticate with Spotify");
  const data = await res.json();

  const token = data.access_token;
  const expiryTime = Date.now() + data.expires_in * 1000 - 60000; // Subtract 1 minute margin

  localStorage.setItem("FUNFUSION_SPOTIFY_TOKEN", token);
  localStorage.setItem("FUNFUSION_SPOTIFY_TOKEN_EXPIRY", String(expiryTime));

  return token;
}

export async function searchMusic(query, options = {}) {
  const { spotifyId, spotifySecret } = getApiKeys();
  const { genre, mood, artist } = options;

  if (!spotifyId || !spotifySecret) {
    console.log("[Spotify client] No credentials, falling back to mock database");
    return searchMockData("music", { query, genre, mood, artist }).slice(0, 5);
  }

  try {
    const token = await getSpotifyToken(spotifyId, spotifySecret);

    // Build Spotify query
    let spotifyQuery = "";
    if (query) spotifyQuery += query;
    if (artist) spotifyQuery += ` artist:${artist}`;
    if (genre) spotifyQuery += ` genre:"${genre}"`;
    // If empty query, search for mood or general hit
    if (!spotifyQuery) {
      spotifyQuery = mood ? `${mood} playlist` : "top hits";
    }

    const searchUrl = `https://api.spotify.com/v1/search?q=${encodeURIComponent(spotifyQuery)}&type=track,playlist&limit=5`;
    const res = await fetch(searchUrl, {
      headers: {
        "Authorization": `Bearer ${token}`
      }
    });

    if (!res.ok) {
      if (res.status === 401) {
        // Token might be invalid, clear cache
        localStorage.removeItem("FUNFUSION_SPOTIFY_TOKEN");
      }
      throw new Error(`Spotify search error status: ${res.status}`);
    }

    const data = await res.json();
    const tracks = data.tracks && data.tracks.items ? data.tracks.items : [];

    if (tracks.length === 0) {
      throw new Error("No tracks found from Spotify Search");
    }

    return tracks.map(track => {
      const minutes = Math.floor(track.duration_ms / 60000);
      const seconds = ((track.duration_ms % 60000) / 1000).toFixed(0);
      const durationStr = `${minutes}:${seconds.padStart(2, '0')}`;
      const releaseYear = track.album && track.album.release_date ? track.album.release_date.split('-')[0] : "N/A";
      const imageUrl = track.album && track.album.images && track.album.images.length > 0 ? track.album.images[0].url : "";

      return {
        id: `spotify_${track.id}`,
        title: track.name,
        artist: track.artists.map(a => a.name).join(", "),
        year: releaseYear,
        rating: `${(track.popularity / 20).toFixed(1)}/5`, // Normalize 0-100 popularity to 0-5
        genres: ["Music", "Track"],
        description: `Featured on the album "${track.album.name}". Listen to preview or check full song on Spotify.`,
        imageUrl: imageUrl || "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=500&auto=format&fit=crop",
        duration: durationStr,
        previewUrl: track.preview_url || "",
        externalUrl: track.external_urls.spotify,
        type: "music"
      };
    });

  } catch (err) {
    console.warn("[Spotify client error] Falling back to mock database", err);
    return searchMockData("music", { query, genre, mood, artist }).slice(0, 5);
  }
}

// ----------------------------------------------------
// 4. RAWG API Client (Games)
// ----------------------------------------------------
export async function searchGames(query, options = {}) {
  const { rawgKey } = getApiKeys();
  const { genre, platform } = options;

  if (!rawgKey) {
    console.log("[RAWG client] No API key, falling back to mock database");
    return searchMockData("games", { query, genre, platform }).slice(0, 5);
  }

  try {
    let url = `https://api.rawg.io/api/games?key=${rawgKey}&page_size=5`;

    if (query) {
      url += `&search=${encodeURIComponent(query)}`;
    }

    if (genre) {
      const genreSlug = GENRE_MAPPINGS.rawg[genre.toLowerCase()];
      if (genreSlug) url += `&genres=${genreSlug}`;
    }

    if (platform) {
      const platformId = PLATFORM_MAPPINGS[platform.toLowerCase()];
      if (platformId) url += `&platforms=${platformId}`;
    }

    const res = await fetch(url);
    if (!res.ok) throw new Error(`RAWG error status: ${res.status}`);
    const data = await res.json();

    if (!data.results || data.results.length === 0) {
      throw new Error("No games found from RAWG Live API");
    }

    return data.results.map(item => {
      const year = item.released ? item.released.split("-")[0] : "N/A";
      const rating = item.metacritic ? `${item.metacritic}%` : (item.rating ? `${item.rating}/5` : "N/A");
      const genresList = item.genres ? item.genres.map(g => g.name) : [];
      const platformList = item.parent_platforms ? item.parent_platforms.map(p => p.platform.name) : [];

      return {
        id: `rawg_${item.id}`,
        title: item.name,
        year: year,
        rating: rating,
        genres: ["Game", ...genresList],
        description: `Explore and play ${item.name}. Released in ${item.released || "N/A"}. Platforms: ${platformList.join(", ")}.`,
        imageUrl: item.background_image || "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=500&auto=format&fit=crop",
        platforms: platformList,
        externalUrl: `https://rawg.io/games/${item.slug}`,
        type: "games"
      };
    });

  } catch (err) {
    console.warn("[RAWG client error] Falling back to mock database", err);
    return searchMockData("games", { query, genre, platform }).slice(0, 5);
  }
}

// Mock Database for FunFusion AI fallback recommendations
export const mockDatabase = {
  movies: [
    {
      id: "m1",
      title: "Inception",
      year: 2010,
      rating: "8.8/10",
      genres: ["Sci-Fi", "Action", "Thriller"],
      moods: ["mind-bending", "suspenseful", "intense", "clever"],
      description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
      imageUrl: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=500&auto=format&fit=crop",
      cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Elliot Page"],
      externalUrl: "https://www.themoviedb.org/movie/27205"
    },
    {
      id: "m2",
      title: "Interstellar",
      year: 2014,
      rating: "8.7/10",
      genres: ["Sci-Fi", "Drama", "Adventure"],
      moods: ["emotional", "atmospheric", "epic", "mind-bending"],
      description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival on a dying Earth.",
      imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=500&auto=format&fit=crop",
      cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"],
      externalUrl: "https://www.themoviedb.org/movie/157336"
    },
    {
      id: "m3",
      title: "Spirited Away",
      year: 2001,
      rating: "8.6/10",
      genres: ["Animation", "Fantasy", "Family"],
      moods: ["magical", "cozy", "warm", "emotional"],
      description: "During her family's move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits, where humans are changed into beasts.",
      imageUrl: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=500&auto=format&fit=crop",
      cast: ["Rumi Hiiragi", "Miyu Irino", "Mari Natsuki"],
      externalUrl: "https://www.themoviedb.org/movie/129"
    },
    {
      id: "m4",
      title: "The Dark Knight",
      year: 2008,
      rating: "9.0/10",
      genres: ["Action", "Crime", "Drama"],
      moods: ["dark", "gritty", "intense", "suspenseful"],
      description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
      imageUrl: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?q=80&w=500&auto=format&fit=crop",
      cast: ["Christian Bale", "Heath Ledger", "Aaron Eckhart"],
      externalUrl: "https://www.themoviedb.org/movie/155"
    },
    {
      id: "m5",
      title: "Knives Out",
      year: 2019,
      rating: "7.9/10",
      genres: ["Mystery", "Comedy", "Drama"],
      moods: ["twisty", "playful", "clever", "cozy"],
      description: "A detective investigates the death of a patriarch of an eccentric, combative family, uncovering secrets and layers of lies along the way.",
      imageUrl: "https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=500&auto=format&fit=crop",
      cast: ["Daniel Craig", "Ana de Armas", "Chris Evans"],
      externalUrl: "https://www.themoviedb.org/movie/546554"
    },
    {
      id: "m6",
      title: "La La Land",
      year: 2016,
      rating: "8.0/10",
      genres: ["Romance", "Drama", "Music"],
      moods: ["emotional", "bittersweet", "colorful", "romantic"],
      description: "While navigating their careers in Los Angeles, a pianist and an actress fall in love while attempting to reconcile their aspirations for the future.",
      imageUrl: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=500&auto=format&fit=crop",
      cast: ["Ryan Gosling", "Emma Stone", "John Legend"],
      externalUrl: "https://www.themoviedb.org/movie/313369"
    }
  ],
  tv: [
    {
      id: "t1",
      title: "Stranger Things",
      year: 2016,
      rating: "8.7/10",
      genres: ["Sci-Fi", "Drama", "Mystery"],
      moods: ["retro", "suspenseful", "adventurous", "spooky"],
      description: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.",
      imageUrl: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=500&auto=format&fit=crop",
      cast: ["Millie Bobby Brown", "Finn Wolfhard", "Winona Ryder"],
      externalUrl: "https://www.themoviedb.org/tv/66732"
    },
    {
      id: "t2",
      title: "Breaking Bad",
      year: 2008,
      rating: "9.5/10",
      genres: ["Crime", "Drama", "Thriller"],
      moods: ["gritty", "intense", "dark", "clever"],
      description: "A chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine with a former student in order to secure his family's future.",
      imageUrl: "https://images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?q=80&w=500&auto=format&fit=crop",
      cast: ["Bryan Cranston", "Aaron Paul", "Anna Gunn"],
      externalUrl: "https://www.themoviedb.org/tv/1396"
    },
    {
      id: "t3",
      title: "Sherlock",
      year: 2010,
      rating: "9.1/10",
      genres: ["Mystery", "Crime", "Drama"],
      moods: ["clever", "twisty", "intellectual", "witty"],
      description: "A modern update finds the famous sleuth and his doctor partner solving crime in 21st century London.",
      imageUrl: "https://images.unsplash.com/photo-1585647347483-22b66260dfff?q=80&w=500&auto=format&fit=crop",
      cast: ["Benedict Cumberbatch", "Martin Freeman", "Una Stubbs"],
      externalUrl: "https://www.themoviedb.org/tv/19885"
    },
    {
      id: "t4",
      title: "Ted Lasso",
      year: 2020,
      rating: "8.8/10",
      genres: ["Comedy", "Drama", "Sports"],
      moods: ["heartwarming", "feel-good", "hilarious", "uplifting"],
      description: "American college football coach Ted Lasso is headed to London to manage AFC Richmond, a struggling English Premier League football team, despite having no experience coaching soccer.",
      imageUrl: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=500&auto=format&fit=crop",
      cast: ["Jason Sudeikis", "Hannah Waddingham", "Brett Goldstein"],
      externalUrl: "https://www.themoviedb.org/tv/97546"
    },
    {
      id: "t5",
      title: "Severance",
      year: 2022,
      rating: "8.7/10",
      genres: ["Thriller", "Mystery", "Sci-Fi"],
      moods: ["mind-bending", "dark", "atmospheric", "suspenseful"],
      description: "Mark leads a team of office workers whose memories have been surgically divided between their work and personal lives. When a mysterious colleague appears outside of work, it begins a journey to discover the truth about their jobs.",
      imageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=500&auto=format&fit=crop",
      cast: ["Adam Scott", "Patricia Arquette", "John Turturro"],
      externalUrl: "https://www.themoviedb.org/tv/95396"
    }
  ],
  anime: [
    {
      id: "a1",
      title: "Demon Slayer: Kimetsu no Yaiba",
      year: 2019,
      rating: "8.7/10",
      genres: ["Action", "Fantasy", "Adventure"],
      moods: ["action-packed", "visually stunning", "emotional", "epic"],
      description: "A youth walks a path of demon slaying to restore his sister's humanity and avenge his slaughtered family.",
      imageUrl: "https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=500&auto=format&fit=crop",
      studio: "ufotable",
      episodes: 26,
      externalUrl: "https://myanimelist.net/anime/38000/Kimetsu_no_Yaiba"
    },
    {
      id: "a2",
      title: "Attack on Titan",
      year: 2013,
      rating: "9.1/10",
      genres: ["Action", "Drama", "Fantasy"],
      moods: ["intense", "dark", "twisty", "epic"],
      description: "After his hometown is destroyed and his mother is killed, young Eren Jaeger vows to cleanse the earth of the giant humanoid Titans that have brought humanity to the brink of extinction.",
      imageUrl: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=500&auto=format&fit=crop",
      studio: "WIT Studio / MAPPA",
      episodes: 87,
      externalUrl: "https://myanimelist.net/anime/16498/Shingeki_no_Kyojin"
    },
    {
      id: "a3",
      title: "Death Note",
      year: 2006,
      rating: "9.0/10",
      genres: ["Mystery", "Thriller", "Supernatural"],
      moods: ["dark", "mind-bending", "clever", "suspenseful"],
      description: "An intelligent high school student goes on a secret crusade to eliminate criminals from the world after discovering a notebook capable of killing anyone whose name is written in it.",
      imageUrl: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=500&auto=format&fit=crop",
      studio: "Madhouse",
      episodes: 37,
      externalUrl: "https://myanimelist.net/anime/1535/Death_Note"
    },
    {
      id: "a4",
      title: "My Neighbor Totoro",
      year: 1988,
      rating: "8.2/10",
      genres: ["Fantasy", "Family", "Adventure"],
      moods: ["cozy", "magical", "warm", "feel-good"],
      description: "When two young girls move to the countryside to be near their ailing mother, they have adventures with the wondrous forest spirits who live nearby.",
      imageUrl: "https://images.unsplash.com/photo-1541562232579-512a21360020?q=80&w=500&auto=format&fit=crop",
      studio: "Studio Ghibli",
      episodes: 1,
      externalUrl: "https://myanimelist.net/anime/523/Tonari_no_Totoro"
    },
    {
      id: "a5",
      title: "Frieren: Beyond Journey's End",
      year: 2023,
      rating: "9.3/10",
      genres: ["Fantasy", "Adventure", "Drama"],
      moods: ["atmospheric", "emotional", "cozy", "thought-provoking"],
      description: "An elf mage and her former party members' journey has ended, but she is set to embark on a new quest to learn more about humans and understand the nature of connections.",
      imageUrl: "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=500&auto=format&fit=crop",
      studio: "Madhouse",
      episodes: 28,
      externalUrl: "https://myanimelist.net/anime/52991/Sousou_no_Frieren"
    }
  ],
  music: [
    {
      id: "mu1",
      title: "Blinding Lights",
      artist: "The Weeknd",
      year: 2020,
      rating: "4.9/5",
      genres: ["Synthwave", "Pop", "Electronic"],
      moods: ["energetic", "retro", "upbeat", "danceable"],
      description: "A chart-topping retro-futuristic synth-pop song inspired by 1980s music. Excellent for night driving or dancing.",
      imageUrl: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=500&auto=format&fit=crop",
      duration: "3:20",
      previewUrl: "https://open.spotify.com/track/0VjIjW4GlUZAMYd2vXscqK",
      externalUrl: "https://open.spotify.com/track/0VjIjW4GlUZAMYd2vXscqK"
    },
    {
      id: "mu2",
      title: "Weightless",
      artist: "Marconi Union",
      year: 2011,
      rating: "4.8/5",
      genres: ["Ambient", "Chillout", "Relaxation"],
      moods: ["relaxing", "cozy", "atmospheric", "calm"],
      description: "Scientifically designed to slow heart rate, lower blood pressure, and reduce cortisol levels. Ideal for stress relief, focus, or sleep.",
      imageUrl: "https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?q=80&w=500&auto=format&fit=crop",
      duration: "8:00",
      previewUrl: "https://open.spotify.com/track/65r94n7a7465asbdf4",
      externalUrl: "https://open.spotify.com/track/65r94n7a7465asbdf4"
    },
    {
      id: "mu3",
      title: "Starboy",
      artist: "The Weeknd ft. Daft Punk",
      year: 2016,
      rating: "4.8/5",
      genres: ["R&B", "Dance", "Pop"],
      moods: ["dark", "smooth", "cool", "intense"],
      description: "A moody, pulsating electropop and R&B track featuring Daft Punk's iconic production. Heavy basslines and slick vocals.",
      imageUrl: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?q=80&w=500&auto=format&fit=crop",
      duration: "3:50",
      previewUrl: "https://open.spotify.com/track/7MXV79riLg4VvA2lgg76wb",
      externalUrl: "https://open.spotify.com/track/7MXV79riLg4VvA2lgg76wb"
    },
    {
      id: "mu4",
      title: "Lo-Fi Beats for Studying",
      artist: "FunFusion Curated",
      year: 2024,
      rating: "4.7/5",
      genres: ["Lo-Fi", "Hip Hop", "Chill"],
      moods: ["cozy", "relaxing", "chill", "nostalgic"],
      description: "A continuous flow of soft, dusty drum loops, vinyl crackle, and soothing jazz piano chords. Perfect for study, work, or background vibe.",
      imageUrl: "https://images.unsplash.com/photo-1516280440614-37939bbacd6a?q=80&w=500&auto=format&fit=crop",
      duration: "Playlist",
      previewUrl: "https://open.spotify.com/playlist/37i9dQZF1DWWQRwui0ExPn",
      externalUrl: "https://open.spotify.com/playlist/37i9dQZF1DWWQRwui0ExPn"
    },
    {
      id: "mu5",
      title: "Spitfire",
      artist: "Porter Robinson",
      year: 2011,
      rating: "4.6/5",
      genres: ["EDM", "Complextro", "Electro House"],
      moods: ["action-packed", "intense", "energetic", "futuristic"],
      description: "A fast-paced complextro electro house track loaded with high-energy bass, slicing synth stabs, and glitchy beat drops.",
      imageUrl: "https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=500&auto=format&fit=crop",
      duration: "6:45",
      previewUrl: "https://open.spotify.com/track/1n39n93h92Hhsdflasdb",
      externalUrl: "https://open.spotify.com/album/43hS6asjdfb3f"
    }
  ],
  games: [
    {
      id: "g1",
      title: "The Legend of Zelda: Tears of the Kingdom",
      year: 2023,
      rating: "96%",
      genres: ["Adventure", "Action", "RPG"],
      moods: ["magical", "adventurous", "epic", "creative"],
      description: "Set in a vast world where players explore both sky islands and dark depths, using new crafting and construction abilities to solve puzzles and defeat monsters.",
      imageUrl: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=500&auto=format&fit=crop",
      platforms: ["Nintendo Switch"],
      developer: "Nintendo EPD",
      externalUrl: "https://rawg.io/games/the-legend-of-zelda-tears-of-the-kingdom"
    },
    {
      id: "g2",
      title: "Elden Ring",
      year: 2022,
      rating: "97%",
      genres: ["RPG", "Action", "Fantasy"],
      moods: ["dark", "challenging", "epic", "atmospheric"],
      description: "A dark fantasy action-RPG set in a massive open world created by Hidetaka Miyazaki and George R.R. Martin. Offers deep customization and intense, challenging combat.",
      imageUrl: "https://images.unsplash.com/photo-1612287230202-1bf1d85d1bdf?q=80&w=500&auto=format&fit=crop",
      platforms: ["PC", "PS5", "PS4", "Xbox Series X/S", "Xbox One"],
      developer: "FromSoftware",
      externalUrl: "https://rawg.io/games/elden-ring"
    },
    {
      id: "g3",
      title: "Hades",
      year: 2020,
      rating: "93%",
      genres: ["Action", "Roguelike", "Indie"],
      moods: ["action-packed", "intense", "clever", "stylish"],
      description: "Defy the god of the dead as you hack and slash out of the Underworld in this rogue-like dungeon crawler. Features a rich story and vibrant, fluid action.",
      imageUrl: "https://images.unsplash.com/photo-1553481187-be93c21490a9?q=80&w=500&auto=format&fit=crop",
      platforms: ["PC", "PS5", "PS4", "Xbox One", "Switch", "iOS"],
      developer: "Supergiant Games",
      externalUrl: "https://rawg.io/games/hades"
    },
    {
      id: "g4",
      title: "Stardew Valley",
      year: 2016,
      rating: "89%",
      genres: ["Simulation", "RPG", "Cozy"],
      moods: ["cozy", "relaxing", "warm", "heartwarming"],
      description: "You've inherited your grandfather's old farm plot in Stardew Valley. Armed with hand-me-down tools and a few coins, you set out to begin your new life.",
      imageUrl: "https://images.unsplash.com/photo-1551103782-8ab07afd45c1?q=80&w=500&auto=format&fit=crop",
      platforms: ["PC", "PS4", "Xbox One", "Switch", "iOS", "Android"],
      developer: "ConcernedApe",
      externalUrl: "https://rawg.io/games/stardew-valley"
    },
    {
      id: "g5",
      title: "Cyberpunk 2077",
      year: 2020,
      rating: "85%",
      genres: ["RPG", "Action", "Sci-Fi"],
      moods: ["gritty", "futuristic", "action-packed", "immersive"],
      description: "An open-world, action-adventure story set in Night City, a megalopolis obsessed with power, glamour and body modification. You play as V, a mercenary outlaw.",
      imageUrl: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=500&auto=format&fit=crop",
      platforms: ["PC", "PS5", "PS4", "Xbox Series X/S", "Xbox One"],
      developer: "CD Projekt RED",
      externalUrl: "https://rawg.io/games/cyberpunk-2077"
    },
    {
      id: "g6",
      title: "Portal 2",
      year: 2011,
      rating: "98%",
      genres: ["Puzzle", "Sci-Fi", "Comedy"],
      moods: ["mind-bending", "clever", "funny", "witty"],
      description: "A first-person puzzle-platformer that challenges players to open portals to navigate rooms, using physical momentum and witty, sarcastic robots.",
      imageUrl: "https://images.unsplash.com/photo-1496181130204-755241524eab?q=80&w=500&auto=format&fit=crop",
      platforms: ["PC", "Xbox 360", "PS3", "Nintendo Switch"],
      developer: "Valve",
      externalUrl: "https://rawg.io/games/portal-2"
    }
  ]
};

// Helper: Matches a query against fields
function matchesSearch(text, query) {
  if (!query) return true;
  const q = query.toLowerCase();
  return text.toLowerCase().includes(q);
}

// Search mock database helper
export function searchMockData(category, filters = {}) {
  const { query, genre, mood, platform, artist } = filters;
  let items = [];

  // Determine which collections to search
  if (category && mockDatabase[category]) {
    items = [...mockDatabase[category]];
  } else if (!category || category === "all") {
    // If all, merge all categories into one list
    Object.keys(mockDatabase).forEach(key => {
      items = items.concat(mockDatabase[key].map(item => ({ ...item, category: key })));
    });
  }

  return items.filter(item => {
    // 1. Text Query Filter
    if (query) {
      const q = query.toLowerCase();
      const matchTitle = matchesSearch(item.title, q);
      const matchDesc = matchesSearch(item.description || "", q);
      const matchArtist = item.artist ? matchesSearch(item.artist, q) : false;
      const matchStudio = item.studio ? matchesSearch(item.studio, q) : false;
      const matchCast = item.cast ? item.cast.some(c => matchesSearch(c, q)) : false;
      if (!matchTitle && !matchDesc && !matchArtist && !matchStudio && !matchCast) {
        return false;
      }
    }

    // 2. Genre Filter (Case insensitive match)
    if (genre) {
      const g = genre.toLowerCase();
      const hasGenre = item.genres.some(itemGenre => itemGenre.toLowerCase() === g || itemGenre.toLowerCase().includes(g));
      if (!hasGenre) return false;
    }

    // 3. Mood Filter
    if (mood) {
      const m = mood.toLowerCase();
      const hasMood = item.moods && item.moods.some(itemMood => itemMood.toLowerCase() === m || itemMood.toLowerCase().includes(m));
      if (!hasMood) return false;
    }

    // 4. Platform Filter (For games only)
    if (platform && item.platforms) {
      const p = platform.toLowerCase();
      const hasPlatform = item.platforms.some(plat => plat.toLowerCase() === p || plat.toLowerCase().includes(p));
      if (!hasPlatform) return false;
    }

    // 5. Artist Filter (For music only)
    if (artist && item.artist) {
      if (!matchesSearch(item.artist, artist)) return false;
    }

    return true;
  });
}

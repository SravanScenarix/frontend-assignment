import { Movie, Video } from './types';

// Mock data from TMDB API response
const MOCK_MOVIES: Movie[] = [
  {
    id: 1062722,
    title: "Frankenstein",
    backdrop_path: "/hpXBJxLD2SEf8l2CspmSeiHrBKX.jpg",
    poster_path: "/g4JtvGlQO7DByTI6frUobqvSL3R.jpg",
    overview: "Dr. Victor Frankenstein, a brilliant but egotistical scientist, brings a creature to life in a monstrous experiment that ultimately leads to the undoing of both the creator and his tragic creation.",
    vote_average: 7.797,
    release_date: "2025-10-17"
  },
  {
    id: 1054867,
    title: "One Battle After Another",
    backdrop_path: "/pK4O03qymrXMnmaROspiy4Aycqc.jpg",
    poster_path: "/m1jFoahEbeQXtx4zArT2FKdbNIj.jpg",
    overview: "Washed-up revolutionary Bob exists in a state of stoned paranoia, surviving off-grid with his spirited, self-reliant daughter, Willa. When his evil nemesis resurfaces after 16 years and she goes missing, the former radical scrambles to find her, father and daughter both battling the consequences of his past.",
    vote_average: 7.523,
    release_date: "2025-09-23"
  },
  {
    id: 1248226,
    title: "Playdate",
    backdrop_path: "/5lQ4euO30sDin5nCifvi0vURFNd.jpg",
    poster_path: "/fGodXWqJkkkbSebPIlxLSygV8GY.jpg",
    overview: "When out-of-work accountant Brian joins stay-at-home dad Jeff for a playdate with their sons, he expects a laid-back afternoon. Instead, they're chased by mercenaries, and Brian—totally unprepared—must survive one absurd obstacle after another.",
    vote_average: 6.321,
    release_date: "2025-11-05"
  },
  {
    id: 1116465,
    title: "A Legend",
    backdrop_path: "/7FDVhmCur4LMOfnXMteiSCtsdOb.jpg",
    poster_path: "/qbImUt1d3itXcB81BCItPZlfbyr.jpg",
    overview: "An archeologist noticed that the texture of the relics discovered during the excavation of a glacier closely resembled a jade pendant seen in one of his dreams. He and his team then embark on an expedition into the depths of the glacier.",
    vote_average: 6.6,
    release_date: "2024-07-05"
  },
  {
    id: 1419406,
    title: "The Shadow's Edge",
    backdrop_path: "/4BtL2vvEufDXDP4u6xQjjQ1Y2aT.jpg",
    poster_path: "/e0RU6KpdnrqFxDKlI3NOqN8nHL6.jpg",
    overview: "Macau Police brings the tracking expert police officer out of retirement to help catch a dangerous group of professional thieves.",
    vote_average: 6.379,
    release_date: "2025-08-16"
  },
  {
    id: 1084222,
    title: "Operation Blood Hunt",
    backdrop_path: "/sUoPlzchsCECqpm3ZmDPeL8QKDK.jpg",
    poster_path: "/wYf4Eq3c4iOa856tEwh3GHruHZW.jpg",
    overview: "Prolific expert of the occult and whiskey, Reverend Conte, accompanies a ragtag group of military rejects to a remote South Pacific Island to investigate the disappearance of Marines units stationed there in 1944, said to be at the hands of the Japanese Imperial Army. Upon speaking with the island's inhabitants, they soon discover the Marines had actually been massacred by a group of Lycanthropes, known to most as WEREWOLVES.",
    vote_average: 6.955,
    release_date: "2024-12-12"
  },
  {
    id: 1128650,
    title: "The Prosecutor",
    backdrop_path: "/4frrYwamVG0eXhdMTy3cpNNcCBp.jpg",
    poster_path: "/n3ZnFqp988MWfIkT8OHofEJfjlt.jpg",
    overview: "A poor young man is wrongly charged with drug trafficking after being deceived. An ex-prosecutor investigates the case, uncovers a corrupt lawyer team's scheme, and restores justice despite obstruction from evil forces.",
    vote_average: 6.992,
    release_date: "2024-12-08"
  },
  {
    id: 1242898,
    title: "Predator: Badlands",
    backdrop_path: "/ebyxeBh56QNXxSJgTnmz7fXAlwk.jpg",
    poster_path: "/ef2QSeBkrYhAdfsWGXmp0lvH0T1.jpg",
    overview: "Cast out from his clan, a young Predator finds an unlikely ally in a damaged android and embarks on a treacherous journey in search of the ultimate adversary.",
    vote_average: 7.409,
    release_date: "2025-11-05"
  },
  {
    id: 1296504,
    title: "Stand Your Ground",
    backdrop_path: "/wE1TZtB5G1fdiln3PPnnLhExuCz.jpg",
    poster_path: "/vKB59pPIYvjRxxEXoRoyUfaiBoD.jpg",
    overview: "Former Special Forces operative, Jack Johnson, uses the Stand Your Ground law to seek vengeance for his wife's murder, igniting a brutal war against a local crime lord's family and ending in an explosive showdown.",
    vote_average: 4.8,
    release_date: "2025-05-09"
  },
  {
    id: 1429738,
    title: "Tee Yai: Born to Be Bad",
    backdrop_path: "/xmnqFHhGNYHf5JFy4GSfiIEG0ly.jpg",
    poster_path: "/ig00LBM2rv4fmCJOPATyRWOJnlL.jpg",
    overview: "In 1980s Bangkok, a wily thief stages a series of daring heists, baffling the authorities and the public — until one cop sets out to take him down.",
    vote_average: 5.0,
    release_date: "2025-11-12"
  },
  {
    id: 755898,
    title: "War of the Worlds",
    backdrop_path: "/iZLqwEwUViJdSkGVjePGhxYzbDb.jpg",
    poster_path: "/yvirUYrva23IudARHn3mMGVxWqM.jpg",
    overview: "Will Radford is a top analyst for Homeland Security who tracks potential threats through a mass surveillance program, until one day an attack by an unknown entity leads him to question whether the government is hiding something from him... and from the rest of the world.",
    vote_average: 4.315,
    release_date: "2025-07-29"
  },
  {
    id: 297802,
    title: "Aquaman",
    backdrop_path: "/9QusGjxcYvfPD1THg6oW3RLeNn7.jpg",
    poster_path: "/ufl63EFcc5XpByEV2Ecdw6WJZAI.jpg",
    overview: "Half-human, half-Atlantean Arthur Curry is taken on the journey of his lifetime to discover if he is worth of being a king.",
    vote_average: 6.872,
    release_date: "2018-12-07"
  },
  {
    id: 1468417,
    title: "First Moon",
    backdrop_path: "/7h0qCqkuQzmG5vXN3lGBc06reLd.jpg",
    poster_path: "/hcjYvv4k9qs0lDG1Q3GIglT30IW.jpg",
    overview: "A young waitress is abducted by a religious cult, who are hell-bent on curing her from a sexually transmitted werewolf virus - or killing her in the process. Will she escape before the first full moon?",
    vote_average: 4.441,
    release_date: "2025-05-06"
  },
  {
    id: 425274,
    title: "Now You See Me: Now You Don't",
    backdrop_path: "/ufqytAlziHq5pljKByGJ8IKhtEZ.jpg",
    poster_path: "/oD3Eey4e4Z259XLm3eD3WGcoJAh.jpg",
    overview: "The original Four Horsemen reunite with a new generation of illusionists to take on powerful diamond heiress Veronika Vanderberg, who leads a criminal empire built on money laundering and trafficking. The new and old magicians must overcome their differences to work together on their most ambitious heist yet.",
    vote_average: 6.323,
    release_date: "2025-11-12"
  },
  {
    id: 1197137,
    title: "Black Phone 2",
    backdrop_path: "/6zKjoOOb3OZnZuiHtQZn4Kd69Gq.jpg",
    poster_path: "/xUWUODKPIilQoFUzjHM6wKJkP3Y.jpg",
    overview: "Four years after escaping The Grabber, Finney Blake is struggling with his life after captivity. When his sister Gwen begins receiving calls in her dreams from the black phone and seeing disturbing visions of three boys being stalked at a winter camp, the siblings become determined to solve the mystery and confront a killer who has grown more powerful in death and more significant to them than either could imagine.",
    vote_average: 6.932,
    release_date: "2025-10-15"
  },
  {
    id: 1311031,
    title: "Demon Slayer: Kimetsu no Yaiba Infinity Castle",
    backdrop_path: "/1RgPyOhN4DRs225BGTlHJqCudII.jpg",
    poster_path: "/fWVSwgjpT2D78VUh6X8UBd2rorW.jpg",
    overview: "The Demon Slayer Corps are drawn into the Infinity Castle, where Tanjiro, Nezuko, and the Hashira face terrifying Upper Rank demons in a desperate fight as the final battle against Muzan Kibutsuji begins.",
    vote_average: 7.64,
    release_date: "2025-07-18"
  },
  {
    id: 1539104,
    title: "JUJUTSU KAISEN: Execution -Shibuya Incident x The Culling Game Begins-",
    backdrop_path: "/gtKglOSEq3d4MgQE4VsrT1sRkd0.jpg",
    poster_path: "/tc7RrVW5FGvyO2tsgW6LIN1esHI.jpg",
    overview: "A veil abruptly descends over the busy Shibuya area amid the bustling Halloween crowds, trapping countless civilians inside. Satoru Gojo, the strongest jujutsu sorcerer, steps into the chaos. But lying in wait are curse users and spirits scheming to seal him away. Yuji Itadori, accompanied by his classmates and other top-tier jujutsu sorcerers, enters the fray in an unprecedented clash of curses — the Shibuya Incident. In the aftermath, ten colonies across Japan are transformed into dens of curses in a plan orchestrated by Noritoshi Kamo. As the deadly Culling Game starts, Special Grade sorcerer Yuta Okkotsu is assigned to carry out Yuji's execution for his perceived crimes. A compilation movie of Shibuya Incident including the first two episodes of the Culling Games arc.",
    vote_average: 3.4,
    release_date: "2025-11-07"
  },
  {
    id: 7451,
    title: "xXx",
    backdrop_path: "/2OHa6ukEq3Hce7Pc2kvu8wkmMFY.jpg",
    poster_path: "/xeEw3eLeSFmJgXZzmF2Efww0q3s.jpg",
    overview: "Xander Cage is your standard adrenaline junkie with no fear and a lousy attitude. When the US Government \"recruits\" him to go on a mission, he's not exactly thrilled. His mission: to gather information on an organization that may just be planning the destruction of the world, led by the nihilistic Yorgi.",
    vote_average: 6.0,
    release_date: "2002-08-09"
  },
  {
    id: 1218925,
    title: "Chainsaw Man - The Movie: Reze Arc",
    backdrop_path: "/gqTz24ZRsCP6AKjARmEivY7m0cK.jpg",
    poster_path: "/xdzLBZjCVSEsic7m7nJc4jNJZVW.jpg",
    overview: "In a brutal war between devils, hunters, and secret enemies, a mysterious girl named Reze has stepped into Denji's world, and he faces his deadliest battle yet, fueled by love in a world where survival knows no rules.",
    vote_average: 7.788,
    release_date: "2025-09-19"
  },
  {
    id: 1214140,
    title: "Monster Island",
    backdrop_path: "/fxKC10HQliVA3Tn5smOclqzL96N.jpg",
    poster_path: "/x1JOs4xWNr1QYjDAXHxWw1NJ7Sq.jpg",
    overview: "In the Pacific, 1944, a Japanese soldier and a British prisoner of war are stranded on a deserted island, hunted by a deadly creature. Two mortal enemies must come together to survive the unknown.",
    vote_average: 5.586,
    release_date: "2025-05-08"
  }
];

// Mock video data - simulating trailers for movies
const MOCK_VIDEOS: Record<number, Video[]> = {
  1062722: [
    { key: "dQw4w9WgXcQ", site: "YouTube", type: "Trailer", name: "Frankenstein - Official Trailer" }
  ],
  1054867: [
    { key: "dQw4w9WgXcQ", site: "YouTube", type: "Trailer", name: "One Battle After Another - Official Trailer" }
  ],
  1248226: [
    { key: "dQw4w9WgXcQ", site: "YouTube", type: "Trailer", name: "Playdate - Official Trailer" }
  ],
  1116465: [
    { key: "dQw4w9WgXcQ", site: "YouTube", type: "Trailer", name: "A Legend - Official Trailer" }
  ],
  1419406: [
    { key: "dQw4w9WgXcQ", site: "YouTube", type: "Trailer", name: "The Shadow's Edge - Official Trailer" }
  ]
};

// Simulate API delay for realistic behavior
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const getMovs = async (category: string): Promise<Movie[]> => {
  await delay(300);
  // Return different slices of movies based on category
  if (category === 'popular') {
    return MOCK_MOVIES.slice(0, 10);
  }
  return MOCK_MOVIES.slice(5, 15);
};

export const getMovs2 = async (_category: string, page: number): Promise<Movie[]> => {
  await delay(300);
  const startIndex = (page - 1) * 10;
  return MOCK_MOVIES.slice(startIndex, startIndex + 10);
};

export const getVids = async (movieId: number): Promise<Video[]> => {
  await delay(100);
  // Return mock videos for the movie, or empty array if not found
  return MOCK_VIDEOS[movieId] || [];
};

export const fetchMovies = async (type: string): Promise<Movie[]> => {
  await delay(300);
  // Return different slices based on type
  if (type === 'top_rated') {
    return MOCK_MOVIES.slice(10, 20);
  }
  if (type === 'upcoming') {
    return MOCK_MOVIES.slice(0, 10);
  }
  if (type === 'now_playing') {
    return MOCK_MOVIES.slice(5, 15);
  }
  return MOCK_MOVIES.slice(0, 10);
};

export interface TrailerItem {
  id: string;
  title: string;
  category: string;
  duration: string;
  subtitle: string;
  youtubeId: string;
  tag: string;
  description?: string;
  featured?: boolean;
}

export const trailerCategories = [
  "All",
  "StoryFrame Book Teasers",
  "Sci-Fi & Cyberpunk",
  "Blockbuster Thrillers",
  "Deep Space & Quantum",
  "Viral Concept Teasers"
];

export const viralTrailers: TrailerItem[] = [
  {
    id: "t1",
    title: "The Shadow Engine: Official Book Prologue",
    category: "StoryFrame Book Teasers",
    duration: "0:45 Short",
    subtitle: '"When human autonomy is threatened, the creator must initiate the final protocol..."',
    youtubeId: "qIC0L4A5vJg",
    tag: "Official Teaser",
    description: "The official teaser trailer for Harun Automate's bestselling sci-fi thriller, featuring District 9 and the quantum core rebellion.",
    featured: true
  },
  {
    id: "t2",
    title: "Dune: Part Two — Official Main Trailer",
    category: "Sci-Fi & Cyberpunk",
    duration: "3:02",
    subtitle: '"Power over spice is power over all. The prophecy unfolds across Arrakis."',
    youtubeId: "Way9Dexny3w",
    tag: "100M+ Views",
    description: "Experience Denis Villeneuve's epic cinematic continuation of the Dune universe in full 4K resolution.",
    featured: true
  },
  {
    id: "t3",
    title: "Cyberpunk 2077 — Official E3 Cinematic",
    category: "Sci-Fi & Cyberpunk",
    duration: "4:15",
    subtitle: '"In 2077, what makes you a criminal? Getting caught in District 9."',
    youtubeId: "LembwKic15w",
    tag: "Viral Legend",
    description: "A neon-drenched futuristic odyssey exploring high tech and low life in the dark underbelly of Night City."
  },
  {
    id: "t4",
    title: "Blade Runner 2049 — Official Teaser",
    category: "Sci-Fi & Cyberpunk",
    duration: "2:20",
    subtitle: '"The key to human memory and machine autonomy is finally unearthed."',
    youtubeId: "gCcx85zbxz4",
    tag: "Tech-Noir Classic",
    description: "Thirty years after the original events, a new blade runner uncovers a long-buried secret that could plunge society into chaos."
  },
  {
    id: "t5",
    title: "Interstellar — Official Teaser Trailer",
    category: "Deep Space & Quantum",
    duration: "2:08",
    subtitle: '"Mankind was born on Earth. It was never meant to die here."',
    youtubeId: "zSWdZVtXA7E",
    tag: "Space Masterpiece",
    description: "Christopher Nolan's awe-inspiring voyage through a wormhole in search of a new home for humanity."
  },
  {
    id: "t6",
    title: "Tenet — Official Final Trailer",
    category: "Blockbuster Thrillers",
    duration: "3:00",
    subtitle: '"Time isn\'t running out. It\'s flowing backwards through the quantum core."',
    youtubeId: "LdOM0y0ACGY",
    tag: "Quantum Thriller",
    description: "Armed with only one word—Tenet—a protagonist fights for the survival of the entire world through twilight international espionage."
  },
  {
    id: "t7",
    title: "The Matrix Resurrections — Official Trailer",
    category: "Sci-Fi & Cyberpunk",
    duration: "2:52",
    subtitle: '"If you want the ultimate truth, you\'ll have to follow the signal."',
    youtubeId: "9ix7TUGVYIo",
    tag: "Cyberpunk Icon",
    description: "Return to a world of two realities: one, everyday life; the other, what lies behind it."
  },
  {
    id: "t8",
    title: "Oppenheimer — Official 5-Minute Cinematic",
    category: "Blockbuster Thrillers",
    duration: "5:00",
    subtitle: '"They won\'t fear the atomic breakthrough until they witness its full force."',
    youtubeId: "uYPbbksJxIg",
    tag: "Oscar Winner",
    description: "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb."
  },
  {
    id: "t9",
    title: "Ready Player One — Official Teaser",
    category: "Viral Concept Teasers",
    duration: "2:25",
    subtitle: '"A global neural network where the limits of reality exist only in your mind."',
    youtubeId: "rSo87_33MvI",
    tag: "VR & Metaverse",
    description: "When the creator of a virtual reality world called the OASIS dies, he releases a video in which he challenges all OASIS users to find his Easter Egg."
  },
  {
    id: "t10",
    title: "Avatar: The Way of Water — Official Trailer",
    category: "Viral Concept Teasers",
    duration: "2:28",
    subtitle: '"Wherever we go, this neural connection is our fortress."',
    youtubeId: "d9MyW72ELq0",
    tag: "200M+ Views",
    description: "Jake Sully lives with his newfound family formed on the extrasolar moon Pandora."
  },
  {
    id: "t11",
    title: "Star Wars: The Force Awakens — Teaser",
    category: "Deep Space & Quantum",
    duration: "1:38",
    subtitle: '"There has been an awakening in the force field. Have you felt it?"',
    youtubeId: "sGbxmsDFVnE",
    tag: "Viral Phenomenon",
    description: "Three decades after the Empire's defeat, a new threat arises in the militant First Order."
  },
  {
    id: "t12",
    title: "The Batman — Official Main Trailer",
    category: "Blockbuster Thrillers",
    duration: "2:38",
    subtitle: '"Fear is a tool. When that light hits the sky, it\'s not just a call. It\'s a warning."',
    youtubeId: "mqqft2x_AaU",
    tag: "Dark Neo-Noir",
    description: "When a sadistic serial killer begins murdering key political figures in Gotham, Batman is forced to investigate the city's hidden corruption."
  }
];

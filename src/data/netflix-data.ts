// Netflix data - Partidos, continuación de visualización y avatares de amigos

export interface Party {
  name: string;
  subtitle: string;
  movieImage: string;
  members: string[];
}

export interface WatchItem {
  title: string;
  episode: string;
  image: string;
}

// Parties data
export const parties: Party[] = [
  {
    name: "Cadaver",
    subtitle: "Horror marathon!",
    movieImage: "https://occ-0-8407-2218.1.nflxso.net/dnm/api/v6/6AYY37jfdO6hpXcMjf9Yu5cnmO0/AAAABQ-C-pdY6ue173NtpDKoOgmJWUoIda4tSECuK0GRSb2_Ee0oSx4SKCIhRSn2M-5xTyjqi9jNGFGxPq5o5njqyULNGH3047F3nHg4.jpg?r=e76",
    members: ["https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop", "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop", "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop"]
  },
  {
    name: "Bladerunner 2049",
    subtitle: "Sci fi binge",
    movieImage: "https://images.wallpapersden.com/image/download/blade-runner-2049-movie_am5saGyUmZqaraWkpJRoaGdsrWdnZmk.jpg",
    members: ["https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop"]
  },
  {
    name: "Monsters Inc.",
    subtitle: "Don't make me grow up",
    movieImage: "https://wallpapers.com/images/hd/monsters-inc-doorway-scene-2d5gpvpu8ai6mcq8.jpg",
    members: ["https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&h=100&fit=crop", "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop", "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"]
  },
  {
    name: "Friends",
    subtitle: "We were on a break!",
    movieImage: "https://wallpapercave.com/wp/wp4112166.jpg",
    members: ["https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop", "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=100&h=100&fit=crop", "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop"]
  }
];

// Continue watching data
export const continueWatching: WatchItem[] = [
  {
    title: "Haunting of Hill House",
    episode: "10XP",
    image: "https://images.alphacoders.com/118/1189468.jpg"
  },
  {
    title: "Ratched",
    episode: "10XP",
    image: "https://wallpapers.com/images/hd/artsy-ratched-poster-4z5tqcr3e00wfrda.jpg"
  },
  {
    title: "El Camino",
    episode: "10XP",
    image: "https://images8.alphacoders.com/134/1344594.png"
  },
  {
    title: "Stranger Things",
    episode: "10XP",
    image: "https://c4.wallpaperflare.com/wallpaper/462/921/235/stranger-things-5k-wallpaper-preview.jpg"
  }
];

// Friends avatars data
export const friendsAvatars: string[] = [
  "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&h=80&fit=crop",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop",
  "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=80&h=80&fit=crop",
  "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&h=80&fit=crop",
  "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=80&h=80&fit=crop",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop"
];

// Featured content data
export const featuredContent = {
  title: "The Witcher",
  background: "https://images.wallpapersden.com/image/download/henry-cavill-the-witcher_a2xpaWWUmZqaraWkpJRrZWVmrWllZWY.jpg",
  matchPercentage: 95,
  seasons: 2
};
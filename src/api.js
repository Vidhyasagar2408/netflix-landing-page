const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = "https://www.omdbapi.com/";

export const CATEGORIES = [
  { title: "Trending Now", query: "money heist", type: "series" },
  { title: "Top Picks for You", query: "avengers", type: "movie" },
  { title: "Action Blockbusters", query: "fast", type: "movie" },
  { title: "Crime Series", query: "detective", type: "series" },
  { title: "Sci-Fi Adventures", query: "star", type: "movie" },
];

const buildUrl = ({ query, type, page = 1 }) => {
  const params = new URLSearchParams({
    apikey: API_KEY,
    s: query,
    page: String(page),
  });

  if (type) {
    params.set("type", type);
  }

  return `${BASE_URL}?${params.toString()}`;
};

export const fetchCategory = async (category) => {
  const response = await fetch(buildUrl(category));

  if (!response.ok) {
    throw new Error(`Network error (${response.status})`);
  }

  const data = await response.json();

  if (data.Response === "False") {
    throw new Error(data.Error || "Failed to fetch movies.");
  }

  return data.Search || [];
};

export const fetchAllCategories = async () => {
  const results = await Promise.all(
    CATEGORIES.map(async (category) => {
      const items = await fetchCategory(category);
      return { ...category, items };
    }),
  );

  return results;
};


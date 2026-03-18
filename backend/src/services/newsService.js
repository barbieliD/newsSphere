import axios from "axios";

export async function fetchNews(query) {
  const apiKey = process.env.NEWS_API_KEY;
  if (!apiKey) {
    throw new Error("Missing NEWS_API_KEY environment variable");
  }

  const response = await axios.get("https://newsapi.org/v2/everything", {
    params: {
      q: query,
      apiKey,
    },
  });

  return response.data;
}

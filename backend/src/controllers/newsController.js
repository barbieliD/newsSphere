import * as newsService from "../services/newsService.js";
import { NewsArticle } from "../models/newsArticle.js";

export async function getNews(req, res) {
  try {
    const query = req.query.q || "technology";
    const data = await newsService.fetchNews(query);

    const articles = (data.articles || []).map((item) => {
      return new NewsArticle({
        source: item.source,
        author: item.author,
        title: item.title,
        description: item.description,
        url: item.url,
        urlToImage: item.urlToImage,
        publishedAt: item.publishedAt,
        content: item.content,
      });
    });

    return res.json({
      success: true,
      count: articles.length,
      data: articles,
    });
  } catch (error) {
    console.error("newsController.getNews", error);
    return res.status(500).json({ error: "Failed to fetch news" });
  }
}

import { useState } from "react";
import axios from "axios";
import { NewsCard } from "./components/NewsCard";

function App() {
  const [query, setQuery] = useState("");
  const [news, setNews] = useState([]);
  const onChangeSearch = (e) => {
    setQuery(e.target.value);
  }

  console.log("Current news:", news); // Debugging line to check the current query state  

  const fetchNews = async () => {
    try {
      const response = await axios.get(`http://localhost:8000/api/news?q=${query}`);
      console.log("News API Response:", response); // Debugging line to check the API response
      setNews(response.data.data);
    } catch (error) {
      console.error("Error fetching news:", error);
    } finally {
      console.log("Fetch news completed");
    }
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>NewsSphere 📰</h1>

      <input
        type="text"
        placeholder="Search news..."
        value={query}
        onChange={(e) => onChangeSearch(e)}
      />

      <button onClick={fetchNews}>Search</button>

      {/* News Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {news.map((item, index) => (
          <NewsCard key={index} article={item} />
        ))}
      </div>
    </div>
  );
}

export default App;
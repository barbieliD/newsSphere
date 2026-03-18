export function NewsCard({ article }) {
  return (
    <div style={{
      border: "1px solid #ddd",
      borderRadius: "10px",
      padding: "15px",
      background: "#fff"
    }}>
      <img
        src={article.image}
        alt="news"
        style={{ width: "100%", borderRadius: "10px" }}
      />

      <h3>{article.title}</h3>

      <p>{article.description}</p>

      <a href={article.url} target="_blank">
        Read More →
      </a>
    </div>
  );
}

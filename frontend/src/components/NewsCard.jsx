import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
} from "@mui/material";

export function NewsCard({ article }) {
  console.log("Rendering NewsCard with article:", article); // Debugging line to check the article prop
  return (
    <Card sx={{ height: "100%", display: "flex", flexDirection: "column", backgroundColor: "#1f2937", color: "#f8fafc" }}>
      {article.urlToImage && (
        <CardMedia component="img" height="180" image={article.urlToImage} alt={article.title} />
      )}

      <CardContent sx={{ flex: 1 }}>
        <Typography variant="h6" component="h2" gutterBottom sx={{ color: "#f8fafc" }}>
          {article.title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {article.description}
        </Typography>
      </CardContent>

      <CardActions>
        <Button
          size="small"
          component="a"
          href={article.url}
          target="_blank"
          rel="noreferrer"
          sx={{ color: "#38bdf8" }}
        >
          Read More
        </Button>
      </CardActions>
    </Card>
  );
}

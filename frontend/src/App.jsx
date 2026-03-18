import { useState } from "react";
import axios from "axios";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { Container, Box, Typography, TextField, Button, Grid, Paper } from "@mui/material";
import { NewsCard } from "./components/NewsCard";

const darkTheme = createTheme({
  palette: {
    mode: "dark",
    background: {
      default: "#0f172a",
      paper: "#111827",
    },
    primary: {
      main: "#0284c7",
    },
    text: {
      primary: "#f8fafc",
      secondary: "#94a3b8",
    },
  },
});

function App() {
  const [query, setQuery] = useState("");
  const [news, setNews] = useState([]);

  const fetchNews = async () => {
    try {
      const response = await axios.get(`http://localhost:8000/api/news?q=${query}`);
      setNews(response.data.data || []);
    } catch (error) {
      console.error("Error fetching news:", error);
    }
  };

  return (
    <ThemeProvider theme={darkTheme}>
      <Paper
        sx={{
          minHeight: "100vh",
          backgroundColor: "background.default",
          color: "text.primary",
          p: 0,
          m: 0,
        }}
      >
        <Container maxWidth="lg" sx={{ py: 4 }}>
          <Typography variant="h3" component="h1" gutterBottom sx={{ color: "text.primary" }}>
            NewsSphere 📰
          </Typography>

          <Box sx={{ display: "flex", gap: 2, mb: 4, flexWrap: "wrap" }}>
            <TextField
              variant="filled"
              label="Search news"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              sx={{ flex: 1, minWidth: 240, backgroundColor: "background.paper" }}
              InputLabelProps={{ style: { color: "#cbd5e1" } }}
              InputProps={{ style: { color: "#f8fafc" } }}
            />

            <Button variant="contained" color="primary" onClick={fetchNews} sx={{ minWidth: 120 }}>
              Search
            </Button>
          </Box>

          <Grid container spacing={3}>
            {news.length === 0 && (
              <Grid item xs={12}>
                <Typography variant="body1" color="text.secondary">
                  Enter a query and press Search to see news results.
                </Typography>
              </Grid>
            )}

            {news.map((item, index) => (
              <Grid item key={index} xs={12} sm={6} md={4}>
                <NewsCard article={item} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Paper>
    </ThemeProvider>
  );
}

export default App;

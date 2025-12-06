import express from "express";
import path from "path";
import moodRoutes from "./src/routes/mood.js";
import uploadRoutes from "./src/routes/upload.js";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// serve /public
app.use(express.static("public"));

// PAGE ROUTES
app.get("/", (req, res) => {
  res.sendFile(path.join(process.cwd(), "public/home.html"));
});

app.get("/form", (req, res) => {
  res.sendFile(path.join(process.cwd(), "public/form.html"));
});

app.get("/history", (req, res) => {
  res.sendFile(path.join(process.cwd(), "public/history.html"));
});

app.get("/edit/:id", (req, res) => {
  res.sendFile(path.join(process.cwd(), "public/edit.html"));
});

// API routes
app.use("/api/moods", moodRoutes);
app.use("/api/upload", uploadRoutes);

app.listen(PORT, () =>
  console.log(`Server running at http://localhost:${PORT}`)
);

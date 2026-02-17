const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Scrapper Kima is running", status: "ok" });
});

app.listen(PORT, () => {
  console.log(`Scrapper Kima server running at http://localhost:${PORT}`);
});

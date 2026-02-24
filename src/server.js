const express = require("express");
const fs = require("fs");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

// path of your JSON file
const jsonPath = "./public/therapeutics.json";

// GET all data
app.get("/data", (req, res) => {
  const jsonData = JSON.parse(fs.readFileSync(jsonPath));
  res.json(jsonData);
});

// POST new data (write to JSON file)
app.post("/add", (req, res) => {
  const newItem = req.body;

  const jsonData = JSON.parse(fs.readFileSync(jsonPath));

  jsonData.push(newItem);

  fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2));

  res.json({ message: "Data added successfully!", data: jsonData });
});

// start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});

const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

const filePath = path.join(__dirname, "data.csv");

// create file once
if (!fs.existsSync(filePath)) {
  fs.writeFileSync(filePath, "Name,Email\n");
}

app.post("/submit", (req, res) => {
  const { name, email } = req.body;

  const stream = fs.createWriteStream(filePath, { flags: "a" });

  stream.write(`${name},${email}\n`);
  stream.end();

  console.log("Saved:", name, email);
  res.json({ success: true });
});

app.listen(5000, () => {
  console.log("Server running on 5000");
});

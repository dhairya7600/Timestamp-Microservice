const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

// Home route
app.get("/api", (req, res) => {
  res.send("Timestamp Microservice is running 🚀");
});

// API route
app.get("/api/:date", (req, res) => {
  let date = req.params.date;

  if (!date) {
    // current date
    const now = new Date();
    return res.json({
      unix: now.getTime(),
      utc: now.toUTCString()
    });
  }

  // check if unix timestamp
  if (!isNaN(date)) {
    date = new Date(parseInt(date));
  } else {
    date = new Date(date);
  }

  // invalid date
  if (date.toString() === "Invalid Date") {
    return res.json({ error: "Invalid Date" });
  }

  res.json({
    unix: date.getTime(),
    utc: date.toUTCString()
  });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());

const PORT = 3000;

/*
=====================
1️⃣ SEARCH ENDPOINT
GET /search?query=songname
=====================
*/

app.get("/search", async (req, res) => {
  try {
    const { query } = req.query;

    if (!query) {
      return res.status(400).json({ error: "Query is required" });
    }

    const response = await axios.post(
      "https://media.dlsrv.online/search/data",
      { query },
      {
        headers: {
          accept: "application/json",
          "content-type": "application/json",
          origin: "https://v4.mp3paw.link",
          referer: "https://v4.mp3paw.link/",
          "user-agent":
            "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 Chrome/127.0.0.0 Mobile Safari/537.36",
        },
      }
    );

    res.json(response.data);
  } catch (err) {
    res.status(500).json({
      error: "Search failed",
      message: err.message,
    });
  }
});

/*
=====================
2️⃣ DOWNLOAD ENDPOINT
GET /download?videoId=xxxx&quality=720
=====================
*/

app.get("/download", async (req, res) => {
  try {
    const { videoId, quality } = req.query;

    if (!videoId) {
      return res.status(400).json({ error: "videoId is required" });
    }

    const response = await axios.post(
      "https://embed.dlsrv.online/api/download/mp4",
      {
        videoId,
        format: "mp4",
        quality: quality || "720",
      },
      {
        headers: {
          accept: "*/*",
          "content-type": "application/json",
          origin: "https://embed.dlsrv.online",
          referer: `https://embed.dlsrv.online/v1/video?videoId=${videoId}`,
          "user-agent":
            "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 Chrome/127.0.0.0 Mobile Safari/537.36",
        },
      }
    );

    res.json(response.data);
  } catch (err) {
    res.status(500).json({
      error: "Download failed",
      message: err.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

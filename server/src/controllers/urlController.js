import Url from "../models/url.js";
import { nanoid } from "nanoid";

export const shortenUrl = async (req, res) => {
  const { originalUrl } = req.body;
  try {
    const shortId = nanoid(8);
    const shortUrl = `${req.protocol}://${req.get("host")}/${shortId}`;

    const newUrl = new Url({ originalUrl, shortId, shortUrl });
    await newUrl.save();

    res.status(201).json({ shortUrl });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getAllUrls = async (req, res) => {
  try {
    const urls = await Url.find().sort({ createdAt: -1 });
    res.status(200).json(urls);
  } catch (error) {
    console.error("Error fetching URLs:", error);
    res.status(500).json({ message: "Error fetching URLs" });
  }
};



export const redirectUrl = async (req, res) => {
  const { shortId } = req.params;
  try {
    const url = await Url.findOne({ shortId });
    if (url) {
      return res.redirect(url.originalUrl);
    } else {
      return res.status(404).json({ message: "URL not found" });
    }
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

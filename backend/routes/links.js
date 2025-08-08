import express from "express";
import fetch from "node-fetch";
import Link from "../models/Link.js";
import auth from "../middleware/auth.js";
import { URL } from "url";

const router = express.Router();

async function fetchTitle(url){
  try {
    const res = await fetch(url, { method: "GET", redirect: "follow" , timeout: 8000});
    const text = await res.text();
    const m = text.match(/<title[^>]*>([^<]+)<\/title>/i);
    if (m) return m[1].trim();
  } catch (e) {
    console.warn("title fetch failed", e.message);
  }
  return "";
}

async function jinaSummary(url){
  try {
    const target = encodeURIComponent(url);
    const res = await fetch(`https://r.jina.ai/http://${target}`);
    if (!res.ok) return "";
    const summary = await res.text();
    return summary.slice(0,1000);
  } catch (e) {
    console.warn("summary fail", e.message);
    return "";
  }
}

router.post("/", auth, async (req,res)=>{
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: "Missing url" });
  try {
    // validate url
    const parsed = new URL(url);
    const title = await fetchTitle(url);
    const summary = await jinaSummary(url);
    const link = await Link.create({ user: req.user.id, url: parsed.href, title, summary });
    res.json(link);
  } catch (e) {
    res.status(400).json({ error: "Invalid url or fetch failed" });
  }
});

router.get("/", auth, async (req,res)=>{
  const links = await Link.find({ user: req.user.id }).sort({ createdAt: -1 });
  res.json(links);
});

router.delete("/:id", auth, async (req,res)=>{
  await Link.deleteOne({ _id: req.params.id, user: req.user.id });
  res.json({ ok: true });
});

export default router;

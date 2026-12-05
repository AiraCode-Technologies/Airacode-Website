#!/usr/bin/env node

/**
 * Submits all canonical URLs (including dynamic /products/* and /blogs/* from sitemap.xml/data)
 * to IndexNow for instant Bing & Microsoft Copilot Grounding indexing.
 * Usage: node scripts/submit-indexnow.mjs
 */

import fs from "node:fs";
import path from "node:path";

const HOST = "www.airacode.online";
const BASE_URL = `https://${HOST}`;
const KEY = "00e1aa30dcd91474f844230bcf7a29c2";
const KEY_LOCATION = `${BASE_URL}/${KEY}.txt`;

function extractSlugs(filePath) {
  const src = fs.readFileSync(path.resolve(filePath), "utf8");
  return [...src.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
}

async function submit() {
  const productSlugs = extractSlugs("src/data/products.ts");
  const blogSlugs = extractSlugs("src/data/blogs.ts");

  const urlList = [
    `${BASE_URL}/`,
    `${BASE_URL}/services`,
    `${BASE_URL}/solutions`,
    `${BASE_URL}/products`,
    ...productSlugs.map((slug) => `${BASE_URL}/products/${slug}`),
    `${BASE_URL}/blogs`,
    ...blogSlugs.map((slug) => `${BASE_URL}/blogs/${slug}`),
    `${BASE_URL}/about`,
    `${BASE_URL}/contact`,
    `${BASE_URL}/privacy`,
    `${BASE_URL}/terms`,
    `${BASE_URL}/llms.txt`,
    `${BASE_URL}/llms-full.txt`,
  ];

  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  console.log(`Submitting ${urlList.length} URLs to IndexNow (${HOST})...`);
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });

  const text = await res.text();
  console.log(`IndexNow response: ${res.status} ${res.statusText}`);
  if (text) console.log(text);
  if (!res.ok) process.exitCode = 1;
}

submit().catch((err) => {
  console.error("IndexNow submission failed:", err);
  process.exitCode = 1;
});

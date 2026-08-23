#!/usr/bin/env node
/**
 * Refresh the Elvixaa catalog from the official store (elvixaa.com).
 * Also attempts Myntra's brand search and merges any extra listings.
 *
 * Usage: npm run sync:catalog
 */
import { writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const UA = { "User-Agent": "ElvixaaStoreCatalogSync/1.0" };
const OUT = join(dirname(fileURLToPath(import.meta.url)), "../src/data/products.json");

async function getJson(url) {
  const res = await fetch(url, { headers: UA });
  if (!res.ok) throw new Error(`${url} -> ${res.status}`);
  return res.json();
}

async function getText(url) {
  const res = await fetch(url, { headers: { ...UA, Accept: "text/html" } });
  return { ok: res.ok, status: res.status, text: await res.text() };
}

function cleanHtml(s) {
  if (!s) return "";
  return s
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function inferCategory(product, collections) {
  const tags = (product.tags || []).map((t) => String(t).toLowerCase());
  const title = product.title.toLowerCase();
  if (collections.includes("bangles") || title.includes("bangle") || tags.includes("bangles")) {
    return "Bangles";
  }
  if (
    collections.includes("korean-earrings-collection") ||
    title.includes("korean") ||
    tags.includes("korean earrings")
  ) {
    return "Korean Earrings";
  }
  if (
    collections.includes("premium-fashion-earrings") ||
    tags.some((t) => ["earrings", "ethnic earring", "modern earring", "temple earring"].includes(t))
  ) {
    if (!title.includes("necklace")) return "Earrings";
  }
  if (collections.includes("premium-fashion-necklaces") || title.includes("necklace") || title.includes("choker")) {
    return "Necklaces";
  }
  if (title.includes("ring")) return "Rings";
  if (collections.includes("premium-fashion-bridal-jewels")) return "Bridal";
  return "Jewellery";
}

async function fetchOfficialCatalog() {
  const products = [];
  for (let page = 1; page < 20; page += 1) {
    const data = await getJson(`https://elvixaa.com/products.json?limit=250&page=${page}`);
    const batch = data.products || [];
    products.push(...batch);
    if (batch.length < 250) break;
  }

  const handles = [
    "bangles",
    "premium-fashion-bridal-jewels",
    "premium-fashion-earrings",
    "korean-earrings-collection",
    "premium-fashion-necklaces",
    "premium-fashion-rings",
    "frontpage",
  ];
  const membership = new Map();
  for (const handle of handles) {
    for (let page = 1; page < 10; page += 1) {
      const data = await getJson(
        `https://elvixaa.com/collections/${handle}/products.json?limit=250&page=${page}`,
      );
      const batch = data.products || [];
      for (const product of batch) {
        const list = membership.get(product.id) || [];
        list.push(handle);
        membership.set(product.id, list);
      }
      if (batch.length < 250) break;
    }
  }

  return products.map((product) => {
    const variants = (product.variants || []).map((variant) => ({
      id: variant.id,
      title: variant.title || "Default",
      sku: variant.sku || "",
      price: Number(variant.price || 0),
      compareAt: variant.compare_at_price ? Number(variant.compare_at_price) : null,
      available: Boolean(variant.available),
    }));
    const price = variants[0]?.price ?? 0;
    const compare = variants[0]?.compareAt ?? null;
    const discount = compare && compare > price ? Math.round((1 - price / compare) * 100) : 0;
    const collections = membership.get(product.id) || [];
    const images = (product.images || []).map((image) => image.src);
    const tags = (product.tags || []).filter((tag) => tag !== "woo_import_4");
    return {
      id: String(product.id),
      slug: product.handle,
      name: product.title,
      brand: product.vendor || "Elvixaa",
      category: inferCategory(product, collections),
      collections,
      description: cleanHtml(product.body_html || ""),
      tags,
      images,
      image: images[0] || "",
      price,
      mrp: compare || price,
      discount,
      sku: variants[0]?.sku || "",
      inStock: variants.some((variant) => variant.available),
      variants,
      publishedAt: product.published_at,
      source: "elvixaa.com",
      sourceUrl: `https://elvixaa.com/products/${product.handle}`,
      myntraSearchUrl: "https://www.myntra.com/elvixaa?rawQuery=elvixaa",
    };
  });
}

async function fetchMyntraListings() {
  const urls = [
    "https://www.myntra.com/gateway/v2/search/elvixaa?rows=100&o=0",
    "https://www.myntra.com/elvixaa?rawQuery=elvixaa",
  ];
  for (const url of urls) {
    try {
      const { ok, status, text } = await getText(url);
      if (!ok) {
        console.warn(`Myntra ${url} -> ${status}`);
        continue;
      }
      if (text.includes("Site Maintenance") || text.length < 2000) {
        console.warn("Myntra blocked or in maintenance from this environment.");
        continue;
      }
      const match = text.match(/window\.__myx\s*=\s*(\{[\s\S]*?\});/);
      if (!match) continue;
      const payload = JSON.parse(match[1]);
      const items = payload?.searchData?.results?.products || [];
      return items
        .filter((item) => String(item.brand || "").toLowerCase() === "elvixaa")
        .map((item) => ({
          id: `myntra-${item.productId}`,
          slug: `myntra-${item.productId}`,
          name: item.productName || item.additionalInfo,
          brand: "Elvixaa",
          category: item.category || "Jewellery",
          collections: ["myntra"],
          description: item.additionalInfo || "",
          tags: ["Myntra"],
          images: (item.searchImage ? [item.searchImage] : []).concat(item.images || []),
          image: item.searchImage || "",
          price: Number(item.price || 0),
          mrp: Number(item.mrp || item.price || 0),
          discount: Number(item.discount || 0),
          sku: String(item.productId),
          inStock: true,
          variants: [],
          publishedAt: null,
          source: "myntra.com",
          sourceUrl: `https://www.myntra.com/${item.landingPageUrl || ""}`,
          myntraSearchUrl: "https://www.myntra.com/elvixaa?rawQuery=elvixaa",
        }));
    } catch (error) {
      console.warn("Myntra fetch failed:", error.message);
    }
  }
  return [];
}

const official = await fetchOfficialCatalog();
official.sort((a, b) => String(b.publishedAt || "").localeCompare(String(a.publishedAt || "")));
const myntra = await fetchMyntraListings();
const seen = new Set(official.map((item) => item.name.toLowerCase()));
const extras = myntra.filter((item) => !seen.has(item.name.toLowerCase()));
const catalog = [...official, ...extras];

await writeFile(OUT, `${JSON.stringify(catalog, null, 2)}\n`);
console.log(`Wrote ${catalog.length} products (${official.length} official, ${extras.length} extra from Myntra) to ${OUT}`);

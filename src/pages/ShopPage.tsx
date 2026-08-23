import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { ProductCard } from "../components/ProductCard";
import { CATEGORIES, useStore } from "../lib/store";
import { plural } from "../lib/format";

export function ShopPage() {
  const { products } = useStore();
  const [params, setParams] = useSearchParams();
  const category = params.get("category") || "All";
  const query = params.get("q") || "";
  const stock = params.get("stock") || "all";
  const tag = params.get("tag") || "";
  const sort = params.get("sort") || "featured";

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const next = products.filter((product) => {
      if (category !== "All" && product.category !== category) return false;
      if (stock === "ready" && !product.inStock) return false;
      if (tag && !product.tags.includes(tag)) return false;
      if (!q) return true;
      const haystack = `${product.name} ${product.category} ${product.sku} ${product.tags.join(" ")}`.toLowerCase();
      return haystack.includes(q);
    });

    next.sort((a, b) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "discount") return b.discount - a.discount;
      return String(b.publishedAt || "").localeCompare(String(a.publishedAt || ""));
    });
    return next;
  }, [products, category, query, stock, tag, sort]);

  function update(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (!value || value === "All" || (key === "stock" && value === "all") || (key === "sort" && value === "featured")) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setParams(next);
  }

  return (
    <section className="section shop">
      <div className="section-head">
        <div>
          <p className="eyebrow">Boutique</p>
          <h1>All Elvixaa jewels</h1>
          <p className="lede">{plural(filtered.length, "piece")} from the house collection.</p>
        </div>
      </div>
      <div className="filters">
        <select value={category} onChange={(event) => update("category", event.target.value)} aria-label="Category">
          {CATEGORIES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <select value={sort} onChange={(event) => update("sort", event.target.value)} aria-label="Sort">
          <option value="featured">Newest</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
          <option value="discount">Highest discount</option>
        </select>
        <select value={stock} onChange={(event) => update("stock", event.target.value)} aria-label="Availability">
          <option value="all">All availability</option>
          <option value="ready">Ready to ship</option>
        </select>
        <input
          value={query}
          onChange={(event) => update("q", event.target.value)}
          placeholder="Filter by name or SKU"
          aria-label="Filter products"
        />
      </div>
      {filtered.length === 0 ? (
        <p className="empty">No jewels match those filters.</p>
      ) : (
        <div className="product-grid">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}

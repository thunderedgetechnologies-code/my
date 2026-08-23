import { Link } from "react-router-dom";
import { ProductCard } from "../components/ProductCard";
import { useStore } from "../lib/store";

const LOOKS = [
  { category: "Necklaces", title: "Necklace sets", copy: "Temple, antique and modern sets for festive dressing." },
  { category: "Earrings", title: "Earrings", copy: "Statement drops, studs and temple jhumkas." },
  { category: "Korean Earrings", title: "Korean edits", copy: "Lightweight everyday earrings with a modern cut." },
  { category: "Bangles", title: "Bangles", copy: "Floral, ruby and crystal stacks for bridal wear." },
];

export function HomePage() {
  const { products } = useStore();
  const featured = products.filter((product) => product.inStock).slice(0, 8);
  const bridal = products.filter((product) => product.tags.includes("Bridal")).slice(0, 4);

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Premium fashion jewels</p>
          <h1>Wear the light of a thousand celebrations.</h1>
          <p>
            Elvixaa is a jewellery house by Thunder Edge Technologies. This storefront brings every
            Elvixaa piece together — the same collection shoppers search for on Myntra.
          </p>
          <div className="hero-actions">
            <Link to="/shop" className="btn">
              Shop the collection
            </Link>
            <Link to="/about" className="btn ghost-btn">
              The house story
            </Link>
          </div>
        </div>
        <div className="hero-mosaic">
          {products.slice(0, 4).map((product) => (
            <Link key={product.id} to={`/product/${product.slug}`}>
              <img src={product.image} alt={product.name} />
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <p className="eyebrow">Collections</p>
          <h2>Choose a mood</h2>
        </div>
        <div className="look-grid">
          {LOOKS.map((look) => (
            <Link key={look.category} to={`/shop?category=${encodeURIComponent(look.category)}`} className="look">
              <h3>{look.title}</h3>
              <p>{look.copy}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="eyebrow">In stock now</p>
            <h2>Jewels ready to ship</h2>
          </div>
          <Link to="/shop?stock=ready" className="text-link">
            View all
          </Link>
        </div>
        <div className="product-grid">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="story-band">
        <div>
          <p className="eyebrow">Also on Myntra</p>
          <h2>Search Elvixaa on Myntra for marketplace listings.</h2>
          <p>
            Every piece in this boutique is an Elvixaa design. Selected necklace sets and bangles
            also appear on Myntra under the brand name Elvixaa.
          </p>
          <a className="btn" href="https://www.myntra.com/elvixaa?rawQuery=elvixaa" target="_blank" rel="noreferrer">
            Open Myntra brand page
          </a>
        </div>
      </section>

      {bridal.length > 0 && (
        <section className="section">
          <div className="section-head">
            <div>
              <p className="eyebrow">Bridal</p>
              <h2>For the wedding season</h2>
            </div>
            <Link to="/shop?tag=Bridal" className="text-link">
              Shop bridal
            </Link>
          </div>
          <div className="product-grid">
            {bridal.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

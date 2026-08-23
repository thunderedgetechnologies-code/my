import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ProductCard } from "../components/ProductCard";
import { inr } from "../lib/format";
import { useProduct, useStore } from "../lib/store";

export function ProductPage() {
  const { slug } = useParams();
  const product = useProduct(slug);
  const { addToCart, toggleWishlist, wishlist, products } = useStore();
  const [active, setActive] = useState(0);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <section className="section">
        <p>This jewel could not be found.</p>
        <Link to="/shop">Back to shop</Link>
      </section>
    );
  }

  const selected = product;
  const related = products
    .filter((item) => item.category === selected.category && item.id !== selected.id)
    .slice(0, 4);
  const loved = wishlist.includes(selected.id);
  const image = selected.images[active] || selected.image;

  function onAdd() {
    addToCart(selected.id);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  }

  return (
    <>
      <section className="product-page">
        <div className="gallery">
          <img src={image} alt={product.name} />
          {product.images.length > 1 && (
            <div className="thumbs">
              {product.images.map((src, index) => (
                <button
                  key={src}
                  type="button"
                  className={index === active ? "on" : ""}
                  onClick={() => setActive(index)}
                >
                  <img src={src} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="buy-box">
          <p className="eyebrow">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="price xl">
            <strong>{inr(product.price)}</strong>
            {product.mrp > product.price && (
              <>
                <s>{inr(product.mrp)}</s>
                <span className="save">Save {product.discount}%</span>
              </>
            )}
          </p>
          <p className="sku">SKU {product.sku || "—"} · {product.inStock ? "Ready to ship" : "Made to order"}</p>
          {product.description && <p className="desc">{product.description}</p>}
          {product.tags.length > 0 && (
            <div className="tags">
              {product.tags.map((tag) => (
                <Link key={tag} to={`/shop?tag=${encodeURIComponent(tag)}`}>
                  {tag}
                </Link>
              ))}
            </div>
          )}
          <div className="buy-actions">
            <button type="button" className="btn" onClick={onAdd}>
              {added ? "Added to bag" : "Add to bag"}
            </button>
            <button type="button" className="btn ghost-btn" onClick={() => toggleWishlist(product.id)}>
              {loved ? "Saved" : "Save"}
            </button>
          </div>
          <p className="source">
            Brand listing also searchable on{" "}
            <a href={product.myntraSearchUrl} target="_blank" rel="noreferrer">
              Myntra
            </a>
            {product.sourceUrl && (
              <>
                {" "}
                ·{" "}
                <a href={product.sourceUrl} target="_blank" rel="noreferrer">
                  View original
                </a>
              </>
            )}
          </p>
        </div>
      </section>
      {related.length > 0 && (
        <section className="section">
          <div className="section-head">
            <h2>You may also like</h2>
          </div>
          <div className="product-grid">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

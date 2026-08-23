import { Link } from "react-router-dom";
import { inr } from "../lib/format";
import { useStore } from "../lib/store";
import type { Product } from "../types";

export function ProductCard({ product }: { product: Product }) {
  const { wishlist, toggleWishlist, addToCart } = useStore();
  const loved = wishlist.includes(product.id);

  return (
    <article className="product-card">
      <Link to={`/product/${product.slug}`} className="card-media">
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.discount > 0 && <span className="badge">-{product.discount}%</span>}
        {!product.inStock && <span className="badge sold">Made to order</span>}
      </Link>
      <button
        type="button"
        className={`heart ${loved ? "on" : ""}`}
        onClick={() => toggleWishlist(product.id)}
        aria-label={loved ? "Remove from wishlist" : "Add to wishlist"}
      >
        {loved ? "♥" : "♡"}
      </button>
      <div className="card-body">
        <p className="card-cat">{product.category}</p>
        <h3>
          <Link to={`/product/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className="price">
          <strong>{inr(product.price)}</strong>
          {product.mrp > product.price && <s>{inr(product.mrp)}</s>}
        </p>
        <button type="button" className="ghost" onClick={() => addToCart(product.id)}>
          Add to bag
        </button>
      </div>
    </article>
  );
}

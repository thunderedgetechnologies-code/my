import { Link } from "react-router-dom";
import { ProductCard } from "../components/ProductCard";
import { getProduct, useStore } from "../lib/store";

export function WishlistPage() {
  const { wishlist } = useStore();
  const products = wishlist.map(getProduct).filter((product) => Boolean(product));

  return (
    <section className="section">
      <div className="section-head">
        <div>
          <p className="eyebrow">Wishlist</p>
          <h1>Saved jewels</h1>
        </div>
      </div>
      {products.length === 0 ? (
        <>
          <p className="lede">You have not saved any pieces yet.</p>
          <Link to="/shop" className="btn">
            Discover the collection
          </Link>
        </>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product!.id} product={product!} />
          ))}
        </div>
      )}
    </section>
  );
}

import { Link } from "react-router-dom";
import { getProduct, useStore } from "../lib/store";
import { inr } from "../lib/format";

export function CartPage() {
  const { cart, setQuantity, removeFromCart, cartTotal } = useStore();

  if (cart.length === 0) {
    return (
      <section className="section">
        <p className="eyebrow">Bag</p>
        <h1>Your bag is empty</h1>
        <p className="lede">Add a necklace set, earrings or bangles to begin.</p>
        <Link to="/shop" className="btn">
          Browse jewels
        </Link>
      </section>
    );
  }

  return (
    <section className="section cart-page">
      <div className="section-head">
        <div>
          <p className="eyebrow">Bag</p>
          <h1>Your selection</h1>
        </div>
      </div>
      <div className="cart-layout">
        <ul className="cart-list">
          {cart.map((item) => {
            const product = getProduct(item.productId);
            if (!product) return null;
            const variant = product.variants.find((entry) => entry.id === item.variantId);
            const price = variant?.price || product.price;
            return (
              <li key={`${item.productId}-${item.variantId ?? "default"}`}>
                <img src={product.image} alt="" />
                <div>
                  <Link to={`/product/${product.slug}`}>{product.name}</Link>
                  {variant && variant.title !== "Default Title" && <p className="sku">{variant.title}</p>}
                  <p>{inr(price)}</p>
                  <div className="qty">
                    <button type="button" onClick={() => setQuantity(item.productId, item.quantity - 1, item.variantId)}>
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button type="button" onClick={() => setQuantity(item.productId, item.quantity + 1, item.variantId)}>
                      +
                    </button>
                  </div>
                </div>
                <div className="line">
                  <strong>{inr(price * item.quantity)}</strong>
                  <button type="button" className="text-link" onClick={() => removeFromCart(item.productId, item.variantId)}>
                    Remove
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
        <aside className="summary">
          <h2>Order summary</h2>
          <p>
            <span>Subtotal</span>
            <strong>{inr(cartTotal)}</strong>
          </p>
          <p>
            <span>Shipping</span>
            <strong>{cartTotal >= 999 ? "Complimentary" : inr(79)}</strong>
          </p>
          <p className="total">
            <span>Total</span>
            <strong>{inr(cartTotal + (cartTotal >= 999 ? 0 : 79))}</strong>
          </p>
          <Link to="/checkout" className="btn">
            Checkout
          </Link>
        </aside>
      </div>
    </section>
  );
}

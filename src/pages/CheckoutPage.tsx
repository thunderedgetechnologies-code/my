import { useMemo, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { getProduct, useStore } from "../lib/store";
import { inr } from "../lib/format";

export function CheckoutPage() {
  const { cart, cartTotal, clearCart } = useStore();
  const [placed, setPlaced] = useState<string | null>(null);
  const shipping = cartTotal >= 999 ? 0 : 79;
  const total = cartTotal + shipping;

  const lines = useMemo(
    () =>
      cart
        .map((item) => {
          const product = getProduct(item.productId);
          if (!product) return null;
          const variant = product.variants.find((entry) => entry.id === item.variantId);
          return {
            product,
            quantity: item.quantity,
            variant,
            price: variant?.price || product.price,
          };
        })
        .filter((line): line is NonNullable<typeof line> => Boolean(line)),
    [cart],
  );

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const orderId = `ELX-${Date.now().toString().slice(-8)}`;
    clearCart();
    setPlaced(orderId);
  }

  if (placed) {
    return (
      <section className="section">
        <p className="eyebrow">Confirmed</p>
        <h1>Thank you. Order {placed} is noted.</h1>
        <p className="lede">
          This is a boutique demo checkout. No payment was captured. A Thunder Edge teammate
          can connect Razorpay or Cashfree when you are ready to sell live.
        </p>
        <Link to="/shop" className="btn">
          Continue shopping
        </Link>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <section className="section">
        <h1>Nothing to checkout</h1>
        <Link to="/shop">Return to shop</Link>
      </section>
    );
  }

  return (
    <section className="section checkout">
      <div className="section-head">
        <div>
          <p className="eyebrow">Checkout</p>
          <h1>Delivery details</h1>
        </div>
      </div>
      <div className="checkout-grid">
        <form className="checkout-form" onSubmit={onSubmit}>
          <label>
            Full name
            <input name="name" required placeholder="Your name" />
          </label>
          <label>
            Email
            <input name="email" type="email" required placeholder="you@example.com" />
          </label>
          <label>
            Phone
            <input name="phone" required placeholder="10-digit mobile" />
          </label>
          <label>
            Address
            <textarea name="address" required rows={4} placeholder="Street, city, pincode" />
          </label>
          <label>
            Payment
            <select name="payment" defaultValue="cod">
              <option value="cod">Cash on delivery</option>
              <option value="upi">UPI (demo)</option>
              <option value="card">Card (demo)</option>
            </select>
          </label>
          <button type="submit" className="btn">
            Place order · {inr(total)}
          </button>
        </form>
        <aside className="summary">
          <h2>Your bag</h2>
          {lines.map(({ product, quantity, variant, price }) => (
            <p key={`${product.id}-${variant?.id ?? "default"}`}>
              <span>
                {product.name}
                {variant && variant.title !== "Default Title" ? ` · ${variant.title}` : ""} × {quantity}
              </span>
              <strong>{inr(price * quantity)}</strong>
            </p>
          ))}
          <p>
            <span>Shipping</span>
            <strong>{shipping === 0 ? "Complimentary" : inr(shipping)}</strong>
          </p>
          <p className="total">
            <span>Total</span>
            <strong>{inr(total)}</strong>
          </p>
        </aside>
      </div>
    </section>
  );
}

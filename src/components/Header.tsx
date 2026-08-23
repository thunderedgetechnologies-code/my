import { useState, type FormEvent } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useStore } from "../lib/store";

export function Header() {
  const { cartCount, wishlist } = useStore();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  function onSearch(event: FormEvent) {
    event.preventDefault();
    const next = query.trim();
    navigate(next ? `/shop?q=${encodeURIComponent(next)}` : "/shop");
    setOpen(false);
  }

  return (
    <header className="site-header">
      <div className="announcement">
        Complimentary shipping on orders above ₹999 · Elvixaa jewels also listed on{" "}
        <a href="https://www.myntra.com/elvixaa?rawQuery=elvixaa" target="_blank" rel="noreferrer">
          Myntra
        </a>
      </div>
      <div className="header-bar">
        <button className="menu-btn" type="button" onClick={() => setOpen((v) => !v)} aria-label="Menu">
          <span />
          <span />
          <span />
        </button>
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <img
            src="https://elvixaa.com/cdn/shop/files/Elvixaa_Web.png?width=240"
            alt="Elvixaa"
          />
        </Link>
        <nav className={`nav ${open ? "open" : ""}`}>
          <NavLink to="/" onClick={() => setOpen(false)}>
            Home
          </NavLink>
          <NavLink to="/shop" onClick={() => setOpen(false)}>
            Shop
          </NavLink>
          <NavLink to="/shop?category=Necklaces" onClick={() => setOpen(false)}>
            Necklaces
          </NavLink>
          <NavLink to="/shop?category=Earrings" onClick={() => setOpen(false)}>
            Earrings
          </NavLink>
          <NavLink to="/shop?category=Bangles" onClick={() => setOpen(false)}>
            Bangles
          </NavLink>
          <NavLink to="/about" onClick={() => setOpen(false)}>
            The House
          </NavLink>
        </nav>
        <form className="search" onSubmit={onSearch}>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search jewels"
            aria-label="Search jewels"
          />
        </form>
        <div className="header-actions">
          <Link to="/wishlist" className="icon-link" aria-label="Wishlist">
            ♡{wishlist.length > 0 && <em>{wishlist.length}</em>}
          </Link>
          <Link to="/cart" className="icon-link" aria-label="Bag">
            Bag{cartCount > 0 && <em>{cartCount}</em>}
          </Link>
        </div>
      </div>
    </header>
  );
}

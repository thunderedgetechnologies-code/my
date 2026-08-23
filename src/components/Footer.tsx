import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <p className="eyebrow">A brand by Thunder Edge Technologies</p>
          <h2>Elvixaa</h2>
          <p>
            Temple, antique and modern fashion jewellery crafted for festive, bridal and everyday wear.
            Shop the complete Elvixaa collection here, or find selected pieces on Myntra.
          </p>
        </div>
        <div>
          <h3>Collections</h3>
          <Link to="/shop?category=Necklaces">Necklace sets</Link>
          <Link to="/shop?category=Earrings">Earrings</Link>
          <Link to="/shop?category=Korean Earrings">Korean earrings</Link>
          <Link to="/shop?category=Bangles">Bangles</Link>
          <Link to="/shop?category=Rings">Rings</Link>
        </div>
        <div>
          <h3>House</h3>
          <Link to="/about">About Elvixaa</Link>
          <Link to="/shop">All jewels</Link>
          <a href="https://www.myntra.com/elvixaa?rawQuery=elvixaa" target="_blank" rel="noreferrer">
            Shop on Myntra
          </a>
          <a href="mailto:thunderedgetechnologies@gmail.com">Contact</a>
        </div>
        <div>
          <h3>Care</h3>
          <p>Store pieces in a dry pouch. Avoid perfume and water. Wipe with a soft cloth after wear.</p>
          <p>Prepaid and cash-on-delivery checkout is available as a demo in this storefront.</p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Elvixaa · Thunder Edge Technologies</span>
        <span>Crafted in India</span>
      </div>
    </footer>
  );
}

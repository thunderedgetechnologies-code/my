import { useStore } from "../lib/store";

export function AboutPage() {
  const { products } = useStore();

  return (
    <section className="section about">
      <p className="eyebrow">The house</p>
      <h1>Elvixaa is jewellery for women who dress with intention.</h1>
      <p className="lede">
        A brand by Thunder Edge Technologies, Elvixaa designs gold-plated and silver-plated
        fashion jewels — American diamond necklace sets, temple jewellery, antique finishes,
        Korean earrings and bridal bangles.
      </p>
      <div className="about-grid">
        <article>
          <h2>The collection</h2>
          <p>
            This boutique lists the complete Elvixaa catalog: {products.length} pieces across necklaces,
            earrings, Korean edits, bangles and rings. Names, prices, images and SKUs come from
            the official Elvixaa store so the house keeps a first-party record of every jewel.
          </p>
        </article>
        <article>
          <h2>On Myntra</h2>
          <p>
            Shoppers already search the brand as{" "}
            <a href="https://www.myntra.com/elvixaa?rawQuery=elvixaa" target="_blank" rel="noreferrer">
              Elvixaa on Myntra
            </a>
            . Marketplace availability changes; this storefront is the always-on house catalog.
          </p>
        </article>
        <article>
          <h2>Craft notes</h2>
          <p>
            Pieces are fashion jewellery — plated metal with cubic zirconia, American diamonds,
            kundan and crystal work. They are made for festive, bridal and daily wear, not as
            fine-gold hallmarked jewellery.
          </p>
        </article>
      </div>
    </section>
  );
}

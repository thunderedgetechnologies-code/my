export type ProductVariant = {
  id: number;
  title: string;
  sku: string;
  price: number;
  compareAt: number | null;
  available: boolean;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  collections: string[];
  description: string;
  tags: string[];
  images: string[];
  image: string;
  price: number;
  mrp: number;
  discount: number;
  sku: string;
  inStock: boolean;
  variants: ProductVariant[];
  publishedAt: string | null;
  source: string;
  sourceUrl: string;
  myntraSearchUrl: string;
};

export type CartItem = {
  productId: string;
  variantId: number | null;
  quantity: number;
};

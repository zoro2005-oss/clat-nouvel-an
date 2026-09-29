declare module "@/data/images" {
  export const images: {
    hero: string; og: string; featured: string;
    universes: Record<string, string>;
    products: Record<string, string>;
  };
}
declare module "@/data/products" {
  export interface Product {
    id: string; name: string; universe: string; color: string; description: string;
    highlights: string[]; specs: Record<string, string>; asin: string; amazonSearch: string; image: string;
  }
  export interface Universe { id: string; name: string; short: string; image: string; color: string; }
  export const products: Product[];
  export const universes: Universe[];
  export const featuredIds: string[];
}
declare module "@/lib/amazon" {
  import type { Product } from "@/data/products";
  export const AFFILIATE_TAG: string;
  export function productAmazonUrl(product: Product): string;
  export function cartAmazonUrl(items: Array<{ product: Product; quantity: number }>): string;
}
declare module "@/lib/animations" {
  export const MOTION_QUERY: string;
  export const confettiColors: string[];
  export function prefersReducedMotion(): boolean;
}

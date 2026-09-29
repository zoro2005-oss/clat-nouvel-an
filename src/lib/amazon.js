export const AFFILIATE_TAG = "";

const withTag = (url) => AFFILIATE_TAG ? `${url}${url.includes("?") ? "&" : "?"}tag=${encodeURIComponent(AFFILIATE_TAG)}` : url;

export function productAmazonUrl(product) {
  if (product.asin) return withTag(`https://www.amazon.fr/dp/${product.asin}`);
  return withTag(`https://www.amazon.fr/s?k=${encodeURIComponent(product.amazonSearch)}`);
}

export function cartAmazonUrl(items) {
  const asinItems = items.filter(({ product }) => product.asin);
  if (!asinItems.length) return productAmazonUrl(items[0].product);
  const query = asinItems.flatMap(({ product, quantity }, index) => [`ASIN.${index + 1}=${product.asin}`, `Quantity.${index + 1}=${quantity}`]).join("&");
  return withTag(`https://www.amazon.fr/gp/aws/cart/add.html?${query}`);
}

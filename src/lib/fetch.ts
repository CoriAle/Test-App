const API_BASE = 'https://dummyjson.com';

/**
 * Fetches the product list from the DummyJSON API (`GET /products`).
 *
 * Resolves with the parsed JSON body (typed as `any`, since `res.json()` is
 * not validated). Throws if the response status is not OK.
 *
 * Shape of the returned data:
 * ```
 * {
 *   products: Product[];  // one page of products (30 by default)
 *   total: number;        // total number of products available in the API
 *   skip: number;         // number of products skipped (pagination offset)
 *   limit: number;        // page size used for this response
 * }
 * ```
 *
 * Each `Product`:
 * ```
 * {
 *   id: number;
 *   title: string;
 *   description: string;
 *   category: string;
 *   price: number;
 *   discountPercentage: number;
 *   rating: number;
 *   stock: number;
 *   tags: string[];
 *   brand?: string;                  // not present on every product
 *   sku: string;
 *   weight: number;
 *   dimensions: { width: number; height: number; depth: number };
 *   warrantyInformation: string;
 *   shippingInformation: string;
 *   availabilityStatus: string;      // e.g. "In Stock"
 *   reviews: {
 *     rating: number;
 *     comment: string;
 *     date: string;                  // ISO 8601
 *     reviewerName: string;
 *     reviewerEmail: string;
 *   }[];
 *   returnPolicy: string;
 *   minimumOrderQuantity: number;
 *   meta: {
 *     createdAt: string;             // ISO 8601
 *     updatedAt: string;             // ISO 8601
 *     barcode: string;
 *     qrCode: string;                // image URL
 *   };
 *   images: string[];                // image URLs
 *   thumbnail: string;               // image URL
 * }
 * ```
 *
 * @see https://dummyjson.com/docs/products
 */
export async function fetchProducts() {
  const res = await fetch(`${API_BASE}/products`);
  if (!res.ok) throw new Error('Failed to fetch products');
  return res.json();
}

// export async function fetchProduct(id: string | number) {
//   const res = await fetch(`${API_BASE}/products/${id}`);
//   if (!res.ok) throw new Error('Failed to fetch product');
//   return res.json();
// }

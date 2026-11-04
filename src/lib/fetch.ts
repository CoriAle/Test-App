const API_BASE = 'https://dummyjson.com';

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

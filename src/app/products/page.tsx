import { Container, Heading } from '@chakra-ui/react';
import { fetchProducts } from '@/lib/fetch';

// Next.js App Router: this is a Server Component, so it can fetch data directly.
// Served at /products (the Pages Router version lives at /pages-router/products).

// Render on every request (like getServerSideProps in the Pages Router version).
export const dynamic = 'force-dynamic';

export default async function ProductsPage() {
  // TODO: Fetch products, e.g. const { products } = await fetchProducts();
  // You can use fetchProducts() from '@/lib/fetch'. The shape of the response
  // ({ products, total, skip, limit } and the fields of each product) is
  // described in its docstring.

  return (
    <Container maxW="6xl" py={8}>
      <Heading size="lg" mb={6}>Products</Heading>
      {/* TODO: Build your product listing here */}
    </Container>
  );
}

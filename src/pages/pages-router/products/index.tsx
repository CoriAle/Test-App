import { Container, Heading } from '@chakra-ui/react';
import { GetServerSideProps } from 'next';
import { fetchProducts } from '@/lib/fetch';

interface ProductsPageProps {
  // TODO: Define your props
}

// Served at /pages-router/products (the App Router version lives at /products).
// Next.js Pages Router: getServerSideProps runs on the server on every request.
export const getServerSideProps: GetServerSideProps<ProductsPageProps> = async () => {
  // TODO: Fetch products and return as props
  // You can use fetchProducts() from '@/lib/fetch'. The shape of the response
  // ({ products, total, skip, limit } and the fields of each product) is
  // described in its docstring.
  return {
    props: {},
  };
};

export default function ProductsPage({}: ProductsPageProps) {
  return (
    <Container maxW="6xl" py={8}>
      <Heading size="lg" mb={6}>Products</Heading>
      {/* TODO: Build your product listing here */}
    </Container>
  );
}

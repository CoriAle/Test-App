import { Container, Heading } from '@chakra-ui/react';
import { GetServerSideProps } from 'next';
import { useRouter } from 'next/router';
import { fetchProduct } from '../../lib/fetch';

interface ProductPageProps {
  // TODO: Define your props
}

export const getServerSideProps: GetServerSideProps<ProductPageProps> = async ({ params }) => {
  const id = params?.id as string;
  // TODO: Fetch product and return as props
  return {
    props: {},
  };
};

export default function ProductPage({}: ProductPageProps) {
  const router = useRouter();
  const { id } = router.query;

  return (
    <Container maxW="4xl" py={8}>
      <Heading size="lg" mb={6}>Product {id}</Heading>
      {/* TODO: Build your product detail here */}
    </Container>
  );
}

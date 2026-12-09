import type { AppProps } from 'next/app';
import { ChakraProvider } from '@chakra-ui/react';
import { system } from '@/styles/theme';
import '@/styles/globals.css';

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <ChakraProvider value={system}>
      <Component {...pageProps} />
    </ChakraProvider>
  );
}

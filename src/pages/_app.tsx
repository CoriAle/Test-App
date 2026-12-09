import type { AppProps } from 'next/app';
import { ChakraProvider, createSystem, defaultConfig, defineConfig } from '@chakra-ui/react';
import '@/styles/globals.css';

const config = defineConfig({
  theme: {
    tokens: {}
  }
});

const system = createSystem(defaultConfig, config);

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <ChakraProvider value={system}>
      <Component {...pageProps} />
    </ChakraProvider>
  );
}

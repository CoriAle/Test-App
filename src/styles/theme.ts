import { createSystem, defaultConfig, defineConfig } from '@chakra-ui/react';

const config = defineConfig({
  theme: {
    tokens: {}
  }
});

// Shared by the Pages Router (src/pages/_app.tsx) and the App Router (src/app/providers.tsx)
export const system = createSystem(defaultConfig, config);

import nextCoreWebVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';

const eslintConfig = [
  ...nextCoreWebVitals,
  ...nextTypescript,
  {
    // Boilerplate placeholders (e.g. empty props interfaces) are intentional
    rules: { '@typescript-eslint/no-empty-object-type': 'off' }
  },
  { ignores: ['.next/**', 'node_modules/**', 'next-env.d.ts'] }
];

export default eslintConfig;

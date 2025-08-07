import { FlatCompat } from '@eslint/eslintrc';
import { dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
    baseDirectory: __dirname,
});

const eslintConfig = [
    ...compat.extends('next/core-web-vitals', 'next/typescript', 'prettier'),
    {
        rules: {
            '@typescript-eslint/no-unused-vars': 'off',
            '@next/next/no-img-element': 'off',
            '@typescript-eslint/no-explicit-any': 'off',
            "react/no-unescaped-entities": 'off',
        },
        ignores: [
            'node_modules/',
            'dist/',
            'build/',
            'coverage/',
            'public/',
            '.next/',
            'out/',
            'next-env.d.ts',
            'next.config.js',
            'next.config.mjs',
            'cloudflare-env.d.ts'
        ],
    },
];

export default eslintConfig;

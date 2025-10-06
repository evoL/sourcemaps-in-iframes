import typescript from '@rollup/plugin-typescript';
import terser from '@rollup/plugin-terser';

export default {
  input: 'src/index.ts',
  output: {
    dir: 'dist',
    format: 'iife',
    sourcemap: true,
    sourcemapExcludeSources: true,
  },
  treeshake: false,
  plugins: [
    typescript(),
    // terser(),
  ]
};
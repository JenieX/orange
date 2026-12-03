import '@jeniex/inspect';
import components from 'unplugin-vue-components/vite';
import icons from 'unplugin-icons/vite';
import iconsResolver from 'unplugin-icons/resolver';
import path from 'node:path';
import raw from 'unplugin-raw/vite';
import vue from '@vitejs/plugin-vue';
import { defineConfig, type UserConfig } from 'vite';
import { existsFolderSync } from '@jeniex/utils/node';
import { indentScript, addMetadataBlock } from '@jeniex/vite-plugins';
// import { injectPlugin } from 'rolldown/plugins';

const nodeModulesPath = path.resolve(process.cwd(), '../../', 'node_modules');
const standAlone = !existsFolderSync(nodeModulesPath);

const script = path.basename(import.meta.dirname);
const userJS = path.basename(path.resolve(import.meta.dirname, '..'));
const isTemplateScript = script.endsWith('-template-script');

const config: UserConfig = {
  root: path.resolve(import.meta.dirname),
  tsconfig: path.resolve(import.meta.dirname, 'tsconfig.json'),

  input: path.resolve(import.meta.dirname, 'src/main.ts'),

  build: {
    chunkSizeWarningLimit: Infinity,

    sourcemap: standAlone ? 'inline' : true,
    minify: isTemplateScript && !standAlone ? 'terser' : false,

    outDir: '../dist',
    emptyOutDir: false,

    assetsInlineLimit: Infinity,

    rolldownOptions: {
      watch: { buildDelay: 100 },

      output: {
        format: 'esm',
        entryFileNames: standAlone ? `${userJS}.user.js` : `${script}.js`,
        sourcemapBaseUrl: `http://localhost:1017/serve/${userJS}`,
      },

      treeshake: {
        propertyReadSideEffects: false,
        unknownGlobalSideEffects: false,
        // moduleSideEffects: true,
      },
    },
  },

  define: {
    __VUE_OPTIONS_API__: 'false',
    __VUE_PROD_DEVTOOLS__: 'true',
    __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'false',
  },

  plugins: [
    raw(),
    vue(),
    components({ resolvers: [iconsResolver()] }),
    icons({ compiler: 'vue3' }),
  ],
};

if (isTemplateScript) {
  config.plugins!.push(indentScript());
} else {
  config.plugins!.push(addMetadataBlock());
}

export default defineConfig(config);

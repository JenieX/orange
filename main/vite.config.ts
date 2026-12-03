import '@jeniex/inspect';
import components from 'unplugin-vue-components/vite';
import icons from 'unplugin-icons/vite';
import iconsResolver from 'unplugin-icons/resolver';
import path from 'node:path';
import raw from 'unplugin-raw/vite';
import vue from '@vitejs/plugin-vue';
import { defineConfig, type UserConfig } from 'vite';
import { existsFolderSync, existsFileSync } from '@jeniex/utils/node';
import { indentScript, addMetadataBlock } from '@jeniex/vite-plugins';
import { injectPlugin as inject } from 'rolldown/plugins';

const nodeModulesPath = path.resolve(process.cwd(), '../../', 'node_modules');
const standAlone = !existsFolderSync(nodeModulesPath);

const script = path.basename(import.meta.dirname);
const userJS = path.basename(path.resolve(import.meta.dirname, '..'));
const isTemplateScript = script.endsWith('-template-script');

const injectConfig: Parameters<typeof inject> = [
  {
    alert: ['@jeniex/utils/browser', 'alert'],
    confirm: ['@jeniex/utils/browser', 'confirm'],
    prompt: ['@jeniex/utils/browser', 'prompt'],
  },
  {
    exclude: ['**/node_modules/@jeniex/utils/browser/index.js'],
  },
];

const customConsolePath = path.resolve(import.meta.dirname, 'src/console.ts');

if (existsFileSync(customConsolePath)) {
  injectConfig[0].console = [customConsolePath, 'customizedConsole'];
} else {
  console.warn('"console.ts" file is missing.');
}

const config: UserConfig = {
  root: path.resolve(import.meta.dirname),
  tsconfig: path.resolve(import.meta.dirname, 'tsconfig.json'),

  input: path.resolve(import.meta.dirname, 'src/main.ts'),

  build: {
    chunkSizeWarningLimit: Infinity,

    // sourcemap: standAlone ? 'inline' : true,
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

        // Make the output ugly but is important option to make the output behave like that of Rollup.
        // Edit: output now is the same as Rollup after using `exclude` option.
        // strictExecutionOrder: true,

        // default value is `false` according to its type, but it seems like it gets changed somewhere!
        topLevelVar: false,

        comments: false,
      },

      treeshake: {
        propertyReadSideEffects: false,
        unknownGlobalSideEffects: false,

        /* moduleSideEffects: (filePath, external) => {
          // This solves the circular dependency issue it seems, but `exclude` option should be used instead.
          // if (filePath.endsWith('console.ts')) {
          //   return false;
          // }

          return true;
        }, */
      },

      /* transform: {
        // Doesn't have `exclude` option
        inject: injectConfig[0],
      }, */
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

    inject(...injectConfig),

    {
      name: 'override-config',
      config(config, env) {
        console.log({ config, env });

        return config;
      },
    },
  ],
};

if (isTemplateScript) {
  config.plugins!.push(indentScript());
} else {
  config.plugins!.push(addMetadataBlock());
}

export default defineConfig(config);

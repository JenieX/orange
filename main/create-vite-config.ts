import path from 'node:path';
import type { UserConfig, Plugin } from 'vite';
import { existsFolderSync, existsFileSync } from '@jeniex/utils/node';
import { indentScript, addMetadataBlock } from '@jeniex/vite-plugins';
import { injectPlugin as inject } from 'rolldown/plugins';

function createCommonPlugins(root: string): Plugin[] {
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

  const customConsolePath = path.resolve(root, 'src/console.ts');

  if (existsFileSync(customConsolePath)) {
    injectConfig[0].console = [customConsolePath, 'customizedConsole'];
  } else {
    console.warn('"console.ts" file is missing.');
  }

  return [inject(...injectConfig)];
}

function createViteConfig(root: string): UserConfig {
  const nodeModulesPath = path.resolve(root, '../../', 'node_modules');
  const standAlone = !existsFolderSync(nodeModulesPath);

  const script = path.basename(root);
  const userJS = path.basename(path.resolve(root, '..'));
  const isTemplateScript = script.endsWith('-template-script');

  const config: UserConfig = {
    root: path.resolve(root),
    tsconfig: path.resolve(root, 'tsconfig.json'),
    input: path.resolve(root, 'src/main.ts'),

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

    plugins: createCommonPlugins(root),
  };

  if (isTemplateScript) {
    config.plugins!.push(indentScript());
  } else {
    config.plugins!.push(addMetadataBlock());
  }

  return config;
}

export { createViteConfig };

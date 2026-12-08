import '@jeniex/inspect';
import components from 'unplugin-vue-components/vite';
import icons from 'unplugin-icons/vite';
import iconsResolver from 'unplugin-icons/resolver';
import raw from 'unplugin-raw/vite';
import type { OutputOptions } from 'rolldown';
import vue from '@vitejs/plugin-vue';
import { defineConfig, type UserConfig } from 'vite';
import { createViteConfig } from '@jeniex/create-vite-config';
import path from 'node:path';

const root = import.meta.dirname;
// const script = path.basename(root);
const userJS = path.basename(path.resolve(root, '..'));

const config: UserConfig = {
  ...createViteConfig(root),
};

(config.build!.rolldownOptions!.output as OutputOptions).sourcemapExcludeSources = true;

config.build!.sourcemap = true;
(
  config.build!.rolldownOptions!.output as OutputOptions
).sourcemapBaseUrl = `https://raw.githubusercontent.com/JenieX/${userJS}/refs/heads/main/dist`;

config.plugins!.push(
  raw(),
  vue(),
  components({ resolvers: [iconsResolver()] }),
  icons({ compiler: 'vue3' }),
  {
    name: 'override-config',
    config(config, env) {
      // console.log({ config, env });
      return config;
    },
  },
);

export default defineConfig(config);

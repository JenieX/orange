import '@jeniex/inspect';
import components from 'unplugin-vue-components/vite';
import icons from 'unplugin-icons/vite';
import iconsResolver from 'unplugin-icons/resolver';
import raw from 'unplugin-raw/vite';
import vue from '@vitejs/plugin-vue';
import { createViteConfig } from '@jeniex/create-vite-config';
import { defineConfig, type UserConfig } from 'vite';

const config = {
  ...createViteConfig(import.meta.dirname),
};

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

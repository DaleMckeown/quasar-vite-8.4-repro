import { defineConfig } from '#q-app';
import vueJsx from '@vitejs/plugin-vue-jsx';

export default defineConfig(() => {
  return {
    build: {
      typescript: {
        strict: true,
        vueShim: true
      },
      vitePlugins: [vueJsx()]
    }
  };
});

// vite.config.js
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import postcssPxtorem from "postcss-pxtorem";

export default defineConfig({
  plugins: [vue()],
  server: {
    host: "0.0.0.0",
    port: 8090,
    https: false,
    strictPort: true,
    open: false,
    // proxy: {
    //   "/api": {
    //     target: env.VITE_API_BASE_URL || "https://bingo.wuxiaodong.cn/api",
    //     changeOrigin: true,
    //     secure: false,
    //     // 需要添加api 前缀
    //     rewrite: (path) => path.replace(/^\/api/, "/api"),
    //   },
    // },
  },
  css: {
    postcss: {
      plugins: [
        postcssPxtorem({
          rootValue: 16,
          propList: ["*"],
          selectorBlackList: ["no-rem"],
          exclude: /node_modules/i,
        }),
      ],
    },
  },
});

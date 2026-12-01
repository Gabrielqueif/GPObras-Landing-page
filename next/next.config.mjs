// Raiz explícita: o repositório pai tem outro pnpm-lock.yaml (app Vite).
export default {
  turbopack: { root: import.meta.dirname },
  // gpobras.com.br/site leva ao sistema, que roda em app.gpobras.com.br.
  async redirects() {
    return [
      { source: "/site", destination: "https://app.gpobras.com.br", permanent: true },
      { source: "/site/:path*", destination: "https://app.gpobras.com.br/:path*", permanent: true },
    ];
  },
};

const http = require('http');
const { createProxyMiddleware } = require('http-proxy-middleware');

const server = http.createServer();

// On écoute sur le port 8080 (souvent laissé ouvert par les écoles pour les projets)
server.listen(8080, () => {
    console.log('Serveur proxy démarré sur le port 8080');
});

// On redirige les requêtes vers Discord
server.on('request', (req, res) => {
    const proxy = createProxyMiddleware({ 
        target: 'https://discord.com',
        changeOrigin: true,
        pathRewrite: { '^/': '' }
    });
    proxy(req, res, undefined);
});

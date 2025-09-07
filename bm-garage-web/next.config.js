/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    // povol, odkud v DEV přistupuješ (LAN + veřejná IP)
    allowedDevOrigins: ['localhost', '192.168.0.104', '78.108.108.159'],
};

module.exports = nextConfig;

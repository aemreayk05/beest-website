import { createRequire } from 'module';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
    webpack: (config) => {
        config.resolve.alias['@splinetool/react-spline'] = path.resolve(
            __dirname,
            'node_modules/@splinetool/react-spline/dist/react-spline.js'
        );
        return config;
    },
    // Eski alan adı (beeststudio.com) kalıcı olarak yeni adrese yönlenir; yol ve sorgu korunur.
    async redirects() {
        return [
            {
                source: '/:path*',
                has: [{ type: 'host', value: '(www\\.)?beeststudio\\.com' }],
                destination: 'https://www.beestyazilim.com/:path*',
                permanent: true,
            },
        ];
    },
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'images.unsplash.com',
            },
            {
                protocol: 'https',
                hostname: 'cdn.sanity.io',
            },
        ],
    },
};

export default nextConfig;

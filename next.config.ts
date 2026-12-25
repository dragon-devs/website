import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	typescript: {
		ignoreBuildErrors: true,
	},
	// Bizstock's page used to have a longer address. Old links still arrive.
	async redirects() {
		return [
			{
				source: "/case-studies/bizstock-inventory-pos-app",
				destination: "/case-studies/bizstock",
				permanent: true,
			},
		];
	},
	images: {
		remotePatterns: [
			{
				protocol: 'https',
				hostname: 'picsum.photos',
			},
		],
	},
};

export default nextConfig;

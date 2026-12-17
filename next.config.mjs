/** @type {import('next').NextConfig} */
const imageHosts = [
  'res.cloudinary.com',
  'm.media-amazon.com',
  'd1csarkz8obe9u.cloudfront.net',
  'images-platform.99static.com',
  'www.shutterstock.com',
  'encrypted-tbn0.gstatic.com',
  'logopond.com',
];

const nextConfig = {
  images: {
    remotePatterns: imageHosts.map((hostname) => ({ protocol: 'https', hostname })),
  },
  // The home page has no content of its own; send visitors to the product page.
  // Done here rather than with redirect() in a page so the response always has a
  // Location header.
  async redirects() {
    return [
      {
        source: '/',
        destination: '/products/fall-limited-edition-sneakers',
        permanent: false,
      },
    ];
  },
};

export default nextConfig;

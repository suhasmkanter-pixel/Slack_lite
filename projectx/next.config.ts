/** @type {import('next').NextConfig} */
const nextConfig = {
  // Allow your local frp proxy domain to connect to dev tools
  allowedDevOrigins: ['suhasmk.com:8080', 'suhasmk.com']
};

export default nextConfig; // Or module.exports = nextConfig; depending on your project setup

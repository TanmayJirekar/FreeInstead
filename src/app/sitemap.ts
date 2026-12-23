export default function sitemap() {
  const base = "https://freeinstead-1.vercel.app";
  return ["", "/explore", "/about", "/contact"].map((path) => ({
    url: base + path,
  }));
}
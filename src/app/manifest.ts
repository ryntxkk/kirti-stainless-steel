import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Kirti Stainless Steel",
    short_name: "Kirti Steel",
    description: "Stainless steel fabrication, trading and wholesale in Patna.",
    start_url: "/",
    display: "standalone",
    background_color: "#f7f6f2",
    theme_color: "#20312c",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}

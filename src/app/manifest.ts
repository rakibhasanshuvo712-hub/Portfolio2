import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Rakib Hasan Shuvo — Full-Stack Developer Portfolio",
    short_name: "Rakib Portfolio",
    description:
      "Portfolio of Rakib Hasan Shuvo — CSE student, Co-Founder & CTO at MavroNex Solutions, and full-stack developer from Bangladesh.",
    start_url: "/",
    display: "standalone",
    background_color: "#06040f",
    theme_color: "#06040f",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}

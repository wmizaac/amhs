import type { MetadataRoute } from "next";
import { generateStaticParams } from "./[slug]/page";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", ...generateStaticParams().map(({ slug }) => `/${slug}`), "/academics/o-level-curriculum", "/directors-message", "/get-involved/careers", "/get-involved/school-practice-internships", "/student-life/religious-fellowships"];
  return routes.map(route => ({ url: `https://www.amhs.sc.ug${route}` }));
}

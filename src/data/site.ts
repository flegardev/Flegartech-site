const productionUrl = "https://flegardev-portfolio.vercel.app";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() || productionUrl;

export const siteConfig = {
  brandName: "FlegarDev",
  name: "Tini Flegar",
  url: new URL(siteUrl.includes("://") ? siteUrl : `https://${siteUrl}`).origin,
  basePath: "",
  email: "flegardev@gmail.com",
  phone: "+386 70 559 808",
  phoneHref: "tel:+38670559808",
  githubUsername: "flegardev",
  githubUrl: "https://github.com/flegardev",
  isPreview: process.env.VERCEL_ENV === "preview",
};

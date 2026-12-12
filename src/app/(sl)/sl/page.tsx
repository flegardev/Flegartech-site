import { PortfolioHome } from "@/components/portfolio-home";

export const revalidate = 86400;

export default function Home() {
  return <PortfolioHome locale="sl" />;
}

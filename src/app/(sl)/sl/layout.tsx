import type { ReactNode } from "react";
import { PortfolioDocument } from "@/components/portfolio-document";
import { portfolioMetadata } from "@/lib/portfolio-metadata";

export const metadata = portfolioMetadata("sl");

export default function Layout({ children }: { children: ReactNode }) {
  return <PortfolioDocument locale="sl">{children}</PortfolioDocument>;
}

import { CaseStudy, caseMetadata, projectParams } from "@/components/case-study";

export const revalidate = 86400;
export const generateStaticParams = projectParams;
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  return caseMetadata("sl", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <CaseStudy locale="sl" slug={(await params).slug} />;
}

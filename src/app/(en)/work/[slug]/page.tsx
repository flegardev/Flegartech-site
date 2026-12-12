import { CaseStudy, caseMetadata, projectParams } from "@/components/case-study";

export const revalidate = 86400;
export const generateStaticParams = projectParams;
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  return caseMetadata("en", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <CaseStudy locale="en" slug={(await params).slug} />;
}

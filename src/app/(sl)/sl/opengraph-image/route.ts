import { makeSocialImage } from "@/lib/social-image";

export const dynamic = "force-static";

export function GET() {
  return makeSocialImage("sl");
}

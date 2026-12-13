import { InfoPage, infoMetadata } from "@/components/layout/info-page";

export const generateMetadata = () => infoMetadata("privacy-policy");

export default function Page() {
  return <InfoPage slug="privacy-policy" />;
}

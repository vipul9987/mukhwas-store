import { InfoPage, infoMetadata } from "@/components/layout/info-page";

export const generateMetadata = () => infoMetadata("return-refund-policy");

export default function Page() {
  return <InfoPage slug="return-refund-policy" />;
}

import { InfoPage, infoMetadata } from "@/components/layout/info-page";

export const generateMetadata = () => infoMetadata("shipping-policy");

export default function Page() {
  return <InfoPage slug="shipping-policy" />;
}

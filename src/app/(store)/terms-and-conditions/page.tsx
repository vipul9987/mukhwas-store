import { InfoPage, infoMetadata } from "@/components/layout/info-page";

export const generateMetadata = () => infoMetadata("terms-and-conditions");

export default function Page() {
  return <InfoPage slug="terms-and-conditions" />;
}

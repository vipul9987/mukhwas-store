import { InfoPage, infoMetadata } from "@/components/layout/info-page";

export const generateMetadata = () => infoMetadata("contact-us");

export default function Page() {
  return <InfoPage slug="contact-us" />;
}

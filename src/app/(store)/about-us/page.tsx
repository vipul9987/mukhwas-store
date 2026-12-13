import { InfoPage, infoMetadata } from "@/components/layout/info-page";

export const generateMetadata = () => infoMetadata("about-us");

export default function Page() {
  return <InfoPage slug="about-us" />;
}

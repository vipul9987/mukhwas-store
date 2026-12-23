import type { ReactNode } from "react";
import Script from "next/script";

export default function CheckoutLayout({ children }: { children: ReactNode }) {
  return <>
    <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
    {children}
  </>;
}

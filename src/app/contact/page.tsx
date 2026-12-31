import { ExternalRedirect } from "@/components/sections/external-redirect";
import { ARIFGET_URLS } from "@/lib/site";

export default function ContactRedirectPage() {
  return <ExternalRedirect url={ARIFGET_URLS.contact} label="arifget.com/contact" />;
}

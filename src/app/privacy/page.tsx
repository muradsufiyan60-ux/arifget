import { ExternalRedirect } from "@/components/sections/external-redirect";
import { ARIFGET_URLS } from "@/lib/site";

export default function PrivacyRedirectPage() {
  return <ExternalRedirect url={ARIFGET_URLS.privacy} label="arifget.com/privacy" />;
}

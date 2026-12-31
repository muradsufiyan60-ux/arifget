import { ExternalRedirect } from "@/components/sections/external-redirect";
import { ARIFGET_URLS } from "@/lib/site";

export default function TermsRedirectPage() {
  return <ExternalRedirect url={ARIFGET_URLS.terms} label="arifget.com/terms" />;
}

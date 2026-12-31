import { redirect } from "next/navigation";
import { ARIFGET_URLS } from "@/lib/site";

export default function TermsRedirectPage() {
  redirect(ARIFGET_URLS.terms);
}

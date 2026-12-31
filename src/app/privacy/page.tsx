import { redirect } from "next/navigation";
import { ARIFGET_URLS } from "@/lib/site";

export default function PrivacyRedirectPage() {
  redirect(ARIFGET_URLS.privacy);
}

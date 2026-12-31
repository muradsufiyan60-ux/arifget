import { redirect } from "next/navigation";
import { ARIFGET_URLS } from "@/lib/site";

export default function ContactRedirectPage() {
  redirect(ARIFGET_URLS.contact);
}

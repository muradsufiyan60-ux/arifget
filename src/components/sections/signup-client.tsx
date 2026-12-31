"use client";

import { useSearchParams } from "next/navigation";
import { PortalChoicePage } from "@/components/sections/portal-choice";
import { ARIFGET_URLS } from "@/lib/site";

export function SignupPortalContent() {
  const searchParams = useSearchParams();
  const role = searchParams.get("role");
  const isClient = role === "client";
  const isFreelancer = role === "freelancer";

  const title = isClient
    ? "Start hiring on Arifget"
    : isFreelancer
      ? "Join Arifget as a freelancer"
      : "Create your Arifget account";

  return (
    <PortalChoicePage
      eyebrow="JOIN ARIFGET"
      title={title}
      description="Pick how you want to get started — we'll take you directly to the right official Arifget registration page."
      options={[
        {
          id: "freelancer",
          badge: "FOR FREELANCERS",
          title: "Join as a Freelancer",
          description:
            "Create your profile, showcase your expertise, explore freelance jobs, and access courses directly on arifget.com.",
          domain: "arifget.com",
          ctaLabel: "Create Freelancer Account",
          href: ARIFGET_URLS.freelancerSignup,
          highlighted: isFreelancer,
          secondaryLink: {
            label: "Explore open jobs first",
            href: ARIFGET_URLS.jobs,
          },
        },
        {
          id: "client",
          badge: "FOR CLIENTS & BUSINESSES",
          title: "Hire Talent as a Client",
          description:
            "Register on seller.arifget.com to connect with skilled independent professionals and move your projects forward.",
          domain: "seller.arifget.com",
          ctaLabel: "Create Client Account",
          href: ARIFGET_URLS.clientSignup,
          highlighted: isClient,
          secondaryLink: {
            label: "Explore the client portal",
            href: ARIFGET_URLS.clientPortal,
          },
        },
      ]}
      switchPrompt="Already have an account?"
      switchLabel="Log In"
      switchHref="/login"
    />
  );
}

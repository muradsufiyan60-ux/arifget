import type { Metadata } from "next";
import { PortalChoicePage } from "@/components/sections/portal-choice";
import { ARIFGET_URLS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Log In",
  description:
    "Sign in to your Arifget freelancer account on arifget.com or your client account on seller.arifget.com.",
};

export default function LoginPage() {
  return (
    <PortalChoicePage
      eyebrow="ARIFGET ACCOUNT ACCESS"
      title="Log in to Arifget"
      description="Choose the portal that matches your account to continue securely to the official Arifget platform."
      options={[
        {
          id: "freelancer",
          badge: "FREELANCERS & LEARNERS",
          title: "Freelancer Account",
          description:
            "Access open job listings, manage proposals, showcase your skills, or continue learning on arifget.com.",
          domain: "arifget.com",
          ctaLabel: "Continue to Freelancer Log In",
          href: ARIFGET_URLS.freelancerLogin,
          secondaryLink: {
            label: "Browse open jobs",
            href: ARIFGET_URLS.jobs,
          },
        },
        {
          id: "client",
          badge: "CLIENTS & SELLERS",
          title: "Client & Hiring Portal",
          description:
            "Sign in to hire freelancers, manage your projects, or publish courses on the Arifget seller and client portal.",
          domain: "seller.arifget.com",
          ctaLabel: "Continue to Client Log In",
          href: ARIFGET_URLS.clientLogin,
          secondaryLink: {
            label: "Visit seller.arifget.com",
            href: ARIFGET_URLS.clientPortal,
          },
        },
      ]}
      switchPrompt="New to Arifget?"
      switchLabel="Sign Up"
      switchHref="/signup"
    />
  );
}

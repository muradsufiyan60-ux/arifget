import type { Metadata } from "next";
import { Suspense } from "react";
import { SignupPortalContent } from "@/components/sections/signup-client";

export const metadata: Metadata = {
  title: "Sign Up",
  description:
    "Create your Arifget account as a freelancer on arifget.com or as a client on seller.arifget.com.",
};

export default function SignupPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <SignupPortalContent />
    </Suspense>
  );
}

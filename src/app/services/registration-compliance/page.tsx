import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { JsonLd } from "@/components/JsonLd";
import { serviceSchema } from "@/lib/jsonld";
import { RegistrationHub } from "./RegistrationHub";

export const metadata: Metadata = {
  alternates: { canonical: "/services/registration-compliance" },
  title: "Registration & Compliance | Growthora",
  description:
    "Company registration, GST, trademark, MSME/Udyam, and GeM - every registration your business needs to be legitimate, fundable, and scheme-eligible.",
};

export default function RegistrationCompliancePage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "Registration & Compliance",
          description: "Company, GST, Udyam, and GeM registration plus ongoing compliance.",
          path: "/services/registration-compliance",
          offers: ["Company Registration", "GST Registration", "MSME / Udyam Registration", "GeM Registration"],
        })}
      />
      <PageHeader
        title="Registration & Compliance"
        lede="Every registration your business needs to be legitimate, fundable, and scheme-eligible - done right the first time."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Registration", href: "/services/registration-compliance" },
        ]}
      />
      <RegistrationHub />
    </>
  );
}

import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { JsonLd } from "@/components/JsonLd";
import { serviceSchema } from "@/lib/jsonld";
import { FundingHub } from "./FundingHub";

export const metadata: Metadata = {
  alternates: { canonical: "/services/funding" },
  title: "Finance & Funding | Growthora",
  description:
    "Grants, debt funding, equity programs, MSME loans, and VC/angel - mapped to your eligibility and secured end to end.",
};

export default function FundingPage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "Finance & Funding",
          description: "Grants, debt, equity, and MSME loans mapped to your eligibility and secured end to end.",
          path: "/services/funding",
          offers: ["Grant Funding", "Debt Funding", "Equity Funding", "MSME Loans & VC / Angel"],
        })}
      />
      <PageHeader
        title="Finance & Funding"
        lede="Grants, debt, equity, and MSME loans - mapped to your eligibility and driven through to disbursement."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Finance", href: "/services/funding" },
        ]}
      />
      <FundingHub />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/shared/page-hero";
import { Section } from "@/components/shared/section";
import { LegalContent } from "@/components/shared/legal-content";
import { pageMetadata } from "@/lib/seo";
import { siteConfig, mailtoLink, messengerLink } from "@/config/site";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Data Deletion Instructions",
    description: `How to request deletion of your personal information collected by ${siteConfig.name}, including via Messenger.`,
    path: "/data-deletion",
  }),
  robots: { index: true, follow: true },
};

const updated = "December 11, 2026";

export default function DataDeletionPage() {
  return (
    <>
      <PageHero
        title="Data Deletion Instructions"
        description={`Last updated: ${updated}`}
        crumbs={[{ name: "Data Deletion Instructions", path: "/data-deletion" }]}
      />
      <Section className="bg-background">
        <LegalContent>
          <p>
            You can ask us to delete any personal information we hold about you — including
            order details and Messenger conversation history — at any time.
          </p>

          <h2>How to Request Deletion</h2>
          <ul>
            <li>
              <strong>Message us on Facebook:</strong> Send us a message on{" "}
              <a href={messengerLink()} target="_blank" rel="noopener noreferrer">
                Messenger
              </a>{" "}
              with the words &quot;Delete my data&quot; along with the name and phone number
              used on your order.
            </li>
            <li>
              <strong>Email us:</strong> Send a request to{" "}
              <a href={mailtoLink}>{siteConfig.contact.email}</a> from the email address on
              file, or include your name and phone number so we can locate your records.
            </li>
            <li>
              <strong>Call or text us:</strong> Reach us at {siteConfig.contact.phoneDisplay}.
            </li>
          </ul>

          <h2>What Happens Next</h2>
          <p>
            We will confirm your identity using the order details on file, then delete your
            personal information — including any conversation history with our Messenger
            ordering assistant — from our systems and those of our service providers, within
            30 days. We may retain minimal records where required by law (for example, for
            accounting purposes) even after a deletion request.
          </p>

          <h2>Related</h2>
          <p>
            See our <Link href="/privacy">Privacy Policy</Link> for details on what information we
            collect and how it is used.
          </p>
        </LegalContent>
      </Section>
    </>
  );
}

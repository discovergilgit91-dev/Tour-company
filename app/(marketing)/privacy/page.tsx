import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "What personal information Vortex Tours collects through its website, forms and AI chat, how it is used, and your choices.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="LEGAL"
      title="Privacy Policy"
      intro="What we collect when you use Vortex Tours, why we collect it, and the choices you have."
      updated="January 2027"
      image="/Images/tours/rush-lake-2.png"
      imageAlt="Aerial view of Rush Lake ringed by autumn forest in Gilgit-Baltistan"
      sections={[
        {
          heading: "What we collect",
          body: (
            <>
              <p>
                <strong className="font-semibold text-forest">Requests you send us</strong> — the details you type into
                the Plan Your Trip, Build Your Own Trip and Reserve Your Spot forms: name, email, phone or WhatsApp
                number, destinations, dates, group size, budget, and any notes.
              </p>
              <p>
                <strong className="font-semibold text-forest">Chat messages</strong> — the chat on this site is run by
                Halix AI, and an AI answers you, not a person. What you type, and any contact
                details you leave there, goes to Halix AI so it can reply, and conversations may be saved. Please don&apos;t share passport, card or other sensitive details in the chat.
              </p>
            </>
          ),
        },
        {
          heading: "How we use it",
          body: (
            <p>
              To reply to your requests and prepare itineraries and quotes, to answer questions in chat, and to keep the site secure. We don&apos;t sell your personal
              information, and we only contact you about the things you asked us about.
            </p>
          ),
        },
        {
          heading: "Who handles it",
          body: (
            <p>
              We use service providers to operate the site: a database provider that stores your requests, an email
              service that alerts our team to new requests, and Halix AI, which runs the chat and its AI answers. They
              process data only to provide those services to us.
            </p>
          ),
        },
        {
          heading: "Cookies and local storage",
          body: (
            <p>
              You don&apos;t need an account, so we set no sign-in cookies for visitors. If you search from the homepage,
              your browser briefly keeps your choices to fill in the trip form; they are cleared once used. We
              don&apos;t use advertising cookies.
            </p>
          ),
        },
        {
          heading: "How long we keep it",
          body: (
            <p>
              We keep request details and chat conversations for as long as needed to serve you and meet our legal and accounting obligations, then delete or anonymise them.
            </p>
          ),
        },
        {
          heading: "Your choices",
          body: (
            <p>
              You can ask us to see, correct or delete the personal information we hold about you at any time by emailing us. You can also stop marketing-style messages by telling us.
            </p>
          ),
        },
        {
          heading: "Changes",
          body: (
            <p>
              If we change this policy we will update the date above. For anything not covered here, contact us at the
              address below.
            </p>
          ),
        },
      ]}
    />
  );
}

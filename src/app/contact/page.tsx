import type { Metadata } from "next";
import { ContactContent } from "./content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a strategy call with Husnain Aslam. Discuss your product challenges, technology strategy, or fractional CTO needs.",
};

export default function ContactPage() {
  return <ContactContent />;
}

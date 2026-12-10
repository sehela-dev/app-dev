import { TermsAndConditionsView } from "@/view/terms-and-conditions";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Conditions — Sehela Space",
  description:
    "Syarat dan Ketentuan keikutsertaan kegiatan di Sehela Space (PT Ruang Bugar Sehela)",
};

export default function TermsAndConditionsPage() {
  return <TermsAndConditionsView />;
}

// import { AuthMemberProvider } from "@/context/member.ctx";
// import AuthMemberGuard from "@/layout/authguard-member-layout";
import { AuthProvider } from "@/context/member.ctx";
import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sehela App",
  description: "Sehela Booking App",
};

// will put context here
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AuthProvider>
      {children}
      <Analytics />
    </AuthProvider>
  );
}

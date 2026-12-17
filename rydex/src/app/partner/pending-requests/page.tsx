import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PartnerRequests from "@/components/PartnerRequests";

export default async function PartnerRequestsPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/");
  if (session.user.role !== "vendor" && session.user.role !== "partner") redirect("/");

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950">
      <Nav />
      <PartnerRequests />
      <Footer />
    </div>
  );
}

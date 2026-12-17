import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PartnerEarningsDashboard from "@/components/PartnerEarningsDashboard";

export default async function PartnerEarningsPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/");
  if (session.user.role !== "vendor" && session.user.role !== "partner") redirect("/");

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950">
      <Nav />
      <PartnerEarningsDashboard />
      <Footer />
    </div>
  );
}

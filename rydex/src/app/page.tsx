import { auth } from "@/auth";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import GeoUpdater from "@/components/GeoUpdater";
import PublicHome from "@/components/PublicHome";

export default async function Home() {
  const session = await auth();

  return (
    <div className="w-full min-h-screen bg-white">
      <Nav />
      <GeoUpdater userId={session?.user?.id} />
      <PublicHome />
      <Footer />
    </div>
  );
}

"use client";

import { useAuth } from "@/contexts/AuthContext";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import GeoUpdater from "@/components/GeoUpdater";
import PublicHome from "@/components/PublicHome";

export default function Home() {
  const { userData } = useAuth();

  return (
    <div className="w-full min-h-screen bg-white">
      <Nav />
      <GeoUpdater userId={userData?.userId} />
      <PublicHome />
      <Footer />
    </div>
  );
}

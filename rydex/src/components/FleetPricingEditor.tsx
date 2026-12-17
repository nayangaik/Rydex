"use client";

import { useState } from "react";
import { Pencil } from "lucide-react";
import PricingModal, { type PricingData } from "@/components/PricingModal";

export default function FleetPricingEditor({ pricing }: { pricing: PricingData }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 underline underline-offset-4 hover:text-zinc-950"
      >
        <Pencil size={12} /> Edit pricing or vehicle photo
      </button>
      <PricingModal open={open} onClose={() => setOpen(false)} pricing={pricing} />
    </>
  );
}

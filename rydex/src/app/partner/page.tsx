import { auth } from "@/auth";
import prisma from "@/lib/db";
import { redirect } from "next/navigation";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import FleetPricingEditor from "@/components/FleetPricingEditor";
import {
  Bike,
  Car,
  CheckCircle2,
  Clock3,
  FileText,
  Image as ImageIcon,
  Package,
  Pencil,
  ShieldCheck,
  Truck,
  Wallet,
  XCircle,
} from "lucide-react";

const VEHICLE_TYPES: Record<string, { label: string; Icon: typeof Car }> = {
  bike: { label: "Bike", Icon: Bike },
  auto: { label: "Auto", Icon: Car },
  car: { label: "Car", Icon: Car },
  loading: { label: "Loading vehicle", Icon: Package },
  truck: { label: "Truck", Icon: Truck },
};

export default async function PartnerFleetPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/");

  const partner = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      role: true,
      ownedVehicle: {
        select: {
          type: true,
          vehicleModel: true,
          number: true,
          imageUrl: true,
          baseFare: true,
          pricePerKM: true,
          waitingCharge: true,
          status: true,
          rejectionReason: true,
          updatedAt: true,
        },
      },
      partnerDocs: {
        select: {
          aadharUrl: true,
          rcUrl: true,
          licenseUrl: true,
          status: true,
          rejectionReason: true,
        },
      },
    },
  });

  if (!partner || (partner.role !== "vendor" && partner.role !== "partner")) {
    redirect("/");
  }

  const vehicle = partner.ownedVehicle;
  const documents = partner.partnerDocs;
  const vehicleMeta = vehicle ? VEHICLE_TYPES[vehicle.type] ?? VEHICLE_TYPES.car : null;
  const VehicleIcon = vehicleMeta?.Icon ?? Car;

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950">
      <Nav />
      <main className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 lg:px-8">
        <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">Partner workspace</p>
            <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">My Fleet</h1>
            <p className="mt-2 max-w-xl text-sm text-zinc-500">
              Your registered vehicle, pricing, and verification documents.
            </p>
          </div>
          <Link
            href="/partner/onboard/vehicle"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-zinc-950 px-4 text-sm font-semibold text-white transition hover:bg-zinc-800"
          >
            <Pencil size={15} /> {vehicle ? "Edit vehicle details" : "Add vehicle"}
          </Link>
        </header>

        {!vehicle ? (
          <section className="rounded-3xl border border-dashed border-zinc-300 bg-white px-6 py-16 text-center shadow-sm">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-100 text-zinc-500">
              <Truck size={25} />
            </div>
            <h2 className="mt-5 text-xl font-bold">No vehicle registered yet</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-500">
              Add your vehicle details to start your partner setup. You can add its photo and pricing during setup.
            </p>
            <Link href="/partner/onboard/vehicle" className="mt-6 inline-flex h-11 items-center rounded-xl bg-zinc-950 px-5 text-sm font-semibold text-white hover:bg-zinc-800">
              Register a vehicle
            </Link>
          </section>
        ) : (
          <>
            <section className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm">
              <div className="grid lg:grid-cols-[1.05fr_1fr]">
                <div className="relative min-h-64 bg-zinc-100 lg:min-h-[340px]">
                  {vehicle.imageUrl ? (
                    // Uploaded vehicle photos are hosted externally.
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={vehicle.imageUrl} alt={`${vehicle.vehicleModel} vehicle`} className="absolute inset-0 h-full w-full object-cover" />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-zinc-400">
                      <ImageIcon size={36} strokeWidth={1.5} />
                      <span className="text-xs font-semibold">Vehicle photo not added</span>
                    </div>
                  )}
                  <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/70 bg-white/90 px-3 py-1.5 text-xs font-bold shadow-sm backdrop-blur">
                    <VehicleIcon size={14} /> {vehicleMeta?.label}
                  </div>
                </div>

                <div className="flex flex-col p-5 sm:p-7 lg:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Registered vehicle</p>
                      <h2 className="mt-1 text-2xl font-black tracking-tight">{vehicle.vehicleModel}</h2>
                      <p className="mt-2 inline-flex rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono text-sm font-bold tracking-wider text-zinc-700">
                        {vehicle.number}
                      </p>
                    </div>
                    <StatusBadge status={vehicle.status} />
                  </div>

                  {vehicle.status === "rejected" && vehicle.rejectionReason && (
                    <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800">
                      <p className="font-bold">Update requested</p>
                      <p className="mt-1">{vehicle.rejectionReason}</p>
                    </div>
                  )}

                  <div className="mt-7 border-t border-zinc-100 pt-5">
                    <div className="mb-3 flex items-center gap-2 text-sm font-bold">
                      <Wallet size={16} className="text-zinc-500" /> Pricing
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <Price label="Base fare" value={vehicle.baseFare} />
                      <Price label="Per km" value={vehicle.pricePerKM} />
                      <Price label="Waiting / min" value={vehicle.waitingCharge} />
                    </div>
                    <FleetPricingEditor pricing={{
                      baseFare: vehicle.baseFare,
                      pricePerKm: vehicle.pricePerKM,
                      waitingCharge: vehicle.waitingCharge,
                      imageUrl: vehicle.imageUrl ?? undefined,
                      status: vehicle.status,
                      rejectionReason: vehicle.rejectionReason ?? undefined,
                    }} />
                  </div>
                  <p className="mt-auto pt-6 text-[11px] text-zinc-400">
                    Details last updated {vehicle.updatedAt.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                  </p>
                </div>
              </div>
            </section>

            {vehicle.status === "rejected" && (
              <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-amber-900">Update the vehicle details or pricing, then resubmit for review.</p>
                <Link href="/partner/onboard/vehicle" className="shrink-0 text-sm font-bold text-amber-950 underline underline-offset-4">Update vehicle</Link>
              </div>
            )}

            <section className="mt-8">
              <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="text-xl font-black tracking-tight">Verification documents</h2>
                  <p className="mt-1 text-sm text-zinc-500">Documents submitted for partner and vehicle verification.</p>
                </div>
                <div className="flex items-center gap-3">
                  {documents && <StatusBadge status={documents.status} />}
                  <Link href="/partner/onboard/documents" className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-600 hover:text-zinc-950">
                    <Pencil size={14} /> Update
                  </Link>
                </div>
              </div>

              {documents ? (
                <div className="grid gap-4 md:grid-cols-3">
                  <DocumentCard label="Aadhaar / ID proof" url={documents.aadharUrl} />
                  <DocumentCard label="Vehicle RC" url={documents.rcUrl} />
                  <DocumentCard label="Driving licence" url={documents.licenseUrl} />
                </div>
              ) : (
                <div className="flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3">
                    <div className="rounded-xl bg-zinc-100 p-2.5 text-zinc-600"><FileText size={18} /></div>
                    <div>
                      <p className="text-sm font-bold">No documents submitted</p>
                      <p className="mt-1 text-xs text-zinc-500">Upload Aadhaar, vehicle RC, and driving licence.</p>
                    </div>
                  </div>
                  <Link href="/partner/onboard/documents" className="inline-flex h-10 items-center justify-center rounded-xl bg-zinc-950 px-4 text-sm font-semibold text-white hover:bg-zinc-800">Upload documents</Link>
                </div>
              )}

              {documents?.status === "rejected" && documents.rejectionReason && (
                <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                  <p className="font-bold">Document update requested</p>
                  <p className="mt-1">{documents.rejectionReason}</p>
                </div>
              )}
            </section>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const config = status === "approved"
    ? { label: "Approved", className: "border-emerald-200 bg-emerald-50 text-emerald-700", Icon: CheckCircle2 }
    : status === "rejected"
      ? { label: "Needs update", className: "border-red-200 bg-red-50 text-red-700", Icon: XCircle }
      : status === "pending"
        ? { label: "Under review", className: "border-amber-200 bg-amber-50 text-amber-800", Icon: Clock3 }
        : { label: "Not submitted", className: "border-zinc-200 bg-zinc-50 text-zinc-600", Icon: ShieldCheck };
  const Icon = config.Icon;
  return <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold ${config.className}`}><Icon size={13} />{config.label}</span>;
}

function Price({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl bg-zinc-50 p-3">
      <p className="text-[10px] font-semibold uppercase leading-4 tracking-wide text-zinc-400">{label}</p>
      <p className="mt-1 text-sm font-black">₹{value.toLocaleString("en-IN")}</p>
    </div>
  );
}

function DocumentCard({ label, url }: { label: string; url: string }) {
  const extensionlessUrl = url.split("?")[0].toLowerCase();
  const isPdf = extensionlessUrl.endsWith(".pdf");
  const isImage = /\.(jpe?g|png|webp|gif)$/.test(extensionlessUrl);

  return (
    <article className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
      <div className="flex items-center justify-between gap-2 border-b border-zinc-100 px-4 py-3">
        <div className="flex items-center gap-2 text-sm font-bold"><FileText size={15} className="text-zinc-500" />{label}</div>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-700">Uploaded</span>
      </div>
      <div className="flex h-44 items-center justify-center bg-zinc-50">
        {isImage ? (
          // Document URLs are uploaded by the partner and served from storage.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={url} alt={label} className="h-full w-full object-contain" />
        ) : isPdf ? (
          <iframe src={url} title={label} className="h-full w-full" />
        ) : (
          <div className="flex flex-col items-center gap-2 text-zinc-400"><FileText size={30} /><span className="text-xs">Document preview unavailable</span></div>
        )}
      </div>
      <a href={url} target="_blank" rel="noreferrer" className="block border-t border-zinc-100 px-4 py-3 text-center text-xs font-bold text-zinc-600 hover:bg-zinc-50 hover:text-zinc-950">
        Open document
      </a>
    </article>
  );
}

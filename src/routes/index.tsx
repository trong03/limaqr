import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Building2, BadgeCheck, Copy, Check, Navigation } from "lucide-react";

import logoAsset from "../assets/logo-qh.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Công ty TNHH Sản xuất và Thương mại LIMA" },
      { name: "description", content: "Thông tin công ty LIMA - MST 5400510318. Địa chỉ: Tổ 12, KCN bờ trái sông Đà, Phường Hòa Bình, Tỉnh Phú Thọ, Việt Nam." },
      { property: "og:title", content: "Công ty TNHH Sản xuất và Thương mại LIMA" },
      { property: "og:description", content: "Thông tin công ty LIMA - MST 5400510318. Địa chỉ: Tổ 12, KCN bờ trái sông Đà, Phường Hòa Bình, Tỉnh Phú Thọ, Việt Nam." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: logoAsset.url },
      { name: "twitter:image", content: logoAsset.url },
    ],
  }),
  component: CompanyInfoPage,
});

const COMPANY = {
  name: "CÔNG TY TNHH SẢN XUẤT VÀ THƯƠNG MẠI LIMA",
  taxId: "5400510318",
  address:
    "Tổ 12, khu công nghiệp bờ trái sông Đà, Phường Hòa Bình, Tỉnh Phú Thọ, Việt Nam",
};

function CompanyInfoPage() {
  const [copied, setCopied] = useState(false);

  const handleCopyTaxId = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY.taxId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for browsers that block clipboard
    }
  };

  const handleOpenMap = () => {
    const query = encodeURIComponent(COMPANY.address);
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, "_blank");
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background p-4 sm:p-6">
      {/* Background glows */}
      <div className="pointer-events-none absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-gold/15 blur-[100px]" />
      <div className="pointer-events-none absolute -right-24 bottom-1/4 h-72 w-72 rounded-full bg-gold/10 blur-[100px]" />

      <article className="relative w-full max-w-md overflow-hidden rounded-[2rem] border border-gold/15 bg-card shadow-2xl shadow-gold/10">
        {/* Gold top accent */}
        <div className="h-1.5 w-full bg-gradient-to-r from-gold-dark via-gold to-gold-dark" />

        <header className="relative px-8 pb-6 pt-10 text-center">
          <span className="inline-flex items-center rounded-full border border-gold/25 bg-gold/5 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-gold">
            Thông tin doanh nghiệp
          </span>
          <p className="mt-4 text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Sản phẩm được sản xuất tại
          </p>
          <h1 className="mt-3 text-xl font-extrabold leading-tight tracking-tight text-gold sm:text-2xl">
            {COMPANY.name}
          </h1>
        </header>

        <section className="space-y-3 px-6 py-2">
          <InfoRow
            icon={<Building2 className="h-5 w-5 text-gold" />}
            label="Mã số thuế"
            value={
              <button
                onClick={handleCopyTaxId}
                className="group inline-flex items-center gap-2 font-bold text-gold-foreground transition-colors hover:text-gold"
                aria-label="Sao chép mã số thuế"
              >
                {COMPANY.taxId}
                {copied ? (
                  <Check className="h-4 w-4 text-green-600" />
                ) : (
                  <Copy className="h-4 w-4 opacity-60 group-hover:opacity-100" />
                )}
              </button>
            }
          />

          <InfoRow
            icon={<BadgeCheck className="h-5 w-5 text-gold" />}
            label="Loại hình"
            value="Công ty TNHH"
          />

          <InfoRow
            icon={<MapPin className="h-5 w-5 text-gold" />}
            label="Địa chỉ"
            value={COMPANY.address}
          />
        </section>

        <footer className="px-6 pb-8 pt-6">
          <button
            onClick={handleOpenMap}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold-dark via-gold to-gold-light px-5 py-4 text-sm font-bold text-gold-foreground shadow-lg shadow-gold/25 transition-all hover:brightness-110 active:scale-[0.98]"
          >
            <Navigation className="h-4 w-4" />
            Chỉ đường đến công ty
          </button>
        </footer>
      </article>
    </main>
  );
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-4 rounded-2xl border border-gold/10 bg-gold/5 p-4 transition-colors hover:bg-gold/10">
      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold/15">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          {label}
        </p>
        <div className="mt-1 text-sm font-semibold leading-relaxed text-foreground">
          {value}
        </div>
      </div>
    </div>
  );
}

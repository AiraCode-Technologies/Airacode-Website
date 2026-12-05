import type { Metadata } from "next";
import Link from "next/link";
import RedirectTo from "@/components/RedirectTo";

// The case studies page became Products (our own, real work). Old links still work: static
// export can't do server redirects, so this page forwards visitors on the client.
export const metadata: Metadata = {
  title: "Products | AIRACODE",
  alternates: { canonical: "https://airacode.online/products" },
  robots: { index: false, follow: true },
};

export default function CaseStudiesRedirectPage() {
  return (
    <main className="flex-1 flex items-center justify-center p-8 text-center">
      <RedirectTo href="/products" />
      <p className="text-sm text-[#4b5563] dark:text-[#9ca3af]">
        This page has moved.{" "}
        <Link href="/products" className="font-bold text-[#cf3d1d] underline">
          See our products
        </Link>
      </p>
    </main>
  );
}

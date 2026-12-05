import type { Metadata } from "next";
import Link from "next/link";
import RedirectTo from "@/components/RedirectTo";

// Former case study pages: kept only so old links still land somewhere useful.
const OLD_SLUGS = ["fintech-fraud-detection", "healthtech-clinical-triage", "retail-black-friday-scale", "logistics-ai-dispatch"];

export const dynamicParams = false;

export function generateStaticParams() {
  return OLD_SLUGS.map((slug) => ({ slug }));
}

export const metadata: Metadata = {
  title: "Products | AIRACODE",
  alternates: { canonical: "https://airacode.online/products" },
  robots: { index: false, follow: true },
};

export default function OldCaseStudyPage() {
  return (
    <main className="flex-1 flex items-center justify-center p-8 text-center">
      <RedirectTo href="/products" />
      <p className="text-sm text-[#4b5563] dark:text-[#9ca3af]">
        This page has moved.{" "}
        <Link href="/products" className="font-bold text-[#eb4a2d] underline">
          See our products
        </Link>
      </p>
    </main>
  );
}

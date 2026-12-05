import Link from "next/link";
import { Globe, Sparkles, Cpu, Bot, ArrowRight } from "lucide-react";
import { servicesData } from "@/data/servicesData";

const iconMap: Record<string, React.ElementType> = { Globe, Sparkles, Cpu, Bot };

export default function ServicesGrid({ limit }: { limit?: number }) {
  const services = limit ? servicesData.slice(0, limit) : servicesData;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 w-full">
      {services.map((service) => {
        const Icon = iconMap[service.iconName] || Bot;
        return (
          <Link
            key={service.id}
            href={`/services#${service.id}`}
            className="clay-card p-6 flex flex-col gap-3 group"
          >
            <span className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#cf3d1d]/10 text-[#cf3d1d] dark:text-[#ff7a5c]">
              <Icon className="w-5 h-5" />
            </span>
            <h3 className="text-lg font-bold text-[#1e2530] dark:text-[#f3f4f6] leading-snug">{service.title}</h3>
            <p className="text-sm text-[#4b5563] dark:text-[#9ca3af] leading-relaxed">{service.description}</p>
            <span className="mt-auto pt-2 text-sm font-semibold text-[#cf3d1d] dark:text-[#ff7a5c] inline-flex items-center gap-1">
              What&apos;s included
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </Link>
        );
      })}
    </div>
  );
}

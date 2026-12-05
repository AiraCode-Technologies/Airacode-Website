"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  ArrowRight, 
  CheckCircle2, 
} from "lucide-react";
import { servicesData } from "@/data/servicesData";
import SocialIcons from "./SocialIcons";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [isSubscribing, setIsSubscribing] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || isSubscribing) return;
    setIsSubscribing(true);
    const subRef = "SUB-" + Math.random().toString(36).substring(2, 8).toUpperCase();
    const timestampStr = new Date().toUTCString();

    try {
      await fetch("https://formsubmit.co/ajax/nagarajendra432@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({
          email: email,
          subscriberEmail: email,
          tracking_id: subRef,
          _subject: `New newsletter subscriber: ${email}`,
          _replyto: email,
          _template: "table",
          "Subscription Type": "Newsletter",
          "Subscriber Email": email,
          "Tracking Reference": subRef,
          "Subscribed At": timestampStr,
          _autoresponse: `Hi there,

Thanks for subscribing to AIRACODE updates.

Now and then we'll send a short note when we launch something new or learn something worth sharing. No spam, and you can unsubscribe any time by replying "unsubscribe".

If you have a project in mind, just reply to this email.

The AIRACODE team
https://airacode.online`,
        }),
      });
    } catch (_) {
      // Non-blocking fallback
    } finally {
      setIsSubscribing(false);
      setSubscribed(true);
      setTimeout(() => {
        setEmail("");
      }, 4000);
    }
  };

  const company = [
    { label: "Products", href: "/products" },
    { label: "Blogs", href: "/blogs" },
    { label: "How we work", href: "/solutions" },
    { label: "Tools we use", href: "/services#stack" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];
  const linkClass = "text-white/60 hover:text-white transition-colors";

  return (
    <footer className="relative mt-10 bg-[#0a0c11] text-white/70 overflow-hidden w-full isolate">
      <div aria-hidden className="absolute inset-0 dark-grid -z-10 [mask-image:linear-gradient(to_bottom,#000,transparent_70%)]" />
      <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-8 pt-16 sm:pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          <div className="lg:col-span-6 space-y-6">
            <Link href="/" className="inline-flex items-center gap-2.5" aria-label="AIRACODE home">
              <Image src="/logo-icon.png" alt="" width={36} height={36} className="w-9 h-9 object-contain" unoptimized />
              <span className="text-xl font-bold tracking-tight text-white">
                AIRA<span className="text-glow">CODE</span>
              </span>
            </Link>
            <p className="text-base leading-relaxed max-w-md">
              A small software studio. We build our own products, and websites, web apps and custom AI agents for businesses.
            </p>
            <a
              href="https://sawari.airacode.online/"
              target="_blank"
              rel="noopener"
              className="group inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 hover:bg-white/[0.06] transition-colors"
            >
              <span className="w-2 h-2 rounded-full bg-[#34d399]" />
              <span className="text-sm">
                <span className="block text-white font-semibold">Sawari · Drive Hyderabad</span>
                <span className="block text-white/50">Our free 3D driving simulator, live now</span>
              </span>
              <ArrowRight className="w-4 h-4 text-white/50 group-hover:translate-x-0.5 transition-transform" />
            </a>

            <div className="pt-2 max-w-md">
              <label htmlFor="footer-email" className="block text-sm font-semibold text-white mb-2">
                Occasional updates from the studio
              </label>
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  id="footer-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  required
                  className="flex-1 px-4 py-2.5 text-sm bg-white/5 rounded-xl text-white placeholder-white/35 border border-white/10 focus:outline-none focus:border-[#ff7a5c]"
                />
                <button
                  type="submit"
                  disabled={isSubscribing}
                  aria-label="Subscribe"
                  className="clay-btn clay-btn-coral px-4 py-2 text-sm disabled:opacity-60"
                >
                  {subscribed ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : isSubscribing ? (
                    <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <ArrowRight className="w-4 h-4" />
                  )}
                </button>
              </form>
              {subscribed && (
                <p className="mt-2.5 text-sm text-[#34d399]" role="status">
                  You&apos;re subscribed. Check your inbox.
                </p>
              )}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white mb-4">Services</h3>
            <ul className="space-y-2.5 text-sm">
              {servicesData.map((service) => (
                <li key={service.id}>
                  <Link href={`/services#${service.id}`} className={linkClass}>
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-2.5 text-sm">
              {company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <a href="mailto:contact@airacode.online" className="mt-6 inline-block text-sm font-semibold text-white hover:text-[#ff9a5a]">
              contact@airacode.online
            </a>
            <SocialIcons className="mt-4" />
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-white/45">
          <span>© {new Date().getFullYear()} AIRACODE Technologies. All rights reserved.</span>
          <div className="flex items-center gap-5 flex-wrap">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
            <a href="/sitemap.xml" className="hover:text-white transition-colors">Sitemap</a>
            <a href="/llms.txt" className="hover:text-white transition-colors">LLMs.txt</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

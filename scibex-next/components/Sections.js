"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { divisions, leaders } from "@/lib/site-data";
import { Reveal, Stagger, StaggerItem, SectionHead, DivisionIcon } from "@/components/UI";
import { normalizeProductName } from "@/lib/product-name.mjs";

const accentBg = {
  medical: "bg-gradient-to-br from-medical to-navy",
  emerald: "bg-gradient-to-br from-emerald-bright to-emerald",
  gold: "bg-gradient-to-br from-[#d98032] to-gold",
  navy: "bg-gradient-to-br from-navy to-[#3a2f6e]",
};

// --- Division cards grid ---
export function DivisionGrid({ showCta = true, showLogos = false }) {
  return (
    <Stagger className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {divisions.map((d) => (
        <StaggerItem key={d.slug}>
          <div className="group bg-white border border-navy/10 rounded-[10px] p-8 h-full flex flex-col relative overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
            <div className="absolute left-0 top-0 h-[3px] w-full bg-gradient-to-r from-medical to-emerald scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
            {showLogos && d.logo ? (
              <div className="relative mb-5 h-40 w-full overflow-hidden rounded-[9px] border border-navy/10 bg-white">
                <Image
                  src={d.logo}
                  alt={`${d.name} logo`}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-contain p-3"
                />
              </div>
            ) : (
              <div className={`w-14 h-14 rounded-[9px] grid place-items-center mb-5 text-white ${accentBg[d.accent]}`}>
                <DivisionIcon type={d.icon} />
              </div>
            )}
            <span className="text-[0.72rem] tracking-[0.16em] uppercase text-medical font-semibold">
              {d.kicker}
            </span>
            <h3 className="text-[1.4rem] mt-2 mb-3 text-navy">{d.name}</h3>
            <p className="text-slate text-sm mb-5 grow">{d.summary}</p>
            <div className="flex flex-wrap gap-1.5 mb-5">
              {d.tags.map((t) => (
                <span key={t} className="text-xs bg-paper text-slate px-2.5 py-1 rounded-full">
                  {normalizeProductName(t)}
                </span>
              ))}
            </div>
            <Link
              href={`/${d.slug}`}
              className="text-sm font-semibold text-navy inline-flex items-center gap-2 group-hover:gap-3 group-hover:text-medical transition-all"
            >
              Explore division <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </StaggerItem>
      ))}
      {showCta && (
        <StaggerItem>
          <div className="bg-gradient-to-br from-navy to-navy-mid text-white rounded-[10px] p-8 h-full flex flex-col justify-center">
            <h3 className="text-white text-[1.4rem]">Partner across the entire group</h3>
            <p className="text-slate-300 text-sm my-3">
              Distributors, manufacturers and investors can engage with one or every division
              through a single point of contact.
            </p>
            <Link href="/contact" className="btn btn-gold self-start">
              Start a conversation
            </Link>
          </div>
        </StaggerItem>
      )}
    </Stagger>
  );
}

export function LeadershipBlock() {
  return (
    <Stagger className="leadership-grid">
        {leaders.map((l, i) => (
          <StaggerItem key={l.name}>
            <article className="leader-card">
              <span className="leader-card-index" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3>{l.name}</h3>
                <p>{l.role}</p>
              </div>
            </article>
          </StaggerItem>
        ))}
      </Stagger>
  );
}

// --- Generic CTA band ---
export function CtaBand({ title, text, buttonLabel = "Contact Us", href = "/contact" }) {
  return (
    <section className="bg-navy-deep relative overflow-hidden py-20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_75%_30%,rgba(16,128,106,0.2),transparent_70%)]" />
      <div className="wrap relative z-10 text-center max-w-2xl mx-auto">
        <Reveal>
          <h2 className="text-white text-[clamp(1.8rem,3.4vw,2.6rem)] mb-4">{title}</h2>
          <p className="text-slate-300 mb-7">{text}</p>
          <Link href={href} className="btn btn-gold">
            {buttonLabel}
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

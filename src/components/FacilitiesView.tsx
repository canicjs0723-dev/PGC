"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import PageHero from "@/components/PageHero";
import PageTabs from "@/components/PageTabs";
import { Container, SectionLabel } from "@/components/ui";
import { CabinetGlyph, EntrancePanel, GlyphIcon, WallSwitch } from "@/components/FacilityArt";
import { type Appliance, type ApplianceCategory, facilitiesContent } from "@/content/facilities";
import { useL } from "@/i18n/client";

const pad = (n: number) => String(n).padStart(2, "0");

function NumberTag({ n }: { n: number }) {
  return <span className="absolute left-3 top-3 bg-charcoal px-2 py-1 text-[0.6875rem] font-medium text-white">{pad(n)}</span>;
}

function SectionHead({ eyebrow, title, titleId, body, children }: { eyebrow: string; title: string; titleId?: string; body: ReactNode; children?: ReactNode }) {
  return (
    <div className="grid gap-6 md:grid-cols-12 md:items-end">
      <div className="md:col-span-6">
        <SectionLabel>{eyebrow}</SectionLabel>
        <h2 id={titleId} className="mt-5 font-serif text-[40px] font-light leading-none md:text-[56px]">
          {title}
        </h2>
        {children}
      </div>
      <p className="text-[15px] leading-relaxed text-charcoal/70 md:col-span-5 md:col-start-8">{body}</p>
    </div>
  );
}

function Dot({ className = "bg-accent" }: { className?: string }) {
  return <span aria-hidden className={`mt-2.5 size-1.5 shrink-0 rounded-full ${className}`} />;
}

function ApplianceCard({ item, index, categoryLabel }: { item: Appliance; index: number; categoryLabel: string }) {
  const { appliancesIntro: t } = facilitiesContent(useL());
  return (
    <li className="flex flex-col border border-line bg-white">
      <div className="relative grid aspect-[16/9] place-items-center overflow-hidden bg-beige/70 text-accent sm:aspect-[4/3]">
        <Image
          src={item.photo}
          alt={item.name}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className={item.fit === "contain" ? "bg-white object-contain p-6" : "object-cover"}
        />
        <NumberTag n={index + 1} />
      </div>
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <p className="text-[0.6875rem] uppercase tracking-[0.18em] text-accent">{categoryLabel}</p>
        <h3 className="mt-2 font-serif text-[1.375rem] leading-tight">{item.name}</h3>
        <p className="mt-1 text-[0.8125rem] text-charcoal/55">{item.ko}</p>
        <p className="mt-4 text-[0.875rem] leading-relaxed text-charcoal/75">{item.description}</p>
        <div className="min-h-5 flex-1" />
        <div className={`grid gap-2 ${item.manual ? "grid-cols-2" : ""}`}>
          <a
            href={item.video}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-charcoal px-3 py-3 text-[0.75rem] uppercase tracking-[0.12em] text-white transition-colors hover:bg-navy md:text-[0.8125rem]"
          >
            <svg viewBox="0 0 24 24" className="size-4 shrink-0" aria-hidden>
              <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="1.4" />
              <path d="M10 8.5v7l5.5-3.5z" fill="currentColor" />
            </svg>
            {t.video}
            <span className="sr-only">{t.videoSr(item.name)}</span>
          </a>
          {item.manual && (
            <a
              href={item.manual}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-charcoal px-3 py-3 text-[0.75rem] uppercase tracking-[0.12em] text-charcoal transition-colors hover:bg-charcoal hover:text-white md:text-[0.8125rem]"
            >
              <svg viewBox="0 0 24 24" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" aria-hidden>
                <path d="M6 3h8l4 4v14H6z" />
                <path d="M14 3v4h4M9 12h6M9 16h6" strokeLinecap="round" />
              </svg>
              {t.manual}
              <span className="sr-only">{t.manualSr(item.name)}</span>
            </a>
          )}
        </div>
        {item.videoNote && <p className="mt-2 text-[0.75rem] text-charcoal/50">{item.videoNote}</p>}
      </div>
    </li>
  );
}

function ControlCard({ n, title, art, children }: { n: number; title: string; art: ReactNode; children: ReactNode }) {
  return (
    <article className="flex flex-col border border-line bg-white">
      <div className="relative flex h-[260px] items-center justify-center gap-4 overflow-hidden bg-beige/70 px-6 pb-6 pt-9">
        {art}
        <NumberTag n={n} />
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <h3 className="font-serif text-[1.625rem] leading-tight">{title}</h3>
        <div className="mt-5 flex-1">{children}</div>
      </div>
    </article>
  );
}

function Steps({ steps, note }: { steps: string[]; note: string }) {
  return (
    <>
      <ol className="space-y-3">
        {steps.map((s, i) => (
          <li key={s} className="flex gap-3 text-[0.9375rem] leading-relaxed text-charcoal/80">
            <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-charcoal text-[0.75rem] font-medium text-white">{i + 1}</span>
            <span>{s}</span>
          </li>
        ))}
      </ol>
      <p className="mt-5 border-t border-charcoal/10 pt-4 text-[0.8125rem] leading-relaxed text-charcoal/60">{note}</p>
    </>
  );
}

export default function FacilitiesView() {
  const L = useL();
  const { filters, categoryLabel, appliances, sections, appliancesIntro, controls, kitchen, waste } = facilitiesContent(L);
  const [filter, setFilter] = useState<ApplianceCategory | "all">("all");

  return (
    <>
      <PageHero
        tall
        label={L("Information", "周边信息")}
        title={L("Facilities", "设施")}
        subtitle={L("Appliances, switches, kitchen storage and waste sorting in Units 403 & 404.", "403、404室内家电、开关、厨房收纳与垃圾分类指南。")}
        image="/images/404-dining-lounge.png"
        alt={L("Dining lounge and kitchen in Unit 404", "404室的餐厅与厨房")}
        position="50% 60%"
      />

      <PageTabs
        label={L("Information", "周边信息")}
        items={[
          { label: L("Location", "位置"), href: "/information/location", active: false },
          { label: L("Neighborhood", "周边"), href: "/information/neighborhood", active: false },
          { label: L("Facilities", "设施"), href: "/information/facilities", active: true },
        ]}
      />

      {/* Home appliances, with a room filter */}
      <section id="appliances" className="scroll-mt-24 bg-warm-white py-20 md:py-28">
        <Container>
          <SectionHead
            eyebrow={appliancesIntro.eyebrow}
            title={appliancesIntro.title}
            body={
              <>
                {appliancesIntro.body}
                <span className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[0.8125rem] uppercase tracking-[0.14em] text-charcoal">
                  {sections.map((s, i) => (
                    <a key={s.id} href={`#${s.id}`} className={i === 0 ? "border-b border-charcoal pb-0.5" : "border-b border-charcoal/30 pb-0.5 hover:border-charcoal"}>
                      {s.label}
                      {i > 0 && <> <span aria-hidden>↓</span></>}
                    </a>
                  ))}
                </span>
              </>
            }
          />

          <div className="mt-12">
            <fieldset className="flex flex-wrap gap-2">
              <legend className="sr-only">{appliancesIntro.filterLegend}</legend>
              {filters.map((f) => (
                <label key={f.key} className="cursor-pointer">
                  <input
                    type="radio"
                    name="facility-category"
                    value={f.key}
                    checked={filter === f.key}
                    onChange={() => setFilter(f.key)}
                    className="peer sr-only"
                  />
                  <span className="block rounded-full border border-charcoal/20 bg-white px-4 py-2 text-[0.8125rem] tracking-[0.04em] text-charcoal/75 transition-colors hover:border-charcoal peer-checked:border-charcoal peer-checked:bg-charcoal peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-[3px] peer-focus-visible:outline-charcoal">
                    {f.label}
                  </span>
                </label>
              ))}
            </fieldset>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {appliances.map((item, i) =>
                filter === "all" || filter === item.category ? (
                  <ApplianceCard key={item.photo} item={item} index={i} categoryLabel={categoryLabel[item.category]} />
                ) : null,
              )}
            </ul>
          </div>

          <p className="mt-10 text-[12px] leading-relaxed text-warm-gray">
            {appliancesIntro.footnote}{" "}
            <a
              href={appliancesIntro.fullGuide.href}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap border-b border-warm-gray/60 text-charcoal/70 hover:text-charcoal"
            >
              {appliancesIntro.fullGuide.label} ↗
            </a>
          </p>
        </Container>
      </section>

      {/* Wall switch and entrance panel */}
      <section id="room-controls" className="scroll-mt-24 bg-ivory py-20 md:py-28">
        <Container>
          <SectionHead eyebrow={controls.eyebrow} title={controls.title} body={controls.body} />

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            <ControlCard n={1} title={controls.heating.title} art={<WallSwitch highlight="heating" label={controls.heating.art} className="h-[190px] w-auto max-w-full shrink" />}>
              <Steps steps={controls.heating.steps} note={controls.heating.note} />
            </ControlCard>
            <ControlCard
              n={2}
              title={controls.lights.title}
              art={
                <>
                  <WallSwitch highlight="lights" label={controls.lights.art} className="h-[150px] w-auto max-w-[66%] shrink" />
                  <EntrancePanel highlightHallway label={controls.lights.panelArt} className="h-[170px] w-auto max-w-[30%] shrink" />
                </>
              }
            >
              <Steps steps={controls.lights.steps} note={controls.lights.note} />
            </ControlCard>
            <ControlCard n={3} title={controls.panel.title} art={<EntrancePanel label={controls.panel.art} className="h-[200px] w-auto max-w-full shrink" />}>
              <ul className="divide-y divide-charcoal/10 border-y border-charcoal/10">
                {controls.panel.buttons.map((b) => (
                  <li key={b.ko} className="flex items-start gap-3 py-3">
                    <GlyphIcon glyph={b.glyph} color={b.glyph === "gas" ? "#c4532f" : "#a07c49"} className="mt-0.5 size-6 shrink-0" />
                    <span className="min-w-0">
                      <span className="block text-[0.9375rem] font-medium text-charcoal">
                        {b.name} <span className="font-normal text-charcoal/50">· {b.ko}</span>
                      </span>
                      <span className="block text-[0.8125rem] leading-relaxed text-charcoal/65">{b.text}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </ControlCard>
          </div>

          <div role="note" className="mt-5 grid gap-6 border border-[#e3cf9c] bg-[#f8efd8] p-6 md:grid-cols-12 md:items-center md:p-8">
            <div className="flex items-center gap-4 md:col-span-4">
              <svg viewBox="0 0 24 24" className="size-10 shrink-0 text-[#a36a12]" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden>
                <path d="M12 3 2.5 20h19z" />
                <path d="M12 10v4.5M12 17.2v.3" strokeLinecap="round" />
              </svg>
              <div>
                <p className="text-[0.6875rem] uppercase tracking-[0.18em] text-[#8a5a10]">{controls.gas.eyebrow}</p>
                <h3 className="mt-1 font-serif text-[1.5rem] leading-tight">{controls.gas.title}</h3>
                <p className="mt-1 text-[0.8125rem] text-charcoal/60">{controls.gas.screen}</p>
              </div>
            </div>
            <ul className="space-y-2 text-[0.9375rem] leading-relaxed text-charcoal/80 md:col-span-8">
              {controls.gas.points.map((p) => (
                <li key={p} className="flex gap-3">
                  <Dot className="bg-[#a36a12]" />
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 grid bg-charcoal text-white md:grid-cols-[auto_1fr]">
            <p className="flex items-center gap-3 border-b border-white/10 px-6 py-5 font-serif text-[1.375rem] md:border-b-0 md:border-r md:px-8">{controls.glance.title}</p>
            <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
              {controls.glance.items.map((g) => (
                <li key={g.label} className="flex items-center gap-3 border-b border-white/10 px-5 py-4 lg:border-b-0 lg:border-l lg:first:border-l-0">
                  <GlyphIcon glyph={g.glyph} color="#d4b27a" className="size-6 shrink-0" />
                  <span>
                    <span className="block text-[0.6875rem] uppercase tracking-[0.16em] text-white/55">{g.label}</span>
                    <span className="block text-[0.875rem]">{g.value}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <details className="group mt-8">
            <summary className="inline-flex cursor-pointer list-none items-center gap-2 border-b border-charcoal/40 pb-0.5 text-[0.8125rem] uppercase tracking-[0.14em] hover:border-charcoal [&::-webkit-details-marker]:hidden">
              {controls.original.label}
              <span aria-hidden className="transition-transform group-open:rotate-180">
                ↓
              </span>
            </summary>
            <div className="mt-6 max-w-[760px] border border-line bg-white p-3">
              <Image src="/images/facilities/switch-guide-ko.webp" alt={controls.original.alt} width={1055} height={1491} sizes="(min-width: 800px) 760px, 100vw" className="h-auto w-full" />
            </div>
          </details>
        </Container>
      </section>

      {/* Unit 403 kitchen cabinets */}
      <section id="kitchen-storage" aria-labelledby="kitchen-storage-title" className="scroll-mt-24 bg-warm-white py-20 md:py-28">
        <Container>
          <SectionHead eyebrow={kitchen.eyebrow} title={kitchen.title} titleId="kitchen-storage-title" body={kitchen.body}>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-charcoal px-3.5 py-1.5 text-[0.75rem] font-medium uppercase tracking-[0.14em] text-white">
              <span aria-hidden className="size-1.5 rounded-full bg-accent" />
              {kitchen.badge}
            </p>
          </SectionHead>

          <figure className="mt-12 border border-line bg-white p-2 md:p-3">
            <div className="relative overflow-hidden">
              <Image src="/images/facilities/kitchen-cabinets.webp" alt={kitchen.photoAlt} width={1536} height={772} sizes="(min-width: 1320px) 1240px, 100vw" className="h-auto w-full" />
              {kitchen.cabinets.map((c, i) => (
                <span
                  key={c.x}
                  aria-hidden
                  className="absolute grid size-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white bg-charcoal text-[0.75rem] font-semibold text-white shadow-[0_6px_16px_-6px_rgba(0,0,0,0.6)] md:size-11 md:text-[0.9375rem]"
                  style={{ left: `${c.x}%`, top: "26%" }}
                >
                  {pad(i + 1)}
                </span>
              ))}
            </div>
          </figure>

          <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {kitchen.cabinets.map((c, i) => (
              <li key={c.ko} className="flex items-start justify-between gap-4 border border-line bg-white p-5 md:p-6">
                <span>
                  <span className="block text-[0.6875rem] uppercase tracking-[0.18em] text-accent">
                    {kitchen.cabinetLabel} {pad(i + 1)}
                  </span>
                  <span className="mt-2 block font-serif text-[1.375rem] leading-tight">{c.name}</span>
                  <span className="mt-1 block text-[0.8125rem] text-charcoal/55">{c.ko}</span>
                  <span className="mt-3 block text-[0.8125rem] leading-relaxed text-charcoal/70">{c.text}</span>
                </span>
                <span className="text-accent">
                  <CabinetGlyph icon={c.icon} className="size-7" />
                </span>
              </li>
            ))}
          </ul>

          <p className="mt-5 flex items-center gap-3 bg-beige/60 px-5 py-4 text-[0.875rem] text-charcoal/75">
            <svg viewBox="0 0 24 24" className="size-5 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <circle cx="12" cy="12" r="9" />
              <path d="M12 11v5M12 8v.2" />
            </svg>
            {kitchen.note}
          </p>
        </Container>
      </section>

      {/* Waste sorting, from the unit down to B1 */}
      <section id="waste-recycling" aria-labelledby="waste-recycling-title" className="scroll-mt-24 bg-ivory py-20 md:py-28">
        <Container>
          <SectionHead eyebrow={waste.eyebrow} title={waste.title} titleId="waste-recycling-title" body={waste.body} />

          <ul className="mt-12 grid gap-5 sm:grid-cols-2">
            {waste.steps.map((s, i) => (
              <li key={s.photo} className="flex flex-col border border-line bg-white">
                <div className="relative aspect-[4/3] overflow-hidden bg-beige/70">
                  <Image src={s.photo} alt={s.alt} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
                  <NumberTag n={i + 1} />
                </div>
                <div className="flex flex-1 flex-col p-5 md:p-7">
                  <p className="text-[0.6875rem] uppercase tracking-[0.18em] text-accent">{s.place}</p>
                  <h3 className="mt-2 font-serif text-[1.5rem] leading-tight">{s.title}</h3>
                  <p className="mt-1 text-[0.8125rem] text-charcoal/55">{s.ko}</p>
                  <ul className="mt-4 space-y-2 text-[0.9375rem] leading-relaxed text-charcoal/80">
                    {s.points.map((p) => (
                      <li key={p} className="flex gap-3">
                        <Dot />
                        {p}
                      </li>
                    ))}
                  </ul>
                  {s.card && (
                    <p role="note" className="mt-5 flex gap-3 border border-[#e3cf9c] bg-[#f8efd8] px-4 py-3 text-[0.875rem] leading-relaxed text-charcoal/85">
                      <svg viewBox="0 0 24 24" className="mt-0.5 size-5 shrink-0 text-[#a36a12]" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden>
                        <rect x="3" y="6" width="18" height="12" rx="2" />
                        <path d="M3 10h18M7 15h4" strokeLinecap="round" />
                      </svg>
                      {s.card}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}

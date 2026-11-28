"use client";
import Link from "next/link";

import Image from "next/image";
import { useState, useRef } from "react";
const views = [
  {
    id: "intelligence-demo",
    title: "Intelligence",
    label: "Ranked opportunities, with context",
    text: "Scores, source context and ranked research in one view.",
    width: 1440,
    height: 1000,
  },
  {
    id: "research",
    title: "Research",
    label: "Explore the event",
    text: "Discover research patterns and organise the next question.",
    width: 1655,
    height: 794,
  },
  {
    id: "ticker",
    title: "Ticker research",
    label: "Connect the company context",
    text: "Bring company events and historical records into the same investigation.",
    width: 1320,
    height: 823,
  },
];
export default function ProductExplorer({
  compact = false,
}: {
  compact?: boolean;
}) {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const current = views[index];
  return (
    <div className={`product-explorer ${compact ? "compact" : ""}`}>
      {!compact && (
        <div className="native-mobile-view">
          <p className="eyebrow">ACTUAL ANDROID PRIVATE INTERFACE</p>
          <Image
            src="/product/mobile-research-synthetic.png"
            width={720}
            height={1600}
            sizes="210px"
            alt="Actual Android private build with visibly labelled synthetic research records"
          />
          <div>
            <strong>Research on a smaller screen.</strong>
            <p>
              Historical private interface. Synthetic records, not live market
              data.
            </p>
            <Link href="/mobile">Explore mobile availability</Link>
          </div>
        </div>
      )}
      <div className="explorer-top">
        <span>
          OBTRIQ <span className="dim">/ WORKSPACE</span>
        </span>
        <span>Illustrative interface views</span>
      </div>
      <div
        className="explorer-tabs"
        role="tablist"
        aria-label="Explore product views"
      >
        {views.map((v, i) => (
          <button
            id={`tab-${v.id}`}
            role="tab"
            aria-selected={i === index}
            aria-controls={`panel-${v.id}`}
            tabIndex={i === index ? 0 : -1}
            key={v.id}
            onClick={() => setIndex(i)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                e.preventDefault();
                const n =
                  (i + (e.key === "ArrowRight" ? 1 : views.length - 1)) %
                  views.length;
                setIndex(n);
                document.getElementById(`tab-${views[n].id}`)?.focus();
              }
            }}
          >
            {v.title}
          </button>
        ))}
        <button
          className="expand-view"
          role="button"
          onClick={() => dialog.current?.showModal()}
        >
          Expand image
        </button>
      </div>
      <div
        role="tabpanel"
        id={`panel-${current.id}`}
        aria-labelledby={`tab-${current.id}`}
      >
        <div className="explorer-image">
          <Image
            loading="eager"
            src={
              current.id === "intelligence-demo"
                ? "/product/intelligence-native.jpg"
                : `/screenshots/${current.id}.png`
            }
            width={current.width}
            height={current.height}
            sizes="(max-width: 900px) 100vw, 850px"
            alt={
              current.id === "intelligence-demo"
                ? "Actual Obtriq Intelligence interface rendered with fictional companies and entirely synthetic example figures."
                : `Historical ${current.title} interface; values are not current or independently validated performance.`
            }
          />
        </div>
        <div className="explorer-caption">
          <strong>{current.label}</strong>
          <p>{current.text}</p>
        </div>
      </div>
      <p className="image-disclosure">
        Actual interface. Intelligence uses synthetic examples; other views are historical. Not a live feed or validated performance.
      </p>
      <dialog
        ref={dialog}
        className="image-dialog"
        aria-label={`${current.title} interface enlarged`}
      >
        <div>
          <strong>{current.title} · existing interface</strong>
          <button onClick={() => dialog.current?.close()}>Close image</button>
        </div>
        <Image
          src={
            current.id === "intelligence-demo"
              ? "/product/intelligence-native.jpg"
              : `/screenshots/${current.id}.png`
          }
          width={current.width}
          height={current.height}
          sizes="95vw"
          alt={`Enlarged Obtriq ${current.title} interface`}
        />
        <p>
          Synthetic or historical interface illustration. Displayed figures are
          not current or independently validated performance.
        </p>
      </dialog>
    </div>
  );
}

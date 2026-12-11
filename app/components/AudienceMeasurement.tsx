"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { classifyTraffic, classifyReferrer, pageGroup, audienceChoice, audiencePreferenceKey, saveAudienceChoice, isMeasurementPage } from "../../lib/site-events";

export default function AudienceMeasurement() {
  const path=usePathname(),[choice,setChoice]=useState<string|null>(null),[blocked,setBlocked]=useState(false);
  useEffect(()=>{const n=navigator as Navigator & {globalPrivacyControl?:boolean};setBlocked(n.doNotTrack==="1"||n.globalPrivacyControl===true);const read=()=>{try{setChoice(audienceChoice(localStorage.getItem(audiencePreferenceKey)));}catch{setChoice(null);}};read();window.addEventListener("obtriq-audience-choice",read);window.addEventListener("storage",read);return()=>{window.removeEventListener("obtriq-audience-choice",read);window.removeEventListener("storage",read);};},[]);
  useEffect(()=>{if(choice!=="yes"||blocked||!isMeasurementPage(path))return;const q=new URLSearchParams(location.search),traffic=classifyTraffic(q.get("utm_source")||classifyReferrer(document.referrer,location.origin),q.get("utm_campaign"));void fetch("/api/site-events",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({group:pageGroup(path),...traffic,consent:true}),credentials:"same-origin",redirect:"error"}).catch(()=>{});},[path,choice,blocked]);
  function choose(value:"yes"|"no"){try{saveAudienceChoice(value);}catch{}setChoice(value);}
  return <aside aria-label="Optional audience measurement" className="mx-auto max-w-6xl px-6 py-4 text-sm text-slate-400"><p>Optional audience measurement counts page views by broad page and campaign, without tracking cookies, account IDs, device fingerprints or full URLs. It does not measure unique people. <a href="/privacy" className="underline">Privacy</a></p>{blocked?<p>Your browser privacy preference is respected; measurement is off.</p>:<div className="mt-2 flex flex-wrap gap-4"><span>{choice==="yes"?"Audience measurement is on.":"Audience measurement is off."}</span><button type="button" onClick={()=>choose("yes")} disabled={choice==="yes"} className="underline disabled:opacity-50">Allow optional measurement</button><button type="button" onClick={()=>choose("no")} className="underline">{choice==="yes"?"Withdraw consent":"Keep it off"}</button></div>}</aside>;
}

"use client";
import { useEffect } from "react";

// Local acceptance instrumentation only. No network, cookies, identifiers or persistence.
// The server excludes this component from production releases.
export default function PreviewMetrics() {
  useEffect(() => {
    const target = document.documentElement.dataset;
    const observers: PerformanceObserver[] = [];
    target.previewMetrics = "local-browser-only";
    const fcp = performance.getEntriesByName("first-contentful-paint")[0];
    if (fcp) target.previewFcpMs = String(Math.round(fcp.startTime));
    let windowStart = 0, lastShift = 0, windowScore = 0, maxScore = 0;
    function observe(type: string, process: (entries: PerformanceEntry[]) => void) {
      try {
        const observer = new PerformanceObserver(list => process(list.getEntries()));
        observer.observe({ type, buffered: true });
        observers.push(observer);
      } catch { /* Unsupported browser entry types are reported as absent. */ }
    }
    observe("largest-contentful-paint", entries => {
      const last = entries.at(-1);
      if (last) target.previewLcpMs = String(Math.round(last.startTime));
    });
    observe("layout-shift", entries => {
      for (const item of entries) {
        const entry = item as PerformanceEntry & { value: number; hadRecentInput: boolean };
        if (entry.hadRecentInput) continue;
        if (entry.startTime - lastShift > 1000 || entry.startTime - windowStart > 5000) {
          windowScore = 0; windowStart = entry.startTime;
        }
        windowScore += entry.value;
        lastShift = entry.startTime;
        maxScore = Math.max(maxScore, windowScore);
      }
      target.previewCls = maxScore.toFixed(4);
    });
    target.previewCls = "0.0000";
    return () => { observers.forEach(observer => observer.disconnect()); };
  }, []);
  return null;
}

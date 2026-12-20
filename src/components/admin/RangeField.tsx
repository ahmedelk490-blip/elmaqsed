"use client";
import { useState } from "react";

/** Slider with its current value shown beside it. */
export default function RangeField({ name, value, min, max, unit = "%" }: { name: string; value: number; min: number; max: number; unit?: string }) {
  const [v, setV] = useState(value);
  return (
    <span className="mt-2 flex items-center gap-3">
      <input type="range" name={name} min={min} max={max} step={1} value={v} onChange={(e) => setV(Number(e.target.value))} className="w-full accent-sky-600" />
      <span dir="ltr" className="w-14 shrink-0 text-center text-sm font-semibold tabular-nums">{v}{unit}</span>
    </span>
  );
}

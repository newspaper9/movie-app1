"use client";

import { Button } from "@/components/ui/button";
import { hallIds } from "@/constants/hall";

type Props = {
  value: string;
  onChange: (hall: string) => void;
};

export function HallFilter({ value, onChange }: Props) {
  return (
    <div className="flex flex-wrap  gap-2">
      {["All", ...hallIds].map((h) => (
        <Button key={h} size="sm" variant={value === h ? "default" : "outline"} className="rounded-full" onClick={() => onChange(h)}>
          {h === "All" ? "All halls" : `Hall ${h}`}
        </Button>
      ))}
    </div>
  );
}

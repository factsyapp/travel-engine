"use client";
import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useStore } from "@/lib/store";
import { DISRUPTION_PRESETS } from "@/lib/constants";

const DISRUPT_MESSAGES = [
  "Re-routing your day…",
  "Checking crowd levels…",
  "Updating local tips…",
  "Recalculating travel times…",
  "Rebalancing the budget…",
];

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  prefilledDisruption?: string;
}

export default function DisruptDialog({ open, onOpenChange, prefilledDisruption }: Props) {
  const [selected, setSelected] = useState("");
  const [custom, setCustom] = useState("");
  const { itinerary, setItinerary, setLoading } = useStore();

  useEffect(() => {
    if (open && prefilledDisruption) {
      setCustom(prefilledDisruption);
      setSelected("");
    }
    if (!open) {
      setSelected("");
      setCustom("");
    }
  }, [open, prefilledDisruption]);

  const disruption = selected || custom.trim();

  async function handleSubmit() {
    if (!disruption || !itinerary) return;
    onOpenChange(false);

    let msgIdx = 0;
    setLoading(true, DISRUPT_MESSAGES[0]);
    const intervalId = setInterval(() => {
      msgIdx = (msgIdx + 1) % DISRUPT_MESSAGES.length;
      setLoading(true, DISRUPT_MESSAGES[msgIdx]);
    }, 2500);

    try {
      const res = await fetch("/api/disrupt-itinerary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ current: itinerary, disruption }),
      });
      if (!res.ok) throw new Error(await res.text());
      const updated = await res.json();
      setItinerary(updated);
    } catch (err) {
      console.error(err);
    } finally {
      clearInterval(intervalId);
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Disrupt your trip</DialogTitle>
          <DialogDescription>
            Real travel never goes to plan. Let AI adapt.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-2 mt-1">
          {DISRUPTION_PRESETS.map((preset) => (
            <button
              key={preset}
              onClick={() => {
                setSelected(selected === preset ? "" : preset);
                setCustom("");
              }}
              className={`w-full text-left p-3 rounded-lg border text-sm transition-all duration-200 ${
                selected === preset
                  ? "border-indigo-500 bg-indigo-50 text-indigo-900"
                  : "border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              {preset}
            </button>
          ))}

          <Textarea
            placeholder="Or describe your own disruption..."
            value={custom}
            onChange={(e) => {
              setCustom(e.target.value);
              setSelected("");
            }}
            rows={3}
            className="resize-none mt-1"
          />
        </div>

        <div className="flex justify-end pt-2">
          <Button
            onClick={handleSubmit}
            disabled={!disruption}
            className="bg-indigo-600 hover:bg-indigo-700 text-white disabled:opacity-50"
          >
            Adapt itinerary
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

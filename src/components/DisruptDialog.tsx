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
import { ArrowRight } from "lucide-react";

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

export default function DisruptDialog({
  open,
  onOpenChange,
  prefilledDisruption,
}: Props) {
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
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <span className="label-cap">When the world doesn&apos;t cooperate</span>
          <DialogTitle>
            What's <em className="not-italic font-display italic font-light text-accent">disrupted</em>?
          </DialogTitle>
          <DialogDescription>
            Pick a scenario, or describe your own. We&apos;ll re-plan only what
            needs re-planning — the rest of the trip stays.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-2 mt-1">
          {DISRUPTION_PRESETS.map((preset) => {
            const active = selected === preset;
            return (
              <button
                key={preset}
                onClick={() => {
                  setSelected(active ? "" : preset);
                  setCustom("");
                }}
                className={`w-full text-left p-3.5 rounded-xl border text-sm leading-snug transition-all duration-200 ${
                  active
                    ? "border-accent bg-accent-soft text-ink"
                    : "border-rule text-ink-soft hover:border-rule-strong hover:text-ink"
                }`}
              >
                <span className="flex items-start gap-2.5">
                  <span
                    className={`inline-block size-1.5 rounded-full mt-1.5 shrink-0 transition-colors ${
                      active ? "bg-accent" : "bg-rule-strong"
                    }`}
                  />
                  <span>{preset}</span>
                </span>
              </button>
            );
          })}

          <div className="pt-1">
            <span className="label-cap mb-2 block">Or, in your own words</span>
            <Textarea
              placeholder="A bus strike. The kids are tired. The light's perfect for sunset photos and we want to chase it…"
              value={custom}
              onChange={(e) => {
                setCustom(e.target.value);
                setSelected("");
              }}
              rows={3}
              className="resize-none"
            />
          </div>
        </div>

        <div className="flex items-center justify-between pt-1 -mt-1">
          <span className="text-[0.7rem] italic text-ink-muted">
            Updated activities will be flagged in the day list.
          </span>
          <Button
            variant="accent"
            size="lg"
            onClick={handleSubmit}
            disabled={!disruption}
          >
            Adapt itinerary
            <ArrowRight />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

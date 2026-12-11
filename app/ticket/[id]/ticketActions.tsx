"use client";

import { useState } from "react";
import { Download, Share2 } from "lucide-react";
import { toPng } from "html-to-image";

import { Button } from "@/components/ui/button";

export const TicketActions = ({ ticketId, movieTitle }: { ticketId: string; movieTitle: string }) => {
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleDownload = async () => {
    const node = document.getElementById("ticket-card");
    if (!node || busy) return;

    setBusy(true);
    try {
      const dataUrl = await toPng(node, { pixelRatio: 2, cacheBust: true });
      const link = document.createElement("a");
      link.download = `ticket-${ticketId}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Could not save the image. Please try again or share the ticket link:", err);
    } finally {
      setBusy(false);
    }
  };

  const handleShare = async () => {
    const url = window.location.href;

    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: movieTitle, text: `My ticket for ${movieTitle}`, url });
        return;
      } catch {
        // cancel hiisen bol clipboard ruu shiljine
      }
    }

    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mt-6 space-y-3">
      <div>
        <p className="font-semibold">Save your ticket before you leave.</p>
        <p className="text-sm text-muted-foreground">Download it or take a screenshot with the QR code visible.</p>
      </div>

      <div className="flex gap-3">
        <Button className="h-12 flex-1" onClick={handleDownload} disabled={busy}>
          <Download />
          {busy ? "Preparing..." : "Download ticket"}
        </Button>
        <Button variant="outline" className="h-12" onClick={handleShare}>
          <Share2 />
          {copied ? "Link copied" : "Share"}
        </Button>
      </div>
    </div>
  );
};

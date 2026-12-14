"use client";

import { useState } from "react";
import { ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatMoney } from "@/app/movie/[id]/libs/pricing";
import { saveTicket } from "@/lib/cloud-storage";

export const ReserveDialog = (props: ReserveDialogProps) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const phoneValid = /^\d{8}$/.test(phone);
  const canSubmit = name.trim().length >= 2 && phoneValid;
  const seatIds = props.seats.map((seat) => seat.id).join(", ");

  const handleOpenChange = (open: boolean) => {
    if (!open) setSaveError(null);
    props.onOpenChange(open);
  };

  const handleConfirm = async () => {
    if (!canSubmit || saving) return;

    setSaving(true);
    setSaveError(null);

    try {
      const result = await saveTicket({
        movieId: props.movieId,
        movieTitle: props.movieTitle,
        poster: props.poster,
        hall: props.hall,
        dateText: props.dateText,
        time: props.time,
        seats: props.seats,
        total: props.total,
        customerName: name.trim(),
        customerPhone: phone,
      });

      // Server "ok: false" butsaasan bol (jishee n suudal avagdsan) dialog dotor haruulna
      if (!result.ok) {
        setSaveError(result.error);
        return;
      }

      props.onConfirmed(result.id);
    } catch (error) {
      console.error("Failed to save ticket:", error);
      setSaveError("Unable to save your ticket. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={props.open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold tracking-tight">You’re almost there.</DialogTitle>
          <DialogDescription>Add your details to reserve these seats. No payment is collected in this learning app.</DialogDescription>
        </DialogHeader>

        <div className="rounded-2xl border p-5">
          <p className="font-semibold">{props.movieTitle}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {props.dateText} · {props.time} · Seats {seatIds}
          </p>
          <div className="mt-4 flex items-center justify-between border-t pt-4">
            <span>
              {props.seats.length} {props.seats.length === 1 ? "ticket" : "tickets"}
            </span>
            <span className="font-semibold">{formatMoney(props.total)}</span>
          </div>
        </div>

        <div className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="fullName">
              Full name <span aria-hidden="true">*</span>
            </Label>
            <Input id="fullName" placeholder="Your full name" value={name} onChange={(event) => setName(event.target.value)} className="h-12" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">
              Phone number <span aria-hidden="true">*</span>
            </Label>
            <Input id="phone" inputMode="numeric" maxLength={8} placeholder="99112233" value={phone} onChange={(event) => setPhone(event.target.value.replace(/\D/g, ""))} className="h-12" />
            <p className="text-sm text-muted-foreground">Enter your 8-digit phone number.</p>
          </div>
        </div>

        {saveError && (
          <p role="alert" className="text-sm text-destructive">
            {saveError}
          </p>
        )}

        <Button size="lg" className="h-12 w-full" disabled={!canSubmit || saving} onClick={handleConfirm}>
          <ShieldCheck />
          {saving ? "Booking..." : `Confirm booking · ${formatMoney(props.total)}`}
        </Button>

        <p className="text-center text-sm text-muted-foreground">Keep your ticket link private. Your QR code is your entry pass.</p>
      </DialogContent>
    </Dialog>
  );
};

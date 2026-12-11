"use client";

import { useState } from "react";
import { Play } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export const TrailerButton = ({ title, trailerUrl }: { title: string; trailerUrl: string | null }) => {
  const [open, setOpen] = useState(false);

  if (!trailerUrl) return null;

  const videoId = new URL(trailerUrl).searchParams.get("v");

  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        <Play /> Watch trailer
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-4xl">
          <DialogHeader>
            <DialogTitle>{title} · Official trailer</DialogTitle>
          </DialogHeader>
          <div className="aspect-video w-full overflow-hidden rounded-lg">
            <iframe src={`https://www.youtube.com/embed/${videoId}?autoplay=1`} title={`${title} trailer`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen className="h-full w-full" />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

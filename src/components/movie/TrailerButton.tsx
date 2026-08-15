"use client";
import { useState } from "react";
import { Play } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

interface TrailerButtonProps {
  trailerKey: string;
}

export function TrailerButton({ trailerKey }: TrailerButtonProps) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="outline" size="lg" onClick={() => setOpen(true)}>
        <Play size={18} />
        Trailer
      </Button>
      <Modal open={open} onClose={() => setOpen(false)} maxWidth="max-w-4xl">
        <div className="aspect-video w-full">
          <iframe
            src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1&rel=0`}
            className="w-full h-full"
            allow="autoplay; fullscreen"
            allowFullScreen
            title="Trailer"
          />
        </div>
      </Modal>
    </>
  );
}

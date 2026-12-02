import React from "react";
import { cn } from "@/lib/utils";

// Full-resolution 4K transparent PNG — served as-is (no downscaling transform)
// so the mark stays razor-sharp at every size, including the scaled-up splash.
const LOGO_URL =
  "/media/logo.png";

export default function Logo({ className = "", inverted = false }) {
  return (
    <img
      src={LOGO_URL}
      alt="LConnectiQ"
      loading="eager"
      decoding="async"
      draggable={false}
      className={cn("block object-contain", inverted && "invert", className)}
    />
  );
}

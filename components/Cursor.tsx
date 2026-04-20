"use client";
import { useCursor } from "@/hooks/useCursor";

export default function Cursor() {
  useCursor();
  return (
    <>
      <div id="cursor" />
      <div id="cursor-ring" />
    </>
  );
}

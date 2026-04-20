"use client";

import { useState, useEffect } from "react";

interface Options {
  words: string[];
  typeSpeed?: number;
  deleteSpeed?: number;
  pauseDuration?: number;
}

export function useTypewriter({
  words,
  typeSpeed = 70,
  deleteSpeed = 35,
  pauseDuration = 2200,
}: Options) {
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const current = words[index];
    let timer: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayed.length < current.length) {
      timer = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), typeSpeed);
    } else if (!isDeleting && displayed.length === current.length) {
      timer = setTimeout(() => setIsDeleting(true), pauseDuration);
    } else if (isDeleting && displayed.length > 0) {
      timer = setTimeout(() => setDisplayed((p) => p.slice(0, -1)), deleteSpeed);
    } else {
      setIsDeleting(false);
      setIndex((i) => (i + 1) % words.length);
    }

    return () => clearTimeout(timer);
  }, [displayed, isDeleting, index, words, typeSpeed, deleteSpeed, pauseDuration]);

  return displayed;
}

import { useState } from "react";

export default function useCycle(length: number) {
  const [index, setIndex] = useState(0);

  function next() {
    setIndex((i) => (length === 0 ? 0 : (i + 1) % length));
  }

  function prev() {
    setIndex((i) => (length === 0 ? 0 : (i - 1 + length) % length));
  }

  function set(i: number) {
    if (i < 0) i = 0;
    if (i >= length) i = length - 1;
    setIndex(i);
  }

  return { index, next, prev, set };
}

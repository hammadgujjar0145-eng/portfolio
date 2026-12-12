import { useEffect, useState } from "react";

/** True only on capable desktop-class devices without reduced-motion or data-saver. */
export function useCanRender3D() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wide = window.matchMedia("(min-width: 900px)").matches;
    const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
    const weak = (nav.deviceMemory ?? 8) < 4 || (nav.hardwareConcurrency ?? 8) < 4 || !!nav.connection?.saveData;
    let webgl = false;
    try {
      const c = document.createElement("canvas");
      webgl = !!(c.getContext("webgl2") || c.getContext("webgl"));
    } catch {
      webgl = false;
    }
    setOk(!reduce && wide && !weak && webgl);
  }, []);
  return ok;
}

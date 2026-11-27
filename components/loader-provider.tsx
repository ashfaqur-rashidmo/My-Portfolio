"use client";

import { usePathname } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Loader } from "./loader";

type LoaderContextValue = {
  show: (label?: string, duration?: number) => void;
  hide: () => void;
};

const LoaderContext = createContext<LoaderContextValue>({
  show: () => {},
  hide: () => {},
});

export function useLoader() {
  return useContext(LoaderContext);
}

export function LoaderProvider({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState("Loading portfolio");
  const pathname = usePathname();
  const startedAt = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const firstRender = useRef(true);

  const show = useCallback((nextLabel = "Loading portfolio", duration?: number) => {
    startedAt.current = Date.now();
    setLabel(nextLabel);
    setVisible(true);
    if (timer.current) clearTimeout(timer.current);
    if (duration) {
      timer.current = setTimeout(() => setVisible(false), duration);
    }
  }, []);

  const hide = useCallback(() => {
    const elapsed = Date.now() - startedAt.current;
    const remaining = Math.max(0, 550 - elapsed);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setVisible(false), remaining);
  }, []);

  // First visit only — a brief branded intro, never on every reload.
  useEffect(() => {
    let isFirst = false;
    try {
      if (!sessionStorage.getItem("portfolio-intro")) {
        sessionStorage.setItem("portfolio-intro", "1");
        isFirst = true;
      }
    } catch {
      isFirst = true;
    }
    if (!isFirst) return;
    const frame = requestAnimationFrame(() => show("Preparing your experience", 1250));
    return () => cancelAnimationFrame(frame);
  }, [show]);

  // Internal navigation: keep the loader up until the route has settled.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    hide();
  }, [pathname, hide]);

  // Deployed links and in-site links trigger the loader globally.
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0) return;
      const anchor = (event.target as HTMLElement | null)?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#")) return;

      if (anchor.hasAttribute("data-loader")) {
        event.preventDefault();
        window.open(href, "_blank", "noopener,noreferrer");
        show(anchor.getAttribute("data-loader-label") || "Opening project", 1500);
        return;
      }

      if (
        href.startsWith("/") &&
        !href.startsWith("//") &&
        href !== pathname &&
        !anchor.hasAttribute("download")
      ) {
        show("Loading portfolio");
      }
    }

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, [pathname, show]);

  return (
    <LoaderContext.Provider value={{ show, hide }}>
      {children}
      <Loader visible={visible} label={label} />
    </LoaderContext.Provider>
  );
}

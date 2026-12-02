"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useContext, useLayoutEffect, useRef, type ComponentProps, type ReactNode } from "react";

const RouteMotion = createContext<((href: string, scroll?: boolean) => void) | null>(null);

export function PortfolioNavigation({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const complete = useRef<(() => void) | null>(null);
  const busy = useRef(false);

  useLayoutEffect(() => {
    complete.current?.();
  }, [pathname]);

  function navigate(href: string, scroll?: boolean) {
    if (busy.current) return;
    busy.current = true;
    const root = document.documentElement;
    root.dataset.routeMotion = "";

    const transition = document.startViewTransition(() => new Promise<void>((resolve) => {
      function finish() {
        window.clearTimeout(timeout);
        complete.current = null;
        resolve();
      }

      // Release the snapshot if a slow or failed route cannot commit promptly.
      const timeout = window.setTimeout(finish, 1200);
      complete.current = finish;
      router.push(href, { scroll });
    }));

    void transition.ready.catch(() => {});
    void transition.finished.catch(() => {}).finally(() => {
      delete root.dataset.routeMotion;
      busy.current = false;
    });
  }

  return <RouteMotion.Provider value={navigate}>{children}</RouteMotion.Provider>;
}

type PortfolioLinkProps = Omit<ComponentProps<typeof Link>, "href" | "onNavigate"> & { href: string };

export function PortfolioLink({ href, scroll, ...props }: PortfolioLinkProps) {
  const navigate = useContext(RouteMotion);
  const pathname = usePathname();

  return <Link {...props} href={href} scroll={scroll} onNavigate={(event) => {
    if (!navigate || !document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const destination = new URL(href, window.location.origin);
    if (destination.pathname.replace(/\/$/, "") === pathname?.replace(/\/$/, "")) return;
    event.preventDefault();
    navigate(href, scroll);
  }} />;
}

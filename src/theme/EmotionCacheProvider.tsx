"use client";

import createCache from "@emotion/cache";
import { CacheProvider } from "@emotion/react";
import { useServerInsertedHTML } from "next/navigation";
import { useState, type ReactNode } from "react";
import rtlPlugin from "stylis-plugin-rtl";
import { prefixer } from "stylis";

export function EmotionCacheProvider({
  children,
  direction,
}: {
  children: ReactNode;
  direction: "ltr" | "rtl";
}) {
  const [{ cache, flush }] = useState(() => {
    const cache = createCache({
      key: direction === "rtl" ? "muirtl" : "muiltr",
      stylisPlugins: direction === "rtl" ? [prefixer, rtlPlugin] : [prefixer],
      prepend: true,
    });
    cache.compat = true;

    const prevInsert = cache.insert;
    let inserted: string[] = [];
    cache.insert = (...args) => {
      const serialized = args[1];
      if (cache.inserted[serialized.name] === undefined) {
        inserted.push(serialized.name);
      }
      return prevInsert(...args);
    };

    const flush = () => {
      const prev = inserted;
      inserted = [];
      return prev;
    };

    return { cache, flush };
  });

  useServerInsertedHTML(() => {
    const names = flush();
    if (names.length === 0) return null;
    let styles = "";
    for (const name of names) {
      const value = cache.inserted[name];
      if (typeof value === "string") styles += value;
    }
    return (
      <style
        data-emotion={`${cache.key} ${names.join(" ")}`}
        dangerouslySetInnerHTML={{ __html: styles }}
      />
    );
  });

  return <CacheProvider value={cache} key={direction}>{children}</CacheProvider>;
}

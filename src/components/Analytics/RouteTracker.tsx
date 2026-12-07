import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

interface PageViewEvent {
  event: 'page_view';
  page_path: string;
  page_title: string;
}

declare global {
  interface Window {
    dataLayer?: PageViewEvent[];
  }
}

/**
 * Pushes a `page_view` event to the GTM data layer on every client-side
 * navigation. Configure a GA4 tag in GTM with a Custom Event trigger on
 * `page_view`. Fires once per route change, after the page's <title> updates.
 */
export const RouteTracker: React.FC = () => {
  const { pathname, search } = useLocation();
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    const path = `${pathname}${search}`;
    if (lastPath.current === path) return;
    lastPath.current = path;

    // Wait a tick so react-helmet-async has applied the new document.title.
    const id = window.setTimeout(() => {
      window.dataLayer = window.dataLayer ?? [];
      window.dataLayer.push({ event: 'page_view', page_path: path, page_title: document.title });
    }, 150);

    return () => {
      window.clearTimeout(id);
    };
  }, [pathname, search]);

  return null;
};

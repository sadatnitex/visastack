'use client';

import { formatDate } from '@visastack/i18n';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocale } from '../../components/i18n-provider';
import type { VersionNoticeCopy } from '../../components/version-notice';
import { type ProbeResult, StatusView } from './status-view';

/**
 * The public status page: polls the real health checks (`/api/health/live` and
 * `/api/health/ready`) and hands the answers to `StatusView`, which words them for a
 * visitor. Refreshes itself; the checks themselves are unchanged and still available
 * to monitoring tools.
 */

async function probe(path: string): Promise<ProbeResult> {
  try {
    const res = await fetch(path, { cache: 'no-store' });
    const data = (await res.json().catch(() => ({}))) as ProbeResult['data'];
    const statusValue = data.status;
    const status = typeof statusValue === 'string' ? statusValue : String(res.status);
    return { ok: res.ok, status, data };
  } catch {
    return { ok: false, status: 'unreachable', data: {} };
  }
}

export function StatusClient({
  versionNotice = null,
  paymentsNote = null,
}: {
  readonly versionNotice?: VersionNoticeCopy | null;
  /** Decided on the server (S19 step 0 round 2): which currencies take only test payments. */
  readonly paymentsNote?: string | null;
} = {}) {
  const [live, setLive] = useState<ProbeResult | null>(null);
  const [ready, setReady] = useState<ProbeResult | null>(null);
  const locale = useLocale();
  const [updatedAt, setUpdatedAt] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    const [l, r] = await Promise.all([probe('/api/health/live'), probe('/api/health/ready')]);
    setLive(l);
    setReady(r);
    // English keeps the browser's own time format; Bengali gets Bengali digits.
    const now = new Date();
    setUpdatedAt(
      locale === 'bn'
        ? formatDate(now, locale, { hour: 'numeric', minute: '2-digit', second: '2-digit' })
        : now.toLocaleTimeString(),
    );
    setLoading(false);
  }, [locale]);

  useEffect(() => {
    void refresh();
    // Each refresh runs two server functions, one of them a database check, so a tab left open
    // must stay cheap: check once a minute, and not at all while the tab is hidden.
    const id = setInterval(() => {
      if (!document.hidden) void refresh();
    }, 60000);
    const onVisible = () => {
      if (!document.hidden) void refresh();
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      clearInterval(id);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [refresh]);

  // A link to a place on this page (the footer's "About This Version") lands before the feature
  // list arrives; the list then pushes that place down, off a phone screen. Once the first answer
  // is on the page, bring the linked place back into view, once.
  const settled = useRef(false);
  useEffect(() => {
    if (ready === null || settled.current) return;
    settled.current = true;
    const target = decodeURIComponent(window.location.hash.slice(1));
    if (target) document.getElementById(target)?.scrollIntoView({ block: 'start' });
  }, [ready]);

  return (
    <StatusView
      live={live}
      ready={ready}
      updatedAt={updatedAt}
      loading={loading}
      onRefresh={() => void refresh()}
      versionNotice={versionNotice}
      paymentsNote={paymentsNote}
    />
  );
}

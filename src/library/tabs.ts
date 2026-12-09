// Two tabs of Dotwork on one Library: tell the other tab when this one opens a document it has open too.

const NAME = 'dotwork-open';

export interface Tabs { announce(id: string): void; close(): void }

/**
 * `announce(id)` tells every other tab that this one has opened `id`. `onOther(id)` is called here when another tab
 * announces a document this tab has open (`isOpen`), so both can say so. Does nothing where BroadcastChannel is missing.
 */
export function watchTabs(isOpen: (id: string) => boolean, onOther: (id: string) => void): Tabs {
  if (typeof BroadcastChannel === 'undefined') return { announce() {}, close() {} };
  const ch = new BroadcastChannel(NAME);
  // The tab that was already open answers once, so that both tabs say it (a reply is not answered).
  ch.onmessage = (e: MessageEvent) => {
    const { id, reply } = e.data ?? {};
    if (typeof id !== 'string' || !isOpen(id)) return;
    onOther(id);
    if (!reply) ch.postMessage({ id, reply: true });
  };
  return { announce: (id) => ch.postMessage({ id }), close: () => ch.close() };
}

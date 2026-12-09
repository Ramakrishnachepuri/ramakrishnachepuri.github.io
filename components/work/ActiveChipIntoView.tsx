"use client";

import { useEffect } from "react";

/** On small screens the filter scrolls sideways; this brings the selected option into view without moving the page. */
export default function ActiveChipIntoView({ listId }: { listId: string }) {
  useEffect(() => {
    const list = document.getElementById(listId);
    const active = list?.querySelector<HTMLElement>('a[aria-current="page"]');
    if (!list || !active || list.scrollWidth <= list.clientWidth) return;
    const li = active.parentElement as HTMLElement;
    const target = li.offsetLeft - (list.clientWidth - li.offsetWidth) / 2;
    list.scrollLeft = Math.max(0, target);
  }, [listId]);
  return null;
}

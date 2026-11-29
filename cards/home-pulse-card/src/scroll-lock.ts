/**
 * Keep the dashboard still while a popup is open (issue #32).
 *
 * A modal `<dialog>` blocks clicks on the page behind it, but not scrolling: a wheel or a swipe over the
 * backdrop, over a part of the popup that has nothing to scroll, or past the end of a list scrolls the
 * dashboard. The lock lets a gesture through only when something inside the popup can still scroll that
 * way, or when the element under the finger handles its own drag (a slider). Everything else is cancelled.
 *
 * Area Pulse Card has the original of this file (a card never imports another card's `src/`): change them together.
 */

/** What the lock needs to know about one element on the event's path. */
export interface ScrollBox {
  scrollTop: number;
  scrollHeight: number;
  clientHeight: number;
  scrollLeft: number;
  scrollWidth: number;
  clientWidth: number;
  overflowX: string;
  overflowY: string;
  /** Computed `touch-action`. */
  touchAction: string;
  /** Lower-case tag name, `type` and `role`, to spot sliders. */
  tag?: string;
  type?: string;
  role?: string;
}

const SCROLLS = /(auto|scroll|overlay)/;

/** Can this element scroll further in the direction of the gesture? `dx`/`dy` > 0 means right/down. */
export function canScroll(box: ScrollBox, dx: number, dy: number): boolean {
  if (Math.abs(dy) >= Math.abs(dx)) {
    if (!SCROLLS.test(box.overflowY) || box.scrollHeight <= box.clientHeight + 1) return false;
    return dy < 0 ? box.scrollTop > 0 : box.scrollTop + box.clientHeight < box.scrollHeight - 1;
  }
  if (!SCROLLS.test(box.overflowX) || box.scrollWidth <= box.clientWidth + 1) return false;
  return dx < 0 ? box.scrollLeft > 0 : box.scrollLeft + box.clientWidth < box.scrollWidth - 1;
}

/** An element that handles its own drag (a slider, a range input): leave its gestures alone. */
export function ownsGesture(box: ScrollBox): boolean {
  if (box.tag === "input" && box.type === "range") return true;
  if (box.role === "slider") return true;
  const ta = box.touchAction.trim();
  return ta !== "" && ta !== "auto" && ta !== "manipulation" && !/\bpan-y\b/.test(ta);
}

/**
 * Should this gesture be cancelled? `path` runs from the element under the pointer up to the dialog.
 * Touch gestures also pass through elements that handle their own drag.
 */
export function shouldBlock(path: ScrollBox[], dx: number, dy: number, touch: boolean): boolean {
  if (dx === 0 && dy === 0) return false;
  for (const box of path) {
    if (touch && ownsGesture(box)) return false;
    if (canScroll(box, dx, dy)) return false;
  }
  return true;
}

/** Keys that scroll the page when nothing focused takes them. */
const SCROLL_KEYS: Record<string, number> = { PageDown: 1, PageUp: -1, End: 1, Home: -1, ArrowDown: 1, ArrowUp: -1, " ": 1 };

function boxOf(el: Element): ScrollBox {
  const cs = getComputedStyle(el);
  const h = el as HTMLElement;
  return {
    scrollTop: h.scrollTop,
    scrollHeight: h.scrollHeight,
    clientHeight: h.clientHeight,
    scrollLeft: h.scrollLeft,
    scrollWidth: h.scrollWidth,
    clientWidth: h.clientWidth,
    overflowX: cs.overflowX,
    overflowY: cs.overflowY,
    touchAction: cs.touchAction,
    tag: el.tagName.toLowerCase(),
    type: (el as HTMLInputElement).type,
    role: el.getAttribute("role") ?? undefined,
  };
}

/** Takes keys itself: text fields, selects, editable content, sliders, buttons (Space). */
function takesKeys(el: Element, key: string): boolean {
  const tag = el.tagName.toLowerCase();
  if (tag === "input" || tag === "textarea" || tag === "select") return true;
  if ((el as HTMLElement).isContentEditable) return true;
  const role = el.getAttribute("role");
  if (role === "slider" || role === "spinbutton" || role === "listbox" || role === "menu") return true;
  return key === " " && (tag === "button" || role === "button" || role === "switch" || role === "checkbox");
}

/** Another dialog or popover on top of ours (HA's more-info, a confirmation): its own scrolling is its business. */
function inOtherLayer(path: EventTarget[], dialog: HTMLElement): boolean {
  for (const node of path) {
    if (node === dialog || !(node instanceof Element)) continue;
    if (node.matches("dialog[open], [popover]:popover-open, ha-dialog, ha-md-dialog, ha-wa-dialog, ha-adaptive-dialog")) return true;
  }
  return false;
}

/**
 * Lock the page's scroll for as long as `dialog` is open. Returns the function that releases it; call it on
 * every way of closing (the dialog's `close` event, the card leaving the page).
 *
 * The listeners sit on `window` (capturing, not passive): gestures over a modal dialog's backdrop are not
 * delivered to the dialog, and a touch swipe is committed to a scroller before the dialog would hear it.
 */
export function lockScroll(dialog: HTMLElement): () => void {
  /** The elements from the target up to our dialog, or `null` when the event is not inside it. */
  const pathIn = (ev: Event): Element[] | null => {
    const out: Element[] = [];
    for (const node of ev.composedPath()) {
      if (!(node instanceof Element)) continue;
      out.push(node);
      if (node === dialog) return out;
    }
    return null;
  };

  /** Block when the gesture is outside every popup, or inside ours with nothing left to scroll that way. */
  const block = (ev: Event, dx: number, dy: number, touch: boolean): boolean => {
    const path = pathIn(ev);
    if (path) return shouldBlock(path.map(boxOf), dx, dy, touch);
    return !inOtherLayer(ev.composedPath(), dialog);
  };

  const onWheel = (ev: WheelEvent) => {
    if (ev.ctrlKey) return; // pinch-zoom on a trackpad
    if (ev.cancelable && block(ev, ev.deltaX, ev.deltaY, false)) ev.preventDefault();
  };

  let lastX = 0;
  let lastY = 0;
  const onTouchStart = (ev: TouchEvent) => {
    const t = ev.touches[0];
    if (t) {
      lastX = t.clientX;
      lastY = t.clientY;
    }
  };
  const onTouchMove = (ev: TouchEvent) => {
    if (ev.touches.length !== 1) return; // two fingers: let the browser zoom
    const t = ev.touches[0];
    const dx = lastX - t.clientX;
    const dy = lastY - t.clientY;
    lastX = t.clientX;
    lastY = t.clientY;
    if (ev.cancelable && block(ev, dx, dy, true)) ev.preventDefault();
  };

  const onKey = (ev: KeyboardEvent) => {
    const dir = SCROLL_KEYS[ev.key];
    if (!dir || ev.defaultPrevented || ev.altKey || ev.ctrlKey || ev.metaKey) return;
    const path = pathIn(ev);
    if (!path) return; // focus is somewhere else (another dialog): leave it alone
    if (path.some((el) => takesKeys(el, ev.key))) return;
    if (shouldBlock(path.map(boxOf), 0, dir, false)) ev.preventDefault();
  };

  const opts = { capture: true, passive: false } as const;
  window.addEventListener("wheel", onWheel, opts);
  window.addEventListener("touchstart", onTouchStart, { capture: true, passive: true });
  window.addEventListener("touchmove", onTouchMove, opts);
  window.addEventListener("keydown", onKey, true);
  return () => {
    window.removeEventListener("wheel", onWheel, opts);
    window.removeEventListener("touchstart", onTouchStart, { capture: true });
    window.removeEventListener("touchmove", onTouchMove, opts);
    window.removeEventListener("keydown", onKey, true);
  };
}

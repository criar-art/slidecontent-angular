// Fullscreen API with the webkit prefix (older Safari)
type WebkitDocument = Document & {
  webkitFullscreenEnabled?: boolean;
  webkitFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => Promise<void> | void;
};
type WebkitElement = HTMLElement & { webkitRequestFullscreen?: () => Promise<void> | void };

export const FULLSCREEN_EVENTS = ["fullscreenchange", "webkitfullscreenchange"];

export function fullscreenSupported(doc: Document) {
  const d = doc as WebkitDocument;
  return Boolean(d.fullscreenEnabled || d.webkitFullscreenEnabled);
}

export function fullscreenElement(doc: Document) {
  const d = doc as WebkitDocument;
  return d.fullscreenElement ?? d.webkitFullscreenElement ?? null;
}

export function requestFullscreen(element: HTMLElement) {
  const el = element as WebkitElement;
  const request = el.requestFullscreen ?? el.webkitRequestFullscreen;
  // The browser may refuse (e.g. without a user gesture): nothing to do then
  return Promise.resolve(request?.call(el)).catch(() => {});
}

export function exitFullscreen(doc: Document) {
  const d = doc as WebkitDocument;
  const exit = d.exitFullscreen ?? d.webkitExitFullscreen;
  return Promise.resolve(exit?.call(d)).catch(() => {});
}

/** Focus from the keyboard pauses the animation; a mouse click on a button does not. */
export function isKeyboardFocus(element: EventTarget | null) {
  try {
    return element instanceof Element ? element.matches(":focus-visible") : false;
  } catch {
    return true;
  }
}

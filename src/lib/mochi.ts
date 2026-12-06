/**
 * A tiny event channel so page elements can tell Mochi (the bunny) what is
 * happening without knowing anything about her.
 */

export type MochiMood = "happy" | "wide"

export type MochiEvent =
  /** Show a speech bubble. With `once`, only the first time per visit. */
  | { type: "say"; text: string; once?: string; mood?: MochiMood }
  /** A happy hop, with an optional bubble. */
  | { type: "cheer"; text?: string; once?: string }
  /** Something interesting is happening: perk up and watch. */
  | { type: "watch" }

const EVENT = "mochi"

export function emitMochi(event: MochiEvent) {
  window.dispatchEvent(new CustomEvent<MochiEvent>(EVENT, { detail: event }))
}

export function onMochi(handler: (event: MochiEvent) => void) {
  const listener = (e: Event) => handler((e as CustomEvent<MochiEvent>).detail)
  window.addEventListener(EVENT, listener)
  return () => window.removeEventListener(EVENT, listener)
}

/** Remembers which one-off reactions already happened during this visit. */
export function firstTime(key: string) {
  try {
    const seen = new Set<string>(JSON.parse(sessionStorage.getItem("mochi-once") ?? "[]"))
    if (seen.has(key)) return false
    seen.add(key)
    sessionStorage.setItem("mochi-once", JSON.stringify([...seen]))
    return true
  } catch {
    return true
  }
}

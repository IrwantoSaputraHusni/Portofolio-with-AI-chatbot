/** Lets any button on the page open the Digital Twin chat (optionally with a question). */
export const TWIN_OPEN_EVENT = "digital-twin:open";

export type TwinOpenDetail = { prompt?: string };

export function openTwin(prompt?: string) {
  window.dispatchEvent(new CustomEvent<TwinOpenDetail>(TWIN_OPEN_EVENT, { detail: { prompt } }));
}

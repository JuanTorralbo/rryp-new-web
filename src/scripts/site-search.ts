/**
 * Arranque del buscador global. Va en todas las páginas y pesa muy poco: solo escucha
 * el botón de la lupa y los atajos (⌘K, Ctrl+K y «/»). La interfaz, sus estilos y el
 * índice de texto completo se descargan la primera vez que alguien abre el buscador
 * (o cuando acerca el ratón o el dedo a la lupa, para que se abra al instante).
 */

export {};

declare global {
  interface Window {
    RRYP_OPEN_SEARCH?: (query?: string) => void;
  }
}

type SearchUi = typeof import("./search-ui");
let ui: Promise<SearchUi> | null = null;

const load = () => (ui ??= import("./search-ui"));

function open(trigger?: HTMLElement | null, query?: string) {
  load()
    .then((m) => m.openSearch({ trigger: trigger ?? (document.activeElement as HTMLElement | null), query }))
    .catch(() => {
      ui = null;
    });
}

function isTyping(target: EventTarget | null) {
  const el = target as HTMLElement | null;
  return !!el && (el.isContentEditable || /^(input|textarea|select)$/i.test(el.tagName));
}

function initSearchTriggers() {
  const buttons = document.querySelectorAll<HTMLElement>("#rryp-search-open, [data-search-open]");
  buttons.forEach((button) => {
    button.addEventListener("click", () => open(button));
    for (const intent of ["pointerenter", "touchstart", "focus"] as const) {
      button.addEventListener(intent, () => void load().then((m) => m.prepare()).catch(() => (ui = null)), {
        once: true,
        passive: true,
      });
    }
  });

  window.RRYP_OPEN_SEARCH = (query?: string) => open(buttons[0] ?? null, query);

  document.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      open(buttons[0] ?? null);
    } else if (event.key === "/" && !event.metaKey && !event.ctrlKey && !event.altKey && !isTyping(event.target)) {
      event.preventDefault();
      open(buttons[0] ?? null);
    }
  });
}

initSearchTriggers();

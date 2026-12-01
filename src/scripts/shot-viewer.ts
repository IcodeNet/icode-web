// The screenshot viewer. Any <a data-shot> opens its large image in one shared
// native <dialog>. The dialog is built on first use, and the large image is
// requested only then. Notes, if the image has any, sit over it as numbered
// buttons and again as an ordered list; choosing one highlights the pair.
interface Note { x: number; y: number; title: string; text: string }
interface Explainer { title?: string; notes: Note[]; howItWorks?: string; useItInYourBusiness?: string }

let dialog: HTMLDialogElement | null = null;
let opener: HTMLElement | null = null;
let natural = false;
let markers: HTMLButtonElement[] = [];
let items: HTMLLIElement[] = [];
let listButtons: HTMLButtonElement[] = [];

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
}

function build(): HTMLDialogElement {
  const d = el("dialog", "shot-dialog");
  d.setAttribute("aria-labelledby", "shot-title");
  d.innerHTML = `
    <div class="shot-frame">
      <div class="shot-bar">
        <h2 class="shot-title" id="shot-title"></h2>
        <button type="button" class="button button-quiet shot-close" autofocus>Close<span class="visually-hidden"> larger view</span></button>
      </div>
      <div class="shot-body">
        <div class="shot-stage">
          <div class="shot-scroller" tabindex="0" role="region" aria-label="Screenshot, scrolls when shown at natural size">
            <div class="shot-canvas"></div>
          </div>
          <button type="button" class="button button-quiet shot-size" aria-pressed="false" hidden>Natural size</button>
        </div>
        <div class="shot-info"></div>
      </div>
    </div>`;
  document.body.append(d);
  d.querySelector(".shot-close")!.addEventListener("click", () => d.close());
  // A click outside the frame lands on the dialog itself: that is the backdrop.
  d.addEventListener("click", (e) => { if (e.target === d) d.close(); });
  d.addEventListener("close", onClose);
  d.querySelector(".shot-size")!.addEventListener("click", () => setNatural(!natural));
  enablePan(d.querySelector(".shot-scroller") as HTMLElement);
  window.addEventListener("resize", () => { if (d.open) updateSizeButton(); });
  return d;
}

function onClose() {
  document.documentElement.classList.remove("shot-open-lock");
  const canvas = dialog!.querySelector(".shot-canvas")!;
  canvas.replaceChildren();
  if (opener && document.contains(opener)) opener.focus();
  opener = null;
}

function enablePan(scroller: HTMLElement) {
  let startX = 0, startY = 0, left = 0, top = 0, active = false;
  scroller.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || !natural || (e.target as HTMLElement).closest("button")) return;
    active = true; startX = e.clientX; startY = e.clientY; left = scroller.scrollLeft; top = scroller.scrollTop;
    scroller.setPointerCapture(e.pointerId);
    scroller.classList.add("is-panning");
  });
  scroller.addEventListener("pointermove", (e) => {
    if (!active) return;
    scroller.scrollLeft = left - (e.clientX - startX);
    scroller.scrollTop = top - (e.clientY - startY);
  });
  const end = () => { active = false; scroller.classList.remove("is-panning"); };
  scroller.addEventListener("pointerup", end);
  scroller.addEventListener("pointercancel", end);
}

function setNatural(on: boolean) {
  natural = on;
  const canvas = dialog!.querySelector<HTMLElement>(".shot-canvas")!;
  const img = canvas.querySelector("img");
  const btn = dialog!.querySelector<HTMLButtonElement>(".shot-size")!;
  canvas.classList.toggle("is-natural", on);
  if (img) canvas.style.width = on ? `${img.naturalWidth || Number(img.getAttribute("width"))}px` : "";
  btn.setAttribute("aria-pressed", String(on));
  dialog!.querySelector(".shot-scroller")!.classList.toggle("is-natural", on);
}

// Offer natural size only when the picture is wider than the space it has.
function updateSizeButton() {
  const img = dialog!.querySelector<HTMLImageElement>(".shot-canvas img");
  const scroller = dialog!.querySelector<HTMLElement>(".shot-scroller")!;
  const btn = dialog!.querySelector<HTMLButtonElement>(".shot-size")!;
  if (!img) return;
  const nat = img.naturalWidth || Number(img.getAttribute("width"));
  const fitted = natural ? scroller.clientWidth : img.clientWidth;
  const show = natural || nat > fitted + 8;
  btn.hidden = !show;
}

function select(index: number | null, how?: { focus?: "marker" | "item"; scroll?: boolean }) {
  markers.forEach((m, i) => { m.setAttribute("aria-pressed", String(i === index)); m.classList.toggle("is-active", i === index); });
  items.forEach((li, i) => { li.classList.toggle("is-active", i === index); listButtons[i].setAttribute("aria-pressed", String(i === index)); });
  if (index === null) return;
  if (how?.focus === "marker") markers[index].focus();
  if (how?.focus === "item") listButtons[index].focus();
  if (how?.scroll !== false) {
    items[index].scrollIntoView({ block: "nearest" });
    if (natural) markers[index].scrollIntoView({ block: "nearest", inline: "nearest" });
  }
}

function move(kind: "marker" | "item", from: number, key: string) {
  const n = markers.length;
  let next = from;
  if (key === "ArrowRight" || key === "ArrowDown") next = (from + 1) % n;
  else if (key === "ArrowLeft" || key === "ArrowUp") next = (from - 1 + n) % n;
  else if (key === "Home") next = 0;
  else if (key === "End") next = n - 1;
  else return false;
  select(next, { focus: kind });
  return true;
}

function render(trigger: HTMLAnchorElement) {
  const d = dialog!;
  const href = trigger.getAttribute("href")!;
  const alt = trigger.dataset.shotAlt ?? "";
  const figure = trigger.closest("figure");
  const caption = trigger.dataset.shotCaption || figure?.querySelector("figcaption")?.textContent?.trim() || "";
  const noteScript = trigger.nextElementSibling?.matches("script[data-shot-notes]") ? trigger.nextElementSibling : null;
  const explainer: Explainer | null = noteScript ? JSON.parse(noteScript.textContent || "null") : null;
  const notes = explainer?.notes ?? [];

  // The heading is the short title written for the picture, else the caption's
  // first sentence. The caption is repeated below only when it says more.
  const title = explainer?.title || trigger.dataset.shotTitle || caption.split(/(?<=\.)\s/)[0].replace(/:$/, "") || "Screenshot";
  d.querySelector(".shot-title")!.textContent = title;
  d.classList.toggle("has-notes", notes.length > 0);

  const canvas = d.querySelector<HTMLElement>(".shot-canvas")!;
  canvas.replaceChildren();
  canvas.style.width = "";
  canvas.classList.remove("is-natural");
  natural = false;
  const w = Number(trigger.dataset.shotWidth) || 0;
  const h = Number(trigger.dataset.shotHeight) || 0;
  if (w && h) canvas.style.aspectRatio = `${w} / ${h}`; else canvas.style.aspectRatio = "";
  const img = el("img");
  img.alt = alt;
  if (w && h) { img.width = w; img.height = h; }
  img.decoding = "async";
  img.addEventListener("load", () => { canvas.style.aspectRatio = ""; updateSizeButton(); });
  img.src = href;
  canvas.append(img);

  markers = []; items = []; listButtons = [];
  const info = d.querySelector<HTMLElement>(".shot-info")!;
  info.replaceChildren();
  if (caption && caption !== title) info.append(el("p", "shot-caption", caption));

  if (notes.length) {
    info.append(el("h3", "shot-h", "Walk through the screen"));
    const ol = el("ol", "shot-notes");
    notes.forEach((n, i) => {
      const m = el("button", "shot-marker", String(i + 1));
      m.type = "button";
      m.setAttribute("aria-pressed", "false");
      m.style.left = `${n.x}%`;
      m.style.top = `${n.y}%`;
      m.setAttribute("aria-label", `Note ${i + 1}: ${n.title}`);
      m.addEventListener("focus", () => select(i, { scroll: false }));
      m.addEventListener("click", () => select(i));
      m.addEventListener("keydown", (e) => { if (move("marker", i, e.key)) e.preventDefault(); });
      canvas.append(m);
      markers.push(m);

      const li = el("li", "shot-note");
      const b = el("button", "shot-note-title", n.title);
      b.type = "button";
      b.setAttribute("aria-pressed", "false");
      b.addEventListener("focus", () => select(i, { scroll: false }));
      b.addEventListener("click", () => select(i));
      b.addEventListener("keydown", (e) => { if (move("item", i, e.key)) e.preventDefault(); });
      li.append(b, el("p", "shot-note-text", n.text));
      ol.append(li);
      items.push(li);
      listButtons.push(b);
    });
    info.append(ol);
  }
  if (explainer?.howItWorks) {
    info.append(el("h3", "shot-h", "How it works"), el("p", "shot-prose", explainer.howItWorks));
  }
  if (explainer?.useItInYourBusiness) {
    info.append(el("h3", "shot-h", "Using it in your business"), el("p", "shot-prose", explainer.useItInYourBusiness));
  }

  const size = d.querySelector<HTMLButtonElement>(".shot-size")!;
  size.hidden = true;
  size.setAttribute("aria-pressed", "false");
  d.querySelector<HTMLElement>(".shot-scroller")!.classList.remove("is-natural");
  d.querySelector<HTMLElement>(".shot-scroller")!.scrollTo(0, 0);
  d.querySelector<HTMLElement>(".shot-body")!.scrollTo(0, 0);
  d.scrollTo(0, 0);
}

document.addEventListener("click", (e) => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const trigger = (e.target as Element).closest<HTMLAnchorElement>("a[data-shot]");
  if (!trigger) return;
  e.preventDefault();
  opener = trigger;
  dialog ??= build();
  render(trigger);
  document.documentElement.classList.add("shot-open-lock");
  dialog.showModal();
});

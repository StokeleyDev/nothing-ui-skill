// <glyph-matrix>: circular dot display, no dependencies. Usage: references/components.md
// Load with <script src> or import it for its side effect; works from file:// too.
(() => {
const DIGITS = {
  0: "111101101101111", 1: "010110010010111", 2: "111001111100111", 3: "111001111001111",
  4: "101101111001001", 5: "111100111001111", 6: "111100111101111", 7: "111001001001001",
  8: "111101111101111", 9: "111101111001111", ":": "01010", "-": "000000111000000",
  "%": "101001010100101", " ": "000000000000000",
};
const NS = "http://www.w3.org/2000/svg";
const Base = globalThis.HTMLElement ?? class {};

class GlyphMatrix extends Base {
  static observedAttributes = ["size", "progress", "text", "label"];

  connectedCallback() { this.#build(); }
  attributeChangedCallback(name) {
    if (!this.isConnected) return;
    if (name === "size") this.#build(); else this.#sync();
  }

  get size() { return Math.min(49, Math.max(5, parseInt(this.getAttribute("size"), 10) || 25)); }

  /** Set every LED: fn(x, y, size) returns brightness 0..1. */
  draw(fn) {
    for (const led of this.leds ?? []) {
      const v = Math.min(1, Math.max(0, Number(fn(led.x, led.y, this.n)) || 0));
      led.el.setAttribute("opacity", (0.14 + 0.86 * v).toFixed(2));
    }
  }

  /** Centre rows of brightness digits, "0" (off) to "9" (full). "1" alone in 0/1 art is full. */
  bitmap(rows) {
    const binary = rows.every((r) => /^[01]*$/.test(r));
    const w = Math.max(...rows.map((r) => r.length));
    const x0 = Math.floor((this.n - w) / 2), y0 = Math.floor((this.n - rows.length) / 2);
    this.draw((x, y) => Number(rows[y - y0]?.[x - x0] ?? 0) / (binary ? 1 : 9));
  }

  #build() {
    const n = (this.n = this.size), c = (n - 1) / 2;
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", `0 0 ${n} ${n}`);
    svg.setAttribute("fill", "currentColor");
    svg.setAttribute("aria-hidden", "true");
    svg.style.cssText = "display:block;width:100%;height:100%";
    this.leds = [];
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      if ((x - c) ** 2 + (y - c) ** 2 > (n / 2) ** 2) continue;
      const el = document.createElementNS(NS, "circle");
      el.setAttribute("cx", x + 0.5); el.setAttribute("cy", y + 0.5); el.setAttribute("r", 0.38);
      svg.append(el);
      this.leds.push({ x, y, el });
    }
    this.replaceChildren(svg);
    this.#sync();
  }

  #sync() {
    const label = this.getAttribute("label");
    if (label) { this.setAttribute("role", "img"); this.setAttribute("aria-label", label); this.removeAttribute("aria-hidden"); }
    else { this.removeAttribute("role"); this.removeAttribute("aria-label"); this.setAttribute("aria-hidden", "true"); }
    if (this.hasAttribute("text")) this.#text(this.getAttribute("text"));
    else if (this.hasAttribute("progress")) this.#progress(Number(this.getAttribute("progress")) || 0);
    else this.draw(() => 0);
  }

  // Fills whole rows from the bottom: the row count whose area is closest to p.
  #progress(p) {
    const goal = this.leds.length * Math.min(1, Math.max(0, p));
    const count = (rows) => this.leds.filter((l) => l.y >= this.n - rows).length;
    let best = 0;
    for (let rows = 1; rows <= this.n; rows++) if (Math.abs(count(rows) - goal) < Math.abs(count(best) - goal)) best = rows;
    this.draw((x, y) => y >= this.n - best);
  }

  #text(text) {
    const rows = ["", "", "", "", ""];
    [...text].filter((ch) => ch in DIGITS).forEach((ch, i) => {
      const g = DIGITS[ch], w = g.length / 5;
      rows.forEach((_, r) => { rows[r] += (i ? "0" : "") + g.slice(r * w, r * w + w); });
    });
    const k = Math.max(1, Math.floor((this.n * 0.92) / Math.hypot(rows[0].length, 5)));
    this.bitmap(rows.flatMap((r) => Array(k).fill([...r].map((b) => b.repeat(k)).join(""))));
  }
}

globalThis.customElements?.get("glyph-matrix") ?? globalThis.customElements?.define("glyph-matrix", GlyphMatrix);
})();

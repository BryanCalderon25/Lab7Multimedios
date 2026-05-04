import { eventBus, EVENTS } from '../utils/event-bus.js';
import { formatTime } from '../utils/helpers.js';

export class HighlightList extends HTMLElement {
  constructor() {
    super();
    this._highlights = [];
    this._active = null;
  }

  set highlights(list) {
    this._highlights = list || [];
    this._active = null;
    this._render();
  }

  connectedCallback() {
    this.addEventListener('click', e => {
      const item = e.target.closest('[data-seconds]');
      if (!item) return;
      const seconds = Number(item.dataset.seconds);
      this._setActive(item);
      eventBus.emit(EVENTS.VIDEO_SEEK, { seconds });
    });
  }

  _setActive(el) {
    this.querySelectorAll('.highlight-item').forEach(i => i.classList.remove('is-active'));
    el.classList.add('is-active');
  }

  _render() {
    if (!this._highlights.length) {
      this.innerHTML = '<p class="text-muted" style="font-size:12px">No hay highlights disponibles.</p>';
      return;
    }

    this.innerHTML = `
      <div class="section-label">⚡ Highlights</div>
      <div class="highlights-grid">
        ${this._highlights.map(h => `
          <div class="highlight-item" data-seconds="${h.seconds}" title="Ir a ${formatTime(h.seconds)}">
            <span class="highlight-time">${formatTime(h.seconds)}</span>
            <span class="highlight-label">${h.label}</span>
            <span class="highlight-play-icon">▶</span>
          </div>`).join('')}
      </div>`;
  }
}

customElements.define('highlight-list', HighlightList);

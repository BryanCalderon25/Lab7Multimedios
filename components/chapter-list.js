export class ChapterList extends HTMLElement {
  constructor() {
    super();
    this._chapters = [];
  }

  set chapters(list) {
    this._chapters = list || [];
    this._render();
  }

  connectedCallback() {
    this.addEventListener('click', e => {
      const btn = e.target.closest('.chapter-toggle');
      if (!btn) return;
      const item = btn.closest('.chapter-item');
      item.classList.toggle('is-open');
    });
  }

  _render() {
    if (!this._chapters || !this._chapters.length) {
      this.innerHTML = '';
      return;
    }

    this.innerHTML = `
      <div class="content-divider"></div>
      <div class="section-label">📖 Capítulos</div>
      <div class="chapters-list">
        ${this._chapters.map((ch, i) => `
          <div class="chapter-item">
            <button class="chapter-toggle" aria-expanded="false">
              <span class="chapter-num">${String(i + 1).padStart(2, '0')}</span>
              <span>${ch.title}</span>
              <span class="chapter-arrow">▾</span>
            </button>
            <div class="chapter-body">${ch.description}</div>
          </div>`).join('')}
      </div>`;
  }
}

customElements.define('chapter-list', ChapterList);

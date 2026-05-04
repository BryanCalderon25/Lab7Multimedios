import { eventBus, EVENTS } from '../utils/event-bus.js';

export class SkillNode extends HTMLElement {
  constructor() {
    super();
    this._topic = null;
  }

  set topic(data) {
    this._topic = data;
    this.dataset.status  = data.status;
    this.dataset.topicId = data.id;
    this.dataset.phase   = data.phaseId;
    this._render();
  }

  connectedCallback() {
    this.addEventListener('click', this._handleClick.bind(this));
    this.setAttribute('tabindex', '0');
    this.addEventListener('keydown', e => { if (e.key === 'Enter') this._handleClick(); });
  }

  _handleClick() {
    if (!this._topic || this._topic.status === 'locked') return;
    document.querySelectorAll('skill-node').forEach(n => n.classList.remove('is-selected'));
    this.classList.add('is-selected');
    eventBus.emit(EVENTS.TOPIC_SELECTED, this._topic);
  }

  _render() {
    if (!this._topic) return;
    const { title } = this._topic;
    const initials = title.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();

    this.innerHTML = `
      <div class="node-box">
        <div class="node-icon">${initials}</div>
        <div class="node-title">${title}</div>
        <div class="node-pip"></div>
      </div>`;
  }
}

customElements.define('skill-node', SkillNode);

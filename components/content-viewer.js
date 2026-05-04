import { eventBus, EVENTS } from '../utils/event-bus.js';
import { CourseService }    from '../services/course-service.js';
import './video-player.js';
import './highlight-list.js';
import './chapter-list.js';

export class ContentViewer extends HTMLElement {
  connectedCallback() {
    this._renderEmpty();
    eventBus.on(EVENTS.TOPIC_SELECTED, topic => this._loadTopic(topic));
  }

  _loadTopic(topic) {
    const phase = CourseService.getPhaseByTopicId(topic.id);
    const accentColor = phase?.accentColor || '#6366f1';

    this.innerHTML = `
      <div class="content-wrapper">
        <!-- Topic Header -->
        <div class="topic-header">
          <div class="topic-phase-badge" style="color:${accentColor}; border-color:${accentColor}30; background:${accentColor}10">
            <span>◆</span> ${phase?.title || ''}
          </div>
          <h1 class="topic-title" style="color:${accentColor}">${topic.title}</h1>
          <p class="topic-desc">${topic.description}</p>
        </div>

        <div class="content-divider"></div>

        <!-- Video Title -->
        <div class="section-label">🎬 Video</div>
        <div class="video-title-bar">
          <span class="vt-icon">▶</span>
          <span>${topic.video?.title || ''}</span>
        </div>

        <!-- Video Player -->
        <video-player id="content-video-player"></video-player>

        <div class="content-divider"></div>

        <!-- Highlights -->
        <highlight-list id="content-highlights"></highlight-list>

        <!-- Chapters (optional) -->
        <chapter-list id="content-chapters"></chapter-list>
      </div>`;

    // Wire sub-components
    this.querySelector('video-player').videoId      = topic.video?.youtubeId;
    this.querySelector('highlight-list').highlights = topic.highlights;
    this.querySelector('chapter-list').chapters     = topic.chapters;
  }

  _renderEmpty() {
    this.innerHTML = `
      <div class="content-empty">
        <div class="content-empty-icon">🗺️</div>
        <h2>Selecciona un tema del mapa</h2>
        <p class="text-muted" style="font-size:13px;max-width:320px">
          Haz clic en cualquier nodo del árbol de habilidades para cargar su contenido aquí.
        </p>
      </div>`;
  }
}

customElements.define('content-viewer', ContentViewer);

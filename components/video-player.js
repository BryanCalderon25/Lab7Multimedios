import { eventBus, EVENTS } from '../utils/event-bus.js';

export class VideoPlayer extends HTMLElement {
  constructor() {
    super();
    this._videoId = null;
    this._player  = null;
    this._apiReady = false;
  }

  connectedCallback() {
    this._loadYTAPI();
    eventBus.on(EVENTS.VIDEO_SEEK, ({ seconds }) => this._seek(seconds));
  }

  _loadYTAPI() {
    if (window.YT && window.YT.Player) {
      this._apiReady = true;
      return;
    }
    if (!document.getElementById('yt-api-script')) {
      const s = document.createElement('script');
      s.id = 'yt-api-script';
      s.src = 'https://www.youtube.com/iframe_api';
      document.head.appendChild(s);
    }
    window.onYouTubeIframeAPIReady = () => { this._apiReady = true; };
  }

  set videoId(id) {
    if (this._videoId === id) return;
    this._videoId = id;
    this._render();
  }

  _render() {
    if (!this._videoId) { this.innerHTML = ''; return; }
    this.innerHTML = `
      <div class="video-container">
        <iframe
          id="yt-player-iframe"
          src="https://www.youtube.com/embed/${this._videoId}?enablejsapi=1&rel=0&modestbranding=1&color=white"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
          title="Video player">
        </iframe>
      </div>`;

    this._player = null;
    const tryBuild = () => {
      if (!this._apiReady || !window.YT || !window.YT.Player) {
        setTimeout(tryBuild, 300);
        return;
      }
      this._player = new window.YT.Player('yt-player-iframe', {});
    };
    tryBuild();
  }

  _seek(seconds) {
    if (this._player && typeof this._player.seekTo === 'function') {
      this._player.seekTo(seconds, true);
      this._player.playVideo?.();
    } else if (this._videoId) {
      // Fallback: reload iframe with start param
      const iframe = this.querySelector('iframe');
      if (iframe) {
        iframe.src = `https://www.youtube.com/embed/${this._videoId}?enablejsapi=1&rel=0&modestbranding=1&color=white&start=${seconds}&autoplay=1`;
      }
    }
  }
}

customElements.define('video-player', VideoPlayer);

import { CourseService } from '../services/course-service.js';
import './skill-map.js';
import './content-viewer.js';

export class AppLayout extends HTMLElement {
  connectedCallback() {
    const course = CourseService.getCourse();
    const total  = CourseService.getAllTopics().length;
    const done   = CourseService.getAllTopics().filter(t => t.status === 'completed').length;
    const pct    = Math.round((done / total) * 100);

    this.innerHTML = `
      <!-- Top header -->
      <header class="app-header">
        <div class="logo">Skill<span>Tree</span></div>
        <div class="course-title">${course.title}</div>
        <div style="margin-left:auto; display:flex; align-items:center; gap:10px;">
          <div style="
            width:120px; height:4px; background:var(--border);
            border-radius:2px; overflow:hidden;">
            <div style="
              width:${pct}%; height:100%;
              background: linear-gradient(90deg, var(--indigo), var(--pink));
              border-radius:2px;
              transition: width .6s ease;"></div>
          </div>
          <span style="font-family:var(--font-display);font-size:9px;color:var(--text-secondary);letter-spacing:.1em">
            ${done}/${total} · ${pct}%
          </span>
        </div>
      </header>

      <!-- Left panel -->
      <div class="panel-left">
        <div class="panel-left-inner">
          <skill-map></skill-map>
        </div>
      </div>

      <!-- Right panel -->
      <div class="panel-right">
        <content-viewer></content-viewer>
      </div>`;
  }
}

customElements.define('app-layout', AppLayout);

import { CourseService } from '../services/course-service.js';
import './skill-node.js';

/* Grid geometry */
const CELL_W    = 100;
const CELL_H    = 95;
const NODE_SIZE = 68;
const PAD       = 20;
const MAX_COL   = 4;
const MAX_ROW   = 7;

function nodeCenter(col, row) {
  return {
    x: PAD + (col - 1) * CELL_W + NODE_SIZE / 2,
    y: PAD + (row - 1) * CELL_H + NODE_SIZE / 2,
  };
}

function nodeTopLeft(col, row) {
  return {
    x: PAD + (col - 1) * CELL_W,
    y: PAD + (row - 1) * CELL_H,
  };
}

export class SkillMap extends HTMLElement {
  connectedCallback() {
    this._render();
  }

  _render() {
    const course  = CourseService.getCourse();
    const topics  = CourseService.getAllTopics();
    const topicMap = Object.fromEntries(topics.map(t => [t.id, t]));

    const svgW = PAD * 2 + MAX_COL * CELL_W;
    const svgH = PAD * 2 + MAX_ROW * CELL_H;

    /* Build deduplicated connections */
    const drawn = new Set();
    const connLines = [];

    topics.forEach(topic => {
      (topic.connections || []).forEach(targetId => {
        const key = [topic.id, targetId].sort().join('|');
        if (drawn.has(key)) return;
        drawn.add(key);
        const target = topicMap[targetId];
        if (!target) return;
        const from = nodeCenter(topic.position.col, topic.position.row);
        const to   = nodeCenter(target.position.col, target.position.row);
        const cls  = topic.status === 'completed' && target.status === 'completed' ? 'completed'
                   : (topic.status === 'active' || target.status === 'active') ? 'active' : '';
        connLines.push({ from, to, cls });
      });
    });

    /* Phases markup */
    const phasesHTML = course.phases.map(phase => {
      const nodesHTML = phase.topics.map(topic => {
        const pos = nodeTopLeft(topic.position.col, topic.position.row);
        return `<skill-node
          data-topic-id="${topic.id}"
          style="left:${pos.x}px; top:${pos.y}px; width:${NODE_SIZE}px; height:${NODE_SIZE}px;"
        ></skill-node>`;
      }).join('');

      return `
        <div class="phase-header" style="margin-top:8px">
          <div class="phase-dot" style="background:${phase.accentColor}"></div>
          <span class="phase-label">${phase.title}</span>
          <div class="phase-line" style="background:linear-gradient(90deg,${phase.accentColor}40 0%,transparent 100%)"></div>
        </div>
        ${nodesHTML}`;
    }).join('');

    /* SVG lines */
    const linesHTML = connLines.map(({ from, to, cls }) => {
      const mx = (from.x + to.x) / 2;
      const my = (from.y + to.y) / 2;
      return `<path class="conn-line ${cls}"
        d="M${from.x},${from.y} C${from.x},${my} ${to.x},${my} ${to.x},${to.y}"
      />`;
    }).join('');

    this.innerHTML = `
      <div class="skill-map-area" style="width:${svgW}px; height:${svgH}px; margin: 0 auto;">
        <svg class="skill-map-svg" width="${svgW}" height="${svgH}" viewBox="0 0 ${svgW} ${svgH}">
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
              <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>
          ${linesHTML}
        </svg>
        <div class="skill-map-nodes" style="position:absolute;inset:0;">
          ${phasesHTML}
        </div>
      </div>`;

    /* Assign topic data to each skill-node */
    this.querySelectorAll('skill-node').forEach(el => {
      const topic = topicMap[el.dataset.topicId];
      if (topic) el.topic = topic;
    });
  }
}

customElements.define('skill-map', SkillMap);

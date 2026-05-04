class EventBus {
  constructor() { this._listeners = {}; }

  on(event, cb) {
    (this._listeners[event] = this._listeners[event] || []).push(cb);
    return () => this.off(event, cb);
  }
  off(event, cb) {
    if (this._listeners[event])
      this._listeners[event] = this._listeners[event].filter(fn => fn !== cb);
  }
  emit(event, data) {
    (this._listeners[event] || []).forEach(cb => cb(data));
  }
}

export const eventBus = new EventBus();
export const EVENTS = {
  TOPIC_SELECTED: 'topic:selected',
  VIDEO_SEEK:     'video:seek',
};

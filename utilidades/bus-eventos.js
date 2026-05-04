class BusEventos {
  constructor() { this._oyentes = {}; }
  escuchar(evento, cb) {
    (this._oyentes[evento] = this._oyentes[evento] || []).push(cb);
    return () => this.quitar(evento, cb);
  }
  quitar(evento, cb) {
    if (this._oyentes[evento])
      this._oyentes[evento] = this._oyentes[evento].filter(fn => fn !== cb);
  }
  emitir(evento, datos) {
    (this._oyentes[evento] || []).forEach(cb => cb(datos));
  }
}

export const busEventos = new BusEventos();
export const EVENTOS = {
  TEMA_SELECCIONADO: 'tema:seleccionado',
  BUSCAR_VIDEO:      'video:buscar',
};

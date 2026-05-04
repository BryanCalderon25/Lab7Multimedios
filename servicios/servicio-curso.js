import { datosCurso } from '../datos/datos-curso.js';

export const ServicioCurso = {
  obtenerCurso()  { return datosCurso; },
  obtenerFases()  { return datosCurso.fases; },
  obtenerTodosLosTemas() { return datosCurso.fases.flatMap(f => f.temas); },
  obtenerTemaPorId(id) { return this.obtenerTodosLosTemas().find(t => t.id === id); },
  obtenerFasePorIdTema(idTema) {
    return datosCurso.fases.find(f => f.temas.some(t => t.id === idTema));
  },
};

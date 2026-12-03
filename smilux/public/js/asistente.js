/* ============================================================
   ASISTENTE · entiende la pregunta y decide qué mostrar
   ENTENDER (palabras) -> DECIDIR (tema) -> ACTUAR (la página muestra la respuesta)
   Usa las "claves" de js/contenido.js. Más adelante puede reemplazarse por un modelo de IA.
   ============================================================ */
const Asistente = {
  // minúsculas, sin acentos ni signos
  normalizar(t) {
    return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9ñ ]/g, ' ').replace(/\s+/g, ' ').trim();
  },

  // Busca un elemento del sitio por su id y dice a qué área pertenece
  buscar(id) {
    if (typeof SITIO === 'undefined') return null;
    let item = SITIO.servicios.find(x => x.id === id);   if (item) return { area: 'servicios', item };
    item = SITIO.casos.find(x => x.id === id);           if (item) return { area: 'casos', item };
    if (id === 'doctora')  return { area: 'nosotros', item: SITIO.doctora };
    if (id === 'contacto') return { area: 'contacto', item: SITIO.contacto };
    return null;
  },

  // Devuelve { area, item?, todos?, texto }
  responder(texto) {
    if (typeof SITIO === 'undefined') {
      return { area: 'ninguno', texto: '¡Hola! ¿En qué puedo ayudarte hoy?' };
    }
    const q = this.normalizar(texto).split(' ').filter(Boolean);
    const tiene = (...palabras) => palabras.some(p => q.includes(p));
    const puntos = it => (it && it.claves ? it.claves.reduce((n, c) => n + (q.includes(c) ? 2 : 0), 0) : 0);
    const mejor = lista => lista.map(l => ({ ...l, p: puntos(l.item) })).filter(l => l.p > 0).sort((a, b) => b.p - a.p)[0];

    if (tiene('hola', 'buenas', 'buenos', 'gracias') && q.length <= 4)
      return { area: 'otro', texto: '¡Hola! Qué alegría tenerte aquí. Soy el asistente de la Clínica Dra. Janet. ¿Sobre qué tratamiento o servicio te gustaría que te cuente?' };

    if (tiene('caso', 'casos', 'antes', 'despues', 'fotos', 'resultados')) {
      const c = mejor(SITIO.casos.map(item => ({ area: 'casos', item })));
      return c ? { area: 'casos', item: c.item, texto: c.item.respuesta }
               : { area: 'casos', todos: true, texto: '¡Claro que sí! Con mucho gusto te muestro nuestros casos clínicos y los increíbles cambios de sonrisa.' };
    }

    const candidatos = [
      ...SITIO.servicios.map(item => ({ area: 'servicios', item })),
      { area: 'nosotros', item: SITIO.doctora }, { area: 'contacto', item: SITIO.contacto }
    ];
    const r = mejor(candidatos);
    return r ? { area: r.area, item: r.item, texto: r.item.respuesta }
             : { area: 'ninguno', texto: '¡Uy! No encontré información exacta de eso, pero con gusto te puedo orientar sobre nuestros servicios, casos clínicos, conocer a la doctora o agendar una cita.' };
  }
};
window.Asistente = Asistente;

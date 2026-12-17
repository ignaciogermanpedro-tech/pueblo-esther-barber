/**
 * ============================================================================
 * CONFIGURACIÓN DE PRECIOS, SERVICIOS Y MEMBRESÍAS — PUEBLO ESTHER'S BARBER SHOP
 * ============================================================================
 *
 * CÓMO ACTUALIZAR PRECIOS EN 30 SEGUNDOS:
 * 1. Para servicios individuales, buscá el nivel ("staff", "senior" o "director")
 *    y modificá el número en `precio` (sin puntos ni signo $, ej: 15000).
 * 2. Para adicionales (Barba sola / Black Mask), modificá `serviciosAdicionales`.
 * 3. Para Membresías, editá `membresias.paseIlimitado` o `membresias.director`.
 * 4. Guardá el archivo y hacé push a GitHub para que Vercel actualice solo.
 * ============================================================================
 */

window.BARBER_CONFIG = {
  // Enlaces principales del negocio
  enlaces: {
    wonoma: "https://puebloesther.wonoma.com",
    whatsappNumero: "5493402595364",
    whatsappFlotanteTexto: "Hola! Quisiera hacer una consulta sobre los turnos.",
    instagram: "https://instagram.com/estherbarberoficial",
    googleMaps:
      "https://www.google.com/maps/place/Pueblo+Esther's+Barber+Shop/@-33.0802691,-60.591917,15z/data=!4m20!1m13!4m12!1m4!2m2!1d-60.5566762!2d-33.0805635!4e1!1m6!1m2!1s0x95b7092fe3a7ddd3:0xdc8f27cbe93b921a!2sPueblo+Esther's+Barber+Shop,+ruta+21+y,+12+de+Octubre,+S2126+Pueblo+Esther,+Santa+Fe,+Argentina!2m2!1d-60.5738944!2d-33.0802696!3m5!1s0x95b7092fe3a7ddd3:0xdc8f27cbe93b921a!8m2!3d-33.0802696!4d-60.5738944!16s%2Fg%2F11r113zpym",
  },

  // Servicios adicionales con precio único en todos los niveles
  serviciosAdicionales: [
    {
      nombre: "Arreglo o Afeitado de Barba",
      descripcion: "Perfilado, rebaje o afeitado clásico · Todos los niveles",
      precio: 14000,
    },
    {
      nombre: "Black Mask",
      descripcion: "Limpieza facial profunda · Todos los niveles",
      precio: 7000,
    },
  ],

  // Tarifario de servicios individuales por nivel de experiencia
  niveles: [
    {
      id: "staff",
      etiquetaTab: "STAFF",
      barbero: "Jesús",
      tituloTab: "STAFF (Jesús)",
      subtitulo: "Prolijidad, técnica actualizada y atención dedicada en cada turno.",
      ctaTexto: "RESERVAR CON STAFF (JESÚS)",
      wonomaUrl: "https://puebloesther.wonoma.com",
      servicios: [
        {
          nombre: "Corte Staff",
          descripcion: "Servicio individual regular",
          precio: 15000,
        },
        {
          nombre: "Corte y Barba Staff",
          descripcion: "Combo completo",
          precio: 23000,
          destacado: true,
        },
        {
          nombre: "Full Staff",
          descripcion: "Corte + Black Mask",
          precio: 21000,
        },
      ],
    },
    {
      id: "senior",
      etiquetaTab: "SENIOR",
      barbero: "Facu / Maxi",
      tituloTab: "SENIOR (Facu / Maxi)",
      subtitulo: "Experiencia consolidada en cortes clásicos, fades modernos y perfilado de barba.",
      ctaTexto: "RESERVAR CON SENIOR (FACU / MAXI)",
      wonomaUrl: "https://puebloesther.wonoma.com",
      servicios: [
        {
          nombre: "Corte Senior",
          descripcion: "Servicio individual regular",
          precio: 17000,
        },
        {
          nombre: "Corte y Barba Senior",
          descripcion: "Combo completo",
          precio: 25000,
          destacado: true,
        },
        {
          nombre: "Full Senior",
          descripcion: "Corte + Black Mask",
          precio: 23000,
        },
      ],
    },
    {
      id: "director",
      etiquetaTab: "DIRECTOR",
      barbero: "Nacho",
      tituloTab: "DIRECTOR (Nacho)",
      subtitulo: "Fundador del estudio. Asesoramiento integral y máximo nivel de detalle.",
      ctaTexto: "RESERVAR CON DIRECTOR (NACHO)",
      wonomaUrl: "https://puebloesther.wonoma.com",
      servicios: [
        {
          nombre: "Corte Director",
          descripcion: "Servicio individual regular",
          precio: 18000,
        },
        {
          nombre: "Corte y Barba Director",
          descripcion: "Combo completo",
          precio: 27000,
          destacado: true,
        },
        {
          nombre: "Full Director",
          descripcion: "Corte + Black Mask",
          precio: 24000,
        },
      ],
    },
  ],

  // Nueva estructura de Membresías (2 líneas exclusivas)
  membresias: {
    // A) PASE ILIMITADO (Equipo: Jesús, Maxi o Facu — Sillón Disponible)
    paseIlimitado: {
      etiqueta: "Membresía Ilimitada",
      cuposBadge: "Cupos limitados · 15 lugares activos",
      titulo: "PASE ILIMITADO",
      subtitulo: "Equipo: Jesús, Maxi o Facu — Sillón Disponible",
      ctaTexto: "ACTIVAR PASE ILIMITADO EN WONOMA",
      wonomaUrl: "https://puebloesther.wonoma.com",
      opciones: [
        {
          nombre: "Pase Ilimitado — Solo Corte",
          precioMensual: 55000,
          periodo: "/ mes",
          badge: "Ilimitado",
        },
        {
          nombre: "Pase Ilimitado — Corte y Barba",
          precioMensual: 80000,
          periodo: "/ mes",
          badge: "Más completo",
        },
      ],
      puntos: [
        "Cortes (o Corte y Barba) ilimitados durante 30 días corridos desde el pago + perfilado de cejas y café de cortesía.",
        "Días habilitados sin adicional: Lunes de 16:00 a 20:00 hs, y martes a jueves día completo (Modalidad Sillón Disponible: Jesús, Maxi o Facu).",
        "¿Tenés un evento el finde? Usalo en Hora Pico (viernes o sábado) abonando un adicional en el local (+$2.000 Solo Corte / +$3.000 Corte y Barba con Staff; +$3.000 Solo Corte / +$5.000 Corte y Barba con Senior).",
        "Agenda ordenada: 1 reserva activa por vez en Wonoma (terminás tu turno y ya podés sacar el siguiente).",
      ],
      condicionesTitulo: "Ver condiciones de uso y cancelaciones",
      condiciones: [
        {
          titulo: "Días, modalidad y tiempos",
          texto:
            "Válido lunes de 16:00 a 20:00 hs y martes a jueves día completo bajo modalidad Sillón Disponible (Jesús, Maxi o Facu). Personal e intransferible. Turnos de mantenimiento rápido de 30 min (Solo Corte) y 45 min (Corte y Barba); cambios de look completos o llegadas tarde se reprograman como turno regular. Requiere reserva previa por Wonoma o WhatsApp (1 reserva activa por vez).",
        },
        {
          titulo: "Hora Pico (Viernes y Sábados)",
          texto:
            "Podés usar tu Pase Ilimitado viernes o sábado abonando un adicional en el local: Staff +$2.000 Corte / +$3.000 Corte y Barba; Senior +$3.000 Corte / +$5.000 Corte y Barba.",
        },
        {
          titulo: "Cancelaciones (mínimo 2 hs de anticipación)",
          texto:
            "1.ª falta sin aviso en el mes = aviso de cortesía por WhatsApp (Tarjeta Amarilla). 2.ª falta sin aviso en el mes = pausa automática de 6 días corridos sin poder agendar (Tarjeta Roja), con opción de destrabe inmediato abonando $6.000.",
        },
      ],
    },

    // B) MEMBRESÍAS DIRECTOR (Nacho — Barbero Fijo, cualquier día y horario)
    director: {
      etiqueta: "Barbero Fijo · Todos los días",
      titulo: "MEMBRESÍAS DIRECTOR",
      subtitulo: "Nacho — Barbero Fijo, cualquier día y horario",
      ctaTexto: "RESERVAR MEMBRESÍA DIRECTOR",
      wonomaUrl: "https://puebloesther.wonoma.com",
      planes: [
        {
          nombre: "Classic Director",
          precioMensual: 60000,
          periodo: "/ mes",
          detalle: "4 cortes de 45 min + perfilado de cejas, válido todos los días y horarios.",
          badge: "4 cortes / mes",
        },
        {
          nombre: "Prime Director",
          precioMensual: 92000,
          periodo: "/ mes",
          detalle: "4 cortes y barba de 60 min + perfilado de cejas, válido todos los días y horarios.",
          badge: "Más elegido",
        },
      ],
    },
  },
};

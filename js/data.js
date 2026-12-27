/* Configuración del portafolio.
   showDemoRepeats: true repite videos para ver cómo se vería el portafolio lleno.
   Cuando tengas más videos, ponlo en false y agrega los nuevos a `videos`. */
window.PF = {
  showDemoRepeats: false,
  repeats: ['iphone', 'refri', 'camara', 'banco'],
  email: 'mafer4bussiness@gmail.com',
  featured: 'refri',
  cats: {
    ia:         {es: 'IA',               en: 'AI'},
    smartphone: {es: 'Smartphone',       en: 'Smartphone'},
    fotografia: {es: 'Fotografía móvil', en: 'Mobile photo'},
    navegacion: {es: 'Navegación',       en: 'Navigation'},
    fintech:    {es: 'Fintech',          en: 'Fintech'}
  },
  videos: [
    {
      slug: 'refri', cat: 'ia',
      fmt:   {es: 'POV · lo probé en vivo', en: 'POV · tested live'},
      title: {es: 'Le tomé foto a mi refri y ChatGPT me dijo qué cenar', en: 'I snapped my fridge and ChatGPT planned dinner'},
      sum:   {es: 'De una sola foto del refri a tres recetas de 15 minutos: IA útil en la vida real, paso a paso.', en: 'One photo of my fridge, three 15-minute recipes: AI that is actually useful, step by step.'}
    },
    {
      slug: 'iphone', cat: 'smartphone',
      fmt:   {es: 'Lista · tutorial', en: 'Listicle · tutorial'},
      title: {es: '3 trucos del iPhone, cero apps', en: '3 iPhone tricks, zero apps'},
      sum:   {es: 'Texto en vivo, toque posterior y recortes sin fondo: tres funciones escondidas explicadas en un minuto.', en: 'Live Text, Back Tap and cut-out stickers: three hidden features explained in under a minute.'}
    },
    {
      slug: 'camara', cat: 'fotografia',
      fmt:   {es: 'Antes y después', en: 'Before & after'},
      title: {es: '3 ajustes de la cámara para fotos de atardecer', en: '3 camera settings for better sunsets'},
      sum:   {es: 'Cuadrícula, nivel y exposición: atardeceres derechos y sin quemarse, con el cel que ya tienes.', en: 'Grid, level and exposure: straight, un-blown sunsets with the phone you already have.'}
    },
    {
      slug: 'maps', cat: 'navegacion',
      fmt:   {es: 'Problema → solución', en: 'Problem → solution'},
      title: {es: 'Google Maps sin conexión antes de salir a carretera', en: 'Google Maps offline before a road trip'},
      sum:   {es: 'El mapa se quedó en blanco en plena carretera. Así descargas tu zona para que no te pase.', en: 'My map went blank mid-highway. Here is how to download your area so it never happens to you.'}
    },
    {
      slug: 'banco', cat: 'fintech',
      fmt:   {es: 'Storytime · recorrido por la app', en: 'Storytime · app walkthrough'},
      title: {es: 'Aparté el dinero del concierto en la app de mi banco', en: 'I saved for concert tickets in my bank app'},
      sum:   {es: 'Me quedé sin boletos una vez. Esta vez separé el dinero con los apartados de mi app y llegué lista.', en: 'I missed out on tickets once. This time I set the money aside with my bank app’s savings pockets.'}
    }
  ]
};

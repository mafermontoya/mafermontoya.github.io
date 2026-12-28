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
    fintech:    {es: 'Fintech',          en: 'Fintech'},
    cuidado:    {es: 'Cuidado personal', en: 'Personal care'},
    labios:     {es: 'Labios',           en: 'Lips'},
    maquillaje: {es: 'Maquillaje',       en: 'Makeup'},
    corporal:   {es: 'Cuidado corporal', en: 'Body care'},
    pestanas:   {es: 'Pestañas',         en: 'Lashes'}
  },
  videos: [
    {
      slug: 'refri', group: 'tech', cat: 'ia',
      tag:   {es: 'Refri + ChatGPT', en: 'Fridge + ChatGPT'},
      fmt:   {es: 'POV · lo probé en vivo', en: 'POV · tested live'},
      title: {es: 'Le tomé foto a mi refri y ChatGPT me dijo qué cenar', en: 'I snapped my fridge and ChatGPT planned dinner'},
      sum:   {es: 'De una sola foto del refri a tres recetas de 15 minutos: IA útil en la vida real, paso a paso.', en: 'One photo of my fridge, three 15-minute recipes: AI that is actually useful, step by step.'}
    },
    {
      slug: 'iphone', group: 'tech', cat: 'smartphone',
      tag:   {es: 'iPhone', en: 'iPhone'},
      fmt:   {es: 'Lista · tutorial', en: 'Listicle · tutorial'},
      title: {es: '3 trucos del iPhone, cero apps', en: '3 iPhone tricks, zero apps'},
      sum:   {es: 'Texto en vivo, toque posterior y recortes sin fondo: tres funciones escondidas explicadas en un minuto.', en: 'Live Text, Back Tap and cut-out stickers: three hidden features explained in under a minute.'}
    },
    {
      slug: 'camara', group: 'tech', cat: 'fotografia',
      tag:   {es: 'Cámara', en: 'Camera'},
      fmt:   {es: 'Antes y después', en: 'Before & after'},
      title: {es: '3 ajustes de la cámara para fotos de atardecer', en: '3 camera settings for better sunsets'},
      sum:   {es: 'Cuadrícula, nivel y exposición: atardeceres derechos y sin quemarse, con el cel que ya tienes.', en: 'Grid, level and exposure: straight, un-blown sunsets with the phone you already have.'}
    },
    {
      slug: 'maps', group: 'tech', cat: 'navegacion',
      tag:   {es: 'Google Maps', en: 'Google Maps'},
      fmt:   {es: 'Problema → solución', en: 'Problem → solution'},
      title: {es: 'Google Maps sin conexión antes de salir a carretera', en: 'Google Maps offline before a road trip'},
      sum:   {es: 'El mapa se quedó en blanco en plena carretera. Así descargas tu zona para que no te pase.', en: 'My map went blank mid-highway. Here is how to download your area so it never happens to you.'}
    },
    {
      slug: 'banco', group: 'tech', cat: 'fintech',
      tag:   {es: 'App del banco', en: 'Banking app'},
      fmt:   {es: 'Storytime · recorrido por la app', en: 'Storytime · app walkthrough'},
      title: {es: 'Aparté el dinero del concierto en la app de mi banco', en: 'I saved for concert tickets in my bank app'},
      sum:   {es: 'Me quedé sin boletos una vez. Esta vez separé el dinero con los apartados de mi app y llegué lista.', en: 'I missed out on tickets once. This time I set the money aside with my bank app’s savings pockets.'}
    },
    {
      slug: 'touchland', group: 'beauty', cat: 'cuidado',
      tag:   {es: 'Touchland', en: 'Touchland'},
      fmt:   {es: 'Historia de marca', en: 'Brand story'},
      short: {es: 'Touchland: el antibacterial de 700 millones', en: 'Touchland: the $700M hand sanitizer'},
      title: {es: 'Touchland: el antibacterial que se vendió en 700 millones', en: 'Touchland: the hand sanitizer that sold for $700M'},
      sum:   {es: 'Cómo una marca nacida en Barcelona volvió coleccionable el antibacterial, y por qué en 2026 se frenó en Estados Unidos.', en: 'How a Barcelona-born brand made hand sanitizer collectible, and why it slowed down in the US in 2026.'}
    },
    {
      slug: 'summer', group: 'beauty', cat: 'labios',
      tag:   {es: 'Summer Fridays', en: 'Summer Fridays'},
      fmt:   {es: 'Historia de marca', en: 'Brand story'},
      short: {es: 'El bálsamo de $24 que arrasó en Sephora', en: 'The $24 balm that topped Sephora'},
      title: {es: 'El bálsamo de 24 dólares que fue lo más vendido de Sephora.com', en: 'The $24 lip balm that topped Sephora.com'},
      sum:   {es: 'Summer Fridays y su Lip Butter Balm: un tubito que le ganó a más de 16 mil productos y ahora es crema corporal.', en: 'Summer Fridays’ Lip Butter Balm: one little tube that outsold 16,000+ products and is now a body cream.'}
    },
    {
      slug: 'charlotte', group: 'beauty', cat: 'maquillaje',
      tag:   {es: 'Charlotte Tilbury', en: 'Charlotte Tilbury'},
      fmt:   {es: 'Historia de marca', en: 'Brand story'},
      short: {es: 'La polvera con alitas de Charlotte Tilbury', en: 'Charlotte Tilbury’s winged compact'},
      title: {es: 'Charlotte Tilbury y la polvera con alitas que no se vende', en: 'Charlotte Tilbury and the winged compact you can’t buy'},
      sum:   {es: 'Un Flawless Filter cada 13 segundos, su llegada a México y el accesorio que volvió viral un polvo que ya existía.', en: 'A Flawless Filter every 13 seconds, its Mexico launch, and the accessory that made an existing powder go viral.'}
    },
    {
      slug: 'gloss', group: 'beauty', cat: 'labios',
      tag:   {es: 'Lifter Gel', en: 'Lifter Gel'},
      fmt:   {es: 'Caso de marketing', en: 'Marketing case study'},
      short: {es: 'Lifter Gel: el gloss de Love Island', en: 'Lifter Gel: the Love Island gloss'},
      title: {es: 'El Lifter Gel de Love Island que multiplicó sus ventas por diez', en: 'The Love Island Lifter Gel that 10x’d its sales'},
      sum:   {es: 'Maybelline Lifter Gel: en tiendas antes del estreno, un reto dentro del show y del 5 % al 30 % de sus ventas de labios.', en: 'Maybelline Lifter Gel: in stores before the premiere, an in-show challenge, and from 5% to 30% of its lip sales.'}
    },
    {
      slug: 'karolg', group: 'beauty', cat: 'corporal',
      tag:   {es: 'Karol G', en: 'Karol G'},
      fmt:   {es: 'Lanzamiento viral', en: 'Viral launch'},
      short: {es: 'La cremita de cereza de Karol G', en: 'Karol G’s cherry cream'},
      title: {es: 'Karol G hizo real la cremita de cereza de su canción', en: 'Karol G made the cherry cream from her song real'},
      sum:   {es: 'Una edición limitada que nació de un verso: cereza, coco y vainilla, hecha con la marca de su maquillista y agotada.', en: 'A limited edition born from a lyric: cherry, coconut and vanilla, made with her makeup artist’s brand, and sold out.'}
    },
    {
      slug: 'yiyi', group: 'beauty', cat: 'pestanas',
      tag:   {es: 'Yiyi Beauty', en: 'Yiyi Beauty'},
      fmt:   {es: 'Hecho en México', en: 'Made in Mexico'},
      short: {es: 'Yiyi Beauty: de internet a Ulta', en: 'Yiyi Beauty: from online to Ulta'},
      title: {es: 'Yiyi Beauty: de vender en línea a estar en Ulta', en: 'Yiyi Beauty: from online-only to Ulta'},
      sum:   {es: 'La marca mexicana de Lesslie Polinesia, su máscara Dreamlash y lo que de verdad dicen las reseñas.', en: 'Lesslie Polinesia’s Mexican beauty brand, its Dreamlash mascara and what reviews actually say.'}
    }
  ]
};

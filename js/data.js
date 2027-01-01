/* Configuración del portafolio.
   showDemoRepeats: true repite videos para ver cómo se vería el portafolio lleno.
   Cuando tengas más videos, ponlo en false y agrega los nuevos a `videos`. */
window.PF = {
  showDemoRepeats: false,
  repeats: ['lens', 'insta', 'teclado', 'yallegue'],
  email: 'mafer4bussiness@gmail.com',
  featured: 'lens',
  cats: {
    ia:         {es: 'IA',               en: 'AI'},
    smartphone: {es: 'Smartphone',       en: 'Smartphone'},
    fotografia: {es: 'Fotografía móvil', en: 'Mobile photo'},
    bienestar:  {es: 'Bienestar digital', en: 'Digital wellbeing'},
    busqueda:   {es: 'Búsqueda visual',  en: 'Visual search'},
    privacidad: {es: 'Privacidad',       en: 'Privacy'},
    seguridad:  {es: 'Seguridad',        en: 'Safety'},
    productividad: {es: 'Productividad', en: 'Productivity'},
    cuidado:    {es: 'Cuidado personal', en: 'Personal care'},
    labios:     {es: 'Labios',           en: 'Lips'},
    maquillaje: {es: 'Maquillaje',       en: 'Makeup'},
    corporal:   {es: 'Cuidado corporal', en: 'Body care'},
    pestanas:   {es: 'Pestañas',         en: 'Lashes'}
  },
  videos: [
    {
      slug: 'lens', group: 'tech', cat: 'busqueda',
      tag:   {es: 'Google Lens', en: 'Google Lens'},
      fmt:   {es: 'Storytime · tutorial', en: 'Storytime · tutorial'},
      title: {es: 'Encontré los tenis del aparador con una foto', en: 'I found the shop-window sneakers with one photo'},
      sum:   {es: 'La tienda estaba cerrada y no se veía la marca: con Google Lens supe cuáles eran, dónde los venden y a qué precio.', en: 'The store was closed and there was no brand in sight: Google Lens told me what they were, where to buy them and for how much.'}
    },
    {
      slug: 'insta', group: 'tech', cat: 'privacidad',
      tag:   {es: 'Instagram', en: 'Instagram'},
      fmt:   {es: 'Ciencia de datos · investigación', en: 'Data science · deep dive'},
      title: {es: 'Le pedí a Instagram todos mis datos', en: 'I asked Instagram for all my data'},
      sum:   {es: 'Como estudiante de ciencia de datos, descargué todo lo que Instagram sabe de mí, paso a paso. Spoiler: cree que me gusta pescar.', en: 'As a data science student, I downloaded everything Instagram knows about me, step by step. Spoiler: it thinks I love fishing.'}
    },
    {
      slug: 'teclado', group: 'tech', cat: 'smartphone',
      tag:   {es: 'Teclado del iPhone', en: 'iPhone keyboard'},
      fmt:   {es: 'Hack · tutorial', en: 'Hack · tutorial'},
      title: {es: 'Tu teclado se vuelve trackpad', en: 'Your keyboard turns into a trackpad'},
      sum:   {es: 'Deja presionada la barra espaciadora y mueve el cursor sin picarle mil veces, más un atajo que escribe tu correo completo.', en: 'Hold the space bar to move the cursor without tapping a thousand times, plus a shortcut that types your full email.'}
    },
    {
      slug: 'yallegue', group: 'tech', cat: 'seguridad',
      tag:   {es: 'Mensajes · Reporte', en: 'Messages · Check In'},
      fmt:   {es: 'Storytime · seguridad', en: 'Storytime · safety'},
      title: {es: 'El “ya llegué” que se manda solito', en: 'The “I’m home” text that sends itself'},
      sum:   {es: 'Con Reporte en Mensajes mi amiga sabe que llegué sin que yo escriba nada, y con WhatsApp también funciona con Android.', en: 'With Check In in Messages my friend knows I got home without me typing a thing, and WhatsApp covers Android too.'}
    },
    {
      slug: 'escaner', group: 'tech', cat: 'productividad',
      tag:   {es: 'Notas · Escáner', en: 'Notes · Scanner'},
      fmt:   {es: 'Tutorial paso a paso', en: 'Step-by-step tutorial'},
      title: {es: 'Adiós papelería: escanea con tu iPhone', en: 'Bye, print shop: scan with your iPhone'},
      sum:   {es: 'Firmé y mandé mi contrato de renta desde la cama en dos minutos: la app de Notas escanea, endereza y te da el PDF.', en: 'I signed and sent my lease from bed in two minutes: the Notes app scans, straightens and hands you the PDF.'}
    },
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

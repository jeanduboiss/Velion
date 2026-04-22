export interface BlogSection {
  type: "text" | "image" | "heading" | "split" | "quote"
  content?: string
  text?: string
  imageUrl?: string
  alt?: string
  reverse?: boolean
}

export interface BlogPost {
  slug: string
  category: string
  date: string
  readTime: number
  title: string
  excerpt: string
  featured: boolean
  coverGradient: string
  image?: string
  sections: BlogSection[]
}

export const blogPosts: BlogPost[] = [
  {
    slug: "10-efectos-animaciones-gsap",
    category: "Ingeniería",
    date: "2026-04-20",
    readTime: 18,
    featured: true,
    title: "10 efectos y animaciones de GSAP",
    excerpt: "Una inmersión profunda en las técnicas de animación de alto rendimiento que utilizamos en Velion para crear interfaces que respiran.",
    coverGradient: "from-[#1a0a0a] via-[#110505] to-[#000]",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1600",
    sections: [
      { 
        type: "text", 
        content: "En la ingeniería frontend de élite, la animación no es un accesorio; es una capa de comunicación. GSAP (GreenSock Animation Platform) nos permite orquestar movimientos complejos que el CSS tradicional simplemente no puede manejar con la misma eficiencia. A continuación, detallamos los 10 pilares de nuestra estrategia de movimiento." 
      },
      {
        type: "heading",
        content: "1. Desplazamiento vinculado (The Scrub)"
      },
      {
        type: "text",
        content: "El efecto 'Scrub' es la joya de la corona de ScrollTrigger. Consiste en mapear el progreso de una línea de tiempo directamente a la posición del scroll del usuario. Lo que nos diferencia es el uso de suavizado numérico (scrub: 1.5). Esto crea una inercia física: cuando el usuario deja de mover el ratón, la animación continúa deslizándose suavemente hasta su destino, eliminando la sensación de 'corte' digital."
      },
      {
        type: "heading",
        content: "2. Revelación de texto por caracteres"
      },
      {
        type: "text",
        content: "Fragmentamos los encabezados en nodos individuales para cada letra. Al aplicar un 'stagger' (escalonamiento), las letras no aparecen de golpe, sino que emergen en una secuencia rítmica. Combinamos esto con un desplazamiento en el eje Y y un filtro de desenfoque inicial que desaparece al llegar a la posición final, creando una sensación de que el texto se está 'formando' mágicamente ante el lector."
      },
      {
        type: "heading",
        content: "3. Paralaje de profundidad con desenfoque"
      },
      {
        type: "text",
        content: "El paralaje tradicional está saturado. En Velion, añadimos una capa de complejidad: el 'Focus Shifting'. A medida que los elementos del fondo se mueven a una velocidad menor que los del frente, aplicamos un desenfoque gaussiano dinámico. Esto simula la profundidad de campo de una lente de cine de 35mm, dirigiendo la atención del ojo humano exactamente hacia donde queremos que el usuario lea."
      },
      {
        type: "heading",
        content: "4. Botones con atracción magnética"
      },
      {
        type: "text",
        content: "Es una técnica de micro-psicología aplicada al diseño. Mediante cálculos trigonométricos, detectamos la proximidad del cursor a un botón. Cuando el cursor entra en el radio de acción, el botón se 'pega' a él sutilmente. Esto reduce la fricción percibida y hace que el usuario sienta que la interfaz está ansiosa por interactuar con él."
      },
      {
        type: "heading",
        content: "5. Transformación de vectores líquidos"
      },
      {
        type: "text",
        content: "Utilizamos el plugin MorphSVG para transformar geometrías vectoriales orgánicas. No es un simple fade-out; es una reconfiguración de los puntos del path. Esto permite que una forma de 'onda' se convierta en un 'círculo' de manera fluida, ideal para loaders o transiciones entre secciones temáticas."
      },
      {
        type: "heading",
        content: "6. Escala y recorte inmersivo"
      },
      {
        type: "text",
        content: "Al entrar en el viewport, forzamos un zoom-out de 1.15 a 1.0. Al mismo tiempo, el contenedor de la imagen puede expandirse. Este doble movimiento crea una sensación de 'revelación' que invita al usuario a detenerse. Es especialmente efectivo para portafolios y casos de éxito."
      },
      {
        type: "heading",
        content: "7. Barrido de color reactivo"
      },
      {
        type: "text",
        content: "Animamos el 'stop' de los gradientes lineales. Al vincular esto con el movimiento, podemos hacer que un destello de luz recorra el borde de una tarjeta de servicio, resaltando su importancia de manera elegante y no intrusiva."
      },
      {
        type: "heading",
        content: "8. Pinning y cambio de contexto"
      },
      {
        type: "text",
        content: "Bloqueamos el scroll de la página en una sección específica mientras el contenido interno rota. Por ejemplo, el título se queda fijo a la izquierda mientras a la derecha desfilan tres imágenes diferentes. Esto permite contar una historia compleja en un espacio vertical reducido."
      },
      {
        type: "heading",
        content: "9. Interpolación de filtros CSS avanzados"
      },
      {
        type: "text",
        content: "Más allá de la opacidad, animamos la saturación y el contraste. Podemos pasar un elemento de blanco y negro a color conforme el usuario interactúa con él, o aumentar el brillo de un fondo para simular un flash fotográfico."
      },
      {
        type: "heading",
        content: "10. Curvas de aceleración elástica"
      },
      {
        type: "text",
        content: "Usamos CustomEase para diseñar la 'personalidad' del movimiento. Una curva elástica con un pequeño rebote al final (overshoot) da una sensación de juguete o de material físico real, rompiendo la frialdad de la pantalla y generando una conexión emocional con el producto."
      }
    ]
  },
  {
    slug: "5-mcp-recomienda-velion",
    category: "Ingeniería",
    date: "2026-04-15",
    readTime: 12,
    featured: false,
    title: "Los 5 MCP que recomienda Velion",
    excerpt: "Cómo los Model Context Protocols están permitiendo que nuestra IA sea realmente autónoma y conectada.",
    coverGradient: "from-[#1a1a0a] via-[#111105] to-[#000]",
    image: "https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&q=80&w=1600",
    sections: [
      {
        type: "text",
        content: "El Model Context Protocol (MCP) es el nuevo estándar que permite a las IAs como Claude 'salir de su caja' e interactuar con el mundo real. En Velion, hemos probado decenas y estos son los 5 que han multiplicado nuestra velocidad de desarrollo por diez."
      },
      {
        type: "heading",
        content: "1. Google Search & Documentation MCP"
      },
      {
        type: "text",
        content: "El mayor problema de las IAs es la fecha de corte de sus datos. Con este protocolo, Claude puede buscar en Google, entrar en blogs técnicos o leer la documentación oficial de una librería que se actualizó hace apenas unas horas. Esto garantiza que el código que generamos siempre use las últimas APIs y mejores prácticas."
      },
      {
        type: "heading",
        content: "2. Shell & Terminal MCP"
      },
      {
        type: "text",
        content: "Este protocolo le otorga a la IA 'manos' en tu ordenador. Puede ejecutar pnpm install, correr una suite de tests de Playwright, leer el error en la terminal y proponer una solución inmediata. Ya no tenemos que copiar y pegar errores; la IA los ve, los entiende y los arregla en segundos."
      },
      {
        type: "heading",
        content: "3. Prisma & Database Schema MCP"
      },
      {
        type: "text",
        content: "Al conectar la IA directamente con nuestro esquema de base de datos, puede sugerir queries de Prisma altamente optimizadas. Entiende las relaciones entre tablas, detecta falta de índices en columnas críticas y nos ayuda a prevenir los temidos errores N+1 antes de que lleguen a producción."
      },
      {
        type: "heading",
        content: "4. GitHub API MCP"
      },
      {
        type: "text",
        content: "Gestión total del ciclo de vida del código. La IA puede revisar Pull Requests, resumir cambios en el código de un compañero, crear issues a partir de comentarios en el código y navegar por la historia del repositorio para entender por qué se tomó una decisión arquitectónica en el pasado."
      },
      {
        type: "heading",
        content: "5. Filesystem Read/Write Pro MCP"
      },
      {
        type: "text",
        content: "A diferencia de un simple editor, este protocolo permite a la IA analizar la estructura completa del proyecto en paralelo. Puede refactorizar 20 archivos a la vez para actualizar una interfaz o cambiar un nombre de variable global, manteniendo la coherencia en todo el repositorio sin errores humanos."
      }
    ]
  },
  {
    slug: "detras-del-diseno-nuclear",
    category: "Innovación",
    date: "2026-04-10",
    readTime: 15,
    featured: false,
    title: "Detras del Diseño: Nuclear",
    excerpt: "Entramos en las decisiones de diseño radical que convirtieron a Nuclear en un referente de estética técnica.",
    coverGradient: "from-[#0a0a1a] via-[#050511] to-[#000]",
    image: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?auto=format&fit=crop&q=80&w=1600",
    sections: [
      {
        type: "text",
        content: "Nuclear no es solo una página web; es un manifiesto visual. Queríamos explorar qué sucede cuando llevas el minimalismo al extremo pero le inyectas una densidad tecnológica masiva. Aquí los secretos de su construcción."
      },
      {
        type: "heading",
        content: "La psicología del color oscuro"
      },
      {
        type: "text",
        content: "La mayoría de los sitios 'oscuros' usan #000 o grises genéricos. En Nuclear, diseñamos un color que llamamos 'Deep Space': una mezcla de negro con un tres por ciento de azul cobalto y un dos por ciento de violeta. Este tono no cansa la vista y, lo más importante, crea un contraste natural con las luces de la interfaz, haciendo que parezcan brillar físicamente."
      },
      {
        type: "heading",
        content: "Capas de Cristal Líquido"
      },
      {
        type: "text",
        content: "El efecto de las tarjetas en Nuclear se basa en la superposición. No es un solo cuadro; son tres. Una capa base con el color de fondo, una capa intermedia con un gradiente radial sutil que sigue al mouse, y una capa superior con un desenfoque de fondo de ochenta píeles. Esto crea un efecto de profundidad que engaña al cerebro haciéndole creer que hay una distancia real entre el contenido y el fondo."
      },
      {
        type: "heading",
        content: "Tipografía como arquitectura"
      },
      {
        type: "text",
        content: "Usamos fuentes con un espaciado entre letras (kerning) negativo muy agresivo. Esto le da al texto una apariencia de bloque sólido, casi como si estuviera grabado en metal. Eliminamos las mayúsculas en los títulos para reducir la agresividad visual y potenciar la sensación de modernidad técnica."
      },
      {
        type: "text",
        content: "Finalmente, cada elemento de la interfaz tiene un 'borde de luz' de solo un píxel con una opacidad del diez por ciento. Es un detalle que el usuario no nota conscientemente, pero que define las formas y separa los componentes con una elegancia que los sombreados tradicionales no pueden lograr."
      }
    ]
  },
  {
    slug: "claude-code-rey-programacion",
    category: "Ingeniería",
    date: "2026-04-05",
    readTime: 10,
    featured: false,
    title: "Claude Code: El rey de la programación",
    excerpt: "Análisis de por qué el nuevo agente de Anthropic es la herramienta definitiva para el desarrollo de software moderno.",
    coverGradient: "from-[#0a1a1a] via-[#051111] to-[#000]",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1600",
    sections: [
      {
        type: "text",
        content: "Claude Code ha llegado para terminar con la era de los 'Copilotos' estáticos. Ya no es una sugerencia de código; es un agente con capacidad de razonamiento que puede gestionar un proyecto completo de principio a fin."
      },
      {
        type: "heading",
        content: "Razonamiento Agéntico"
      },
      {
        type: "text",
        content: "Lo que hace a Claude Code superior es su capacidad para planificar. Cuando le pides una feature, no empieza a escribir inmediatamente. Primero analiza la estructura del proyecto, lee los archivos relacionados, busca posibles conflictos de tipos y luego traza un plan de acción que te presenta para aprobación. Esta fase de 'pensamiento previo' elimina el noventa por ciento de los errores comunes de otras IAs."
      },
      {
        type: "heading",
        content: "Integración Profunda en la Terminal"
      },
      {
        type: "text",
        content: "Vivir en la terminal le da a Claude Code un contexto que los plugins de VS Code no tienen. Puede ver la salida real del compilador de TypeScript, detectar warnings que el desarrollador ignora y corregirlos preventivamente. Además, su velocidad de lectura le permite procesar repositorios de miles de archivos en milisegundos, manteniendo un mapa mental de todo el sistema que ningún humano podría retener."
      },
      {
        type: "text",
        content: "En Velion, hemos pasado de escribir el ochenta por ciento del código manualmente a supervisar el noventa por ciento del código generado por Claude Code. Esto no nos hace menos ingenieros; nos hace mejores arquitectos, permitiéndonos enfocar toda nuestra energía en la lógica de negocio y la experiencia de usuario de élite."
      }
    ]
  },
  {
    slug: "5-habilidades-programar-mejor",
    category: "Ingeniería",
    date: "2026-03-28",
    readTime: 14,
    featured: false,
    title: "5 habilidades para programar mejor",
    excerpt: "Más allá de la sintaxis: las capacidades mentales y técnicas que definen a un ingeniero de alto impacto.",
    coverGradient: "from-[#0a0a1a] via-[#050505] to-[#000]",
    image: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&q=80&w=1600",
    sections: [
      {
        type: "text",
        content: "Escribir código es hoy un commodity. La IA lo hace rápido y barato. Por eso, el valor del programador ha mutado hacia habilidades de orden superior que antes eran secundarias. Estas son las 5 habilidades que marcan la diferencia."
      },
      {
        type: "heading",
        content: "1. Abstracción y Desacoplamiento"
      },
      {
        type: "text",
        content: "Un buen programador escribe código que funciona hoy. Un gran ingeniero escribe código que puede ser borrado o reemplazado mañana sin romper el sistema. Aprender a crear interfaces claras entre módulos y evitar las dependencias circulares es la habilidad técnica más valiosa para mantener la velocidad de desarrollo a largo plazo."
      },
      {
        type: "heading",
        content: "2. Diseño de Contexto para IA"
      },
      {
        type: "text",
        content: "Saber programar hoy es saber hablarle a la máquina. La habilidad de estructurar la información para que un modelo de lenguaje entienda exactamente lo que necesitas es un arte. Esto incluye mantener archivos pequeños y enfocados, usar tipos de TypeScript descriptivos y documentar el 'porqué' de las decisiones complejas."
      },
      {
        type: "heading",
        content: "3. Lectura de Código Ajeno"
      },
      {
        type: "text",
        content: "Pasamos el ochenta por ciento de nuestro tiempo leyendo código y solo el veinte escribiéndolo. La capacidad de entrar en un repositorio desconocido y entender el flujo de datos en minutos es lo que permite escalar equipos. Se entrena leyendo código de librerías famosas en GitHub y analizando sus patrones de diseño."
      },
      {
        type: "heading",
        content: "4. Pragmatismo Técnico"
      },
      {
        type: "text",
        content: "El enemigo de lo bueno es lo perfecto. Un ingeniero de élite sabe cuándo una solución 'sucia' pero rápida es mejor que una arquitectura 'perfecta' que tarda tres semanas. La clave es el equilibrio: entregar valor al negocio sin sacrificar la integridad del sistema principal."
      },
      {
        type: "heading",
        content: "5. Comunicación de Incertidumbre"
      },
      {
        type: "text",
        content: "Programar es gestionar lo desconocido. La habilidad de explicar por qué una tarea es difícil o por qué un bug está tomando más tiempo de lo esperado, de manera técnica pero comprensible, es vital para la confianza del equipo y del cliente."
      }
    ]
  },
  {
    slug: "arte-micro-interacciones",
    category: "Innovación",
    date: "2026-03-20",
    readTime: 10,
    featured: false,
    title: "El arte de las micro-interacciones",
    excerpt: "Cómo los pequeños detalles visuales y táctiles transforman una herramienta fría en una experiencia memorable.",
    coverGradient: "from-[#1a0a1a] via-[#110511] to-[#000]",
    image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=1600",
    sections: [
      {
        type: "text",
        content: "Las micro-interacciones son el lenguaje secreto del diseño. Son esos pequeños momentos donde el usuario recibe una respuesta inmediata a su acción. En Velion, creemos que si el usuario no 'siente' el clic, la interacción no ha ocurrido realmente."
      },
      {
        type: "heading",
        content: "Feedback Visual Inmediato"
      },
      {
        type: "text",
        content: "No basta con que un botón cambie de estado. Necesitamos una transición. Al presionar, el botón debe contraerse ligeramente (escala 0.95), cambiar su sombra y quizás emitir un destello de color. Esto satisface el instinto humano de recibir una respuesta física a una presión táctil, incluso en una pantalla de cristal."
      },
      {
        type: "heading",
        content: "La regla de los 100 milisegundos"
      },
      {
        type: "text",
        content: "Cualquier respuesta que ocurra después de cien milisegundos se percibe como retraso (lag). Nuestras micro-interacciones están optimizadas para ejecutarse en el frame de los sesenta milisegundos, garantizando que el usuario sienta que la interfaz es una extensión de sus propios dedos."
      },
      {
        type: "text",
        content: "Ejemplos clásicos incluyen el 'pull-to-refresh' con una animación orgánica, la barra de progreso que se acelera conforme llega al final, o el icono de un carrito que salta sutilmente cuando añades un producto. Son detalles que no venden la funcionalidad, pero venden la marca."
      }
    ]
  },
  {
    slug: "estrategias-escalar-ia",
    category: "Estrategia",
    date: "2026-03-12",
    readTime: 16,
    featured: false,
    title: "Estrategias para escalar con IA",
    excerpt: "Guía para CEOs y directores de producto sobre cómo integrar inteligencia artificial en el corazón del crecimiento empresarial.",
    coverGradient: "from-[#1a1a0a] via-[#111105] to-[#000]",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=1600",
    sections: [
      {
        type: "text",
        content: "El 2026 no es el año de 'probar' la IA, es el año de escalarla. Las empresas que solo usan ChatGPT como un buscador glorificado se están quedando atrás. La verdadera ventaja competitiva reside en la integración de agentes autónomos en el flujo operativo."
      },
      {
        type: "heading",
        content: "De la Automatización a la Autonomía"
      },
      {
        type: "text",
        content: "La automatización tradicional sigue reglas 'si esto, entonces aquello'. La autonomía basada en IA toma decisiones. Estamos implementando sistemas que no solo envían un email de seguimiento, sino que analizan la respuesta del cliente, investigan su perfil en redes sociales y deciden si deben agendar una llamada o enviar un recurso técnico específico, todo sin intervención humana."
      },
      {
        type: "heading",
        content: "Arquitectura de Datos para el Futuro"
      },
      {
        type: "text",
        content: "Para escalar con IA, tu base de datos debe ser legible para máquinas. Esto significa pasar de estructuras relacionales rígidas a bases de datos vectoriales donde la información se almacena por significado semántico. Esto permite que la IA de tu empresa 'sepa' todo sobre tu producto, tus ventas pasadas y tus objetivos futuros, convirtiéndose en el consultor interno más inteligente de tu organización."
      },
      {
        type: "text",
        content: "Finalmente, el escalado requiere una mentalidad de 'IA-Primero' en el diseño de producto. Cada nueva funcionalidad que pienses debe nacer con la pregunta: ¿Cómo puede la IA mejorar esto o hacerlo por el usuario? El software del futuro no es una herramienta que el humano usa, es un compañero que hace el trabajo pesado por él."
      }
    ]
  }
]

export function formatDate(dateStr: string, locale = "es"): string {
  const d = new Date(dateStr)
  if (isNaN(d.getTime())) return dateStr
  return d.toLocaleDateString(locale === "es" ? "es-ES" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

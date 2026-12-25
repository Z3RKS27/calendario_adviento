export type StampVariant = "cream-red" | "berry" | "rose" | "crimson";

export interface AdventDay {
  id: number;
  day: number;
  date: string; // Formato "YYYY-MM-DD"
  title: string;
  tag: string;
  stamp: StampVariant;
  message: string;
  quote?: string;
  imageUrl?: string;
  linkUrl?: string;
  linkLabel?: string;
  letterButtonLabel?: string;
  letterTitle?: string;
  letterImageUrl?: string;
  letterBody?: string;
}

export const WHATSAPP_NUMBER = "5219687443862";

export const ADVENT_DAYS: AdventDay[] = [
  {
    id: 1,
    day: 1,
    date: "2026-12-01",
    title: "El porqué de este calendario",
    tag: "Apertura",
    stamp: "crimson",
    message:
      "Quise hacer este calendario para ti Emi, porque a pesar de la distancia quiero que sea un mes especial, no solo por el nacimiento de Jesús, que es lo verdaderamente importante, pero también quiero que cada día sea especial para ti y recuerdes que eres una persona muy importante para mí. Espero que te guste.",
    quote: "Doy gracias a mi Dios siempre que me acuerdo de ti. — Filipenses 1:3",
  },
  {
    id: 2,
    day: 2,
    date: "2026-12-02",
    title: "Recuerdo a",
    tag: "Música",
    stamp: "cream-red",
    message:
      "Sabes que esta canción me recuerda a la primera vez que tocamos juntos. Cada vez que la escucho vuelvo a ese momento. Espero que la puedas escuchar.",
    linkUrl: "https://open.spotify.com/intl-es/track/1icI9DwXenCxETMEYV0RqP?si=9c0a080b9c794f1e",
    linkLabel: "Abrir en Spotify",
  },
  {
    id: 3,
    day: 3,
    date: "2026-12-03",
    title: "Más allá de las luces",
    tag: "Navidad",
    stamp: "berry",
    message:
      "Esta canción es una de mi favoritas para esta temporada y me gustaría que la escuches. Lo más bonito de estas fechas es recordar que Dios vino a nuestro encuentro en Jesús para darnos esperanza.",
    linkUrl: "https://open.spotify.com/intl-es/track/3lqtmblHcM8l8mcwMFWb3V?si=fc40db1a17244895",
    linkLabel: "Abrir en Spotify",
  },
  {
    id: 4,
    day: 4,
    date: "2026-12-04",
    title: "Luz de adviento",
    tag: "Esperanza",
    stamp: "rose",
    message:
      "Adviento empieza recordándonos que Dios siempre cumple sus promesas, incluso cuando toca esperar. Mientras nos preparamos para celebrar la llegada de Jesús, le doy gracias a Dios por ti, por tu vida y le pido que llene tu corazón de esa misma esperanza y calma.",
    quote: "Y el Dios de esperanza os llene de todo gozo y paz en el creer, para que abundéis en esperanza por el poder del Espíritu Santo. — Romanos 15:13",
  },
  {
    id: 5,
    day: 5,
    date: "2026-12-05",
    title: "Haciendo espacio en el corazón",
    tag: "Adviento",
    stamp: "cream-red",
    message:
      "En el Adviento recordamos cómo el pueblo esperaba la llegada del Salvador. Está semana fue la semana de Esperanza en Adviento y nos invita a preparar nuestros corazones para recibir a Jesús. En medio de las prisas de diciembre, ¿qué te gustaría pedirle a Dios para preparar tu corazón esta Navidad?",
    quote: "Manténganse alerta; permanezcan firmes en la fe; sean valientes y fuertes. — 1 Corintios 16:13",
  },
  {
    id: 6,
    day: 6,
    date: "2026-12-06",
    title: "Domingo de Adviento",
    tag: "Reflexion",
    stamp: "berry",
    message:
      "Hoy es el segundo domingo de Adviento. El nacimiento de Jesús fue el destello de paz que atravesó las tinieblas y nosotros esperamos el regreso de Cristo para que su paz reine en todo el mundo. Está canción me recuerda que aún en medio de las dificultades y que quizás muchas veces pueda llegar a pensar que estoy solo, Dios siempre está allí conmigo, me da de su paz y su gran amor. Dios te bendiga.",
    quote: "Gloria a Dios en las alturas, y en la tierra paz a los que gozan de su buena voluntad. — Lucas 2:14",
    linkUrl: "https://open.spotify.com/intl-es/track/4kCC6cVfKMdpb9YkRVDl1S?si=4bf1cc654b844aea",
    linkLabel: "Abrir en Spotify",
  },
  {
    id: 7,
    day: 7,
    date: "2026-12-07",
    title: "Pregunta del día",
    tag: "Plática",
    stamp: "crimson",
    message:
      "Sé que algo que siempre has querido es la paz de Dios en tu corazón y cada día Dios nos da la oportunidad de experimentar su paz. ¿Cómo has experimentado la paz de Dios en tu vida en estos últimos días?",
    quote: "La paz de Dios, que sobrepasa todo entendimiento, guardará sus corazones y sus mentes en Cristo Jesús. — Filipenses 4:7",
  },
  {
    id: 8,
    day: 8,
    date: "2026-12-08",
    title: "Una oración por ti",
    tag: "Fe",
    stamp: "rose",
    message:
      "Hoy le pido a Dios que te dé paz, alegría y que cuide cada paso de tu semana.",
    quote: "Jehová te bendiga, y te guarde. — Números 6:24",
  },
  {
    id: 9,
    day: 9,
    date: "2026-12-09",
    title: "Alabanza que me da paz",
    tag: "Música",
    stamp: "cream-red",
    message:
      "Esta canción me recuerda que no importa lo que pase, Dios siempre está con nosotros y nos da paz. Espero que la escuches y te llene de paz.",
    quote: "La paz les dejo; mi paz les doy. Yo no se la doy a ustedes como la da el mundo. — Juan 14:27",
    linkUrl: "https://open.spotify.com/intl-es/track/7gpbAYziHjH1li6dyngvU5?si=58861a616a464011",
    linkLabel: "Abrir en Spotify",
  },
  {
    id: 10,
    day: 10,
    date: "2026-12-10",
    title: "Pregunta",
    tag: "Interrogante",
    stamp: "crimson",
    message:
      "Sabes esto no tiene mucho o nada que ver, pero siempre he querido preguntarte, ¿Qué fue lo primero que pensaste de mí cuando me conociste?",
  },
  {
    id: 11,
    day: 11,
    date: "2026-12-11",
    title: "Tres pequeños detalles",
    tag: "Detalle",
    stamp: "berry",
    message:
      "Hay muchas cosas de ti que me gustan, pero hoy quiero mencionarte 3:\n1) La forma en que sirves a Dios \n2) Tu sonrisa \n3) Tu forma única y auténtica de ser.",
  },
  {
    id: 12,
    day: 12,
    date: "2026-12-12",
    title: "Anécdota que me saca una sonrisa",
    tag: "Recuerdo",
    stamp: "rose",
    message:
      "Todavía me da risa cuando recordamos nuestras pláticas de último minuto. Qué bonito es tener tanta confianza contigo.",
  },
  {
    id: 13,
    day: 13,
    date: "2026-12-13",
    title: "Domingo de Adviento",
    tag: "Domingo",
    stamp: "cream-red",
    message:
      "Hoy es el tercer domingo de Adviento, y hoy en el Adviento se habla del gozo de saber que Jesús vino por nosotros.",
    quote: "Regocijaos siempre en el Señor. — Filipenses 4:4",
  },
  {
    id: 14,
    day: 14,
    date: "2026-12-14",
    title: "Canción Especial",
    tag: "Música",
    stamp: "crimson",
    message:
      "Esta canción es una de mis favoritas y me gustaría compartirla contigo. Me muestra y ebseña que aun a pesar de todo lo dificil o complicado y que aunque muchas veces crea que stoy solo, Él tiene un propósito aun en las situaciones difíciles. Espero que te guste.",
    linkUrl: "https://open.spotify.com/intl-es/track/00dndRbe3zflL9N1zJlRbJ?si=0d0d061444ff42b9",
    linkLabel:"Abrir en Spotify",
  },
  {
    id: 15,
    day: 15,
    date: "2026-12-15",
    title: "Solo quería recordarte",
    tag: "Cariño",
    stamp: "berry",
    message:
      "No necesitas hacer nada extraordinario para que me importes; me encanta conocerte tal como eres.",
  },
  {
    id: 16,
    day: 16,
    date: "2026-12-16",
    title: "Nuestra canción de diciembre",
    tag: "Playlist",
    stamp: "rose",
    message:
      "Te dejo este espacio para que me digas qué canción no puede faltar en nuestro diciembre.",
    linkUrl: "https://open.spotify.com/",
    linkLabel: "Abrir en Spotify",
  },
  {
    id: 17,
    day: 17,
    date: "2026-12-17",
    title: "Aprender juntos",
    tag: "Pregunta",
    stamp: "cream-red",
    message:
      "Hemos mirado dos capítulos de The Chosen, pero también me gustaría que pudieramos aprender juntos de la Biblia. Tu escoges el día y la hora.",
  },
  {
    id: 18,
    day: 18,
    date: "2026-12-18",
    title: "A una semana de Navidad",
    tag: "Preparación",
    stamp: "crimson",
    message:
      "A una semana de Navidad, el Adviento nos recuerda que debemos preparar nuestros corazones para recibir a Jesús. \nHe estado leyendo el libro de Lucas, siguiendo toda la vida de Jesús; el capitulo de hoy es el 18, y algo que me enseña es que para poder preparar mi corazón es que no solo basta con saber o conocer cosas sobre la Biblia, o sobre Él, sino que lo que el mas quiere es que estemos dispuestos a dejar todo por seguirlo. Hoy empieza o empezó el Explore, y yo sé que en Ti hay un llamado muy especial y espero que este campamento pueda ayudarte para que puedas descubrirlo plenamente.",
      quote: "Lo que es imposible para los hombres, es posible para Dios. Lucas 18:27",
  },
  {
    id: 19,
    day: 19,
    date: "2026-12-19",
    title: "",
    tag: "",
    stamp: "berry",
    message:
      "",
  },
  {
    id: 20,
    day: 20,
    date: "2026-12-20",
    title: "Domingo de adviento",
    tag: "Adviento",
    stamp: "rose",
    message:
      "Hoy es el último domingo de adviento, y hoy el énfasis es el amor. Y algo que me gustó que escuché es que Dios me muestra su amor, y a todos, y es visible en todo lo que tenemos porque todo es provisto de Él, pero la muestra más grande de su amor es que envió a su Hijo a nacer en este mundo",
  },
  {
    id: 21,
    day: 21,
    date: "2026-12-21",
    title: "Cuenta Regresiva",
    tag: "Recuerdo",
    stamp: "cream-red",
    message:
      "Son los últimos días antes de navidad, y me gustaría decirte es que esta semana pueda ser una semana muy bendecida y llena de amor.",
    quote:"Porque un niño nos es nacido, hijo nos es dado, y el principado sobre su hombro; y se llamará su nombre Admirable, Consejero, Dios Fuerte, Padre Eterno, Príncipe de Paz. Isaías 9:6",
  },
  {
    id: 22,
    day: 22,
    date: "2026-12-22",
    title: "Son de Navidad",
    tag: "Música",
    stamp: "crimson",
    message:
      "Ya casi llega Navidad y quería dejarte esta canción para acompañar tus días antes de Nochebuena.",
    linkUrl: "https://open.spotify.com/intl-es/track/2oXDv3b3mVuGKvhr4R2mWA?si=a4e52f29ba414fa3",
    linkLabel: "Abrir en Spotify",
  },
  {
    id: 23,
    day: 23,
    date: "2026-12-23",
    title: "A un paso de Navidad",
    tag: "",
    stamp: "berry",
    message:
      "Mañana es Noche Buena. En estas fechas me gustaría poder estar contigo pero creeme que lo que me hace aún más feliz es que ahora puedes celebrar la Navidad sabiedo el verdadero propósito de ella, asi que espero que hoy sea un día para poder preparar completamente tu corazón. Y también espero que en Noche Buen y en Navidad puedas celebrar con tu familia con amor y armonía. Dios te bendiga.",
  },
  {
    id: 24,
    day: 24,
    date: "2026-12-24",
    title: "¡Feliz Nochebuena, Emi!",
    tag: "Gran Cierre",
    stamp: "crimson",
    message:
      "Llegamos al 24. La víspera de navidad. Hoy nos preparamos para el nacimiento de Jesús. \nQue Dios bendiga tu vida, tu familia y cada paso que des.",
    quote: "Que la paz de Dios guarde siempre tu corazón.",
    linkUrl: "https://open.spotify.com/intl-es/track/3EoFH1vq4xAXpPKN9vlUbl?si=3bbe9a03ae4a4743",
    linkLabel: "Abrir en Spotify",
  },
  {
    id: 25,
    day: 25,
    date: "2026-12-25",
    title: "¡Feliz Navidad, Emi!",
    tag: "Gran Cierre",
    stamp: "berry",
    message:
      "¡Feliz Navidad, Emi! Hoy celebramos el nacimiento de Jesús en esta tierra, pero tambien celebramos que Él ha nacido en nuestros corazones.",
    quote: "Tengo un pequeño detalle para ti, espero que te guste.",
    letterButtonLabel: "Abrir",
    letterTitle: "Para ti, Emi",
    letterImageUrl: "/foto.jpeg",
    letterBody:
      "Hoy es Navidad y queria escribirte esto, no es lo mismo que escribirtelo a mano pero lo hago con mucho cariño. \nSolo quería desearte una Feliz Navidad, espero que sea un día lleno de bendiciones y del amor de Dios en tu vida. Y también queria darte este regalo, es una foto que me lleva a muchos recuerdos, y recuerdo todo ese día fue de los más bonitos estando contigo pero sobretodo escuchando y aprendiendo de la Palabra de Dios. \nLo último que puedo decir es que te quiero mucho y que eres una persona muy especial para mí. Te deseo una Feliz Navidad y que Dios te bendiga",
  },
  {
    id: 26,
    day: 26,
    date: "2026-12-26",
    title: "Un respiro después de Navidad",
    tag: "Detalle",
    stamp: "crimson",
    message:
      "Espero que hayas disfrutado mucho la Navidad con tu familia que haya sido un tiempo de convivencia.",
  },
  {
    id: 27,
    day: 27,
    date: "2026-12-27",
    title: "Un mensaje de esperanza",
    tag: "Reflexión",
    stamp: "berry",
    message:
      "Hoy es el último domingo del año y hasta aquí sé que Dios nos ha acompañado. He viso como has crecido en tu relación con Dios, como has aprendido a servirle con todo tu corazón. Espero que el día de hoy seas un intrumento allí en Arriaga en el momento de las alabanzas y que Dios te use para su gloria.",
  },
  {
    id: 28,
    day: 28,
    date: "2026-12-28",
    title: "Quiero orar por Ti",
    tag: "Oración",
    stamp: "crimson",
    message:
      "El día de hoy quiero orar especialmente por Ti, siempre lo hago, pero me gustaria saber cuales son tus metas, planes, sueños, carrera, preocupaciones, miedos; pero especialemente para que Dios cumpla el propósito que tiene para tu vida.",
    quote: "Mis planes para ustedes solamente yo los sé, y no son para su mal, sino para su bien. Voy a darles un futuro lleno de bienestar. Jeremías 29:11 (TLA).",
  },
  {
    id: 29,
    day: 29,
    date: "2026-12-29",
    title: "Un mensaje de gratitud",
    tag: "Agradecimiento",
    stamp: "berry",
    message:
      "Quiero expresarte mi agradecimiento por todo lo que has hecho por mí. Tu apoyo en diferentes momentos, incluso cuando siento que ya no puedo. Gracias por siempre creer en mí y sobretodo , quizás no lo sabes y no te has dado cuenta, me has ayudado a crecer más en mi relación con Dios y porque me has aconsejado con respecto a mi llamado, me has escuchado y siempre tienes palabras de aliento para mí.",
  },
  {
    id: 30,
    day: 30,
    date: "2026-12-30",
    title: "Un deseo para ti",
    tag: "Deseo",
    stamp: "crimson",
    message:
      "Estamos en las visperas para que termine este año. Y, personalmente, sólo puedo dar gracias a Dios por permitirme conocerte, como te escribi un dia, eres el regalo mas especial que me ha dado y que no sabia que podria llegar a recibir despues de tantas bendiciones que Él me ha dado. Doy gracias a Dios por ti, por tu vida, porque eres única y especial. Que Dios te bendiga a ti y a tu familia.",
  },
  {
    id: 31,
    day: 31,
    date: "2026-12-31",
    title: "Cierre del año",
    tag: "Reflexión",
    stamp: "crimson",
    message:
      "Como cerramos este año, me gustaría que escuches esta canción que refleja lo bueno y fiel que Dios es y que realmente ha sido contigo este año. Que Dios te bendiga en este nuevo año que ya está a punto de comenzar.",
    linkUrl: "https://open.spotify.com/intl-es/track/6W5TTtmEbGF3AEc1nHLpjg?si=1aff63f361674480",
    linkLabel: "Abrir en Spotify",
  },
  {
    id: 32,
    day: 1,
    date: "2027-01-01",
    title: "¡Feliz Año Nuevo, Emi!",
    tag: "Gran Cierre",
    stamp: "crimson",
    message:
      "¡Feliz Año Nuevo, Emi! \nMi mayor anhelo es que este nuevo año sigas acercándote más a Dios, que sigas creciendo en tu relación con Él y cada día puedas ir descubriendo el propósito que tiene para tu vida. Que de acuerdo a su voluntad todos tus sueños, planes y metas se cumplan en su tiempo, y que sea un año lleno de bendiciones para ti y para tu familia. Y también, no te lo voy a negar, que en este nuevo año podamos conocernos y acercarnos más, y saber que siempre puedes contar conmigo para lo que necesites.",
    quote: "Te quiero mucho, que Dios te acompañe en este nuevo año y te llene de paz y contento.",
  },
];
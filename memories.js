// Everything she reads is here. The order of `slides` is the order of the story.
//
// Slide kinds:
//   { type: 'title', kicker, title, subtitle }
//   { text: 'line\nline' }                       a message card, one line per \n
//   { photo, date, place, caption }              photo: a file in img/ (.mp4 plays as a silent looping video)
//                                                date: 'YYYY-MM-DD'; empty date/place are just not shown
//   { type: 'end', title, letter }               the closing letter over a collage of every photo
//
// Any slide can have `song: 'music/x.mp3'`: it fades in there and keeps playing until a later slide names another.
// HTML is allowed in the texts (<br>, <em>).

const STORY = {
  locale: 'pt-BR',
  to: 'Carol',
  slides: [
    { type: 'title', kicker: 'uma retrospectiva', title: 'Nosso<br>2026', subtitle: 'para a Carol, com todo o meu amor', song: 'music/funkytown.mp3' },

    { text: 'Esse ano passou rápido demais.\nEntão eu guardei uns pedacinhos dele\npra gente lembrar juntos.' },

    { photo: 'img/13.jpg', date: '2026-01-03', place: '', caption: 'Um balanço, um café e você.<br>Precisa de mais?' },
    { photo: 'img/14.jpg', date: '2026-01-31', place: '', caption: 'Hambúrguer e série:<br>o date perfeito existe.' },
    { photo: 'img/01.jpg', date: '2026-05-22', place: '', caption: 'A foto saiu tremida,<br>a memória não.' },
    { photo: 'img/02.jpg', date: '2026-08-23', place: '', caption: 'Pé na estrada com a melhor companhia.' },
    { photo: 'img/03.jpg', date: '', place: '', caption: 'Lá de cima, a vista mais bonita era você.' },
    { photo: 'img/04.jpg', date: '', place: '', caption: 'Qualquer caminho fica curto do seu lado.' },

    { text: 'Pausa pra uma notícia importante:\nvocê é a minha pessoa favorita.' },

    { photo: 'img/05.jpg', date: '', place: '', caption: 'Paz, amor e esse biquinho.' },
    { photo: 'img/06.jpg', date: '', place: '', caption: 'Seu lugar favorito: meu ombro.<br>O meu: você aí.' },
    { photo: 'img/07.jpg', date: '', place: '', caption: 'Cara de quem tá exatamente onde queria estar.' },
    { photo: 'img/video.mp4', date: '', place: '', caption: 'Plantão urgente: a fome atacou de novo.', song: 'music/stayin-alive.mp3' },
    { photo: 'img/08.jpg', date: '', place: '', caption: 'A gente é ridículo junto<br>e eu amo isso.' },
    { photo: 'img/09.jpg', date: '', place: '', caption: 'Não sei quem é mais fofo nessa foto.' },
    { photo: 'img/10.jpg', date: '', place: '', caption: 'Coração derretido em 3, 2, 1…' },
    { photo: 'img/11.jpg', date: '', place: '', caption: 'Concentração máxima.<br>Modo zen ativado.' },

    { text: 'Teve dia bobo, dia corrido,\ndia de não fazer nada…\ne todos foram melhores com você.' },

    { photo: 'img/12.jpg', date: '', place: '', caption: 'Até no mundo virtual a gente tá junto.' },

    { text: 'E isso foi só 2026.' },

    // a draft: rewrite it in your own words
    { type: 'end', title: 'Feliz Natal, meu amor', song: 'music/dont-stop-believin.mp3', letter:
`Carol,

Obrigado por esse ano. Pelas viagens, pelas risadas, pelas fotos tremidas e pelos dias comuns que viraram os meus favoritos.

Eu não sei tudo o que 2027 vai trazer, mas sei que quero viver cada pedacinho dele do seu lado.

Te amo. ❤` },
  ],
};

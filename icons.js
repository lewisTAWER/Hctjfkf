'use strict';
/* ============================================================
   Библиотека иконок дел. Иконка подбирается по названию,
   а при желании выбирается вручную. Анимация включается через
   классы a-* (см. style.css), когда дело отмечено выполненным.
   ============================================================ */
(() => {
  const norm = s => String(s || '').toLowerCase().replace(/ё/g, 'е');

  const ICONS = {
    water: {
      label: 'Вода',
      re: /вод[аыуе]|пить|попи|стакан|гидрат|water/,
      svg: '<defs><clipPath id="cp-gl"><path d="M6.5 4h11l-1.4 15.2a1.8 1.8 0 0 1-1.8 1.6H9.7a1.8 1.8 0 0 1-1.8-1.6z"/></clipPath></defs>' +
        '<g clip-path="url(#cp-gl)"><path class="a-wave" d="M-6 11q3-2 6 0t6 0t6 0t6 0t6 0t6 0V24H-6z" fill="currentColor" fill-opacity=".3" stroke="none"/></g>' +
        '<path d="M6.5 4h11l-1.4 15.2a1.8 1.8 0 0 1-1.8 1.6H9.7a1.8 1.8 0 0 1-1.8-1.6z"/>',
    },
    phone: {
      label: 'Без экрана',
      re: /экран|телефон|соцсет|инстаграм|тикток|ютуб|youtube|скролл|смартфон|screen|phone/,
      svg: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M10.5 18.8h3"/>' +
        '<rect x="9.4" y="11.3" width="5.2" height="4.4" rx="1" fill="currentColor" fill-opacity=".28"/>' +
        '<path class="a-shackle" d="M10.5 11.3V10a1.5 1.5 0 0 1 3 0v1.3"/>',
    },
    wake: {
      label: 'Подъём',
      re: /подъем|встат|просып|будильник|рано|wake/,
      svg: '<g class="a-ring"><circle cx="12" cy="13" r="7"/><path d="M12 9.5V13l2.4 1.6"/><path d="M5 5.5L3 7.5M19 5.5l2 2"/></g>',
    },
    sport: {
      label: 'Спорт',
      re: /зарядк|спорт|трениров|качал|отжим|присед|турник|гантел|gym|фитнес|упражн|пресс|планк/,
      svg: '<g class="a-lift"><path d="M7 8v8M17 8v8M7 12h10M4.5 10v4M19.5 10v4"/></g>',
    },
    steps: {
      label: 'Шаги',
      re: /шаг|ходьб|прогулк|гулять|бег|пробеж|пешком|walk|run/,
      svg: '<g class="a-foot1"><ellipse cx="8.3" cy="14.5" rx="2.3" ry="3.6"/><circle cx="8.3" cy="8.8" r="1.2"/></g>' +
        '<g class="a-foot2"><ellipse cx="15.7" cy="12" rx="2.3" ry="3.6"/><circle cx="15.7" cy="6.4" r="1.2"/></g>',
    },
    code: {
      label: 'Код',
      re: /код|кодин|програм|разработ|\bai\b|нейросет|айти|\bit\b|github|css|html|python|верстк/,
      svg: '<path class="a-l" d="M8.5 7L3.5 12l5 5"/><path class="a-r" d="M15.5 7l5 5-5 5"/><path class="a-twk" d="M13.2 5.5l-2.4 13"/>',
    },
    plan: {
      label: 'План',
      re: /подготов|план|завтра(?![а-я])|список|расписан|цель|цели|todo/,
      svg: '<rect x="4" y="5.5" width="16" height="14.5" rx="3"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/><path class="a-check" pathLength="1" d="M9 15l2.2 2.2L15.5 13"/>',
    },
    sweet: {
      label: 'Без сладкого',
      re: /сладк|сахар|конфет|шоколад|десерт|печень|sweet|sugar/,
      svg: '<circle cx="12" cy="12" r="4.2"/><path d="M7.9 10.2L4 8.2v7.6l3.9-2M16.1 10.2L20 8.2v7.6l-3.9-2"/><path class="a-slash" pathLength="1" d="M4 20L20 4"/>',
    },
    eat: {
      label: 'Еда',
      re: /(^|[^а-я])ед[аы](?![а-я])|питан|ужин|завтрак|обед(?![а-я])|овощ|фрукт|диет|калор|здоров|food|eat/,
      svg: '<path d="M12 8.2c-1.6-1.4-5.8-1.3-5.8 3.6 0 3.6 2.4 8.2 5.8 8.2s5.8-4.6 5.8-8.2c0-4.9-4.2-5-5.8-3.6z"/>' +
        '<path class="a-leaf" d="M12 8V5.5M12 6.2c.6-1.6 2-2.4 3.4-2.4-.2 1.5-1.4 2.6-3.4 2.4z"/>',
    },
    clean: {
      label: 'Уборка',
      re: /убор|порядок|комнат|пылесос|помыть пол|clean|стирк|посуд/,
      svg: '<path class="a-spark" d="M10 4l1.6 4.4L16 10l-4.4 1.6L10 16l-1.6-4.4L4 10l4.4-1.6z"/><path class="a-spark2" d="M18 14l.9 2.1L21 17l-2.1.9L18 20l-.9-2.1L15 17l2.1-.9z"/>',
    },
    shower: {
      label: 'Душ',
      re: /душ|мыт|ванн|shower|умыв/,
      svg: '<path d="M5 9a7 7 0 0 1 14 0z"/><path d="M12 4V2.5"/><path class="a-d1" d="M8 13v2"/><path class="a-d2" d="M12 13v3"/><path class="a-d3" d="M16 13v2"/><path class="a-d2" d="M10 18v2"/><path class="a-d1" d="M14 18v2"/>',
    },
    focus: {
      label: 'Фокус',
      re: /прокраст|фокус|сосредот|концентр|focus|не отклад/,
      svg: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.8"/><circle class="a-core" cx="12" cy="12" r="1.3" fill="currentColor"/>',
    },
    read: {
      label: 'Чтение',
      re: /чита|книг|коран|библи|read|страниц/,
      svg: '<path d="M12 6.5C10 5 7 4.8 4 5.5v12c3-.7 6-.5 8 1z"/><path class="a-turn" d="M12 6.5c2-1.5 5-1.7 8-1v12c-3-.7-6-.5-8 1z"/>',
    },
    study: {
      label: 'Учёба',
      re: /учеб|учить|учу|изуч|курс|язык|англи|study|лекци|урок|повтор|тем[аы](?![а-я])/,
      svg: '<g class="a-bob"><path d="M12 5L2.5 10 12 15l9.5-5z"/><path d="M6.5 12.3v4c1.4 1.4 3.4 2.2 5.5 2.2s4.1-.8 5.5-2.2v-4"/><path d="M21.5 10v5"/></g>',
    },
    sleep: {
      label: 'Сон',
      re: /(^|[^а-я])сон(?![а-я])|спат|спал|лечь|ложить|отбой|sleep|высып/,
      svg: '<path class="a-bob" d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z"/><path class="a-twk" d="M17 4.5v3M15.5 6h3"/><path class="a-twk" style="animation-delay:.6s" d="M20 9.5v1.6M19.2 10.3h1.6"/>',
    },
    breath: {
      label: 'Дыхание',
      re: /медит|дыха|дыш|йог|растяж|релакс|mindful|calm/,
      svg: '<circle class="a-breath" cx="12" cy="12" r="8.5"/><circle class="a-breath2" cx="12" cy="12" r="4.5"/>',
    },
    pray: {
      label: 'Молитва',
      re: /молит|намаз|pray|дуа|церк|храм/,
      svg: '<path d="M18.5 15.2A7.6 7.6 0 0 1 8.8 5.5a7.6 7.6 0 1 0 9.7 9.7z"/><path class="a-spark" d="M16.5 5l.9 2 2 .9-2 .9-.9 2-.9-2-2-.9 2-.9z"/>',
    },
    pill: {
      label: 'Витамины',
      re: /витамин|таблет|лекарств|пилюл|добавк|омега|vitamin|pill/,
      svg: '<g class="a-tilt"><g transform="rotate(-35 12 12)"><rect x="3.5" y="8.5" width="17" height="7" rx="3.5"/><path d="M12 8.5v7"/></g></g>',
    },
    write: {
      label: 'Дневник',
      re: /дневник|записат|записыва|писат|журнал|заметк|journal|блог|благодарн/,
      svg: '<g class="a-write"><path d="M4 20l1-4L16.5 4.5a2 2 0 0 1 3 3L8 19z"/><path d="M14.5 6.5l3 3"/></g><path class="a-twk" d="M12 21h8"/>',
    },
    money: {
      label: 'Деньги',
      re: /деньг|трат|бюджет|копи|инвест|финанс|money|доход|заработ/,
      svg: '<g class="a-flip"><circle cx="12" cy="12" r="8.5"/><path d="M14.5 9.2c-.6-.8-1.5-1.2-2.6-1.2-1.5 0-2.6.8-2.6 2 0 3 5.4 1.4 5.4 4.2 0 1.2-1.2 2-2.8 2-1.2 0-2.2-.5-2.8-1.4M12 6.8V8M12 16v1.2"/></g>',
    },
    coffee: {
      label: 'Кофе / чай',
      re: /кофе|чай|кофеин|coffee|tea/,
      svg: '<path d="M5 10h11v4.5a4.5 4.5 0 0 1-4.5 4.5h-2A4.5 4.5 0 0 1 5 14.5z"/><path d="M16 11.5h1.5a2.2 2.2 0 0 1 0 4.4H15.8"/>' +
        '<path class="a-steam" d="M8.5 7.5c-.8-1 .8-1.6 0-2.8"/><path class="a-steam" style="animation-delay:.7s" d="M12.5 7.5c-.8-1 .8-1.6 0-2.8"/>',
    },
    smoke: {
      label: 'Без курения',
      re: /курен|кури|сигарет|вейп|табак|smok/,
      svg: '<path d="M3.5 15.5h12v3h-12z"/><path d="M18 15.5v3M20.5 15.5v3"/><path d="M16 10.5c0-1.5 1.5-1.5 1.5-3s-1.5-1.5-1.5-3"/><path class="a-slash" pathLength="1" d="M4 20L20 4"/>',
    },
    call: {
      label: 'Звонок',
      re: /позвон|звонок|звонить|маме|родител|созвон|call/,
      svg: '<path class="a-ring" d="M5.5 4.5h3l1.5 4-2 1.5a10 10 0 0 0 5 5l1.5-2 4 1.5v3a2 2 0 0 1-2 2A14.5 14.5 0 0 1 3.5 6.5a2 2 0 0 1 2-2z"/>',
    },
    music: {
      label: 'Музыка',
      re: /музык|гитар|пиан|петь|пою|music/,
      svg: '<g class="a-bob"><path d="M9 17.5V6l10-2v11.5"/><circle cx="6.5" cy="17.5" r="2.5"/><circle cx="16.5" cy="15.5" r="2.5"/></g>',
    },
    tooth: {
      label: 'Зубы',
      re: /зуб|tooth|нить/,
      svg: '<path d="M7.5 4.5c-2.3 0-3.7 2-3.3 4.5.4 2.2 1.4 3 1.8 5.2.3 2 .6 5.3 2 5.3s1.5-3.2 2.7-3.2h1.6c1.2 0 1.3 3.2 2.7 3.2s1.7-3.3 2-5.3c.4-2.2 1.4-3 1.8-5.2.4-2.5-1-4.5-3.3-4.5-1.5 0-2.3.8-4.2.8s-2.7-.8-4.2-.8z"/><path class="a-spark" d="M19 3l.6 1.4L21 5l-1.4.6L19 7l-.6-1.4L17 5l1.4-.6z"/>',
    },
    sun: {
      label: 'Улица',
      re: /солнц|улиц|воздух|на природ|sun|outdoor/,
      svg: '<circle cx="12" cy="12" r="3.8"/><g class="a-spin"><path d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M18.4 5.6l-1.6 1.6M7.2 16.8l-1.6 1.6"/></g>',
    },
    heart: {
      label: 'Сердце',
      re: /сердц|кардио|пульс|давлен|heart/,
      svg: '<path class="a-beat" d="M12 20s-7.5-4.6-7.5-10A4.2 4.2 0 0 1 12 7.6 4.2 4.2 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
    },
    star: {
      label: 'Звезда',
      re: null,
      svg: '<path class="a-spark" d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9 6.8 19.6l1-5.8L3.5 9.7l5.9-.9z"/>',
    },
  };

  const ORDER = Object.keys(ICONS);

  function autoKey(name) {
    const n = norm(name);
    for (const k of ORDER) {
      const re = ICONS[k].re;
      if (re && re.test(n)) return k;
    }
    return 'star';
  }
  function svg(key, extra) {
    const ic = ICONS[key] || ICONS.star;
    return '<svg class="ic' + (extra ? ' ' + extra : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + ic.svg + '</svg>';
  }

  /* Лица для настроения (1 = грустно … 5 = супер) */
  const FACES = [
    '<circle cx="12" cy="12" r="9"/><path d="M9 10h.01M15 10h.01"/><path d="M8.6 16.6q3.4-3 6.8 0"/>',
    '<circle cx="12" cy="12" r="9"/><path d="M7.6 10.6h2.8M13.6 10.6h2.8"/><path d="M9.6 16h4.8"/>',
    '<circle cx="12" cy="12" r="9"/><path d="M9 10h.01M15 10h.01"/><path d="M9 15.6h6"/>',
    '<circle cx="12" cy="12" r="9"/><path d="M9 10h.01M15 10h.01"/><path d="M8.6 14.2q3.4 3 6.8 0"/>',
    '<circle cx="12" cy="12" r="9"/><path d="M7.6 10.8q1.4-2 2.8 0M13.6 10.8q1.4-2 2.8 0"/><path d="M8 13.6h8a4 4 0 0 1-8 0z"/>',
  ];

  /* Иконки достижений */
  const BADGES = {
    sprout: '<path d="M12 20v-8M12 12c0-4 3-6 7-6 0 4-3 6-7 6zM12 15c0-3-2-5-6-5 0 3 2 5 6 5z"/>',
    flame: '<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z"/>',
    bolt: '<path d="M13 3L5 13h6l-1 8 8-10h-6z"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M9 20h6"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".8"/>',
    book: '<path d="M12 6.5C10 5 7 4.8 4 5.5v12c3-.7 6-.5 8 1 2-1.5 5-1.7 8-1v-12c-3-.7-6-.5-8 1zM12 6.5v12"/>',
    moon: '<path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z"/>',
    repeat: '<path d="M4 12a8 8 0 0 1 13.5-5.8L20 8.5M20 4v4.5h-4.5M20 12a8 8 0 0 1-13.5 5.8L4 15.5M4 20v-4.5h4.5"/>',
    up: '<path d="M12 20V5M6 11l6-6 6 6"/>',
  };

  window.ICONSET = { ICONS, ORDER, autoKey, svg, FACES, BADGES };
})();

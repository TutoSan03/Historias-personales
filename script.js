const app = document.getElementById('app');
const $ = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
const fecha = d => new Date(d + 'T00:00').toLocaleDateString('es', { day: 'numeric', month: 'short', year: 'numeric' });
const nuevos = l => [...l].sort((a, b) => b.fecha.localeCompare(a.fecha));
const viejos = l => [...l].sort((a, b) => a.fecha.localeCompare(b.fecha));
const cache = {};
const datos = async n => cache[n] ??= await (await fetch(`datos/${n}.json`)).json();
const wrap = (...hijos) => { const b = $('div', 'body'); b.append(...hijos); return b; };

function hero(sec, titulo, sub) {
  document.body.dataset.sec = sec;
  const h = $('section', 'hero');
  h.append($('h1', '', titulo));
  if (sub) h.append($('p', 'sub', sub));
  return h;
}

function tarjeta(x, col, i, prefijo = '') {
  const a = $('a', 'card');
  a.href = `#/leer/${col}/${x.id}`;
  a.style.setProperty('--c', `var(--a${i % 5})`);
  a.append($('span', 't', prefijo + x.titulo), $('span', 'd', fecha(x.fecha)));
  return a;
}

async function inicio() {
  const g = $('div', 'grid');
  nuevos(await datos('textos')).forEach((x, i) => g.append(tarjeta(x, 'textos', i)));
  app.replaceChildren(hero('home', 'Estoy aburrido', 'Voy a usar esta pagina para publicar los textos que llegue a escribir en todo este tiempo, sobre absolutamente todo, los amo y ya.'), wrap(g));
}

async function larga() {
  const d = await datos('capitulos'), l = viejos(d.capitulos);
  const h = hero('long', 'mucho menos que titulo poner help', `${l.length} capítulos · actualizada el ${fecha(l[l.length - 1].fecha)}`);
  h.append($('p', 'sub', 'no se que poner'));
  const b = $('a', 'btn', 'Empezar a leer');
  b.href = `#/leer/capitulos/${l[0].id}`;
  h.append(b);
  const g = $('div', 'col');
  l.forEach((x, i) => g.append(tarjeta(x, 'capitulos', i, `${i + 1}. `)));
  app.replaceChildren(h, wrap(g));
}

async function mujer() {
  const d = await datos('mujer');
  const g = $('div', 'grid3'), chips = $('div', 'chips');
  const pintar = f => {
    g.replaceChildren();
    nuevos(d.items).filter(x => f === 'todo' || x.tipo === f).forEach(x => {
      const a = $('a', x.tipo === 'foto' ? 'tile' : 'card note');
      a.href = `#/leer/mujer/${x.id}`;
      if (x.tipo === 'foto') {
        const im = $('img'); im.src = x.imagen; im.alt = x.titulo; im.loading = 'lazy';
        a.append(im, $('span', 'cap', x.titulo));
      } else {
        a.append($('span', 't', x.titulo), $('span', 'd', 'Texto · ' + fecha(x.fecha)));
      }
      g.append(a);
    });
  };
  [['todo', 'Todo'], ['texto', 'Textos'], ['foto', 'Fotos']].forEach(([f, n], i) => {
    const b = $('button', 'chip' + (i ? '' : ' on'), n);
    b.onclick = () => { chips.querySelectorAll('.chip').forEach(c => c.classList.remove('on')); b.classList.add('on'); pintar(f); };
    chips.append(b);
  });
  pintar('todo');
  app.replaceChildren(hero('her', 'Todo para mi mujer', 'De verdad quiero que funcione contigo'), wrap(chips, g));
}

async function leer(col, id) {
  let lista, volver;
  if (col === 'textos') { lista = nuevos(await datos('textos')); volver = '#/'; }
  else if (col === 'capitulos') { lista = viejos((await datos('capitulos')).capitulos); volver = '#/historia-larga'; }
  else { lista = nuevos((await datos('mujer')).items); volver = '#/mi-mujer'; }

  const x = lista.find(i => i.id === id);
  if (!x) throw new Error('no existe');
  document.body.dataset.sec = { textos: 'home', capitulos: 'long', mujer: 'her' }[col];

  const art = $('article', 'lectura');
  const v = $('a', 'volver', '← Volver'); v.href = volver;
  art.append(v, $('h1', '', x.titulo), $('div', 'd', fecha(x.fecha)));

  if (x.tipo === 'foto') {
    const im = $('img', 'big'); im.src = x.imagen; im.alt = x.titulo;
    art.append(im);
  } else {
    const r = await fetch(x.archivo);
    if (!r.ok) throw new Error('sin archivo');
    (await r.text()).trim().split(/\n\s*\n/).forEach(p => art.append($('p', '', p.trim())));
  }

  const mis = lista.filter(i => i.tipo === x.tipo), n = mis.indexOf(x);
  const enlace = (o, txt) => { const a = $('a', '', txt); a.href = `#/leer/${col}/${o.id}`; return a; };
  const pn = $('div', 'pn');
  pn.append(
    mis[n - 1] ? enlace(mis[n - 1], '← ' + mis[n - 1].titulo) : $('span'),
    mis[n + 1] ? enlace(mis[n + 1], mis[n + 1].titulo + ' →') : $('span')
  );
  art.append(pn);
  app.replaceChildren(wrap(art));
}

async function ruta() {
  const p = location.hash.slice(2).split('/');
  try {
    if (p[0] === 'historia-larga') await larga();
    else if (p[0] === 'mi-mujer') await mujer();
    else if (p[0] === 'leer') await leer(p[1], p[2]);
    else await inicio();
  } catch (e) {
    console.error(e);
    app.replaceChildren(wrap($('p', 'err', 'No se pudo cargar esta página. Revisa los nombres en la carpeta datos/. Si abriste index.html con doble clic, usa un servidor local (mira el README).')));
  }
  window.scrollTo(0, 0);
}

document.getElementById('y').textContent = new Date().getFullYear();
window.addEventListener('hashchange', ruta);
ruta();

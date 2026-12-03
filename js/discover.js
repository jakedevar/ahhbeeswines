// Discover tools: "If You Like This, Try That" and "Compare Two Wines".
// Reads everything from window.WINE_DATA (js/wine-data.js). Runs in the browser only;
// nothing is sent anywhere. The selected wines are kept in the page address so a
// result can be shared by copying the link.
(function () {
  var data = window.WINE_DATA;
  if (!data) return;

  var byId = {};
  data.wines.forEach(function (w) { byId[w.id] = w; });

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  var groupById = {};
  data.groups.forEach(function (g) { groupById[g.id] = g; });

  // quizOnly: list only the groups marked quiz:true (red and white grapes).
  function fillSelect(select, placeholder, quizOnly) {
    select.appendChild(new Option(placeholder, ''));
    data.groups.forEach(function (g) {
      if (quizOnly && !g.quiz) return;
      var og = document.createElement('optgroup');
      og.label = g.label;
      data.wines.filter(function (w) { return w.group === g.id; })
        .sort(function (a, b) { return a.name.localeCompare(b.name); })
        .forEach(function (w) { og.appendChild(new Option(w.name, w.id)); });
      select.appendChild(og);
    });
  }

  // Three suggestions for a wine: the hand-written list if it has one, otherwise the
  // closest styles of the same colour (nearest on the four scales). Only quiz groups.
  function suggestionsFor(wine) {
    var picks = (wine.tryNext || []).filter(function (t) {
      return byId[t.id] && groupById[byId[t.id].group].quiz;
    });
    if (picks.length >= 3) return picks.slice(0, 3);

    var traits = wine.group === 'red'
      ? [['body', 'body'], ['tannin', 'grip'], ['acidity', 'freshness']]
      : [['body', 'body'], ['acidity', 'freshness'], ['sweetness', 'sweetness']];
    var taken = picks.map(function (t) { return t.id; });
    var ranked = data.wines
      .filter(function (w) { return w.id !== wine.id && w.group === wine.group && taken.indexOf(w.id) < 0; })
      .map(function (w) {
        var dist = 0;
        ['body', 'tannin', 'acidity', 'sweetness'].forEach(function (k) { dist += Math.abs(w[k] - wine[k]); });
        return { wine: w, dist: dist };
      })
      .sort(function (a, b) { return a.dist - b.dist || a.wine.name.localeCompare(b.wine.name); });

    ranked.slice(0, 3 - picks.length).forEach(function (r) {
      var same = traits.filter(function (t) { return r.wine[t[0]] === wine[t[0]]; }).map(function (t) { return t[1]; });
      var why = same.length >= 2
        ? 'Very similar in ' + same.slice(0, -1).join(', ') + ' and ' + same[same.length - 1] + '.'
        : same.length === 1
          ? 'A close match in style, with the same ' + same[0] + '.'
          : 'A close match in overall style.';
      picks.push({ id: r.wine.id, why: why });
    });
    return picks;
  }

  function whereLinks(wine) {
    var p = el('p', 'dtool__where');
    p.appendChild(document.createTextNode('Find it in: '));
    wine.where.forEach(function (pair, i) {
      if (i) p.appendChild(document.createTextNode(' · '));
      var a = el('a', null, pair[0]);
      a.href = pair[1];
      p.appendChild(a);
    });
    return p;
  }

  function flavorList(wine) {
    return el('p', 'dtool__flavors', 'Tastes like: ' + wine.flavors.join(', '));
  }

  /* ---------- URL state ---------- */
  function readHash() {
    var out = {};
    location.hash.replace(/^#/, '').split('&').forEach(function (part) {
      var kv = part.split('=');
      if (kv[0]) out[kv[0]] = decodeURIComponent(kv[1] || '');
    });
    return out;
  }
  function writeHash(state) {
    var parts = [];
    Object.keys(state).forEach(function (k) {
      if (state[k]) parts.push(k + '=' + encodeURIComponent(state[k]));
    });
    var h = parts.length ? '#' + parts.join('&') : location.pathname + location.search;
    history.replaceState(null, '', h);
  }
  var state = readHash();

  /* ---------- If You Like This, Try That ---------- */
  var likeSelect = document.getElementById('like-select');
  var likeResults = document.getElementById('like-results');
  if (likeSelect && likeResults) {
    fillSelect(likeSelect, 'Choose a red or white grape you enjoy…', true);

    var renderLike = function () {
      likeResults.textContent = '';
      var wine = byId[likeSelect.value];
      if (wine && !groupById[wine.group].quiz) wine = null;
      state.like = wine ? wine.id : '';
      writeHash(state);
      if (!wine) return;

      var intro = el('p', 'dtool__lead');
      intro.appendChild(document.createTextNode('If you like '));
      intro.appendChild(el('strong', null, wine.name));
      intro.appendChild(document.createTextNode(', try:'));
      likeResults.appendChild(intro);

      var grid = el('div', 'dtool__cards');
      suggestionsFor(wine).forEach(function (t) {
        var next = byId[t.id];
        if (!next) return;
        var card = el('article', 'dtool__card');
        card.appendChild(el('h3', null, next.name));
        card.appendChild(el('p', 'dtool__why', t.why));
        card.appendChild(flavorList(next));
        card.appendChild(whereLinks(next));
        grid.appendChild(card);
      });
      likeResults.appendChild(grid);
    };
    likeSelect.addEventListener('change', renderLike);
    if (state.like && byId[state.like] && groupById[byId[state.like].group].quiz) {
      likeSelect.value = state.like;
      renderLike();
    }
  }

  /* ---------- Compare Two Wines ---------- */
  var cmpA = document.getElementById('compare-a');
  var cmpB = document.getElementById('compare-b');
  var cmpResults = document.getElementById('compare-results');
  if (cmpA && cmpB && cmpResults) {
    fillSelect(cmpA, 'First wine…');
    fillSelect(cmpB, 'Second wine…');

    var differences = {
      body: ['lighter-bodied', 'fuller-bodied'],
      tannin: ['softer', 'grippier (more tannin)'],
      acidity: ['gentler on acidity', 'zippier (more acidity)'],
      sweetness: ['drier', 'sweeter']
    };

    var scaleRow = function (key, a, b) {
      var row = el('tr');
      row.appendChild(el('th', null, data.scales[key].label));
      [a, b].forEach(function (w) {
        var td = el('td');
        var bar = el('div', 'scale');
        bar.setAttribute('role', 'img');
        bar.setAttribute('aria-label', w.name + ' ' + data.scales[key].label + ': ' + w[key] + ' out of 5 (' +
          data.scales[key].low + ' to ' + data.scales[key].high + ')');
        for (var i = 1; i <= 5; i++) {
          bar.appendChild(el('span', 'scale__dot' + (i <= w[key] ? ' scale__dot--on' : '')));
        }
        td.appendChild(bar);
        td.appendChild(el('span', 'scale__ends', data.scales[key].low + ' → ' + data.scales[key].high));
        row.appendChild(td);
      });
      return row;
    };

    var renderCompare = function () {
      cmpResults.textContent = '';
      var a = byId[cmpA.value];
      var b = byId[cmpB.value];
      state.compare = (a || b) ? (a ? a.id : '') + ',' + (b ? b.id : '') : '';
      writeHash(state);
      if (!a || !b) return;
      if (a === b) {
        cmpResults.appendChild(el('p', 'dtool__lead', 'That’s the same wine twice — pick two different ones to compare.'));
        return;
      }

      var notes = [];
      Object.keys(differences).forEach(function (key) {
        var d = a[key] - b[key];
        if (Math.abs(d) >= 1) {
          var hi = d > 0 ? a : b;
          var lo = d > 0 ? b : a;
          notes.push(hi.name + ' is ' + differences[key][1] + ' than ' + lo.name + '.');
        }
      });
      if (!notes.length) notes.push('These two are very close in style — the difference is mostly flavor.');

      var summary = el('div', 'dtool__summary');
      summary.appendChild(el('h3', null, 'What’s different'));
      var ul = el('ul');
      notes.forEach(function (n) { ul.appendChild(el('li', null, n)); });
      summary.appendChild(ul);
      cmpResults.appendChild(summary);

      var wrap = el('div', 'dtool__table-wrap');
      var table = el('table', 'dtool__table');
      var head = el('tr');
      head.appendChild(el('th'));
      [a, b].forEach(function (w) { head.appendChild(el('th', null, w.name)); });
      var thead = el('thead');
      thead.appendChild(head);
      table.appendChild(thead);
      var tbody = el('tbody');
      Object.keys(data.scales).forEach(function (key) { tbody.appendChild(scaleRow(key, a, b)); });

      var flavorRow = el('tr');
      flavorRow.appendChild(el('th', null, 'Tastes like'));
      [a, b].forEach(function (w) { flavorRow.appendChild(el('td', null, w.flavors.join(', '))); });
      tbody.appendChild(flavorRow);

      var whereRow = el('tr');
      whereRow.appendChild(el('th', null, 'Find it in'));
      [a, b].forEach(function (w) {
        var td = el('td');
        w.where.forEach(function (pair, i) {
          if (i) td.appendChild(document.createTextNode(' · '));
          var link = el('a', null, pair[0]);
          link.href = pair[1];
          td.appendChild(link);
        });
        whereRow.appendChild(td);
      });
      tbody.appendChild(whereRow);
      table.appendChild(tbody);
      wrap.appendChild(table);
      cmpResults.appendChild(wrap);
      cmpResults.appendChild(el('p', 'dtool__note', 'Scales describe the typical style. Individual bottles vary by producer and region.'));
    };
    cmpA.addEventListener('change', renderCompare);
    cmpB.addEventListener('change', renderCompare);

    if (state.compare) {
      var ids = state.compare.split(',');
      if (byId[ids[0]]) cmpA.value = ids[0];
      if (byId[ids[1]]) cmpB.value = ids[1];
      renderCompare();
    }
  }
})();

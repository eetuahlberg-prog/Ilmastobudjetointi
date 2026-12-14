const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const read = file => fs.readFileSync(path.resolve(__dirname, '..', file), 'utf8');

function load(url) {
  const window = { location: new URL(url) };
  const injected = [];
  const document = {
    title: 'Esimerkkikunta – Ilmastobudjetti 2035',
    createElement: tag => ({ tag }),
    head: { appendChild: node => injected.push(node) }
  };
  vm.runInNewContext(read('matomo.js'), { window, document });
  return { injected, queue: JSON.parse(JSON.stringify(window._paq || [])) };
}

test('Ilmastobudjetin Matomo-tunnus on 171 ja käynnistys tapahtuu kerran', () => {
  const { queue, injected } = load('https://example.org/');
  assert.equal(injected.length, 1);
  assert.equal(injected[0].src, 'https://analytics.meitadev.fi/matomo.js');
  assert.equal(injected[0].tag, 'script');
  assert.equal(injected[0].async, true);
  assert.equal(injected[0].referrerPolicy, 'no-referrer');
  assert.deepEqual(queue.slice(-4), [
    ['setTrackerUrl', 'https://analytics.meitadev.fi/matomo.php'],
    ['setSiteId', '171'], ['trackPageView'], ['enableLinkTracking']
  ]);
  assert.equal(queue.filter(([name]) => name === 'trackPageView').length, 1);
});

test('Sivun otsikko ja osoite rajataan ennen käynnin kirjaamista', () => {
  const { queue } = load('https://example.org/Ilmastobudjetointi/?kunta=Esimerkkikunta#raportti');
  assert.deepEqual(queue.slice(0, 3), [
    ['setDocumentTitle', 'Ilmastobudjetti'],
    ['setCustomUrl', 'https://example.org/Ilmastobudjetointi/'],
    ['setReferrerUrl', '']
  ]);
  assert.doesNotMatch(JSON.stringify(queue), /Esimerkkikunta|2035|raportti/);
});

test('Paikalliset testikäynnit eivät käynnistä tuotantoseurantaa', () => {
  for (const url of ['http://localhost:4173/', 'https://localhost/', 'https://127.0.0.1/', 'https://[::1]/', 'file:///index.html']) {
    assert.deepEqual(load(url), { injected: [], queue: [] });
  }
});

test('Seuranta on vain pääsivulla ja selosteiden linkit sekä versiot ovat ajan tasalla', () => {
  const version = JSON.parse(read('package.json')).version;
  const index = read('index.html');
  assert.equal((index.match(/<script[^>]+src="matomo\.js\b/g) || []).length, 1);
  assert.ok(index.includes('matomo.js?v=' + version));
  assert.ok(index.includes('Versio ' + version));
  assert.ok(index.includes('href="tietosuoja.html"'));
  for (const file of ['saavutettavuus.html', 'tietosuoja.html']) {
    const page = read(file);
    assert.ok(page.includes(version));
    assert.ok(page.includes('href="index.html"'));
    assert.doesNotMatch(page, /<script\b/i);
  }
  assert.ok(read('saavutettavuus.html').includes('href="tietosuoja.html"'));
  assert.ok(read('tietosuoja.html').includes('href="https://www.pohjois-karjala.fi/tietosuoja/"'));
  for (const file of ['README.md', 'CHANGELOG.md']) assert.ok(read(file).includes('Versio ' + version));
});

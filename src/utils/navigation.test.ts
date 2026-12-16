import test from 'node:test';
import assert from 'node:assert/strict';
import {
  resolveRoute,
  calculateReadingProgress,
  resolveActiveSection,
  getNextCaseStudy,
} from './navigation';

test('resolveRoute handles clean paths, trailing slashes, hashes, and unknown paths', () => {
  assert.equal(resolveRoute('/'), '/');
  assert.equal(resolveRoute('/work/nashik-bus-assistant'), '/work/nashik-bus-assistant');
  assert.equal(resolveRoute('/work/nashik-bus-assistant/'), '/work/nashik-bus-assistant');
  assert.equal(resolveRoute('/work/jarvis'), '/work/jarvis');
  assert.equal(resolveRoute('/', '#/work/jarvis'), '/work/jarvis');
  assert.equal(resolveRoute('/', '#/work/nashik-bus-assistant'), '/work/nashik-bus-assistant');
  assert.equal(resolveRoute('/unknown/route'), '/');
});

test('calculateReadingProgress clamps accurately between 0 and 100', () => {
  assert.equal(calculateReadingProgress(0, 2000, 900), 0);
  assert.equal(calculateReadingProgress(550, 2000, 900), 50);
  assert.equal(calculateReadingProgress(1100, 2000, 900), 100);
  assert.equal(calculateReadingProgress(1500, 2000, 900), 100);
  assert.equal(calculateReadingProgress(-50, 2000, 900), 0);
  assert.equal(calculateReadingProgress(100, 800, 900), 0);
});

test('resolveActiveSection picks the last section above scroll probe', () => {
  const sections = [
    { id: 'overview', top: 0 },
    { id: 'stakes', top: 600 },
    { id: 'decisions', top: 1400 },
    { id: 'impact', top: 2800 },
  ];
  assert.equal(resolveActiveSection(sections, 0, 140), 'overview');
  assert.equal(resolveActiveSection(sections, 500, 140), 'stakes');
  assert.equal(resolveActiveSection(sections, 1300, 140), 'decisions');
  assert.equal(resolveActiveSection(sections, 2700, 140), 'impact');
  assert.equal(resolveActiveSection([], 300), 'overview');
});

test('getNextCaseStudy alternates cleanly between NBA and Jarvis', () => {
  assert.equal(getNextCaseStudy('/work/nashik-bus-assistant').route, '/work/jarvis');
  assert.equal(getNextCaseStudy('/work/jarvis').route, '/work/nashik-bus-assistant');
});

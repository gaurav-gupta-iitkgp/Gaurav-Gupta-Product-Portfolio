import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getNextMediaStage,
  resolveActiveMediaSrc,
  extractAssetFilename,
  hasOptionalUrl,
  parseZoomPercent,
  calculatePinchZoom,
} from './mediaHelpers';

test('getNextMediaStage transitions primary -> fallback -> placeholder when fallback exists', () => {
  assert.equal(
    getNextMediaStage('primary', '/assets/a.gif', '/assets/a.png'),
    'fallback'
  );
  assert.equal(
    getNextMediaStage('fallback', '/assets/a.gif', '/assets/a.png'),
    'placeholder'
  );
  assert.equal(
    getNextMediaStage('placeholder', '/assets/a.gif', '/assets/a.png'),
    'placeholder'
  );
});

test('getNextMediaStage jumps directly to placeholder when no distinct fallback exists', () => {
  assert.equal(getNextMediaStage('primary', '/assets/a.png'), 'placeholder');
  assert.equal(getNextMediaStage('primary', '/assets/a.png', ''), 'placeholder');
  assert.equal(getNextMediaStage('primary', '/assets/a.png', '/assets/a.png'), 'placeholder');
});

test('resolveActiveMediaSrc returns appropriate URL or null', () => {
  assert.equal(resolveActiveMediaSrc('primary', '/assets/a.gif', '/assets/a.png'), '/assets/a.gif');
  assert.equal(resolveActiveMediaSrc('fallback', '/assets/a.gif', '/assets/a.png'), '/assets/a.png');
  assert.equal(resolveActiveMediaSrc('placeholder', '/assets/a.gif', '/assets/a.png'), null);
});

test('extractAssetFilename cleanly parses paths and URLs', () => {
  assert.equal(
    extractAssetFilename('/assets/NBA_Project_Card_16x9_10s_2.gif'),
    'NBA_Project_Card_16x9_10s_2.gif'
  );
  assert.equal(
    extractAssetFilename('https://cdn.example.com/files/diagram.png?v=2#top'),
    'diagram.png'
  );
});

test('hasOptionalUrl detects non-empty URLs', () => {
  assert.equal(hasOptionalUrl(''), false);
  assert.equal(hasOptionalUrl('   '), false);
  assert.equal(hasOptionalUrl(undefined), false);
  assert.equal(hasOptionalUrl('https://jarvis.run.app'), true);
});

test('parseZoomPercent parses, clamps, and falls back safely', () => {
  assert.equal(parseZoomPercent('150', 1), 1.5);
  assert.equal(parseZoomPercent('225%', 1), 2.25);
  assert.equal(parseZoomPercent('20', 1), 0.5);
  assert.equal(parseZoomPercent('999', 1), 3);
  assert.equal(parseZoomPercent('', 1.25), 1.25);
  assert.equal(parseZoomPercent('abc', 1.75), 1.75);
});

test('calculatePinchZoom scales smoothly and respects bounds', () => {
  assert.equal(calculatePinchZoom(1, 100, 150), 1.5);
  assert.equal(calculatePinchZoom(1.5, 100, 300), 3);
  assert.equal(calculatePinchZoom(1, 200, 40), 0.5);
  assert.equal(calculatePinchZoom(1.25, 0, 100), 1.25);
});

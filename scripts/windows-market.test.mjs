import assert from 'node:assert/strict';
import test from 'node:test';
import { marketPayload } from './publish-market.mjs';

test('macOS and Windows platform packages publish only their real URLs', () => {
  const payload = marketPayload(
    { packid: 'otools-spacelens', version: '0.1.4', entry: 'dist/index.html' },
    'owner/repo',
    'v0.1.4',
    '0.1.4',
    { platformPackages: true, platforms: ['macos', 'windows'] },
  );
  assert.equal(payload.packageMode, 1);
  assert.equal(payload.packageUrlMacos, 'https://github.com/owner/repo/releases/download/v0.1.4/otools-spacelens-0.1.4-macos.oplg');
  assert.equal(payload.packageUrlWindows, 'https://github.com/owner/repo/releases/download/v0.1.4/otools-spacelens-0.1.4-windows.oplg');
  assert.equal(payload.packageUrlLinux, undefined);
  assert.equal(payload.packageUrlMacosIntel, undefined);
});

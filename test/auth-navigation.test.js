const test = require('node:test');
const assert = require('node:assert/strict');
const { isAllowedAuthUrl } = require('../src/main/auth-navigation');

test('allows Roblox login and HTTPS challenge domains', () => {
  for (const url of ['https://www.roblox.com/login', 'https://apis.roblox.com/challenge',
    'https://roblox-api.arkoselabs.com/', 'https://client-api.funcaptcha.com/']) {
    assert.equal(isAllowedAuthUrl(url), true, url);
  }
});

test('rejects lookalike hosts and unsafe popup URLs', () => {
  for (const url of ['https://arkoselabs.com.example.org/', 'https://evilroblox.com/',
    'http://www.roblox.com/', 'https://user@www.roblox.com/', 'https://www.roblox.com:8443/', 'javascript:alert(1)', 'about:blank']) {
    assert.equal(isAllowedAuthUrl(url), false, url);
  }
});

'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { isLoopbackHost, isSameOriginMutation } = require('../services/security');

test('only loopback Host values are accepted', () => {
  for (const host of ['localhost:3000', '127.0.0.1:3000', '[::1]:3000']) {
    assert.equal(isLoopbackHost(host), true);
  }
  for (const host of ['example.com', 'attacker.localhost', '127.0.0.2:3000', '']) {
    assert.equal(isLoopbackHost(host), false);
  }
});

test('mutating routes require a matching local Origin', () => {
  const request = (host, origin, fetchSite) => ({
    headers: {
      host,
      origin,
      ...(fetchSite ? { 'sec-fetch-site': fetchSite } : {})
    }
  });

  assert.equal(isSameOriginMutation(request('127.0.0.1:3000', 'http://127.0.0.1:3000')), true);
  assert.equal(isSameOriginMutation(request('localhost:3000', 'http://localhost:3000', 'same-origin')), true);
  assert.equal(isSameOriginMutation(request('127.0.0.1:3000', undefined)), false);
  assert.equal(isSameOriginMutation(request('127.0.0.1:3000', 'http://attacker.example')), false);
  assert.equal(isSameOriginMutation(request('localhost:3000', 'http://localhost:3000', 'cross-site')), false);
});

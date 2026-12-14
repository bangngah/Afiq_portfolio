import { test } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import app from '../src/app.js';
import Project from '../src/models/Project.js';
import Blog from '../src/models/Blog.js';

test('health reports unavailable database honestly', async () => {
  const res = await request(app).get('/api/health');
  assert.equal(res.status, 503);
});
test('unknown API stays JSON', async () => {
  const res = await request(app).get('/api/missing');
  assert.equal(res.status, 404);
  assert.equal(res.body.error, 'API route not found');
});
test('security policy allows browser submissions to Web3Forms', async () => {
  const res = await request(app).get('/api/health');
  assert.match(
    res.headers['content-security-policy'],
    /(?:^|;)connect-src 'self' https:\/\/api\.web3forms\.com(?:;|$)/,
  );
});
test('project controller returns only published records in order', async () => {
  const original = Project.find;
  let filter;
  Project.find = (f) => {
    filter = f;
    return {
      sort: (s) => {
        assert.deepEqual(s, { order: 1 });
        return { select: () => ({ lean: async () => [{ slug: 'example' }] }) };
      },
    };
  };
  try {
    const res = await request(app).get('/api/projects');
    assert.equal(res.status, 200);
    assert.deepEqual(filter, { published: true });
    assert.equal(res.body.data[0].slug, 'example');
  } finally {
    Project.find = original;
  }
});
test('database errors return safe JSON', async () => {
  const original = Blog.find;
  Blog.find = () => {
    throw new Error('secret connection string');
  };
  try {
    const res = await request(app).get('/api/blogs');
    assert.equal(res.status, 503);
    assert.ok(!JSON.stringify(res.body).includes('secret'));
  } finally {
    Blog.find = original;
  }
});

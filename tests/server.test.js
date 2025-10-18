const request = require('supertest');
const assert = require('assert')
const app = require('../server');

describe('GET /', () => {
  it('responds responds to the world', async function() {
    const res = await request(app)
      .get('/')
      .set('Accept', 'application/json');

    assert.equal(res.status, 200);
    assert.equal(res.type, 'application/json');
    assert.equal(res.body.message, 'Hello World!');
  });
});

describe('GET /404', () => {
  it('responds with a 404', async function() {
    const res = await request(app)
      .get('/404')
      .set('Accept', 'application/json');

    assert.equal(res.status, 404);
  });
});

describe('GET /500', () => {
  it('responds with a 500', async function() {
    console.log("Testing /500 endpoint for gitlab demo now in the github commit");
    const res = await request(app)
      .get('/500')
      .set('Accept', 'application/json');
    assert.equal(res.status, 500);
    assert.equal(res.type, 'application/json');
    assert.equal(res.body.error, 'Internal Server Error');
  });
});

describe('GET /delay', () => {
  it('responds after a delay', async function() {
    const start = Date.now();
    const res = await request(app)
      .get('/delay')
      .set('Accept', 'application/json');
    const duration = Date.now() - start;
    assert.equal(res.status, 200);
    assert.equal(res.type, 'application/json');
    assert.equal(res.body.message, 'This response was delayed by 2 seconds');
    assert(duration >= 2000, 'Response was not delayed long enough');
  }
);
});

describe('GET /headers', () => {
  it('responds with custom headers with the github 2nd commit', async function() {
    const res = await request(app)
      .get('/headers')
      .set('Accept', 'application/json');
    assert.equal(res.status, 200);
    assert.equal(res.type, 'application/json');
    assert.equal(res.body.message, 'Check the headers for custom values');
    assert.equal(res.headers['x-custom-header'], 'CustomHeaderValue');
  }
);
});

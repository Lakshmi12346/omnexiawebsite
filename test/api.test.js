const request = require('supertest')
const { expect } = require('chai')
const app = require('../src/app')
const mailer = require('../src/mailer')

// stub sendMail to avoid sending real emails during tests
mailer.sendMail = () => Promise.resolve({})

describe('API', () => {
  it('GET /api/jobs should return 200 and array', async () => {
    const res = await request(app).get('/api/jobs/')
    expect(res.status).to.equal(200)
    expect(res.body).to.be.an('array')
  }).timeout(5000)

  it('POST /api/contact should validate fields', async () => {
    const res = await request(app).post('/api/contact/').send({})
    expect(res.status).to.equal(400)
  })
})

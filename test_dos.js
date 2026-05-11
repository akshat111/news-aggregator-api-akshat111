const app = require('./app');
const request = require('supertest');

async function run() {
  const res = await request(app)
    .post('/users/signup')
    .send({
      name: "Test",
      email: "test@test.com",
      password: [1, 2, 3, 4, 5, 6, 7]
    });
  console.log(res.status, res.body);
  process.exit();
}
run();

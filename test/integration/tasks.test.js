import { app } from '../../src/express.js' 
import { expect } from 'chai';
import supertest from 'supertest'
import databaseService from '../../src/service/DatabaseService.js'

const request = supertest(app)

describe('Tasks API Integration Tests', () => {

  // Connect to DB and seed test data before all tests
  before(async () => {
    await databaseService.connect()
    await databaseService.query('DELETE FROM task')
    await databaseService.query('ALTER TABLE task AUTO_INCREMENT = 1')
    await databaseService.query(
      "INSERT INTO task (title, completed) VALUES ('Buy milk', 0), ('Pay bills', 1), ('Walk the dog', 0)"
    )
  })

  after(async () => {
    await databaseService.closeConnection()
  })

  // Track created task id across tests
  let createdId

  describe('GET /api/v1/tasks', () => {
    it('should return an array of tasks', async () => {
      const res = await request.get('/api/v1/tasks')
      expect(res.status).to.equal(200)
      expect(res.body).to.be.an('array')
    })
  })

  describe('GET /api/v1/tasks/:id', () => {
    it('should return a single task by id', async () => {
      const res = await request.get('/api/v1/tasks/1')
      expect(res.status).to.equal(200)
      expect(res.body).to.have.property('id', 1)
    })

    it('should return 404 for non-existent task id', async () => {
      const res = await request.get('/api/v1/tasks/9999')
      expect(res.status).to.equal(404)
      expect(res.body).to.have.property('status', 404)
      expect(res.body).to.have.property('message', 'Task not found')
    })
  })

  describe('POST /api/v1/tasks', () => {
    it('should create a new task and return it with an id', async () => {
      const res = await request
        .post('/api/v1/tasks')
        .send({ title: 'Test task', completed: false })
      expect(res.status).to.equal(201)
      expect(res.body).to.have.property('id')
      expect(res.body).to.have.property('title', 'Test task')
      createdId = res.body.id
    })
  })

  describe('PATCH /api/v1/tasks/:id', () => {
    it('should partially update an existing task', async () => {
      const res = await request
        .patch(`/api/v1/tasks/${createdId}`)
        .send({ completed: true })
      expect(res.status).to.equal(200)
      expect(res.body).to.have.property('completed', true)
    })

    it('should return 404 when patching a non-existent task', async () => {
      const res = await request
        .patch('/api/v1/tasks/9999')
        .send({ completed: true })
      expect(res.status).to.equal(404)
      expect(res.body).to.have.property('status', 404)
    })
  })

  describe('PUT /api/v1/tasks/:id', () => {
    it('should fully replace an existing task', async () => {
      const res = await request
        .put(`/api/v1/tasks/${createdId}`)
        .send({ title: 'Replaced task', completed: true })
      expect(res.status).to.equal(200)
      expect(res.body).to.have.property('title', 'Replaced task')
      expect(res.body).to.have.property('id', createdId)
    })

    it('should return 404 when replacing a non-existent task', async () => {
      const res = await request
        .put('/api/v1/tasks/9999')
        .send({ title: 'Ghost', completed: false })
      expect(res.status).to.equal(404)
      expect(res.body).to.have.property('status', 404)
    })
  })

  describe('DELETE /api/v1/tasks/:id', () => {
    it('should delete an existing task and return 204', async () => {
      const res = await request.delete(`/api/v1/tasks/${createdId}`)
      expect(res.status).to.equal(204)
    })

    it('should return 404 when deleting a non-existent task', async () => {
      const res = await request.delete('/api/v1/tasks/9999')
      expect(res.status).to.equal(404)
      expect(res.body).to.have.property('status', 404)
    })
  })

  describe('Error Handling', () => {
    it('should return 404 with JSON for non-existent routes', async () => {
      const res = await request.get('/api/v1/completely-wrong')
      expect(res.status).to.equal(404)
      expect(res.body).to.have.property('message')
    })
  })
})

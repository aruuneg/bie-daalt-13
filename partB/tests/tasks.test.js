const request = require('supertest');
const app = require('../app');
const fs = require('fs/promises');
const path = require('path');

const dataFile = path.join(__dirname, '..', 'data', 'tasks.json');

// Mock data store for tests
beforeEach(async () => {
    // Reset file before each test to ensure isolation
    await fs.writeFile(dataFile, JSON.stringify([]));
});

afterAll(async () => {
    // Cleanup
    await fs.writeFile(dataFile, JSON.stringify([]));
});

describe('Task API Endpoints', () => {
    // 1. Test empty list
    it('GET /tasks should return 200 and empty array initially', async () => {
        const res = await request(app).get('/tasks');
        expect(res.statusCode).toBe(200);
        expect(res.body).toEqual([]);
    });

    // 2. Test successful creation
    it('POST /tasks should create a new task', async () => {
        const res = await request(app).post('/tasks').send({ title: 'Test Task' });
        expect(res.statusCode).toBe(201);
        expect(res.body).toHaveProperty('id');
        expect(res.body.title).toBe('Test Task');
        expect(res.body.completed).toBe(false);
    });

    // 3. Test validation missing title
    it('POST /tasks should return 400 if title is missing', async () => {
        const res = await request(app).post('/tasks').send({ description: 'No title here' });
        expect(res.statusCode).toBe(400);
    });

    // 4. Test retrieving created tasks
    it('GET /tasks should return the created task', async () => {
        await request(app).post('/tasks').send({ title: 'Fetch me' });
        const res = await request(app).get('/tasks');
        expect(res.body.length).toBe(1);
        expect(res.body[0].title).toBe('Fetch me');
    });

    // 5. Test filtering by priority
    it('GET /tasks?priority=high should filter tasks', async () => {
        await request(app).post('/tasks').send({ title: 'High P', priority: 'high' });
        await request(app).post('/tasks').send({ title: 'Low P', priority: 'low' });
        
        const res = await request(app).get('/tasks?priority=high');
        expect(res.body.length).toBe(1);
        expect(res.body[0].title).toBe('High P');
    });

    // 6. Test updating task
    it('PUT /tasks/:id should update existing task', async () => {
        const createRes = await request(app).post('/tasks').send({ title: 'Old Title' });
        const taskId = createRes.body.id;

        const updateRes = await request(app).put(`/tasks/${taskId}`).send({ title: 'New Title' });
        expect(updateRes.statusCode).toBe(200);
        expect(updateRes.body.title).toBe('New Title');
    });

    // 7. Test updating non-existent task
    it('PUT /tasks/:id should return 404 for invalid ID', async () => {
        const res = await request(app).put('/tasks/invalid123').send({ title: 'New Title' });
        expect(res.statusCode).toBe(404);
    });

    // 8. Test marking complete
    it('PATCH /tasks/:id/complete should set completed to true', async () => {
        const createRes = await request(app).post('/tasks').send({ title: 'To do' });
        const taskId = createRes.body.id;

        const patchRes = await request(app).patch(`/tasks/${taskId}/complete`);
        expect(patchRes.statusCode).toBe(200);
        expect(patchRes.body.completed).toBe(true);
    });

    // 9. Test deleting task
    it('DELETE /tasks/:id should delete task and return 204', async () => {
        const createRes = await request(app).post('/tasks').send({ title: 'Delete me' });
        const taskId = createRes.body.id;

        const delRes = await request(app).delete(`/tasks/${taskId}`);
        expect(delRes.statusCode).toBe(204);

        const getRes = await request(app).get('/tasks');
        expect(getRes.body.length).toBe(0);
    });

    // 10. Test deleting non-existent task
    it('DELETE /tasks/:id should return 404 for invalid ID', async () => {
        const res = await request(app).delete('/tasks/invalid123');
        expect(res.statusCode).toBe(404);
    });
});

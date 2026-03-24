const request = require("supertest");
const app = require("../todo-backend/server");
const mysql = require("mysql2");


const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "root",
    database: "todogyak"
});

beforeAll((done) => {
    db.connect(done);
});

beforeEach((done) => {
    db.query("DELETE FROM todos", () => {
        db.query(`
            INSERT INTO todos (title, description, priority) VALUES
            ('Takarítás', 'Már időszerű', 'középső'),
            ('Futás', 'Mozogni kell', 'felső')
        `, done);
    });
});

afterAll((done) => {
    db.end(done);
});


test("test_todos_TC01 - GET /api/todos", async () => {
    const res = await request(app).get("/api/todos");

    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
});



test("GET /api/todos/:id - létező", async () => {
    const res = await request(app).get("/api/todos/1");

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("id", 1);
});

test("GET /api/todos/:id - nem létező", async () => {
    const res = await request(app).get("/api/todos/999");

    expect(res.statusCode).toBe(404);
});



test("POST /api/todos - sikeres", async () => {
    const res = await request(app)
        .post("/api/todos")
        .send({
            title: "Új feladat",
            description: "valami",
            priority: "felső"
        });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("id");
});

test("POST /api/todos - hibás (nincs title)", async () => {
    const res = await request(app)
        .post("/api/todos")
        .send({});

    expect(res.statusCode).toBe(400);
});



test("PUT /api/todos/:id - sikeres", async () => {
    const res = await request(app)
        .put("/api/todos/1")
        .send({ priority: "alsó" });

    expect(res.statusCode).toBe(200);
    expect(res.body.priority).toBe("alsó");
});

test("PUT /api/todos/:id - nem létező", async () => {
    const res = await request(app)
        .put("/api/todos/999")
        .send({ priority: "alsó" });

    expect(res.statusCode).toBe(404);
});



test("DELETE /api/todos/:id - sikeres", async () => {
    const res = await request(app).delete("/api/todos/1");

    expect(res.statusCode).toBe(200);
});

test("DELETE /api/todos/:id - nem létező", async () => {
    const res = await request(app).delete("/api/todos/999");

    expect(res.statusCode).toBe(404);
});
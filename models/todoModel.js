const db = require("./db");

const TodoModel = {
    getAll: (callback) => {
        db.query("SELECT * FROM todos", callback);
    },
    getById: (id, callback) => {
        db.query("SELECT * FROM todos WHERE id = ?", [id], callback);
    },
    create: (todo, callback) => {
        db.query(
            "INSERT INTO todos (title, description, priority) VALUES (?, ?, ?)",
            [todo.title, todo.description || null, todo.priority || "középső"],
            callback
        );
    },
    updatePriority: (id, priority, callback) => {
        db.query(
            "UPDATE todos SET priority = ? WHERE id = ?",
            [priority, id],
            callback
        );
    },
    getByIdRaw: (id, callback) => {
        db.query("SELECT * FROM todos WHERE id = ?", [id], callback);
    },
    delete: (id, callback) => {
        db.query("DELETE FROM todos WHERE id = ?", [id], callback);
    }
};

module.exports = TodoModel;

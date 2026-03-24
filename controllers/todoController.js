const TodoModel = require("../models/todoModel");

const TodoController = {
    getAll: (req, res) => {
        TodoModel.getAll((err, results) => {
            if (err) return res.status(500).json({ error: "Belső szerverhiba" });
            res.status(200).json(results);
        });
    },
    getById: (req, res) => {
        const id = req.params.id;
        TodoModel.getById(id, (err, results) => {
            if (err) return res.status(500).json({ error: "Adatbázis hiba" });
            if (results.length === 0) return res.status(404).json({ error: "A teendő nem található" });
            res.status(200).json(results[0]);
        });
    },
    create: (req, res) => {
        const { title, description, priority } = req.body;
        if (!title) return res.status(400).json({ error: "Hiányos adatok (title megadása kötelező)" });
        TodoModel.create({ title, description, priority }, (err, result) => {
            if (err) return res.status(500).json({ error: "Hiba történt a mentés során" });
            const newTodo = { id: result.insertId, title, description, priority: priority || "középső" };
            res.status(201).json(newTodo);
        });
    },
    updatePriority: (req, res) => {
        const id = req.params.id;
        const { priority } = req.body;
        TodoModel.updatePriority(id, priority, (err, result) => {
            if (err) return res.status(500).json({ error: "Hiba az adatbázis művelet során" });
            if (result.affectedRows === 0) return res.status(404).json({ error: "Nincs ilyen ID-vel rendelkező teendő" });
            TodoModel.getByIdRaw(id, (err, results) => {
                res.status(200).json(results[0]);
            });
        });
    },
    delete: (req, res) => {
        const id = req.params.id;
        TodoModel.delete(id, (err, result) => {
            if (err) return res.status(500).json({ error: "Hiba történt a törlés során" });
            if (result.affectedRows === 0) return res.status(404).json({ error: "Nincs ilyen teendő" });
            res.status(200).json({ message: "Sikeres törlés" });
        });
    }
};

module.exports = TodoController;

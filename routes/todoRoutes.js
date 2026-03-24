const express = require("express");
const router = express.Router();
const TodoController = require("../controllers/todoController");

router.get("/", TodoController.getAll);
router.get("/:id", TodoController.getById);
router.post("/", TodoController.create);
router.put("/:id", TodoController.updatePriority);
router.delete("/:id", TodoController.delete);

module.exports = router;

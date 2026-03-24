require("dotenv").config();
const express = require("express");
const cors = require("cors");
const todoRoutes = require("./routes/todoRoutes");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/todos", todoRoutes);

if (require.main === module) {
    app.listen(process.env.PORT, () => {
        console.log("Server fut");
    });
}

module.exports = app;
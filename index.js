const express = require("express");
const app = express();
const port = 3005;

const db = require("./models");
const userRouter = require("./routes/user");
const stepRouter = require("./routes/step");
const recipeRouter = require("./routes/recipe");
const ingredientRouter = require("./routes/ingredient");
const favoriteRouter = require("./routes/favorite");

app.use(express.json());

app.use("/api/user", userRouter);
app.use("/api/step", stepRouter);
app.use("/api/recipe", recipeRouter);
app.use("/api/ingredient", ingredientRouter);
app.use("/api/favorite", favoriteRouter);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

db.sequelize.sync().then(() => {
  app.listen(port, () => {
    console.log(`Server is listening at http://localhost:${port}`);
  });
});

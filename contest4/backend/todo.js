const express = require("express");
const { z } = require("zod");
const app = express();
const port = 3000;

app.use(express.json());

const todos = [];
let counter = 1;

const todoCreateSchema = z.object({
  task: z.string().max(30),
});

app.get("/todos", (req, res) => {
  res.status(200).json({
    success: true,
    data: todos,
  });
});
app.post("/todos", (req, res) => {
  const result = todoCreateSchema.safeParse(req.body);

  if (!result.success) {
      res.status(401).json({
        success: false,
        data: [],
        message: "Invalid inputs",
    });
  }

  const { task } = result.data;
  let pushObj = {
    counter: counter++,
    task,
    isComplete: false,
  };
  todos.push(pushObj);
  return status(201).json({
    success: true,
    data: pushObj,
    message: "Created successfully",
  });
});

app.put("/todos/:id", (req, res) => {
  const todoId = req.params.id;

  console.log(todoId)
  res.send("hehe")
});


app.delete("/todos/:id", (req, res) => {
  const todoId = parseInt(req.params.id);

  const index = todos.findIndex((t) => t.id === todoId);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Todo not found",
    });
  }

  todos.splice(index, 1);

  return res.status(200).json({
    success: true,
    message: "Todo deleted",
  });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
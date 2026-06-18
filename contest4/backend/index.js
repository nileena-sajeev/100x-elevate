const express = require("express");
const { z } = require("zod");
const app = express();
const port = 3000;
app.use(express.json());
const userSignupSchema = z.object({
  email: z.string().email(),
  password: z.string().min(4).max(10),
});
const users = [];
app.post("/users", (req, res) => {
  const result = userSignupSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(401).json({
      success: false,
      data:"Invalid inputs",
    });
  }
  users.push(result.data);

  return res.status(201).json({
    success: true,
    data: "User login successful",
    
  });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
const express = require("express");
const router = express.Router();
const validateUser = require("../middleware/validateUser");

let users = [
  { id: "1", firstName: "Anshika", lastName: "Agarwal", hobby: "Teaching" }
];

router.get("/", (req, res) => {
  res.status(200).json(users);
});

router.get("/:id", (req, res) => {
  const user = users.find(u => u.id === req.params.id);
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }
  res.status(200).json(user);
});

router.post("/", validateUser, (req, res) => {
  const { firstName, lastName, hobby } = req.body;
  const newUser = {
    id: (users.length + 1).toString(),
    firstName,
    lastName,
    hobby
  };
  users.push(newUser);
  res.status(201).json(newUser);
});

router.put("/:id", validateUser, (req, res) => {
  const user = users.find(u => u.id === req.params.id);
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }
  const { firstName, lastName, hobby } = req.body;
  user.firstName = firstName;
  user.lastName = lastName;
  user.hobby = hobby;
  res.status(200).json(user);
});

router.delete("/:id", (req, res) => {
  const index = users.findIndex(u => u.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: "User not found" });
  }
  const deletedUser = users.splice(index, 1);
  res.status(200).json({ message: "User deleted", user: deletedUser });
});

module.exports = router;

const express = require("express");
const app = express();
app.use(express.json());

const PORT = 3000;

// Temporary in-memory database
let users = [
    { id: 1, name: "Arun" },
    { id: 2, name: "Kavin" }
];

// ------------------------
// CREATE (POST)
// ------------------------
app.post("/users", (req, res) => {
    const newUser = {
        id: users.length + 1,
        name: req.body.name
    };
    users.push(newUser);
    res.status(201).json({ message: "User created", data: newUser });
});

// ------------------------
// READ ALL (GET)
// ------------------------
app.get("/users", (req, res) => {
    res.json(users);
});

// ------------------------
// READ ONE (GET)
// ------------------------
app.get("/users/:id", (req, res) => {
    const user = users.find(u => u.id == req.params.id);

    if (!user)
        return res.status(404).json({ message: "User not found" });

    res.json(user);
});

// ------------------------
// UPDATE (PUT)
// ------------------------
app.put("/users/:id", (req, res) => {
    const user = users.find(u => u.id == req.params.id);

    if (!user)
        return res.status(404).json({ message: "User not found" });

    user.name = req.body.name;
    res.json({ message: "User updated", data: user });
});

// ------------------------
// DELETE (DELETE)
// ------------------------
app.delete("/users/:id", (req, res) => {
    const userIndex = users.findIndex(u => u.id == req.params.id);

    if (userIndex === -1)
        return res.status(404).json({ message: "User not found" });

    users.splice(userIndex, 1);
    res.json({ message: "User deleted" });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

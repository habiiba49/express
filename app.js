const express = require("express");
const fs = require("fs");
const app = express();
app.use(express.json());

function readUsers() {
    const data = fs.readFileSync("users.json", "utf8");
    return JSON.parse(data);
}

function writeUsers(users) {
    fs.writeFileSync("users.json", JSON.stringify(users, null, 2));
}

function getNextId(users) {
    let maxId = 0;

    for (const id in users) {
        if (Number(id) > maxId) {
            maxId = Number(id);
        }
    }

    return String(maxId + 1);
}


//  1

app.post("/user", function(req, res) {
    const users = readUsers();

    const name = req.body.name;
    const age = req.body.age;
    const email = req.body.email;
    for (const id in users) {
        if (users[id].email === email) {
            return res.json({
                message: "Email already exists."
            });
        }
    }

    const id = getNextId(users);

    users[id] = {
        name: name,
        age: age,
        email: email
    };

    writeUsers(users);

    res.json({
        message: "User added successfully."
    });
});


//  2: 

app.patch("/user/:id", function(req, res) {
    const users = readUsers();
    const id = req.params.id;

    if (!users[id]) {
        return res.json({
            message: "User ID not found."
        });
    }

    
    if (req.body.name !== undefined) {
        users[id].name = req.body.name;
    }

    if (req.body.age !== undefined) {
        users[id].age = req.body.age;
    }

    if (req.body.email !== undefined) {
        for (const otherId in users) {
            if (otherId !== id && users[otherId].email === req.body.email) {
                return res.json({
                    message: "Email already exists."
                });
            }
        }

        users[id].email = req.body.email;
    }

    writeUsers(users);

    res.json({
        message: "User updated successfully."
    });
});


// 3:

app.delete("/user/:id", function(req, res) {
    const users = readUsers();
    const id = req.params.id;

    if (!users[id]) {
        return res.json({
            message: "User ID not found."
        });
    }

    delete users[id];

    writeUsers(users);

    res.json({
        message: "User deleted successfully."
    });
});


// 4

app.get("/user/getByName", function(req, res) {
    const users = readUsers();
    const name = req.query.name;

    for (const id in users) {
        if (users[id].name === name) {
            return res.json({
                id: Number(id),
                name: users[id].name,
                age: users[id].age,
                email: users[id].email
            });
        }
    }

    res.json({
        message: "User name not found."
    });
});


//  5: 

app.get("/user", function(req, res) {
    const users = readUsers();
    const result = {};

    for (const id in users) {
        result[id] = {
            id: Number(id),
            name: users[id].name,
            age: users[id].age,
            email: users[id].email
        };
    }

    res.json(result);
});


// 6: 

app.get("/user/filter", function(req, res) {
    const users = readUsers();
    const minAge = Number(req.query.minAge);

    const result = {};

    for (const id in users) {
        if (users[id].age >= minAge) {
            result[id] = {
                id: Number(id),
                name: users[id].name,
                age: users[id].age,
                email: users[id].email
            };
        }
    }

    res.json(result);
});


// 7


app.get("/user/:id", function(req, res) {
    const users = readUsers();
    const id = req.params.id;

    if (!users[id]) {
        return res.json({
            message: "User not found."
        });
    }

    res.json({
        id: Number(id),
        name: users[id].name,
        age: users[id].age,
        email: users[id].email
    });
});


app.listen(3000, function() {
    console.log("Server is running on port 3000");
});
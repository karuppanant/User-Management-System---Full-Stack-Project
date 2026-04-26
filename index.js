const express=require("express");
const app=express()
app.get('/',(req,res)=> {
    res.send("Hello World");
});


app.listen(3000,()=> {
    console.log("Server run in Port 3000");
});



app.use(express.json());
app.post('/data', (req, res) => {
    console.log(req.body);
    res.send("Data received");
});


const mysql = require("mysql2");
const db=mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "#Karupu001",
    database: "k"
});

db.connect((err) => {
    if (err){
        console.log("Connection failed:",err);
    }else{
        console.log("Connection successful");
    }
});

app.post('/user',(req,res) => {
    const{name,age} = req.body;
    const sql="Insert into users (name,age) values (?,?)";

    db.query(sql,[name,age],(err,result) => {
        if (err){
            console.log(err);
            res.send("error inserting data");
        }else{
            res.send("user added to db");
        }
    });
});


app.get('/users', (req, res) => {
    db.query("SELECT * FROM users", (err, result) => {
        if (err) {
            console.log(err);  
            res.send("Error fetching data");
        } else {
            res.json(result);
        }
    });
});


app.get('/users',(req,res) => {
    db.query("SELECT * FROM users", (err,result) => {
        if (err) {
            res.send("Error fetching data");
        }else{
            let html = `
            <h2> User List </h2>
            <table border = '1'>
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Age</th>
            </tr>
            `;
        result.forEach(user => {
            html+= `
            <tr>
                <td>${user.id}</td>
                <td>${user.name}</td>
                <td>${user.age}</td>
            </tr>
            `;
        });
        html+=`</table>`;
        res.send(html);
        }
    });
});


html += `
<tr>
    <td>${user.id}</td>
    <td>${user.name}</td>
    <td>${user.age}</td>
    <td>
        <a href="/delete/${user.id}">Delete</a>
    </td>
</tr>
`;


app.get('/delete/:id', (req, res) => {
    const id = req.params.id;

    db.query("DELETE FROM users WHERE id=?", [id], (err) => {
        if (err) {
            res.send("Error deleting");
        } else {
            res.redirect('/users');
        }
    });
});


html += `
<tr>
    <td>${user.id}</td>
    <td>${user.name}</td>
    <td>${user.age}</td>
    <td>
        <a href="/delete/${user.id}">Delete</a> |
        <a href="/edit/${user.id}">Edit</a>
    </td>
</tr>
`;



app.get('/edit/:id', (req, res) => {
    const id = req.params.id;
    db.query("SELECT * FROM users WHERE id=?", [id], (err, result) => {
        if (err) {
            res.send("Error");
        } else {
            const user = result[0];

            let html = `
                <h2>Edit User</h2>
                <form action="/update/${user.id}" method="POST">
                    <input type="text" name="name" value="${user.name}" /><br><br>
                    <input type="number" name="age" value="${user.age}" /><br><br>
                    <button type="submit">Update</button>
                </form>
            `;
            res.send(html);
        }
    });
});


app.use(express.urlencoded({ extended: true }));
app.post('/update/:id', (req, res) => {
    const id = req.params.id;
    const { name, age } = req.body;
    const sql = "UPDATE users SET name=?, age=? WHERE id=?";
    db.query(sql, [name, age, id], (err) => {
        if (err) {
            res.send("Error updating");
        } else {
            res.redirect('/users');
        }
    });
});



app.get('/users',(req,res) => {
    db.query("SELECT * FROM users" , (err,result) => {
        if (err) {
            res.send("Error");
        }else{
            res.json(result);
        }
    });
});
import { useState } from "react";

function app(){
    return (
        <div>
        <h2>User App</h2>
        </div>
    );
}
export default app;

import {useState} from "react";
function app(){
    const [user,setusers] = useState([]);
    return (
        <div>
            <h2>User List</h2>
        </div>   
    );
}

import {usestate,useEffect} from "react";
function app(){
    const [user,setusers] = usestate([]);

    useEffect(() => {
        fetch("http://localhost:3000/users")
        .then(res => res.json())
        .then(data => setusers(data));
    }, []);

    return (
        <div>
            <h2>User List</h2>
        </div>
    );
}


return (
    <div>
        <h2>User List</h2>
        <table border="1">
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Age</th>
            </tr>
            {user.map(user => (
                <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.Name}</td>
                    <td>{user.Age}</td>
                </tr>
            ))}
        </table>
    </div>
);

const [name, setName] = useState("");
const [age, setAge] = useState("");

<form onSubmit={handleSubmit}>
  <input value={name} onChange={e => setName(e.target.value)} />
  <input value={age} onChange={e => setAge(e.target.value)} />
  <button>Add</button>
</form>

function handleSubmit(e) {
  e.preventDefault();

  fetch("http://localhost:3000/user", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ name, age })
  })
  .then(() => window.location.reload());
}
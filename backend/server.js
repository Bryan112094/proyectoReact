const express = require("express")
const cors = require("cors")
const mysql = require("mysql2")

const PORT = 3000
const app = express()
app.use(cors())
app.use(express.json())

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'bd_tasks'
})

db.connect(err => {
    if(err){
        console.log("Error al conectar a la base de datos: ", err)
        return
    }
    console.log("Conexión exitosa")
})

app.get("/", (req, res) => {
    res.json({respuesta: 'Hola mundo NUEVO 2'})
})

app.get("/tasks", (req, res) => {
    const sql = "SELECT * FROM tasks";
    db.query(sql, (err, results) => {
        if(err) return res.status(500).send(err.message)
        res.json(results)
    })
})

app.post("/tasks", (req, res) => {
    const {title} = req.body
    const sql = "INSERT INTO tasks (title) VALUES (?)";

    db.query(sql, [title], (err, result) => {
        if(err) return res.status(500).send(err.message)
        res.json({
            id: result.insertId,
            title,
            complete: false
        })
    })
})

app.put("/tasks/:id", (req, res) => {
    const {id} = req.params
    const {complete} = req.body
    const sql = "UPDATE tasks SET complete = ? WHERE id = ?";

    db.query(sql, [complete, id], (err, result) => {
        if(err) return res.status(500).send(err.message)
        res.sendStatus(200)
    })
})

app.delete("/tasks/:id", (req, res) => {
    const {id} = req.params
    const sql = "DELETE FROM tasks WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if(err) return res.status(500).send(err.message)
        res.sendStatus(200)
    })
})

app.listen(PORT, () => {
    console.log(`Servidor levantado en el puerto: http://localhost:${PORT}`)
})
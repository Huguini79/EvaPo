const express = require('express')
const { MongoClient } = require("mongodb");
const path = require('path')
const app = express()
const port = 3000

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use((req, res, next) => {
  const ip = req.ip || req.connection.remoteAddress || req.socket.remoteAddress || 
             req.headers['x-forwarded-for']?.split(',')[0] || 'unknown';
  
  console.log('IP del cliente:', ip);
  next();
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
})

app.get('/api/conectar', async (req, res) => {
    try {
        const client = new MongoClient("mongodb://localhost:27017");
        await client.connect();

        console.log("CONEXIÓN EXITOSA AL SERVIDOR DE BASE DE DATOS");

        res.json({ ok: true });
    } catch (err) {
        res.json({ ok: false, error: err.message });
    }
});

app.get('/api/crearusuario', async (req, res) => {
    try {
        const { nombre, email, password } = req.body;

        const client = new MongoClient('mongodb://localhost:27017');

        await client.connect();

        const db = client.db("EvaPo");
        const usuarios = db.collection("usuarios");

        await usuarios.insertOne(
            {nombre, email, password}
        );

        res.json({ ok: true, mensaje: "El usuario ha sido creado con éxito" })

    } catch (err) {
        res.json({ ok: false, error: err.message });
    }

})

app.listen(port, () => {
    console.log(`La aplicación se está ejecutando en el puerto ${port}`);
})
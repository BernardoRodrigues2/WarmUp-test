const express = require('express')
const app = express()
const cors = require('cors')

const PORT = 3000
const hostname = 'localhost'

const conn = require('./db/conn')
const usuarioController = require('./controller/usuario.controller')

//------------------------------ MiddleWare ---------------------------------

app.use(express.urlencoded({extended: true}))
app.use(express.json())
app.use(cors())

//---------------------------------------------------------------------------

app.post('/usuario', usuarioController.cadastrar)
app.get('./usuario', usuarioController.listar)

app.get('/' ,(req,res)=>{
    res.status(200).json({message: 'Aplicação Rodando!'})
})

//---------------------------------------------------------------------------

conn.sync()
.then(()=>{
    app.listen(PORT,hostname,()=>{
        console.log(`Server Rodando em ${hostname}: ${PORT}`)
    })
})

.catch((err)=>{
    console.error('Não foi possivel realizar conexão com o Banco de Dados!',err)
})
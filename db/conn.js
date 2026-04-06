const { Sequelize } = require ('sequelize')
const db = new Sequelize('bd_test','postgres','senai',{
    host: 'localhost',
    dialect: 'postgres',
    port: 5432
})

// db.authenticate()
// .then(()=>{
//     console.log('Conexão com o Banco de Dados realizada com sucesso')
// })
// .catch((err)=>{
//     console.error('Não foi possivel conectar com o Banco de Dados',err)
// })

module.exports = db;
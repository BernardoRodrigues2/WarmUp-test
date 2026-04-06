const Usuario = require('../models/usuario')

const cadastrar = async(req,res)=>{
    const valores = req.body
    console.log(valores)

    try{
        const usuario = await Usuario.create(valores)
        res.status(200).json({message: `Cadastro realizado com sucesso!`})
        //res.status(200).json(usuario)

    }catch(err){
        console.error('Erro ao cadastrar o Usuário',err)
        res.status(500).json({message: `Erro ao cadastar o Usuário`})
    }
}

const listar = async(req,res)=>{
    try{
        const usuarios = await Usuario.findAll({raw: true})
        res.status(200).json(usuarios)

    }catch(err){
        console.error('Erro ao Listar os Usuários',err)
        res.status(500).json({message: `Erro ao Listar os Usuários`})
    }
}

module.exports = { cadastrar, listar }
const express = require('express')
const rota = express.Router()
const PacienteController = require('../controller/PacienteController')

// Rota para cadastrar um novo paciente (POST)
rota.post('/', PacienteController.criar)

// Rota para listar todos os pacientes (GET)
// Usada no dropdown da tela de Nova Consulta
rota.get('/listar', PacienteController.listar)

// Rota para buscar um paciente específico pelo ID (GET)
rota.get('/buscar/:id', PacienteController.buscar)

// Rota para atualizar os dados de um paciente (PUT)
rota.put('/:id', PacienteController.atualizar)

// Rota para deletar um paciente (DELETE)
rota.delete('/deletar/:id', PacienteController.deletar)

module.exports = rota
const express = require('express')
const rota = express.Router()
const ConsultaController = require('../controller/ConsultaController')
const ConsultaValida = require('../middlewares/ConsultaValida')

rota.post('/', ConsultaValida, ConsultaController.criar)
rota.put('/:id', ConsultaValida, ConsultaController.atualizar)
rota.put('/concluida/:id/:termino', ConsultaController.concluida)
rota.delete('/deletar/:id', ConsultaController.deletar)
rota.get('/buscar/:id', ConsultaController.buscar)
rota.get('/listar', ConsultaController.listar)
rota.get('/hoje', ConsultaController.consultaHoje)
rota.get('/semana', ConsultaController.consultaSemana)
rota.get('/mes', ConsultaController.consultaMes)
rota.get('/ano', ConsultaController.consultaAno)
rota.get('/atrasadas', ConsultaController.atrasadas)
rota.get('/todas', ConsultaController.listar)
rota.post('/filtrar/tipo', ConsultaController.filtrarPorTipo);
rota.get('/filtrar/paciente/:idPaciente', ConsultaController.filtrarPorPaciente);

module.exports = rota
const ConsultaModel = require('../model/ConsultaModel')
const PacienteModel = require('../model/PacienteModel')
const {
    startOfDay, endOfDay, startOfWeek, endOfWeek, startOfMonth, endOfMonth, 
    startOfYear, endOfYear, addMinutes, addHours, addDays 
} = require('date-fns')

class ConsultaController{

    static async excluirRetornosOrfaos(consultaQueMorreu){
        try {
            const dataBase = new Date(consultaQueMorreu.data)
            const inicioJanela = addDays(dataBase, 20)
            const fimJanela = addDays(dataBase, 30)

            await ConsultaModel.deleteMany({
                'paciente': consultaQueMorreu.paciente,
                'tipo': 2, 
                'data': { '$gte': startOfDay(inicioJanela), '$lte': endOfDay(fimJanela) }
            })
        } catch (e) { console.log(e) }
    }

    static async criar(req, resp){
        const tipo = req.body.tipo
        const data = req.body.data
        
        const inicioNovo = new Date(data)
        let fimNovo;

        if(tipo == 1 || tipo == 2) fimNovo = addMinutes(inicioNovo, 30)
        else if(tipo == 3) fimNovo = addHours(inicioNovo, 1)    
        else if(tipo == 4) fimNovo = addHours(inicioNovo, 5)    

        if(tipo == 3){
            const consultasDoDia = await ConsultaModel.find({
                'data': { '$gte': startOfDay(inicioNovo), '$lte': endOfDay(inicioNovo) }
            })

            for(let i = 0; i < consultasDoDia.length; i++){
                let existente = consultasDoDia[i]
                
                let inicioExistente = new Date(existente.data)
                let fimExistente;
                
                if(existente.tipo == 1 || existente.tipo == 2) fimExistente = addMinutes(inicioExistente, 30)
                else if(existente.tipo == 3) fimExistente = addHours(inicioExistente, 1)
                else if(existente.tipo == 4) fimExistente = addHours(inicioExistente, 5)

                if(inicioNovo < fimExistente && fimNovo > inicioExistente){
                    if(existente.tipo != 3){
                        await ConsultaController.excluirRetornosOrfaos(existente)
                        await ConsultaModel.deleteOne({'_id': existente._id})
                    }
                }
            }
        }

        const consulta = new ConsultaModel(req.body)
        await consulta.save()
            .then(resposta => resp.status(200).json(resposta))
            .catch(erro => resp.status(500).json(erro))
    }

    static async atualizar(req, resp){
        await ConsultaModel.findByIdAndUpdate(
            {'_id': req.params.id}, 
            req.body, 
            {new: true}
        )
        .then(resposta => resp.status(200).json(resposta))
        .catch(erro => resp.status(500).json(erro))
    }

    static async buscarNomesPacientes(consultas){
        var consultasComNome = []
        for(let i = 0; i < consultas.length; i++){
            let consulta = consultas[i]
            let paciente = await PacienteModel.findById(consulta.paciente)
            
            let dadosConsulta = consulta._doc;

            if(paciente){
                dadosConsulta.nomePaciente = paciente.nome;
            } else {
                dadosConsulta.nomePaciente = 'Paciente Excluído';
            }
            consultasComNome.push(dadosConsulta)
        }
        return consultasComNome
    }

    static async listar(req, resp){
        const consultas = await ConsultaModel.find({}).sort('data')
        const resultado = await ConsultaController.buscarNomesPacientes(consultas)
        return resp.status(200).json(resultado)
    }
    
    static async consultaHoje(req, resp){
        const hoje = new Date()
        const consultas = await ConsultaModel.find({'data': {'$gte':startOfDay(hoje), '$lte': endOfDay(hoje)}}).sort('data')
        const resultado = await ConsultaController.buscarNomesPacientes(consultas)
        return resp.status(200).json(resultado)
    }

    static async consultaSemana(req, resp){
        const hoje = new Date()
        const consultas = await ConsultaModel.find({'data': {'$gte':startOfWeek(hoje), '$lte': endOfWeek(hoje)}}).sort('data')
        const resultado = await ConsultaController.buscarNomesPacientes(consultas)
        return resp.status(200).json(resultado)
    }

    static async consultaMes(req, resp){
        const consultas = await ConsultaModel.find({'data': {'$gte': startOfMonth(new Date()), '$lte': endOfMonth(new Date())}}).sort('data')
        const resultado = await ConsultaController.buscarNomesPacientes(consultas)
        return resp.status(200).json(resultado)
    }

    static async consultaAno(req, resp){
        const consultas = await ConsultaModel.find({'data': {'$gte': startOfYear(new Date()), '$lte': endOfYear(new Date())}}).sort('data')
        const resultado = await ConsultaController.buscarNomesPacientes(consultas)
        return resp.status(200).json(resultado)
    }

    static async atrasadas(req, resp){
        const hoje = new Date()
        const consultas = await ConsultaModel.find({'data': {'$lt':hoje}, 'termino': false}).sort('data')
        const resultado = await ConsultaController.buscarNomesPacientes(consultas)
        return resp.status(200).json(resultado)
    }

    static async buscar(req, resp){
        await ConsultaModel.findById(req.params.id)
            .then(async resposta => {
                let paciente = await PacienteModel.findById(resposta.paciente)
                let resultado = resposta._doc;
                if(paciente){
                    resultado.nomePaciente = paciente.nome;
                } else {
                    resultado.nomePaciente = '';
                }
                return resp.status(200).json(resultado)
            })
            .catch(erro => resp.status(500).json(erro))
    }

    static async deletar(req, resp){
        const consultaParaDeletar = await ConsultaModel.findById(req.params.id)
        if(consultaParaDeletar){
             await ConsultaController.excluirRetornosOrfaos(consultaParaDeletar)
        }
        await ConsultaModel.deleteOne({'_id':req.params.id})
            .then(resposta => resp.status(200).json(resposta))
            .catch(erro => resp.status(500).json(erro))
    }

    static async concluida(req, resp){
        await ConsultaModel.findByIdAndUpdate({'_id': req.params.id}, {'termino': req.params.termino}, {new: true})
            .then(resposta => resp.status(200).json(resposta))
            .catch(erro => resp.status(500).json(erro))
    }

    static async filtrarPorTipo(req, resp){
        const listaTipos = req.body.tipos; 
        if(!listaTipos || listaTipos.length == 0){
            return resp.status(200).json([]);
        }
        const consultas = await ConsultaModel.find({ 'tipo': { '$in': listaTipos } }).sort('data');
        const resultado = await ConsultaController.buscarNomesPacientes(consultas);
        return resp.status(200).json(resultado);
    }

    static async filtrarPorPaciente(req, resp){
        const idPaciente = req.params.idPaciente;
        const consultas = await ConsultaModel.find({ 'paciente': idPaciente }).sort('data');
        const resultado = await ConsultaController.buscarNomesPacientes(consultas);
        return resp.status(200).json(resultado);
    }
}

module.exports = ConsultaController
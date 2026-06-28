const PacienteModel = require('../model/PacienteModel')
const ConsultaModel = require('../model/ConsultaModel') 

class PacienteController {
    
    static async criar(req, resp){
        const cpf = req.body.cpf;
        
        const jaExiste = await PacienteModel.findOne({'cpf': cpf})

        if(jaExiste){
            return resp.status(400).json({erro: 'Já existe um paciente cadastrado com este CPF!'})
        }

        const paciente = new PacienteModel(req.body)

        await paciente
            .save()
            .then(resposta => {
                return resp.status(200).json(resposta)
            })
            .catch(erro => {
                return resp.status(500).json(erro)
            })
    }

    static async atualizar(req, resp){
        const cpf = req.body.cpf;
        const id = req.params.id;
        const jaExiste = await PacienteModel.findOne({
            'cpf': cpf,
            '_id': { '$ne': id } 
        })

        if(jaExiste){
            return resp.status(400).json({erro: 'Já existe OUTRO paciente com este CPF!'})
        }

        await PacienteModel.findByIdAndUpdate(
            {'_id': id},
            req.body,
            {new: true}
            )
            .then(resposta => {
                return resp.status(200).json(resposta)
            })
            .catch(erro => {
                return resp.status(500).json(erro)
            })
    }

    static async listar(req, resp){
        await PacienteModel.find({})
            .sort('nome') 
            .then(resposta => {
                return resp.status(200).json(resposta)
            })
            .catch(erro => {
                return resp.status(500).json(erro)
            })
    }

    static async buscar(req, resp){
        await PacienteModel.findById(req.params.id)
            .then(resposta => {
                return resp.status(200).json(resposta)
            })
            .catch(erro => {
                return resp.status(500).json(erro)
            })
    }

    static async deletar(req, resp){
        await ConsultaModel.deleteMany({'paciente': req.params.id})
            .then(async () => {
                await PacienteModel.deleteOne({'_id': req.params.id})
                    .then(resposta => {
                        return resp.status(200).json(resposta)
                    })
                    .catch(erro => {
                        return resp.status(500).json(erro)
                    })
            })
            .catch(erro => {
                return resp.status(500).json(erro)
            })
    }
}

module.exports = PacienteController
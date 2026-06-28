// Importar o mongoose já configurado
const mongoose = require('../config/db')

const Schema = mongoose.Schema

// Definir o esquema (estrutura da tabela/coleção)
const PacienteSchema = new Schema({
    
    // Dados Pessoais
    nome: {type: String, required: true},
    cpf: {type: String, required: true},
    telefone: {type: String, required: true},
    
    // Prontuário
    prontuario: {type: String, required: true},
    
    // Vínculo (Pode ser 'PARTICULAR' ou 'PLANO')
    vinculo: {type: String, required: true}, 
    
    // Caso seja plano, guardamos qual é (ex: Unimed). Se for particular, fica vazio.
    planoInfo: {type: String, required: false}, 

    criado: {type: Date, default: Date.now()}
})

module.exports = mongoose.model('Paciente', PacienteSchema)
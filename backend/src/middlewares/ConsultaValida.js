const ConsultaModel = require('../model/ConsultaModel')
const PacienteModel = require('../model/PacienteModel')
const { isPast, addMinutes, startOfDay, endOfDay, differenceInDays } = require('date-fns')

const DURACAO_POR_TIPO = {
    1: 30,
    2: 30,
    3: 60,
    4: 300
}

function calcularFim(inicio, tipo) {
    const duracao = DURACAO_POR_TIPO[Number(tipo)]
    return duracao ? addMinutes(inicio, duracao) : null
}

const ConsultaValida = async (req, resp, next) => {
    const tipo = req.body.tipo
    const paciente = req.body.paciente
    const descricao = req.body.descricao
    const data = req.body.data
    const tipoNumerico = Number(tipo)

    if(!tipo) return resp.status(400).json({erro: 'O tipo é obrigatório'})
    if(!paciente) return resp.status(400).json({erro: 'O paciente é obrigatório'})
    if(!descricao) return resp.status(400).json({erro: 'A descrição é obrigatória'})
    if(!data) return resp.status(400).json({erro: 'A data é obrigatória'})
    if(!DURACAO_POR_TIPO[tipoNumerico]) return resp.status(400).json({erro: 'Tipo de consulta inválido'})

    const pacienteExiste = await PacienteModel.findById(paciente)
    if(!pacienteExiste) return resp.status(400).json({erro: 'Paciente não encontrado!'})

    const inicioNovo = new Date(data)
    const fimNovo = calcularFim(inicioNovo, tipoNumerico)

    if(tipoNumerico !== 3 && isPast(inicioNovo)){
        return resp.status(400).json({erro: 'Escolha uma data futura'})
    }

    if(tipoNumerico === 2){
        const filtroRetorno = {
            'paciente': paciente,
            'tipo': {'$ne': 2}
        }

        if(req.params.id) filtroRetorno['_id'] = { '$ne': req.params.id }

        const ultimaConsulta = await ConsultaModel.findOne(filtroRetorno).sort({'data': -1})

        if(!ultimaConsulta) return resp.status(400).json({erro: 'Sem consulta anterior para retorno!'})

        const dias = differenceInDays(inicioNovo, new Date(ultimaConsulta.data))
        if(dias < 20 || dias > 30){
            return resp.status(400).json({erro: 'Retorno deve ser entre 20 e 30 dias da anterior.'})
        }
    }

    const queryBusca = {
        'data': { '$gte': startOfDay(inicioNovo), '$lte': endOfDay(inicioNovo) }
    }

    if(req.params.id){
        queryBusca['_id'] = { '$ne': req.params.id }
    }

    const consultasDoDia = await ConsultaModel.find(queryBusca)

    for(let i = 0; i < consultasDoDia.length; i++){
        const existente = consultasDoDia[i]
        const inicioExistente = new Date(existente.data)
        const fimExistente = calcularFim(inicioExistente, existente.tipo)

        if(!fimExistente) continue

        if(inicioNovo < fimExistente && fimNovo > inicioExistente){
            if(tipoNumerico === 3){
                if(Number(existente.tipo) === 3){
                    return resp.status(400).json({erro: 'Já existe outra URGÊNCIA neste horário!'})
                }
            } else {
                return resp.status(400).json({erro: 'Horário indisponível! Conflito com outra consulta.'})
            }
        }
    }

    next()
}

module.exports = ConsultaValida

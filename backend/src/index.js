// Gustavo Carvalho Imada
// Luiz Carlos Marrafon
// Raul Santos Teixeira

require('dotenv').config()

const express = require('express')
const api = express()
const cors = require('cors')

const ConsultaRoutes = require('./routes/ConsultaRoutes')
const PacienteRoutes = require('./routes/PacienteRoutes')

api.use(cors())
api.use(express.json())

api.use('/consulta', ConsultaRoutes)
api.use('/paciente', PacienteRoutes)

const port = process.env.PORT || 5000

api.listen(port, ()=>{
    console.log(`API online na porta ${port}`)
})

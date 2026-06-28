const mongoose = require('mongoose')

const url = process.env.MONGODB_URI || 'mongodb://localhost:27017/react_clinic_scheduler'

mongoose
    .connect(url)
    .then(() => console.log('MongoDB conectado'))
    .catch((erro) => {
        console.error('Erro ao conectar ao MongoDB:', erro.message)
        process.exit(1)
    })

module.exports = mongoose

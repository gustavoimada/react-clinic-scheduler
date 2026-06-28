import React from "react";
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'

import Home from '../views/ConsultaHome'
import Consultas from '../views/ConsultaDetalhes'
import PacienteDetalhes from '../views/PacienteDetalhes'
import PacienteHome from '../views/PacienteHome';
import FiltroTipo from '../views/FiltroTipo';
import FiltroPaciente from '../views/FiltroPaciente';

export default function Rotas(){
    return(
        <Router>
            <Routes>
                <Route path="/" element={<Home/>}/>
                <Route path="/formulario" element={<Consultas/>}/>
                <Route path="/formulario/:idC" element={<Consultas/>}/>

                <Route path="/pacientes" element={<PacienteHome/>}/>

                <Route path="/filtro/tipo" element={<FiltroTipo/>}/>
                <Route path="/filtro/paciente" element={<FiltroPaciente/>}/>

                <Route path="/paciente" element={<PacienteDetalhes/>}/>
                <Route path="/paciente/:idP" element={<PacienteDetalhes/>}/>
            </Routes>
        </Router>
    )
}
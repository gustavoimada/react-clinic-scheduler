import React from 'react';
import * as Styl from './styles'
import {format} from 'date-fns'

import { tipoIcones, tipoNomes } from '../../utils/tipoIcones'; 

function ConsultaCartao({tipo, paciente, data}) {

  const dataObjeto = new Date(data);
  const diaMes = format(dataObjeto, 'dd/MM');
  const horaMin = format(dataObjeto, 'HH:mm');

  return (
    <Styl.Container>
      <Styl.TopoCartao>
        <header>
            <img src={tipoIcones[tipo]} alt="Tipo"/>
            <h4>{paciente}</h4> 
        </header>
        
        <span className="tipo-label">{tipoNomes[tipo]}</span>
      
      </Styl.TopoCartao>
      
      <Styl.BotaoCartao>
        <strong>{diaMes}</strong>
        <span>{horaMin}</span>
      </Styl.BotaoCartao>
    </Styl.Container>
  );
}
export default ConsultaCartao;
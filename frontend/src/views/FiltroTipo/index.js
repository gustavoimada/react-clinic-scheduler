import React, {useState, useEffect, useCallback} from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ConsultaCartao from '../../components/ConsultaCartao';
import * as Styl from './styles';
import api from '../../services/api';
import {Link} from 'react-router-dom';
import { tipoIcones } from '../../utils/tipoIcones';

function FiltroTipo() {
    const [consultas, setConsultas] = useState([]);
    const [tipo1, setTipo1] = useState(false);
    const [tipo2, setTipo2] = useState(false);
    const [tipo3, setTipo3] = useState(false);
    const [tipo4, setTipo4] = useState(false);

    const carregarConsultas = useCallback(async () => {
        let listaParaEnviar = [];
        
        if(tipo1 === true) listaParaEnviar.push(1);
        if(tipo2 === true) listaParaEnviar.push(2);
        if(tipo3 === true) listaParaEnviar.push(3);
        if(tipo4 === true) listaParaEnviar.push(4);

        await api.post('/consulta/filtrar/tipo', { tipos: listaParaEnviar })
            .then(resp => {
                setConsultas(resp.data);
            });
    }, [tipo1, tipo2, tipo3, tipo4])

    useEffect(() => {
        carregarConsultas();
    }, [carregarConsultas]);

    function pegarNomePaciente(consulta){
        if(consulta.nomePaciente) return consulta.nomePaciente;
        else return 'Desconhecido';
    }

    return (
        <Styl.Container>
            <Header />
            
            <Styl.Titulo>
                <h3>Filtrar por Tipo</h3>
            </Styl.Titulo>

            <Styl.AreaFiltros>
                <Styl.Bolinha type="button" onClick={() => setTipo1(!tipo1)} ativo={tipo1.toString()}>
                    <img src={tipoIcones[1]} alt="Padrão"/>
                    <span>Padrão</span>
                </Styl.Bolinha>

                <Styl.Bolinha type="button" onClick={() => setTipo2(!tipo2)} ativo={tipo2.toString()}>
                    <img src={tipoIcones[2]} alt="Retorno"/>
                    <span>Retorno</span>
                </Styl.Bolinha>

                <Styl.Bolinha type="button" onClick={() => setTipo3(!tipo3)} ativo={tipo3.toString()}>
                    <img src={tipoIcones[3]} alt="Urgência"/>
                    <span>Urgência</span>
                </Styl.Bolinha>

                <Styl.Bolinha type="button" onClick={() => setTipo4(!tipo4)} ativo={tipo4.toString()}>
                    <img src={tipoIcones[4]} alt="Cirurgia"/>
                    <span>Cirurgia</span>
                </Styl.Bolinha>
            </Styl.AreaFiltros>

            <Styl.Cartao>
                {consultas.map(c => (
                    <Link to={`/formulario/${c._id}`} key={c._id}>
                        <ConsultaCartao 
                            tipo={c.tipo} 
                            paciente={pegarNomePaciente(c)}
                            descricao={c.descricao} 
                            data={c.data}
                        />
                    </Link>
                ))}
                {consultas.length === 0 && <span>Nenhuma consulta encontrada para os tipos selecionados.</span>}
            </Styl.Cartao>

            <Footer/>
        </Styl.Container>
    );
}

export default FiltroTipo;

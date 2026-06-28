import React, {useState, useEffect} from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ConsultaCartao from '../../components/ConsultaCartao';
import * as Styl from './styles';
import api from '../../services/api';
import {Link} from 'react-router-dom';

function FiltroPaciente() {
    const [pacientes, setPacientes] = useState([]);
    const [pacienteSelecionado, setPacienteSelecionado] = useState('');
    const [consultas, setConsultas] = useState([]);
    async function carregarListaPacientes() {
        await api.get('/paciente/listar').then(resp => {
            setPacientes(resp.data);
        });
    }

    async function carregarConsultasDoPaciente(id) {
        setPacienteSelecionado(id);

        if(id){
            await api.get(`/consulta/filtrar/paciente/${id}`).then(resp => {
                setConsultas(resp.data);
            });
        } else {
            setConsultas([]);
        }
    }

    useEffect(() => {
        carregarListaPacientes();
    }, []);

    function pegarNomePaciente(consulta){
        if(consulta.nomePaciente) return consulta.nomePaciente;
        else return 'Desconhecido';
    }

    return (
        <Styl.Container>
            <Header />
            
            <Styl.Titulo>
                <h3>Filtrar por Paciente</h3>
            </Styl.Titulo>

            <Styl.AreaSelect>
                <select onChange={e => carregarConsultasDoPaciente(e.target.value)} value={pacienteSelecionado}>
                    <option value="">Selecione um Paciente...</option>
                    {pacientes.map(p => (
                        <option key={p._id} value={p._id}>{p.nome}</option>
                    ))}
                </select>
            </Styl.AreaSelect>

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
                {pacienteSelecionado && consultas.length === 0 && 
                    <span style={{color: '#707070'}}>Este paciente não possui consultas agendadas.</span>
                }
            </Styl.Cartao>

            <Footer/>
        </Styl.Container>
    );
}

export default FiltroPaciente;

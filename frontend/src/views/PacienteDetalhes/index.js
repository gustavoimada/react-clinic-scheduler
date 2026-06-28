import React, { useState, useEffect, useCallback } from 'react';
import Header from '../../components/Header';
import * as Styl from './styles';
import Footer from '../../components/Footer';
import api from '../../services/api';
import { useParams, useNavigate } from 'react-router-dom';

function PacienteDetalhes() {
    const [atrasadas, atualizaAtrasadas] = useState();
    const [nome, setNome] = useState('');
    const [cpf, setCpf] = useState('');
    const [telefone, setTelefone] = useState('');
    const [prontuario, setProntuario] = useState('');
    const [vinculo, setVinculo] = useState('PARTICULAR');
    const [planoInfo, setPlanoInfo] = useState('');

    const { idP } = useParams();
    const navigate = useNavigate();

    const verificaAtrasadas = useCallback(async () => {
        await api.get('/consulta/atrasadas').then(resp => atualizaAtrasadas(resp.data.length));
    }, []);
    const carregarPaciente = useCallback(async () => {
        if(idP){
            await api.get(`/paciente/buscar/${idP}`).then(resp => {
                setNome(resp.data.nome); setCpf(resp.data.cpf); setTelefone(resp.data.telefone);
                setProntuario(resp.data.prontuario); setVinculo(resp.data.vinculo); setPlanoInfo(resp.data.planoInfo);
            });
        }
    }, [idP]);

    async function salvar() {

        if(!nome || !cpf || !telefone || !prontuario) 
            return alert("Preencha todos os dados!");
        const regexCPF = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;
        if(!regexCPF.test(cpf)){
            return alert("CPF Inválido! Use o formato: 000.000.000-00");
        }

        const regexTel = /^\(\d{2}\) \d{5}-\d{4}$/;
        if(!regexTel.test(telefone)){
            return alert("Telefone Inválido! Use o formato: (00) 00000-0000");
        }

        const corpo = { nome, cpf, telefone, prontuario, vinculo, planoInfo }

        if(idP) {
            await api.put(`/paciente/${idP}`, corpo)
                .then(() => {
                    alert("Paciente Atualizado!");
                    navigate('/pacientes');
                })
                .catch(e => {
                     if(e.response && e.response.data) alert(e.response.data.erro)
                     else alert("Erro ao atualizar")
                })
        } else {
            await api.post('/paciente', corpo)
                .then(() => {
                    alert("Paciente Cadastrado!");
                    setNome(''); setCpf(''); setTelefone(''); setProntuario('');
                    setVinculo('PARTICULAR'); setPlanoInfo('');
                })
                .catch(e => {
                     if(e.response && e.response.data) alert(e.response.data.erro)
                     else alert("Erro ao cadastrar")
                })
        }
    }

    function mostrarCampoPlano(){
        if(vinculo === 'PLANO'){
            return (
                <Styl.Input>
                    <span>Nome do Plano</span>
                    <input type="text" onChange={e => setPlanoInfo(e.target.value)} value={planoInfo}/>
                </Styl.Input>
            )
        } else {
            return null
        }
    }

    async function excluir(){
        const confirmar = window.confirm("ATENÇÃO: Ao excluir o paciente, todas as consultas dele também serão apagadas. Deseja continuar?")
        
        if(confirmar){
            await api.delete(`/paciente/deletar/${idP}`)
            .then(() => {
                alert("Paciente e consultas excluídos com sucesso!")
                navigate('/pacientes')
            })
            .catch(erro => {
                alert("Erro ao excluir paciente.")
            })
        }
    }

    function mostrarBotaoExcluir(){
        if(idP){
            return <button type='button' onClick={excluir}>EXCLUIR PACIENTE</button>
        } else {
            return null
        }
    }

    useEffect(() => {
        verificaAtrasadas();
        carregarPaciente();
    }, [verificaAtrasadas, carregarPaciente]);

    return (
        <Styl.Container>
            <Header atrasadas={atrasadas} />
            <Styl.Formulario>
                <Styl.Input>
                    <span>Nome Completo</span>
                    <input type="text" onChange={e => setNome(e.target.value)} value={nome}/>
                </Styl.Input>

                <Styl.Input>
                    <span>CPF (000.000.000-00)</span>
                    <input type="text" onChange={e => setCpf(e.target.value)} value={cpf} maxLength="14"/>
                </Styl.Input>

                <Styl.Input>
                    <span>Telefone ((18) 99999-9999)</span>
                    <input type="text" onChange={e => setTelefone(e.target.value)} value={telefone} maxLength="15"/>
                </Styl.Input>

                <Styl.Input>
                    <span>Prontuário</span>
                    <input type="text" onChange={e => setProntuario(e.target.value)} value={prontuario}/>
                </Styl.Input>

                <Styl.Input>
                    <span>Vínculo</span>
                    <select onChange={e => setVinculo(e.target.value)} value={vinculo}>
                        <option value="PARTICULAR">Particular</option>
                        <option value="PLANO">Plano de Saúde</option>
                    </select>
                </Styl.Input>

                {mostrarCampoPlano()}

                <Styl.Salvar>
                    <button type="button" onClick={salvar}>SALVAR</button>
                </Styl.Salvar>

                <Styl.Salvar>
                    {mostrarBotaoExcluir()}
                </Styl.Salvar>

            </Styl.Formulario>
            <Footer />
        </Styl.Container>
    );
}

export default PacienteDetalhes;

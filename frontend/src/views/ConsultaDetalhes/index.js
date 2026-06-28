import React, {useState, useEffect, useCallback} from 'react';
import Header from '../../components/Header';
import * as Styl from './styles'
import Footer from '../../components/Footer';
import api from '../../services/api'
import { tipoIcones, tipoNomes } from '../../utils/tipoIcones'
import {useParams, useNavigate} from 'react-router-dom' 
import {format} from 'date-fns'

function ConsultaDetalhes() {
    const [atrasadas, atualizaAtrasadas] = useState()
    const [tipo , atualizarTipo] = useState()
    const [pacientes, setPacientes] = useState([]) 

    const [concluida,atualizaConcluida] = useState(false)
    const [paciente,atualizaPaciente] = useState() 
    const [descricao,atualizaDescricao] = useState()
    const [dia,atualizaDia] = useState()
    const [hora,atualizaHora] = useState()
    
    const {idC} = useParams()
    const navigate = useNavigate()

    const carregarPacientes = useCallback(async () => {
        await api.get('/paciente/listar').then(resp => {
            setPacientes(resp.data)
        })
    }, [])

    const carregarConsulta = useCallback(async () => {
        if(idC){
            await api.get(`/consulta/buscar/${idC}`)
            .then(resp =>{
                atualizarTipo(resp.data.tipo)
                atualizaPaciente(resp.data.paciente)
                atualizaDescricao(resp.data.descricao)
                if(resp.data.data){
                    atualizaDia(format(new Date(resp.data.data),'yyyy-MM-dd'))
                    atualizaHora(format(new Date(resp.data.data),'HH:mm'))
                }
                atualizaConcluida(resp.data.termino)
            })
        }
    }, [idC])

    const verificaAtrasadas = useCallback(async () => {
        await api.get('/consulta/atrasadas').then(resp=> atualizaAtrasadas(resp.data.length))
    }, [])
    
    async function salvar(){
        if(!tipo) return alert("Informe o tipo da consulta")
        if(!paciente) return alert("Selecione um paciente") 
        if(!dia || !hora) return alert("Defina data e hora")

        await api.post('/consulta',{
            tipo,
            paciente, 
            descricao,
            termino: concluida,
            data: `${dia}T${hora}:00.000`
        })
        .then(()=>{
            alert("Consulta cadastrada com sucesso")
            navigate('/') 
        })
        .catch(erro => {
            if(erro.response && erro.response.data)
                alert(erro.response.data.erro)
            else
                alert("Erro ao salvar consulta")
        })
    }

    async function excluir(){
        const confirmar = window.confirm("Deseja realmente excluir esta consulta?")
        if(confirmar){
            await api.delete(`/consulta/deletar/${idC}`)
            .then(() => {
                alert("Consulta excluída com sucesso!")
                navigate('/')
            })
        }
    }

    function verificarClasseIcone(indice){
        if(tipo && tipo !== indice){
            return 'inativa'
        }else{
            return ''
        }
    }

    function renderizarIcone(icone, index){
        if(index > 0){
            return (
                <div className="opcao-tipo" key={index}>
                    <button type='button' onClick={()=>atualizarTipo(index)}>
                        <img src={icone} alt={tipoNomes[index]}
                        className={verificarClasseIcone(index)}/>
                    </button>
                    <span>{tipoNomes[index]}</span>
                </div>
            )
        } else {
            return null
        }
    }

    function mostrarBotaoExcluir(){
        if(idC){
            return <button type='button' onClick={excluir}>EXCLUIR</button>
        } else {
            return null
        }
    }

    useEffect(()=>{
        carregarPacientes()
        carregarConsulta()
        verificaAtrasadas()
    }, [carregarPacientes, carregarConsulta, verificaAtrasadas])

    return  (
        <Styl.Container>
            <Header atrasadas = {atrasadas} />
                <Styl.Formulario>
                    <Styl.TipoIcones>
                        {tipoIcones.map((icone, index) => renderizarIcone(icone, index))}
                    </Styl.TipoIcones>

                    <Styl.Input>
                        <span>Paciente</span>    
                        <select onChange={e=>atualizaPaciente(e.target.value)} value={paciente}>
                            <option value="">Selecione um paciente...</option>
                            {pacientes.map(p => (
                                <option key={p._id} value={p._id}>
                                    {p.nome} - {p.prontuario}
                                </option>
                            ))}
                        </select>
                    </Styl.Input>
                    
                    <Styl.TextArea>
                        <span>Descrição</span>    
                        <textarea rows={5} placeholder='Descrição da queixa'
                        onChange={e=>atualizaDescricao(e.target.value)} value ={descricao}/>
                    </Styl.TextArea>

                    <Styl.Input>
                        <span>Data</span>    
                        <input type='date'
                        onChange={e=>atualizaDia(e.target.value)} value ={dia}/>
                    </Styl.Input>

                    <Styl.Input>
                        <span>Hora</span>    
                        <input type='time'
                        onChange={e=>atualizaHora(e.target.value)} value ={hora}/>
                    </Styl.Input>

                    <Styl.Opcao>
                        <div>
                            <input type='checkbox'
                            checked={concluida}
                            onChange={e=>atualizaConcluida(e.target.checked)}/>
                            <span>CONCLUÍDA</span>
                        </div>
                        {mostrarBotaoExcluir()}
                    </Styl.Opcao>

                    <Styl.Salvar>
                        <button type='button' onClick={salvar}>SALVAR</button>
                    </Styl.Salvar>

                </Styl.Formulario>
            <Footer/>
        </Styl.Container>
    )
}

export default ConsultaDetalhes;

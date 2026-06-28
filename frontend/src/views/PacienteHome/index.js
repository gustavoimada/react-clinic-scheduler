import React, {useState, useEffect, useCallback} from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import * as Styl from './styles';
import api from '../../services/api';
import {Link} from 'react-router-dom';

function PacienteHome() {
  const [pacientesOriginais, setPacientesOriginais] = useState([]);
  const [pacientesFiltrados, setPacientesFiltrados] = useState([]);
  const [atrasadas, setAtrasadas] = useState();

  const [busca, setBusca] = useState('');
  const [filtroVinculo, setFiltroVinculo] = useState('TODOS');

  async function carregarPacientes() {
    await api.get('/paciente/listar')
    .then(response => {
      setPacientesOriginais(response.data);
      setPacientesFiltrados(response.data);
    })
  }

  async function verificaAtrasadas() {
    await api.get('/consulta/atrasadas').then(resp => setAtrasadas(resp.data.length));
  }

  const filtrar = useCallback((textoBusca, tipoVinculo) => {
      let listaTemporaria = [];

      for(let i=0; i < pacientesOriginais.length; i++){
          let p = pacientesOriginais[i];
          let passouNoFiltro = true;
          let nomeMaiusculo = p.nome.toUpperCase();
          let textoMaiusculo = textoBusca.toUpperCase();
          
          if(textoBusca.length > 0 && !nomeMaiusculo.includes(textoMaiusculo) && !p.cpf.includes(textoBusca)){
              passouNoFiltro = false;
          }

          if(tipoVinculo !== 'TODOS'){
              if(p.vinculo !== tipoVinculo){
                  passouNoFiltro = false;
              }
          }

          if(passouNoFiltro){
              listaTemporaria.push(p);
          }
      }
      
      setPacientesFiltrados(listaTemporaria);
  }, [pacientesOriginais]);

  useEffect(() => {
      filtrar(busca, filtroVinculo);
  }, [busca, filtroVinculo, filtrar]);

  useEffect(() => {
    carregarPacientes();
    verificaAtrasadas();
  }, []);

  function classeBotao(nomeFiltro){
      if(filtroVinculo === nomeFiltro) return 'ativo';
      else return '';
  }

  return (
    <Styl.Container>
      <Header atrasadas={atrasadas} />
      
      <Styl.Titulo>
        <h3>Pacientes Cadastrados</h3>
      </Styl.Titulo>

      <Styl.AreaFiltros>
          
          <Styl.BarraPesquisa 
            type="text" 
            placeholder="Pesquisar por Nome ou CPF..."
            value={busca}
            onChange={e => setBusca(e.target.value)}
          />

          <Styl.GrupoBotoes>
              <button type="button" className={classeBotao('TODOS')} onClick={() => setFiltroVinculo('TODOS')}>
                  Todos
              </button>
              <button type="button" className={classeBotao('PARTICULAR')} onClick={() => setFiltroVinculo('PARTICULAR')}>
                  Particular
              </button>
              <button type="button" className={classeBotao('PLANO')} onClick={() => setFiltroVinculo('PLANO')}>
                  Plano de Saúde
              </button>
          </Styl.GrupoBotoes>

      </Styl.AreaFiltros>

      <Styl.AreaCartoes>
        {pacientesFiltrados.map(p => (
          <Link to={`/paciente/${p._id}`} key={p._id} style={{textDecoration: 'none'}}>
            <Styl.CardPaciente>
               <h4>{p.nome}</h4>
               <span>CPF: {p.cpf}</span>
               <span>{p.telefone}</span>
               <span style={{color: '#22B14C', fontWeight: 'bold', marginTop: 10}}>{p.vinculo}</span>
            </Styl.CardPaciente>
          </Link>
        ))}
        {pacientesFiltrados.length === 0 && <span style={{marginTop: 20, color: '#777'}}>Nenhum paciente encontrado.</span>}
      </Styl.AreaCartoes>

      <Footer/>
    </Styl.Container>
  );
}

export default PacienteHome;

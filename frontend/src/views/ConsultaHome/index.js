import React, {useState, useEffect, useCallback} from 'react';
import Header from '../../components/Header';
import * as Styl from './styles';
import Footer from '../../components/Footer';
import FiltrarConsulta from '../../components/ConsultaFiltrar';
import ConsultaCartao from '../../components/ConsultaCartao';
import api from '../../services/api';
import {Link} from 'react-router-dom';

function Home() {
  
  const [atrasadas, atualizaAtrasadas] = useState();
  const [filtroConsulta, atualizarFiltroAtivo] = useState('todas');
  const [consulta, atualizaConsulta] = useState([]);

  const verificaAtrasadas = useCallback(async () => {
    await api.get('/consulta/atrasadas')
    .then(resp => {
      atualizaAtrasadas(resp.data.length);
    });
  }, []);

  const carregarConsulta = useCallback(async () => {
    await api.get(`/consulta/${filtroConsulta}`)
    .then(response => {
      atualizaConsulta(response.data);
    });
  }, [filtroConsulta]);

  function notificacao(){
    atualizarFiltroAtivo('atrasadas');
  }

  function pegarNomePaciente(dadosConsulta){
      if(dadosConsulta.nomePaciente){
          return dadosConsulta.nomePaciente;
      } else {
          return 'Paciente Desconhecido';
      }
  }

  useEffect(() => {
    carregarConsulta();
    verificaAtrasadas();
  }, [carregarConsulta, verificaAtrasadas]);

  return (
    <Styl.Container>
      <Header atrasadas={atrasadas} noticacaoClick={notificacao}/>
      
        <Styl.AreaFiltro>
          
          <button type='button' onClick={() => atualizarFiltroAtivo("todas")}>
              <FiltrarConsulta titulo="Todas" ativo={filtroConsulta === "todas"}/>
          </button>
          
          <button type='button' onClick={() => atualizarFiltroAtivo("hoje")}>
              <FiltrarConsulta titulo="Hoje" ativo={filtroConsulta === "hoje"}/>
          </button>
          
          <button type='button' onClick={() => atualizarFiltroAtivo("semana")}>
              <FiltrarConsulta titulo="Semana" ativo={filtroConsulta === "semana"}/>
          </button>
          
          <button type='button' onClick={() => atualizarFiltroAtivo("mes")}>
              <FiltrarConsulta titulo="Mês" ativo={filtroConsulta === "mes"}/>
          </button>
          
          <button type='button' onClick={() => atualizarFiltroAtivo("ano")}>
              <FiltrarConsulta titulo="Ano" ativo={filtroConsulta === "ano"}/>
          </button>

          <Link to="/filtro/tipo">
              <button type='button'>
                  <FiltrarConsulta titulo="Por Tipo" ativo={false}/>
              </button>
          </Link>

          <Link to="/filtro/paciente">
              <button type='button'>
                  <FiltrarConsulta titulo="Por Paciente" ativo={false}/>
              </button>
          </Link>

        </Styl.AreaFiltro>

        <Styl.Titulo>
          <h3>Consultas Agendadas</h3>
        </Styl.Titulo>

        <Styl.Cartao>
            {consulta.map(c => (
              <Link to={`/formulario/${c._id}`} key={c._id} style={{textDecoration: 'none'}}>
                <ConsultaCartao 
                  tipo={c.tipo} 
                  paciente={pegarNomePaciente(c)} 
                  descricao={c.descricao} 
                  data={c.data}
                />
              </Link>
            ))}
        </Styl.Cartao>

      <Footer/>
    </Styl.Container>
  );
}

export default Home;

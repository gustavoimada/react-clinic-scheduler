import styled from 'styled-components'

export const Container = styled.div`width: 100%;`

export const Titulo = styled.div`
    width: 100%;
    border-bottom: 1px solid #22B14C;
    display:flex;
    justify-content:center;
    margin:20px;
    h3{
        color: #22B14C;
        position:relative;
        top: 30px;
        background: #FFF;
        padding: 0 20px;
    }
`

export const AreaFiltros = styled.div`
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-top: 20px;
    gap: 15px;
`

export const BarraPesquisa = styled.input`
    width: 50%;
    padding: 10px 15px;
    border-radius: 20px;
    border: 1px solid #CCC;
    font-size: 16px;
    text-align: center;
    
    &:focus {
        border-color: #22B14C;
        outline: none;
    }
`

export const GrupoBotoes = styled.div`
    display: flex;
    gap: 10px;

    button {
        padding: 8px 20px;
        border-radius: 20px;
        border: 1px solid #22B14C;
        background: #FFF;
        color: #22B14C;
        font-weight: bold;
        cursor: pointer;
        transition: all 0.2s;

        &:hover {
            background: #22B14C;
            color: #FFF;
        }

        &.ativo {
            background: #22B14C;
            color: #FFF;
        }
    }
`

export const AreaCartoes = styled.div`
    width: 100%;
    display:flex;
    flex-wrap:wrap;
    justify-content:center;
`

export const CardPaciente = styled.div`
    width: 250px;
    height: 150px;
    background: #FFF;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    margin: 20px;
    box-shadow: -3px 1px 13px -2px rgba(0,0,0,0.73);
    border-radius: 10px;
    cursor: pointer;
    border-left: 5px solid #22B14C;
    
    h4 { color: #20295F; margin-bottom: 5px;}
    span { color: #707070; font-size: 14px;}
    
    &:hover{ opacity: 0.5; }
`
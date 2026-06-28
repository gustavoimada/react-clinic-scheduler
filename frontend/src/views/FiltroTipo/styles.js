import styled from 'styled-components';

export const Container = styled.div`width: 100%;`;

export const AreaFiltros = styled.div`
    width: 100%;
    display: flex;
    justify-content: center;
    margin: 20px 0;
    gap: 20px;
`;

export const Bolinha = styled.button`
    width: 60px;
    height: 60px;
    border-radius: 50%; /* Deixa redondo */
    border: none;
    cursor: pointer;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    box-shadow: 0px 3px 6px rgba(0,0,0,0.16);

    background: ${props => {
        if(props.ativo === "true") return '#FFF';
        else return '#E0E0E0';
    }};
    
    border: ${props => {
        if(props.ativo === "true") return '3px solid #22B14C';
        else return '3px solid transparent';
    }};

    img { width: 30px; height: 30px; }
    
    span {
        font-size: 10px;
        font-weight: bold;
        color: #20295F;
        margin-top: 2px;
    }
    
    &:hover { opacity: 0.8; }
`;

export const Cartao = styled.div`
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
`;

export const Titulo = styled.div`
    width: 100%;
    border-bottom: 1px solid #22B14C;
    display: flex;
    justify-content: center;
    margin-bottom: 20px;
    h3 { color: #20295F; background: #FFF; padding: 0 20px; position: relative; top: 10px; }
`;

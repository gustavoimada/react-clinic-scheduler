import styled from 'styled-components';

export const Container = styled.div`width: 100%;`;

export const AreaSelect = styled.div`
    width: 100%;
    display: flex;
    justify-content: center;
    margin: 30px 0;
    
    select {
        width: 50%;
        padding: 15px;
        font-size: 18px;
        border: 1px solid #22B14C;
        border-radius: 5px;
        color: #20295F;
    }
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
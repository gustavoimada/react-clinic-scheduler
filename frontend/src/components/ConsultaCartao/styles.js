import styled from 'styled-components'

export const Container = styled.div`
    width: 220px;  /* Largura um pouco menor */
    height: 180px; /* Altura menor */
    background: #FFFFFF;
    display: flex;
    flex-direction: column; /* Um item embaixo do outro */
    align-items: center;    /* Centraliza horizontalmente */
    justify-content: space-between; /* Espalha o conteúdo */
    
    padding: 15px;
    margin: 15px;
    border-radius: 15px; /* Bordas mais arredondadas */
    box-shadow: 0px 5px 10px rgba(0,0,0,0.15); /* Sombra mais suave */
    border-left: 6px solid #22B14C; /* Detalhe colorido na esquerda */
    
    transition: all 0.3s ease;
    cursor: pointer;

    &:hover{
        transform: scale(1.03); /* Leve zoom ao passar o mouse */
        opacity: 0.9;
    }
`

export const TopoCartao = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;

    header {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 10px;
        
        img {
            width: 40px;  /* Ícone menor */
            height: 40px;
        }

        h4 {
            color: #20295F;
            font-size: 16px; /* Letra do nome menor */
            margin: 0;
            text-align: center;
        }
    }

    /* Estilo para o tipo da consulta (ex: Urgência) */
    .tipo-label {
        font-size: 12px;
        background: #F0F0F5;
        color: #707070;
        padding: 4px 10px;
        border-radius: 10px;
        font-weight: bold;
        text-transform: uppercase;
    }
`

export const BotaoCartao = styled.div`
    width: 100%;    
    display: flex;
    justify-content: space-between; /* Data na esquerda, hora na direita */
    align-items: center;
    border-top: 1px solid #EEE; /* Linha separadora sutil */
    padding-top: 10px;

    strong {
        color: #22B14C; 
        font-weight: bold;
        font-size: 18px; /* Data em destaque */
    }
    
    span {
        color: #707070;
        font-size: 14px;
    }
`
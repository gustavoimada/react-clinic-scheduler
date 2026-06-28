import styled from 'styled-components'

export const Container = styled.div`
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
`

export const Formulario = styled.div`
    width: 50%;
    margin-bottom: 70px;
    margin-top: 30px;
`

export const Input = styled.div`
    width: 100%;
    display: flex;
    flex-direction: column;
    margin: 20px 0;

    span {
        color: #707070;
        margin-bottom: 5px;
    }

    input, select {
        font-size: 16px;
        padding: 15px;
        border: none;
        border-bottom: 1px solid #22B14C;
        background: transparent;
    }
`

export const Salvar = styled.div`
    width: 100%;
    margin-top: 20px;

    button {
        width: 100%;
        background: #22B14C;
        font-weight: bold;
        font-size: 20px;
        color: #FFF;
        padding: 20px;
        border-radius: 30px;
        cursor: pointer;

        &:hover {
            opacity: 0.7;
        }
    }
`
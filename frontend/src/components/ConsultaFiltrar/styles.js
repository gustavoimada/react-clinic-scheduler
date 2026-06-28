import styled from 'styled-components'

export const Container = styled.div`
    width: 200px; 
    height: 80px;
    
    background: ${props => {
        if(props.ativo === "true"){
            return '#22B24C'
        } else {
            return '#C0C0C0'
        }
    }};
    
    display: flex;
    border-radius: 5px;
    padding: 10px;

    flex-direction: column;
    justify-content: space-between;
    cursor: pointer;

    &:hover{
        background: #22B24C;
    }

    img{
        width: 20px;
        height: 20px;
    }

    span{
        color: #fff;
        font-weight: bold;
        align-self: flex-end;
        font-size: 14px;
    }
`

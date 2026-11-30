import React from 'react';
import { Text } from 'react-native';

export default props => {
    return (
        <>
            <Text> Início dos Membros da Familia</Text>
            {props.children}
            <Text> Fim dos Membros da Familia</Text>
            
        </>
    )
}
import React, {Component} from 'react'
import { View, Text, TextInput, Button} from 'react-native'
import Estilo from '../estilo'

import MegaNumero from './MegaNumeros'

export default class Mega extends Component {
    
    state = {
        qtdeNumneros: this.props.qtdeNumneros, 
        numeros: []
    }

    alterarQtdeNumero = (qtde) =>{
        this.setState({ qtdeNumneros: +qtde })
    }
 
    gerarNumeroNaoContido = nums => {
        const novo = parseInt(Math.random() * 60) + 1
        return nums.includes(novo) ? this.gerarNumeroNaoContido(nums) : novo
    }

    gerarNumeros = () => {
        const numeros = Array(this.state.qtdeNumneros)
            .fill()
            .reduce(n => [...n, this.gerarNumeroNaoContido(n)], [])
            .sort((a, b) => a - b)
        this.setState({numeros})
    }

exibirNumeros = () => {
    const nums = this.state.numeros
    return nums.map(num => {
        return <MegaNumero key={num} num={num} />
        })
    }

    render() {
        return (
            <>
                <Text style={Estilo.txtG}> 
                    Gerador de Mega Sena
                    {this.state.qtdeNumneros}
                </Text>
                <TextInput 
                    keyboardType={'numeric'}
                    style={{ borderBottomWidth: 1 }}
                    placeholder="Qtde de números" 
                    value={`${this.state.qtdeNumneros}`}
                    onChangeText={qtde => this.alterarQtdeNumero(qtde)}
                />
                <Button title="Gerar" 
                     onPress={this.gerarNumeros} 
                />
                <View style={{
                    marginTop: 20,
                    flexDirection: 'row',
                    flexWrap: 'wrap',
                    justifyContent: 'center',

                }}>
                    {this.exibirNumeros()}
                </View>
            </>
        )
    }
}

import React, {useState, useEffect} from 'react';
import {View, Text, TextInput, Button, StyleSheet, Alert} from 'react-native';
import {NavigationContainer} from '@react-navigation/Native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import RestrictedScreen from './RestrictedScreen'; // Importa o componente da tela restrita

// Definindo a interface para as propriesdades da tela inicial 
interface HomeScreenProps {
    navigation: any; // Define o tipo da propriedade "navigation"
}
//Define a tela inicial do aplicativo 
const HomeScreen: React.FC<HomeScreenProps> = ({navigation}) => {
    const [loggedIn, setLoggedIn] = useState(false); // Estado que controla o login
    const [username, setUsername] = useState(''); // Estado que armazena o nome do usuario 

    //Efeito colateral que verifica se o usuario ja esta logado ao carregar a tela
    useEffect(() => {
        //Verifica se o usuario já esta logado e carregar a tela
        AsyncStorage.getItem('username').then(value => {
            if (value) {
                setLoggedIn(true); //define loggeInc omo true se o usuario estiver logado
                setUsername(value); //define o nome de usuario armazenado
            }
        });
        //limpa para lidar com o processo de login 
    },[]);

    //Funcao para lidar com o processo de login 
    const handleLogin = async () => {
        if (username === 'vinny') {
            await AsyncStorage.setItem('username', username); //armazenar o nome do usuario
            setLoggedIn(true);
            navigation.navigate('Restricted'); 
        }else{
            //quando nao for vinny
            Alert.alert('Ops!', 'Usuario não encontrado', [
                {
                    text: 'Cancel',
                    onPress: () => console.log('botao cancelado foi precionado'),
                    style: 'cancel',
                },
                {text: 'OK', onPress:() => console.log('OK Precionado'),}
            ]);
        }
    }
};

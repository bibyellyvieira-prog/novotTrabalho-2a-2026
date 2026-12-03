
import React, { useState } from 'react';
import {
  Alert,
  StyleSheet,
  Text,
  View,
  Image,
  ActivityIndicator,
  ScrollView,
  Pressable,
} from 'react-native';

import { StatusBar } from 'expo-status-bar';

export default function App() {
  const [gato, setGato] = useState(null);
  const [carregando, setCarregando] = useState(false);

  const getData = async () => {
    try {
      setCarregando(true);

      const response = await fetch(
        'https://api.thecatapi.com/v1/images/search'
      );

      if (!response.ok) {
        Alert.alert('Gatinhos', 'Erro ao buscar a imagem.');
        return;
      }

      const result = await response.json();

      if (result.length > 0) {
        setGato(result[0]);
      } else {
        Alert.alert('Gatinhos', 'Nenhum gato encontrado.');
      }
    } catch (error) {
      Alert.alert(
        'Gatinhos',
        'Não foi possível carregar. Verifique sua internet.'
      );
    } finally {
      setCarregando(false);
    }
  };

  const clearData = () => {
    setGato(null);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <StatusBar style="dark" />

      <Text style={styles.emoji}>🐱</Text>

      <Text style={styles.titulo}>Mundo dos Gatos</Text>

      <Text style={styles.subtitulo}>
        Um mundo cheio de fofura!
      </Text>

      <View style={styles.card}>
        {carregando ? (
          <ActivityIndicator size="large" color="#A855F7" />
        ) : gato ? (
          <Image
            source={{ uri: gato.url }}
            style={styles.imagem}
            resizeMode="contain"
          />
        ) : (
          <Text style={styles.mensagem}>
            🐾 Clique no botão para conhecer um gatinho!
          </Text>
        )}
      </View>

      <Text style={styles.info}>
        {gato
          ? 'Olha que gatinho fofo! 😻'
          : 'Seu próximo gatinho espera por você!'}
      </Text>

      <Pressable
        style={styles.botao}
        onPress={getData}
        disabled={carregando}
      >
        <Text style={styles.textoBotao}>
          🐾 Solicitar Dados
        </Text>
      </Pressable>

      <Pressable
        style={styles.botaoLimpar}
        onPress={clearData}
      >
        <Text style={styles.textoBotao}>
          🧹 Limpar
        </Text>
      </Pressable>

      <Text style={styles.rodape}>
        Projeto escolar • API de gatos
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#FFF7FE',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  emoji: {
    fontSize: 55,
    marginBottom: 8,
  },
  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#7E22CE',
    textAlign: 'center',
  },
  subtitulo: {
    fontSize: 16,
    color: '#6B4F70',
    marginTop: 8,
    marginBottom: 24,
  },
  card: {
    width: '100%',
    minHeight: 250,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#E9D5FF',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
  },
  imagem: {
    width: '100%',
    height: 260,
  },
  mensagem: {
    color: '#7E22CE',
    fontSize: 17,
    textAlign: 'center',
    padding: 20,
  },
  info: {
    color: '#6B4F70',
    fontSize: 16,
    textAlign: 'center',
    marginVertical: 20,
  },
  botao: {
    width: '100%',
    backgroundColor: '#9333EA',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  botaoLimpar: {
    width: '100%',
    backgroundColor: '#C084FC',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  textoBotao: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  rodape: {
    color: '#8B728E',
    fontSize: 12,
    marginTop: 25,
  },
});


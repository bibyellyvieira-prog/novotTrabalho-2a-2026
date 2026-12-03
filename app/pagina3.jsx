import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking
} from 'react-native';

const deuses = [
  {
    nome: '⚡ Zeus',
    funcao: 'Rei dos deuses e senhor do Olimpo.',
    informacao: 'Zeus era o deus dos céus, dos trovões e dos relâmpagos. Governava os outros deuses e era conhecido por seu poder e autoridade. Seu principal símbolo era o raio.'
  },
  {
    nome: '🌊 Poseidon',
    funcao: 'Deus dos mares e oceanos.',
    informacao: 'Poseidon era irmão de Zeus e governava os mares, oceanos e terremotos. Era conhecido por seu tridente, objeto que representava seu poder sobre as águas.'
  },
  {
    nome: '🦉 Atena',
    funcao: 'Deusa da sabedoria e da estratégia.',
    informacao: 'Atena era a deusa da inteligência, da sabedoria, das artes e da guerra estratégica. Também era considerada protetora da cidade de Atenas. Sua representação mais conhecida era a coruja.'
  },
  {
    nome: '💗 Afrodite',
    funcao: 'Deusa do amor e da beleza.',
    informacao: 'Afrodite era a deusa do amor, da beleza e da paixão. Entre seus símbolos estavam a pomba e a concha.'
  },
  {
    nome: '☀️ Apolo',
    funcao: 'Deus da música, da luz e da poesia.',
    informacao: 'Apolo era associado à música, à poesia, à profecia e à cura. Também tinha ligação com o Sol. A lira e o arco eram alguns de seus símbolos.'
  },
  {
    nome: '🌙 Ártemis',
    funcao: 'Deusa da caça e da natureza.',
    informacao: 'Ártemis era a deusa da caça, dos animais selvagens e da natureza. Também era associada à proteção das jovens. Seu símbolo mais conhecido era o arco e flecha.'
  },
  {
    nome: '🔥 Hefesto',
    funcao: 'Deus do fogo e da metalurgia.',
    informacao: 'Hefesto era responsável pela fabricação de armas, armaduras e objetos extraordinários para os deuses. Era associado ao fogo, aos metais e aos trabalhos artesanais.'
  },
  {
    nome: '🪽 Hermes',
    funcao: 'Mensageiro dos deuses.',
    informacao: 'Hermes era o mensageiro dos deuses e estava ligado às viagens, ao comércio e à comunicação. Era conhecido por suas sandálias aladas e por sua velocidade.'
  },
  {
    nome: '🍇 Dionísio',
    funcao: 'Deus do vinho e das festas.',
    informacao: 'Dionísio era associado ao vinho, às celebrações, ao teatro e à fertilidade. Representava a alegria e as festividades.'
  },
  {
    nome: '🌾 Deméter',
    funcao: 'Deusa da agricultura e das colheitas.',
    informacao: 'Deméter era responsável pela agricultura, pelas plantações e pela fertilidade da terra. Sua história está relacionada à sua filha Perséfone e à origem das estações do ano.'
  }
];

export default function pagina3() {

  const [deusSelecionado, setDeusSelecionado] = useState(null);

  const abrirSite = async () => {
    try {
      await Linking.openURL(
        'https://pt.wikipedia.org/wiki/Mitologia_grega'
      );
    } catch (error) {
      console.log('Erro ao abrir o site:', error);
    }
  };

  return (

    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.conteudo}
      showsVerticalScrollIndicator={false}
    >

      <Text style={styles.decoracao}>✦</Text>
      <Text style={styles.decoracao2}>☾</Text>

      <Text style={styles.titulo}>
        DEUSES DO OLIMPO
      </Text>

      <Text style={styles.subtitulo}>
        Conheça os deuses e suas histórias da Grécia Antiga.
      </Text>

      <View style={styles.iconeContainer}>
        <Text style={styles.icone}>🏛️</Text>
      </View>

      {/* BOTÃO DA WIKIPÉDIA */}

      <TouchableOpacity
        style={styles.apiButton}
        onPress={abrirSite}
        activeOpacity={0.7}
      >
        <Text style={styles.apiButtonText}>
          🌐 Acessar site da Wikipédia ↗
        </Text>
      </TouchableOpacity>

      {/* TÍTULO DOS DEUSES */}

      <Text style={styles.secaoTitulo}>
        ✨ Conheça os principais deuses
      </Text>

      <Text style={styles.instrucao}>
        Clique em um deus para descobrir sua história,
        seus poderes e sua importância.
      </Text>

      {/* LISTA DE DEUSES */}

      {deuses.map((deus, index) => (

        <View key={index} style={styles.deusCard}>

          <TouchableOpacity
            style={styles.deusBotao}
            onPress={() =>
              setDeusSelecionado(
                deusSelecionado === index ? null : index
              )
            }
            activeOpacity={0.7}
          >

            <Text style={styles.deusNome}>
              {deus.nome}
            </Text>

            <Text style={styles.seta}>
              {deusSelecionado === index ? '−' : '+'}
            </Text>

          </TouchableOpacity>

          {/* INFORMAÇÕES DO DEUS */}

          {deusSelecionado === index && (

            <View style={styles.deusInformacoes}>

              <Text style={styles.deusFuncao}>
                {deus.funcao}
              </Text>

              <View style={styles.linhaDourada} />

              <Text style={styles.texto}>
                {deus.informacao}
              </Text>

            </View>

          )}

        </View>

      ))}

      <Text style={styles.rodape}>
        OLIMPO • DEUSES • HISTÓRIA
      </Text>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#10182C',
  },

  conteudo: {
    padding: 22,
    paddingTop: 45,
    paddingBottom: 40,
  },

  decoracao: {
    color: '#D4AF37',
    fontSize: 30,
    textAlign: 'right',
  },

  decoracao2: {
    color: '#D4AF37',
    fontSize: 28,
    marginTop: -15,
  },

  titulo: {
    color: '#D4AF37',
    fontSize: 27,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 20,
    letterSpacing: 2,
  },

  subtitulo: {
    color: '#D8D8D8',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 25,
    lineHeight: 22,
  },

  iconeContainer: {
    alignSelf: 'center',
    backgroundColor: '#202B45',
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#D4AF37',
    marginBottom: 20,
  },

  icone: {
    fontSize: 48,
  },

  apiButton: {
    backgroundColor: '#D4AF37',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 30,
  },

  apiButtonText: {
    color: '#10182C',
    fontWeight: 'bold',
    fontSize: 14,
  },

  secaoTitulo: {
    color: '#D4AF37',
    fontSize: 21,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  instrucao: {
    color: '#D8D8D8',
    fontSize: 14,
    marginBottom: 20,
    lineHeight: 21,
  },

  deusCard: {
    backgroundColor: '#202B45',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#8D752F',
    marginBottom: 13,
    overflow: 'hidden',
  },

  deusBotao: {
    padding: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  deusNome: {
    color: '#D4AF37',
    fontSize: 17,
    fontWeight: 'bold',
  },

  seta: {
    color: '#D4AF37',
    fontSize: 25,
    fontWeight: 'bold',
  },

  deusInformacoes: {
    paddingHorizontal: 18,
    paddingBottom: 20,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#59627A',
  },

  deusFuncao: {
    color: '#D4AF37',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
    lineHeight: 23,
  },

  linhaDourada: {
    width: 40,
    height: 2,
    backgroundColor: '#D4AF37',
    marginVertical: 12,
  },

  texto: {
    color: '#FFFFFF',
    fontSize: 14,
    lineHeight: 24,
    textAlign: 'justify',
  },

  rodape: {
    color: '#B89535',
    fontSize: 10,
    textAlign: 'center',
    marginTop: 25,
    letterSpacing: 2,
  },

});
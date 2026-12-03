import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Pagina1() {

  const [oraculo, setOraculo] = useState('Oráculo de Delfos');
  const [carregando, setCarregando] = useState(true);
  const [selecionado, setSelecionado] = useState(null);

  useEffect(() => {
    carregarSantuario();
  }, []);

  const carregarSantuario = async () => {
    try {
      const dados = await AsyncStorage.getItem('meuSantuario');

      if (dados) {
        const santuario = JSON.parse(dados);
        setOraculo(santuario.oraculo || 'Oráculo de Delfos');
      }

    } catch (error) {
      console.log(error);
    } finally {
      setCarregando(false);
    }
  };

  const pilares = [
    {
      id: 1,
      numero: '01',
      icone: '🦉',
      titulo: 'SÍMBOLO DA SABEDORIA',
      nome: 'A Coruja de Atena',
      descricao:
        'A coruja era o animal símbolo da deusa Atena, conhecida como deusa da sabedoria, inteligência e estratégia. Na mitologia grega, ela representava o conhecimento, a observação e a capacidade de tomar decisões sábias.',
      curiosidade:
        'Atena era considerada uma das deusas mais inteligentes e estratégicas do Olimpo.'
    },
    {
      id: 2,
      numero: '02',
      icone: '🔱',
      titulo: 'DOMÍNIO DOS MARES',
      nome: 'Poseidon',
      descricao:
        'Poseidon era o deus dos mares, oceanos, terremotos e cavalos. Seu principal símbolo era o tridente, uma arma de três pontas que representava seu poder sobre as águas. Os gregos acreditavam que ele controlava as tempestades e as ondas do mar.',
      curiosidade:
        'Poseidon era um dos três grandes deuses que dividiram o domínio do universo com Zeus e Hades.'
    },
    {
      id: 3,
      numero: '03',
      icone: '🔥',
      titulo: 'DÁDIVA À HUMANIDADE',
      nome: 'O Fogo de Prometeu',
      descricao:
        'Prometeu foi um titã que, segundo o mito, entregou o fogo aos seres humanos, mesmo contra a vontade de Zeus. O fogo representava o conhecimento, o desenvolvimento e o progresso da humanidade.',
      curiosidade:
        'O mito de Prometeu simboliza a busca pelo conhecimento e a importância das descobertas humanas.'
    },
    {
      id: 4,
      numero: '04',
      icone: '⚔️',
      titulo: 'ERA DOS HERÓIS',
      nome: 'Os Doze Trabalhos de Héracles',
      descricao:
        'Héracles, conhecido como Hércules na mitologia romana, ficou famoso por realizar doze trabalhos extremamente difíceis. Entre eles estavam derrotar o Leão de Nemeia e capturar o Cérbero. Suas histórias representam coragem, força e superação.',
      curiosidade:
        'Héracles precisou enfrentar desafios enviados pelo rei Euristeu para cumprir os seus doze trabalhos.'
    }
  ];

  if (carregando) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#D8B66A" />

        <Text style={styles.loadingText}>
          Consultando o Oráculo...
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >

        {/* CABEÇALHO */}

        <View style={styles.heroCard}>

          <Text style={styles.heroSymbol}>
            ✦  ⚡  ✦
          </Text>

          <Text style={styles.smallTitle}>
            MITOLOGIA GREGA
          </Text>

          <Text style={styles.title}>
            MONTE OLIMPO
          </Text>

          <View style={styles.line} />

          <Text style={styles.subtitle}>
            Entre deuses, heróis e criaturas lendárias,
            descubra os mistérios da Grécia Antiga.
          </Text>

          <Text style={styles.heroBottom}>
            ✧ O UNIVERSO DOS DEUSES ✧
          </Text>

        </View>

        {/* SANTUÁRIO */}

        <View style={styles.santuarioCard}>

          <Text style={styles.santuarioLabel}>
            SEU LOCAL SAGRADO
          </Text>

          <Text style={styles.name}>
            {oraculo}
          </Text>

          <Text style={styles.role}>
            ✦ Centro do Poder Divino ✦
          </Text>

        </View>

        {/* PILARES */}

        <View style={styles.heading}>

          <Text style={styles.headingSmall}>
            CONHECIMENTO E LENDAS
          </Text>

          <Text style={styles.sectionTitle}>
            Pilares do Universo Grego
          </Text>

          <Text style={styles.sectionSubtitle}>
            Escolha um dos assuntos e descubra sua história.
          </Text>

        </View>

        {pilares.map((item) => (

          <View key={item.id} style={styles.infoCard}>

            <View style={styles.cardTop}>

              <View style={styles.iconBox}>
                <Text style={styles.infoIcon}>
                  {item.icone}
                </Text>
              </View>

              <View style={styles.infoContent}>

                <Text style={styles.number}>
                  PILAR {item.numero}
                </Text>

                <Text style={styles.infoLabel}>
                  {item.titulo}
                </Text>

                <Text style={styles.infoValue}>
                  {item.nome}
                </Text>

              </View>

            </View>

            <View style={styles.cardDivider} />

            <TouchableOpacity
              style={[
                styles.learnButton,
                selecionado?.id === item.id && styles.activeButton
              ]}
              activeOpacity={0.8}
              onPress={() =>
                setSelecionado(
                  selecionado?.id === item.id ? null : item
                )
              }
            >

              <Text style={[
                styles.learnButtonText,
                selecionado?.id === item.id && styles.activeButtonText
              ]}>
                {selecionado?.id === item.id
                  ? 'FECHAR EXPLICAÇÃO  ↑'
                  : 'DESCOBRIR HISTÓRIA  →'}
              </Text>

            </TouchableOpacity>

            {/* EXPLICAÇÃO ABAIXO DO ASSUNTO */}

            {selecionado?.id === item.id && (

              <View style={styles.detailCard}>

                <Text style={styles.detailSubtitle}>
                  CONHEÇA A HISTÓRIA
                </Text>

                <Text style={styles.detailTitle}>
                  {item.icone} {item.nome}
                </Text>

                <Text style={styles.detailText}>
                  {item.descricao}
                </Text>

                <View style={styles.curiosityBox}>

                  <Text style={styles.curiosityTitle}>
                    ✦ VOCÊ SABIA?
                  </Text>

                  <Text style={styles.curiosityText}>
                    {item.curiosidade}
                  </Text>

                </View>

              </View>

            )}

          </View>

        ))}

        {/* RODAPÉ */}

        <View style={styles.footer}>

          <Text style={styles.footerSymbol}>
            ⚡
          </Text>

          <Text style={styles.footerText}>
            GRÉCIA ANTIGA • MITOS • LENDAS
          </Text>

          <Text style={styles.footerSmall}>
            A história dos deuses nunca será esquecida.
          </Text>

        </View>

      </ScrollView>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#101A30',
  },

  loading: {
    flex: 1,
    backgroundColor: '#101A30',
    justifyContent: 'center',
    alignItems: 'center',
  },

  loadingText: {
    color: '#FFFFFF',
    marginTop: 15,
  },

  content: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 45,
    paddingBottom: 45,
  },

  heroCard: {
    width: '100%',
    backgroundColor: '#192B4B',
    borderRadius: 25,
    paddingVertical: 32,
    paddingHorizontal: 22,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#B89B5E',
    marginBottom: 22,
  },

  heroSymbol: {
    fontSize: 30,
    color: '#E3C47D',
    marginBottom: 15,
  },

  smallTitle: {
    color: '#D8B66A',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 4,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 31,
    fontWeight: '900',
    letterSpacing: 2,
    textAlign: 'center',
    marginTop: 10,
  },

  line: {
    width: 75,
    height: 2,
    backgroundColor: '#D8B66A',
    marginTop: 17,
    marginBottom: 15,
  },

  subtitle: {
    color: '#D9E0EB',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 23,
  },

  heroBottom: {
    color: '#D8B66A',
    fontSize: 10,
    letterSpacing: 2,
    marginTop: 20,
  },

  santuarioCard: {
    width: '100%',
    backgroundColor: '#1A2C4B',
    borderRadius: 18,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#526785',
  },

  santuarioLabel: {
    color: '#D8B66A',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 3,
  },

  name: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: 'bold',
    marginTop: 12,
    textAlign: 'center',
  },

  role: {
    color: '#BFCBDD',
    fontSize: 12,
    marginTop: 9,
  },

  heading: {
    width: '100%',
    marginTop: 35,
    marginBottom: 20,
  },

  headingSmall: {
    color: '#D8B66A',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 3,
  },

  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: '900',
    marginTop: 8,
  },

  sectionSubtitle: {
    color: '#AEBBD0',
    fontSize: 13,
    marginTop: 8,
  },

  infoCard: {
    width: '100%',
    backgroundColor: '#1B2D4A',
    borderRadius: 20,
    padding: 18,
    marginBottom: 17,
    borderWidth: 1,
    borderColor: '#405878',
  },

  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconBox: {
    width: 65,
    height: 65,
    borderRadius: 17,
    backgroundColor: '#293D5C',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
    borderWidth: 1,
    borderColor: '#9B8050',
  },

  infoIcon: {
    fontSize: 31,
  },

  infoContent: {
    flex: 1,
  },

  number: {
    color: '#D8B66A',
    fontSize: 9,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 6,
  },

  infoLabel: {
    color: '#AEBBD0',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  infoValue: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 5,
  },

  cardDivider: {
    height: 1,
    backgroundColor: '#40516B',
    marginVertical: 16,
  },

  learnButton: {
    backgroundColor: '#D8B66A',
    paddingVertical: 13,
    borderRadius: 11,
    alignItems: 'center',
  },

  activeButton: {
    backgroundColor: '#344B6C',
    borderWidth: 1,
    borderColor: '#D8B66A',
  },

  learnButtonText: {
    color: '#17243A',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1,
  },

  activeButtonText: {
    color: '#E9CC8C',
  },

  detailCard: {
    backgroundColor: '#253B5C',
    borderRadius: 15,
    padding: 18,
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#A58A58',
  },

  detailSubtitle: {
    color: '#D8B66A',
    fontSize: 9,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 10,
  },

  detailTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '900',
    marginBottom: 12,
  },

  detailText: {
    color: '#E0E7F1',
    fontSize: 13,
    lineHeight: 23,
    textAlign: 'justify',
  },

  curiosityBox: {
    backgroundColor: '#192B46',
    padding: 14,
    borderRadius: 12,
    marginTop: 17,
    borderLeftWidth: 3,
    borderLeftColor: '#D8B66A',
  },

  curiosityTitle: {
    color: '#D8B66A',
    fontSize: 11,
    fontWeight: '900',
    marginBottom: 8,
  },

  curiosityText: {
    color: '#E0E7F1',
    fontSize: 12,
    lineHeight: 20,
  },

  footer: {
    alignItems: 'center',
    marginTop: 38,
  },

  footerSymbol: {
    color: '#D8B66A',
    fontSize: 25,
  },

  footerText: {
    color: '#D8B66A',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginTop: 10,
  },

  footerSmall: {
    color: '#8998B0',
    fontSize: 11,
    marginTop: 9,
  },

});
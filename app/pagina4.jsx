
import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity
} from 'react-native';

export default function Pagina4() {

  const [aberto, setAberto] = useState(null);

  const topicos = [
    {
      numero: '01',
      emoji: '🏺',
      titulo: 'História do Egito',
      texto: 'O Egito Antigo foi uma das civilizações mais antigas e importantes da humanidade. Desenvolveu-se no nordeste da África, às margens do Rio Nilo, por volta de 3100 a.C., quando ocorreu a unificação do Alto e do Baixo Egito. Sua história foi marcada por grandes construções, avanços científicos, crenças religiosas e uma organização política bastante desenvolvida. A civilização egípcia permaneceu importante por milhares de anos e deixou um legado que influencia o mundo até hoje.'
    },
    {
      numero: '02',
      emoji: '🌊',
      titulo: 'Rio Nilo',
      texto: 'O Rio Nilo era fundamental para a sobrevivência dos egípcios. Suas cheias periódicas depositavam nutrientes nas margens, tornando o solo fértil para o plantio. Os habitantes cultivavam trigo, cevada, legumes e frutas. Além disso, o rio servia como principal meio de transporte, facilitando o comércio e a comunicação entre diferentes regiões. Por sua importância, os egípcios consideravam o Nilo uma verdadeira fonte de vida.'
    },
    {
      numero: '03',
      emoji: '👑',
      titulo: 'Os Faraós',
      texto: 'Os faraós eram os governantes do Egito Antigo e concentravam grande poder político, militar e religioso. Eram considerados representantes dos deuses na Terra e tinham a responsabilidade de manter a ordem e proteger o reino. Entre os faraós mais conhecidos estão Ramsés II, Tutancâmon, Quéops e Hatshepsut, uma das mulheres que governaram o Egito. Os faraós também ordenavam a construção de templos, monumentos e grandes túmulos.'
    },
    {
      numero: '04',
      emoji: '🔺',
      titulo: 'As Pirâmides',
      texto: 'As pirâmides eram construções monumentais utilizadas principalmente como túmulos dos faraós e de pessoas importantes. Elas tinham a função de proteger os corpos e os objetos que acompanhariam os mortos na vida após a morte, segundo as crenças egípcias. A Grande Pirâmide de Gizé, construída para o faraó Quéops, é uma das Sete Maravilhas do Mundo Antigo. Essas construções demonstram o conhecimento dos egípcios em matemática, arquitetura e engenharia.'
    },
    {
      numero: '05',
      emoji: '🐺',
      titulo: 'Deuses Egípcios',
      texto: 'A religião egípcia era politeísta, ou seja, os habitantes acreditavam em vários deuses. Cada divindade possuía características e responsabilidades diferentes. Rá era o deus do Sol, Anúbis estava relacionado à mumificação e ao mundo dos mortos, Ísis representava a maternidade e a proteção, Osíris era associado à vida após a morte e Hórus era relacionado ao céu e à realeza. Os deuses eram representados em pinturas, esculturas e templos.'
    },
    {
      numero: '06',
      emoji: '⚱️',
      titulo: 'Mumificação',
      texto: 'A mumificação era um processo utilizado para preservar os corpos após a morte. Os egípcios acreditavam que a vida continuava depois da morte e que a conservação do corpo era importante para essa existência. O processo envolvia técnicas de preservação, utilização de substâncias naturais e envolvimento do corpo em faixas de tecido. As múmias eram colocadas em sarcófagos e, muitas vezes, acompanhadas de objetos pessoais e alimentos.'
    },
    {
      numero: '07',
      emoji: '📜',
      titulo: 'Hieróglifos',
      texto: 'Os hieróglifos eram um sistema de escrita utilizado pelos antigos egípcios, formado por desenhos e símbolos que representavam sons, palavras e ideias. Eram encontrados nas paredes de templos, túmulos e monumentos. Os escribas eram responsáveis por registrar acontecimentos, documentos, impostos e informações religiosas. A Pedra de Roseta foi fundamental para a compreensão dessa escrita, permitindo que pesquisadores decifrassem muitos dos símbolos.'
    },
    {
      numero: '08',
      emoji: '🏛️',
      titulo: 'Sociedade Egípcia',
      texto: 'A sociedade egípcia era organizada de maneira hierárquica, com diferentes grupos sociais. No topo estava o faraó, seguido por sacerdotes, nobres e escribas. Depois vinham soldados, artesãos e comerciantes. Na base estavam principalmente os camponeses e trabalhadores, responsáveis por grande parte da produção agrícola e das construções. Cada grupo possuía funções específicas para o funcionamento da civilização.'
    },
    {
      numero: '09',
      emoji: '🌾',
      titulo: 'Agricultura e Economia',
      texto: 'A agricultura era a principal atividade econômica do Egito Antigo. Os egípcios aproveitavam as águas do Rio Nilo para irrigar plantações de trigo, cevada, linho e outros alimentos. Também criavam animais e desenvolviam atividades como pesca e artesanato. O comércio era realizado por meio de trocas de produtos com outros povos, incluindo madeira, metais, tecidos e pedras preciosas. A agricultura garantia alimentos e ajudava a sustentar a população.'
    },
    {
      numero: '10',
      emoji: '🛕',
      titulo: 'Templos e Arquitetura',
      texto: 'A arquitetura egípcia ficou conhecida por suas construções grandiosas e resistentes. Os templos eram espaços dedicados aos deuses e utilizados em cerimônias religiosas. Entre os mais famosos estão os templos de Karnak, Luxor e Abu Simbel. Os egípcios utilizavam principalmente pedras como calcário, granito e arenito. Suas construções possuíam colunas decoradas, esculturas e inscrições que representavam suas crenças e histórias.'
    },
    {
      numero: '11',
      emoji: '⚕️',
      titulo: 'Medicina Egípcia',
      texto: 'Os antigos egípcios desenvolveram conhecimentos importantes sobre medicina e tratamentos de doenças. Utilizavam plantas, óleos, ervas e diferentes preparados naturais. Também conheciam procedimentos para tratar ferimentos e realizar algumas cirurgias. Os conhecimentos sobre o corpo humano foram ampliados pelas práticas de mumificação. Papiros médicos registravam receitas, sintomas e orientações de tratamentos.'
    },
    {
      numero: '12',
      emoji: '🔭',
      titulo: 'Ciência e Matemática',
      texto: 'Os egípcios desenvolveram conhecimentos em matemática, astronomia e geometria. Utilizavam cálculos para medir terras, construir pirâmides, organizar plantações e controlar a distribuição de alimentos. Também observavam os astros para compreender as estações do ano e organizar um calendário de aproximadamente 365 dias. Esses conhecimentos contribuíram para o desenvolvimento da engenharia e da organização da sociedade.'
    },
    {
      numero: '13',
      emoji: '🎨',
      titulo: 'Arte e Cultura',
      texto: 'A arte egípcia estava muito ligada à religião e à vida após a morte. Pinturas, esculturas e objetos decorativos representavam deuses, faraós, animais e cenas do cotidiano. As figuras humanas geralmente seguiam regras próprias de representação, com o rosto e as pernas de perfil e o tronco de frente. Os egípcios também produziam joias, vasos, móveis e pinturas coloridas que demonstravam suas habilidades artísticas.'
    },
    {
      numero: '14',
      emoji: '🚢',
      titulo: 'Comércio e Transportes',
      texto: 'O comércio era importante para a economia egípcia. Os habitantes utilizavam embarcações no Rio Nilo para transportar alimentos, pedras, madeira e outros produtos. Também realizavam trocas comerciais com povos da Núbia, do Oriente Próximo e de outras regiões. Essas relações permitiam obter materiais que não eram encontrados facilmente no território egípcio e ajudavam a fortalecer o reino.'
    },
    {
      numero: '15',
      emoji: '🏜️',
      titulo: 'O Legado do Egito',
      texto: 'O Egito Antigo deixou importantes contribuições para a humanidade. Suas pirâmides, templos, conhecimentos matemáticos, técnicas de construção, práticas médicas e sistema de escrita continuam sendo estudados. As descobertas arqueológicas ajudam pesquisadores a compreender como viviam os antigos egípcios. Até hoje, essa civilização desperta curiosidade e admiração por sua história, cultura e capacidade de construir monumentos impressionantes.'
    }
  ];

  return (
    <View style={styles.container}>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >

        {/* CABEÇALHO */}

        <View style={styles.header}>

          <Text style={styles.decor1}>☥</Text>
          <Text style={styles.decor2}>✦</Text>

          <Text style={styles.smallTitle}>
            ENCICLOPÉDIA HISTÓRICA
          </Text>

          <Text style={styles.title}>
            EGITO
          </Text>

          <Text style={styles.titleBlue}>
            ANTIGO
          </Text>

          <View style={styles.headerLine} />

          <Text style={styles.subtitle}>
            Uma viagem pela história de uma das
            civilizações mais fascinantes do mundo.
          </Text>

        </View>

        {/* DESTAQUE */}

        <View style={styles.banner}>

          <View style={styles.bannerTop}>
            <Text style={styles.bannerLabel}>
              EXPLORE O PASSADO
            </Text>

            <Text style={styles.bannerSymbol}>
              ✧
            </Text>
          </View>

          <Text style={styles.bannerEmoji}>
            🏺  🔺  ☥
          </Text>

          <Text style={styles.bannerText}>
            MISTÉRIOS E DESCOBERTAS
          </Text>

          <Text style={styles.bannerSubtext}>
            Conhecimento que atravessa gerações
          </Text>

        </View>

        {/* TÍTULO DOS TÓPICOS */}

        <View style={styles.sectionHeader}>

          <View>
            <Text style={styles.sectionSubtitle}>
              CONHECIMENTO
            </Text>

            <Text style={styles.sectionTitle}>
              Explore os tópicos
            </Text>
          </View>

          <View style={styles.counter}>
            <Text style={styles.counterText}>
              {String(topicos.length).padStart(2, '0')}
            </Text>
          </View>

        </View>

        <Text style={styles.instruction}>
          Selecione um assunto para descobrir mais.
        </Text>

        {/* BOTÕES */}

        {topicos.map((item, index) => (

          <View
            key={index}
            style={[
              styles.topicContainer,
              aberto === index && styles.topicActive
            ]}
          >

            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.topicButton}
              onPress={() =>
                setAberto(aberto === index ? null : index)
              }
            >

              <View style={styles.numberBox}>
                <Text style={styles.numberText}>
                  {item.numero}
                </Text>
              </View>

              <View style={styles.iconBox}>
                <Text style={styles.topicEmoji}>
                  {item.emoji}
                </Text>
              </View>

              <View style={styles.topicInfo}>
                <Text style={styles.topicLabel}>
                  TEMA HISTÓRICO
                </Text>

                <Text style={styles.topicTitle}>
                  {item.titulo}
                </Text>
              </View>

              <View style={styles.arrowBox}>
                <Text style={styles.arrow}>
                  {aberto === index ? '−' : '+'}
                </Text>
              </View>

            </TouchableOpacity>

            {aberto === index && (

              <View style={styles.topicContent}>

                <View style={styles.contentLine} />

                <Text style={styles.contentLabel}>
                  SAIBA MAIS
                </Text>

                <Text style={styles.topicText}>
                  {item.texto}
                </Text>

              </View>

            )}

          </View>

        ))}

        {/* FRASE FINAL */}

        <View style={styles.quoteCard}>

          <Text style={styles.quoteSymbol}>
            ✧
          </Text>

          <Text style={styles.quote}>
            "O passado guarda histórias
            que ajudam a compreender
            o mundo em que vivemos."
          </Text>

          <View style={styles.quoteLine} />

          <Text style={styles.quoteAuthor}>
            EGITO ANTIGO
          </Text>

        </View>

        {/* RODAPÉ */}

        <Text style={styles.footer}>
          EGITO ANTIGO
        </Text>

        <Text style={styles.footerSmall}>
          HISTÓRIA • CULTURA • CONHECIMENTO
        </Text>

      </ScrollView>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#10182C',
  },

  content: {
    paddingHorizontal: 22,
    paddingTop: 55,
    paddingBottom: 45,
  },

  header: {
    position: 'relative',
    paddingTop: 12,
  },

  decor1: {
    position: 'absolute',
    right: 12,
    top: 5,
    color: '#D4AF37',
    fontSize: 34,
  },

  decor2: {
    position: 'absolute',
    right: 55,
    top: 75,
    color: '#B89535',
    fontSize: 23,
  },

  smallTitle: {
    color: '#D4AF37',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 4,
    marginBottom: 15,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 46,
    fontWeight: '900',
    letterSpacing: 3,
  },

  titleBlue: {
    color: '#D4AF37',
    fontSize: 42,
    fontWeight: '900',
    letterSpacing: 2,
  },

  headerLine: {
    width: 65,
    height: 3,
    backgroundColor: '#D4AF37',
    marginTop: 18,
  },

  subtitle: {
    color: '#D8D8D8',
    fontSize: 14,
    lineHeight: 23,
    marginTop: 17,
    maxWidth: 290,
  },

  banner: {
    backgroundColor: '#202B45',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#8D752F',
    padding: 22,
    marginTop: 30,
    alignItems: 'center',
  },

  bannerTop: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  bannerLabel: {
    color: '#D4AF37',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 2,
  },

  bannerSymbol: {
    color: '#D4AF37',
    fontSize: 23,
  },

  bannerEmoji: {
    fontSize: 48,
    marginTop: 18,
    marginBottom: 12,
  },

  bannerText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 2,
  },

  bannerSubtext: {
    color: '#D8D8D8',
    fontSize: 11,
    marginTop: 8,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 38,
  },

  sectionSubtitle: {
    color: '#D4AF37',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 3,
  },

  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: '900',
    marginTop: 6,
  },

  counter: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: '#202B45',
    borderWidth: 1,
    borderColor: '#8D752F',
    justifyContent: 'center',
    alignItems: 'center',
  },

  counterText: {
    color: '#D4AF37',
    fontSize: 14,
    fontWeight: '900',
  },

  instruction: {
    color: '#D8D8D8',
    fontSize: 12,
    marginTop: 9,
    marginBottom: 19,
  },

  topicContainer: {
    width: '100%',
    backgroundColor: '#202B45',
    borderRadius: 17,
    marginBottom: 13,
    borderWidth: 1,
    borderColor: '#59627A',
    overflow: 'hidden',
  },

  topicActive: {
    borderColor: '#D4AF37',
    backgroundColor: '#26334D',
  },

  topicButton: {
    minHeight: 83,
    paddingHorizontal: 12,
    paddingVertical: 13,
    flexDirection: 'row',
    alignItems: 'center',
  },

  numberBox: {
    width: 27,
    alignItems: 'center',
  },

  numberText: {
    color: '#B89535',
    fontSize: 11,
    fontWeight: '900',
  },

  iconBox: {
    width: 45,
    height: 45,
    borderRadius: 13,
    backgroundColor: '#10182C',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 10,
  },

  topicEmoji: {
    fontSize: 23,
  },

  topicInfo: {
    flex: 1,
  },

  topicLabel: {
    color: '#D4AF37',
    fontSize: 8,
    fontWeight: '900',
    letterSpacing: 1.5,
    marginBottom: 5,
  },

  topicTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },

  arrowBox: {
    width: 27,
    height: 27,
    borderRadius: 9,
    backgroundColor: '#10182C',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 5,
  },

  arrow: {
    color: '#D4AF37',
    fontSize: 21,
    fontWeight: 'bold',
  },

  topicContent: {
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 20,
    borderTopWidth: 1,
    borderTopColor: '#8D752F',
  },

  contentLine: {
    width: 35,
    height: 2,
    backgroundColor: '#D4AF37',
    marginBottom: 12,
  },

  contentLabel: {
    color: '#D4AF37',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 2,
    marginBottom: 9,
  },

  topicText: {
    color: '#FFFFFF',
    fontSize: 13,
    lineHeight: 23,
    textAlign: 'justify',
  },

  quoteCard: {
    backgroundColor: '#202B45',
    borderRadius: 22,
    padding: 25,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#8D752F',
    marginTop: 25,
  },

  quoteSymbol: {
    color: '#D4AF37',
    fontSize: 27,
    marginBottom: 12,
  },

  quote: {
    color: '#FFFFFF',
    fontSize: 17,
    fontStyle: 'italic',
    textAlign: 'center',
    lineHeight: 27,
  },

  quoteLine: {
    width: 45,
    height: 2,
    backgroundColor: '#D4AF37',
    marginVertical: 17,
  },

  quoteAuthor: {
    color: '#D4AF37',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 3,
  },

  footer: {
    color: '#D4AF37',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 3,
    textAlign: 'center',
    marginTop: 30,
  },

  footerSmall: {
    color: '#B89535',
    fontSize: 9,
    letterSpacing: 1.5,
    textAlign: 'center',
    marginTop: 7,
  },

});

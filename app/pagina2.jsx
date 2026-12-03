
import React from 'react';

import {
  Text,
  View,
  StyleSheet,
  ScrollView
} from 'react-native';

// COMPONENTE DOS CARDS COM EMOJIS

function Card({ emoji, titulo, texto }) {
  return (
    <View style={styles.card}>

      <View style={styles.cardImage}>
        <Text style={styles.emoji}>
          {emoji}
        </Text>
      </View>

      <View style={styles.cardContent}>

        <Text style={styles.cardTitle}>
          {titulo}
        </Text>

        <Text style={styles.cardText}>
          {texto}
        </Text>

      </View>

    </View>
  );
}

export default function Pagina2() {

  return (

    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >

      {/* DECORAÇÃO */}

      <Text style={styles.decor1}>✦</Text>
      <Text style={styles.decor2}>✧</Text>

      {/* TÍTULO */}

      <Text style={styles.smallTitle}>
        HISTÓRIA E CULTURA
      </Text>

      <Text style={styles.title}>
        Sobre
      </Text>

      <Text style={styles.titleGold}>
        Mitologia Grega
      </Text>

      <Text style={styles.subtitle}>
        Conheça a história da Grécia Antiga, seus deuses,
        heróis, criaturas mitológicas e os mistérios
        de uma das civilizações mais fascinantes
        da humanidade.
      </Text>

      {/* DESTAQUE PRINCIPAL */}

      <View style={styles.banner}>
        <Text style={styles.bannerEmoji}>
          🏛️ ⚡ 🏛️
        </Text>
      </View>

      <Text style={styles.bannerCaption}>
        OS MISTÉRIOS DO OLIMPO
      </Text>

      {/* MITOLOGIA */}

      <Card
        emoji="📜"
        titulo="A Mitologia Grega"
        texto="A mitologia grega reúne histórias sobre deuses, heróis e criaturas fantásticas. Esses mitos explicavam a origem do mundo, os fenômenos da natureza e os mistérios da existência humana."
      />

      {/* GRÉCIA ANTIGA */}

      <Card
        emoji="🏛️"
        titulo="Grécia Antiga"
        texto="A Grécia Antiga foi uma civilização que influenciou profundamente a cultura ocidental. Desenvolveu importantes ideias sobre filosofia, política, matemática, arquitetura e democracia."
      />

      {/* ZEUS */}

      <Card
        emoji="⚡"
        titulo="Zeus"
        texto="Zeus é o rei dos deuses do Olimpo e deus dos céus e dos trovões. Filho de Cronos e Reia, tornou-se governante dos deuses após derrotar os Titãs."
      />

      {/* MONTE OLIMPO */}

      <View style={styles.specialCard}>

        <View style={styles.specialImage}>
          <Text style={styles.specialEmoji}>
            ⛰️
          </Text>
        </View>

        <Text style={styles.specialTitle}>
          O Monte Olimpo
        </Text>

        <Text style={styles.specialText}>
          Na mitologia grega, o Monte Olimpo era considerado
          a morada dos principais deuses. De lá, Zeus e os
          demais deuses governavam o mundo dos mortais,
          interferindo em suas histórias e destinos.
        </Text>

        <View style={styles.lineGold} />

        <Text style={styles.specialSmall}>
          A MORADA DOS GRANDES DEUSES
        </Text>

      </View>

      {/* DEUSES */}

      <Card
        emoji="🌩️"
        titulo="Os Deuses do Olimpo"
        texto="Zeus, Hera, Poseidon, Atena, Apolo, Ártemis, Afrodite, Ares, Hermes, Hefesto, Deméter e Dionísio são alguns dos principais deuses da mitologia grega."
      />

      {/* HERÓIS */}

      <Card
        emoji="🛡️"
        titulo="Heróis Gregos"
        texto="Hércules, Perseu, Aquiles e Odisseu são heróis famosos das narrativas gregas. Suas aventuras envolvem desafios, monstros, batalhas e intervenções dos deuses."
      />

      {/* CRIATURAS */}

      <Card
        emoji="🐉"
        titulo="Criaturas Mitológicas"
        texto="A mitologia grega apresenta criaturas fascinantes, como o Minotauro, a Medusa, a Hidra de Lerna, o Pégaso e Cérbero, guardião do mundo dos mortos."
      />

      {/* FILOSOFIA */}

      <Card
        emoji="📚"
        titulo="Filosofia Grega"
        texto="Filósofos como Sócrates, Platão e Aristóteles transformaram a maneira como as pessoas pensavam sobre a natureza, a sociedade, o conhecimento e a existência humana."
      />

      {/* FRASE FINAL */}

      <View style={styles.quoteCard}>

        <Text style={styles.quote}>
          "Os mitos são histórias que atravessam
          os séculos e mantêm vivos os mistérios
          dos antigos deuses."
        </Text>

        <View style={styles.quoteLine} />

        <Text style={styles.quoteAuthor}>
          GRÉCIA ANTIGA
        </Text>

      </View>

      {/* RODAPÉ */}

      <Text style={styles.footer}>
        OLIMPO • HISTÓRIA • DEUSES • HERÓIS
      </Text>

    </ScrollView>
  );
}

// ESTILIZAÇÃO

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#101A30',
  },

  content: {
    paddingHorizontal: 22,
    paddingTop: 60,
    paddingBottom: 45,
  },

  decor1: {
    position: 'absolute',
    top: 45,
    right: 30,
    color: '#D8B66A',
    fontSize: 30,
  },

  decor2: {
    position: 'absolute',
    top: 180,
    right: 25,
    color: '#FFFFFF',
    fontSize: 23,
  },

  smallTitle: {
    color: '#D8B66A',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 4,
    marginBottom: 8,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 38,
    fontWeight: '900',
  },

  titleGold: {
    color: '#D8B66A',
    fontSize: 33,
    fontWeight: '900',
    marginTop: 2,
  },

  subtitle: {
    color: '#D5DCE8',
    fontSize: 14,
    lineHeight: 23,
    marginTop: 15,
    marginBottom: 25,
  },

  banner: {
    width: '100%',
    height: 220,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: '#D8B66A',
    backgroundColor: '#1B2D4A',
    justifyContent: 'center',
    alignItems: 'center',
  },

  bannerEmoji: {
    fontSize: 65,
  },

  bannerCaption: {
    color: '#D8B66A',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 3,
    textAlign: 'center',
    marginTop: 13,
    marginBottom: 25,
  },

  card: {
    width: '100%',
    backgroundColor: '#1B2D4A',
    borderRadius: 20,
    marginBottom: 18,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#526582',
    elevation: 5,
  },

  cardImage: {
    width: '100%',
    height: 185,
    backgroundColor: '#253B5C',
    justifyContent: 'center',
    alignItems: 'center',
  },

  emoji: {
    fontSize: 75,
  },

  cardContent: {
    padding: 18,
  },

  cardTitle: {
    color: '#D8B66A',
    fontSize: 20,
    fontWeight: '900',
    marginBottom: 9,
  },

  cardText: {
    color: '#E5EAF2',
    fontSize: 13,
    lineHeight: 21,
  },

  specialCard: {
    width: '100%',
    backgroundColor: '#1B2D4A',
    borderRadius: 22,
    marginBottom: 18,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#D8B66A',
    alignItems: 'center',
    paddingBottom: 22,
  },

  specialImage: {
    width: '100%',
    height: 210,
    backgroundColor: '#253B5C',
    justifyContent: 'center',
    alignItems: 'center',
  },

  specialEmoji: {
    fontSize: 85,
  },

  specialTitle: {
    color: '#D8B66A',
    fontSize: 23,
    fontWeight: '900',
    marginTop: 20,
  },

  specialText: {
    color: '#E5EAF2',
    fontSize: 13,
    lineHeight: 22,
    textAlign: 'center',
    paddingHorizontal: 20,
    marginTop: 10,
  },

  lineGold: {
    width: 55,
    height: 2,
    backgroundColor: '#D8B66A',
    marginVertical: 15,
  },

  specialSmall: {
    color: '#D8B66A',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 2,
  },

  quoteCard: {
    backgroundColor: '#1B2D4A',
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#526582',
    marginTop: 5,
  },

  quote: {
    color: '#FFFFFF',
    fontSize: 18,
    fontStyle: 'italic',
    textAlign: 'center',
    lineHeight: 28,
  },

  quoteLine: {
    width: 50,
    height: 2,
    backgroundColor: '#D8B66A',
    marginVertical: 15,
  },

  quoteAuthor: {
    color: '#D8B66A',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 2,
  },

  footer: {
    color: '#D8B66A',
    fontSize: 10,
    marginTop: 28,
    letterSpacing: 1.5,
    textAlign: 'center',
  },

});

import { StyleSheet, View, Text } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>

      {/* ELEMENTOS DECORATIVOS */}

      <Text style={styles.decor1}>✦</Text>
      <Text style={styles.decor2}>🏛️</Text>
      <Text style={styles.decor3}>✧</Text>

      {/* CONTEÚDO */}

      <Text style={styles.smallTitle}>
        MITOLOGIA
      </Text>

      <Text style={styles.title}>
        Deuses do
      </Text>

      <Text style={styles.titleGold}>
        Olimpo
      </Text>

      <View style={styles.line} />

      <Text style={styles.subtitle}>
        Bem-vindo ao monte sagrado.
      </Text>

      <Text style={styles.description}>
        Explore o Olimpo, conheça as divindades
        e descubra os mistérios dos antigos deuses gregos.
      </Text>

      {/* INDICADOR */}

      <View style={styles.status}>
        <View style={styles.statusDot} />

        <Text style={styles.statusText}>
          CONEXÃO COM O OLIMPO ESTABELECIDA
        </Text>
      </View>

      {/* RODAPÉ */}

      <Text style={styles.footer}>
        ⚡ OLIMPO • MITOS • LENDA ⚡
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({

  /* FUNDO */

  container: {
    flex: 1,

    backgroundColor: '#080D19',

    alignItems: 'center',

    justifyContent: 'center',

    paddingHorizontal: 30,

    position: 'relative',
  },

  /* DECORAÇÕES */

  decor1: {
    position: 'absolute',

    top: 90,

    left: 30,

    color: '#D4AF37',

    fontSize: 25,

    textShadowColor: '#D4AF37',

    textShadowRadius: 8,
  },

  decor2: {
    position: 'absolute',

    top: 75,

    right: 30,

    fontSize: 28,

    textShadowColor: '#D4AF37',

    textShadowRadius: 8,
  },

  decor3: {
    position: 'absolute',

    bottom: 120,

    right: 35,

    color: '#D4AF37',

    fontSize: 23,

    opacity: 0.6,
  },

  /* TÍTULO */

  smallTitle: {
    color: '#D4AF37',

    fontSize: 11,

    fontWeight: '900',

    letterSpacing: 4,

    marginBottom: 8,

    textShadowColor: '#665426',

    textShadowRadius: 6,
  },

  title: {
    color: '#FFFFFF',

    fontSize: 48,

    fontWeight: '900',

    lineHeight: 50,

    textAlign: 'center',

    textShadowColor: '#665426',

    textShadowOffset: {
      width: 2,
      height: 2,
    },

    textShadowRadius: 8,
  },

  titleGold: {
    color: '#D4AF37',

    fontSize: 52,

    fontWeight: '900',

    lineHeight: 55,

    textAlign: 'center',

    textShadowColor: '#D4AF37',

    textShadowOffset: {
      width: 0,
      height: 0,
    },

    textShadowRadius: 12,
  },

  /* LINHA */

  line: {
    width: 55,

    height: 2,

    backgroundColor: '#D4AF37',

    marginVertical: 20,

    shadowColor: '#D4AF37',

    shadowOpacity: 0.8,

    shadowRadius: 8,
  },

  /* TEXTOS */

  subtitle: {
    color: '#FFFFFF',

    fontSize: 19,

    fontWeight: '700',

    textAlign: 'center',

    marginBottom: 10,
  },

  description: {
    color: '#C5CEDD',

    fontSize: 14,

    lineHeight: 21,

    textAlign: 'center',

    maxWidth: 310,
  },

  /* STATUS */

  status: {
    flexDirection: 'row',

    alignItems: 'center',

    marginTop: 30,

    paddingHorizontal: 16,

    paddingVertical: 10,

    borderRadius: 20,

    backgroundColor: '#111A2B',

    borderWidth: 1,

    borderColor: '#665426',
  },

  statusDot: {
    width: 8,

    height: 8,

    borderRadius: 4,

    backgroundColor: '#D4AF37',

    marginRight: 8,

    shadowColor: '#D4AF37',

    shadowOpacity: 1,

    shadowRadius: 5,
  },

  statusText: {
    color: '#B9C1D0',

    fontSize: 9,

    fontWeight: '900',

    letterSpacing: 1,
  },

  /* RODAPÉ */

  footer: {
    position: 'absolute',

    bottom: 45,

    color: '#B29B5C',

    fontSize: 10,

    fontWeight: '900',

    letterSpacing: 2,
  },

});
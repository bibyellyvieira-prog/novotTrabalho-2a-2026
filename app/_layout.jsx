
import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import '@/global.css';
import { Tabs } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function App() {
  return (
    <GluestackUIProvider mode="dark">

      <Tabs
        initialRouteName="pagina1"
        screenOptions={{
          headerShown: false,

          // CORES DOS ÍCONES
          tabBarActiveTintColor: '#75C9E8',
          tabBarInactiveTintColor: '#71869B',

          // ESTILO DA BARRA
          tabBarStyle: {
            backgroundColor: '#091525',
            borderTopColor: '#203D59',
            borderTopWidth: 1,
            height: 70,
            paddingBottom: 9,
            paddingTop: 8,

            elevation: 10,
            shadowColor: '#000',
            shadowOffset: {
              width: 0,
              height: -3,
            },
            shadowOpacity: 0.3,
            shadowRadius: 8,
          },

          // ESTILO DOS NOMES
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '800',
            letterSpacing: 0.5,
            marginTop: 3,
          },

          // ANIMAÇÃO E POSICIONAMENTO
          tabBarItemStyle: {
            paddingVertical: 2,
          },
        }}
      >

        {/* PÁGINA 1 - INÍCIO */}

        <Tabs.Screen
          name="pagina1"
          options={{
            title: 'Início',
            tabBarIcon: ({ color, size, focused }) => (
              <Ionicons
                name={focused ? 'home' : 'home-outline'}
                size={focused ? 25 : 23}
                color={color}
              />
            ),
          }}
        />

        {/* PÁGINA 2 - SOBRE */}

        <Tabs.Screen
          name="pagina2"
          options={{
            title: 'Sobre',
            tabBarIcon: ({ color, size, focused }) => (
              <Ionicons
                name={focused ? 'book' : 'book-outline'}
                size={focused ? 25 : 23}
                color={color}
              />
            ),
          }}
        />

        {/* PÁGINA 3 - DEUSES */}

        <Tabs.Screen
          name="pagina3"
          options={{
            title: 'Deuses',
            tabBarIcon: ({ color, size, focused }) => (
              <Ionicons
                name={focused ? 'sunny' : 'sunny-outline'}
                size={focused ? 25 : 23}
                color={color}
              />
            ),
          }}
        />

        {/* PÁGINA 4 - EGITO */}

        <Tabs.Screen
          name="pagina4"
          options={{
            title: 'Egito',
            tabBarIcon: ({ color, size, focused }) => (
              <Ionicons
                name={focused ? 'library' : 'library-outline'}
                size={focused ? 25 : 23}
                color={color}
              />
            ),
          }}
        />

        {/* ESCONDE O INDEX */}

        <Tabs.Screen
          name="index"
          options={{
            href: null,
          }}
        />

      </Tabs>

    </GluestackUIProvider>
  );
}

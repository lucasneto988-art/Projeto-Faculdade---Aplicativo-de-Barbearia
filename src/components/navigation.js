import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import LoginScreen from '../../screens/login/LoginScreen';

import SignUp from '../../screens/login/SignUpScreen';
import { useEffect } from 'react';
import { useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../../firebaseConfig';
import ProfileScreen from '../../screens/cliente/ProfileScreen';
import PasswordReset from '../../screens/login/PasswordReset';
import Calendars from '../../screens/cliente/CalendarScreen';
import HomeScreen from '../../screens/cliente/HomeScreen';
import Hours from '../../screens/cliente/HoursScreen';
import Marcado from '../../screens/admin/MarcadoScreen';
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../firebaseConfig";
import { Ionicons } from '@expo/vector-icons';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

export default function Navigation() {
  const [usuario, setUsuario] = useState(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {const unsubscribed = onAuthStateChanged(auth, async (user) => {
    if (user) {
      const docRef = doc(db, "Usuarios", user.uid)
      const snap = await getDoc(docRef)

      if (snap.exists()) {
        const dados = snap.data()
        setIsAdmin(dados.admin === true)
      }

      setUsuario(user)
    } else {
      setUsuario(null)
      setIsAdmin(false)
    }

    setCarregando(false)
  })

  return () => unsubscribed()
}, [])

  function Login(){
    return(
      <Stack.Navigator>
        <Stack.Screen 
        name='Login' 
        component={LoginScreen}
        options={{
          headerShown: false
          }
          }></Stack.Screen>
        
        <Stack.Screen 
        name='Sign' 
        component={SignUp}
        options={{
          headerTitle: "Criar conta"
        }
        }></Stack.Screen>

        <Stack.Screen
        name='PasswordReset'
        component={PasswordReset}
        options={{title: "Redefinir senha"}}>
        </Stack.Screen>
      </Stack.Navigator>
    )
  }

  function Home(){
    return(
        <Tab.Navigator>
            <Tab.Screen name='Home' component={HomeScreen} options={{title: "Agendar", tabBarIcon: ({ color, size }) => (
          <Ionicons name="calendar-outline" size={size} color={color} />
        ),
  }} ></Tab.Screen>
            <Tab.Screen name="Profile" component={ProfileScreen} options={{title: "Perfil", tabBarIcon: ({ color, size }) => (
        <Ionicons name="person-circle-outline" size={size} color={color} />
      ),}}></Tab.Screen>
        </Tab.Navigator>
    )
  }

  function Admin(){
    return(
        <Tab.Navigator>
            <Tab.Screen name="Marcados" component={Marcado} options={{title: "Marcado", tabBarIcon: ({ color, size }) => (
          <Ionicons name="calendar-outline" size={size} color={color} />
        )}}/>
            <Tab.Screen name="Profile" component={ProfileScreen} options={{title: "Perfil", tabBarIcon: ({ color, size }) => (
        <Ionicons name="person-circle-outline" size={size} color={color} />
      ),}}></Tab.Screen>
        </Tab.Navigator>
    )  
  }

  if (carregando) return null

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName={usuario ? (isAdmin ? "Admin" : "Home") : "Login"}>
        <Stack.Screen 
        name='Login' 
        component={Login}
        options={{headerShown: false}}>
          
        </Stack.Screen>
        
        <Stack.Screen 
        name='Home' 
        component={Home}
        options={{headerShown: false}}>
        </Stack.Screen>
        
        <Stack.Screen
        name='Calendar'
        component={Calendars}
        >
        </Stack.Screen>

        <Stack.Screen
        name="Hours"
        component={Hours}>

        </Stack.Screen>

        <Stack.Screen
        name="Admin"
        component={Admin}
        options={{headerShown: false}}>
        </Stack.Screen>

      </Stack.Navigator>
    </NavigationContainer>
  );
}
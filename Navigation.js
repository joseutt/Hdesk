import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack'; // Import Stack Navigator
import Ionicons from 'react-native-vector-icons/Ionicons';

import { Image } from 'react-native';
import TicketImage from './IMG/Ticket.png';
import InProgress from './IMG/InProgress.png';
import Account from './IMG/Account.png';
import Dashboard from './IMG/IMGAdmin/Dashboard.png';
import Technicians from './IMG/IMGAdmin/Technicians.png';
import Notes from './IMG/IMGAdmin/Notes.png';

import LoginScreen from './screens/LoginScreen.js';
import AccountScreen from './screens/AccountScreen.js';

import TicketsScreen from './screens/TicketsScreen.js';
import InProcessScreen from './screens/InProcessScreen.js';
import AsignationTiket from './screens/AsignationTiket.js';

import DashboardScreen from './screens/DashboardScreen.js';
import TechniciansScreen from './screens/TechniciansScreen.js';
import TechnicianDetails from './screens/TechnicianDetailsScreen.js';
import Notas from './screens/Notas.js';

import TiketStep2 from './screens/TiketStep2.js'; //este es donde se llenan mas datos y la ISO

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator(); // Create the Stack Navigator

function AdminTabs() {
    return (
        <Tab.Navigator
            initialRouteName="Dashboard"
            screenOptions={({ route }) => ({
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName;
                    if (route.name === 'Dashboard') {
                        return (
                           <Image
                             source={Dashboard}
                             style={{ width: size, height: size }}
                           />
                        );
                    } else if (route.name === 'Technicians') {
                        return (
                           <Image
                             source={Technicians}
                             style={{ width: size, height: size }}
                           />
                        );
                    }else if (route.name === 'Notas') {
                        return (
                           <Image
                             source={Notes}
                             style={{ width: size, height: size }}
                           />
                        );
                    }
                    else if (route.name === 'Cuenta') {
                        return (
                           <Image
                             source={Account}
                             style={{ width: size, height: size }}
                           />
                        );
                    }
                    return <Ionicons name={iconName} size={size} color={color} />;
                },
                tabBarActiveTintColor: '#000000',
                tabBarInactiveTintColor: '#000000',
                tabBarStyle: { backgroundColor: '#fdfcfc' },
            })}
        >
            <Tab.Screen 
                name="Dashboard" 
                component={DashboardScreen} 
                options={{ tabBarLabel: 'Dashboard',headerShown: false }}
            />
            <Tab.Screen 
                name="Technicians" 
                component={TechniciansScreen} 
                options={{ tabBarLabel: 'Técnicos',headerShown: false }}
            />
            <Tab.Screen 
                name="Notas"
                component={Notas} 
                options={{ tabBarLabel: 'Notas',headerShown: false }}
            />
            <Tab.Screen 
                name="Cuenta" 
                component={AccountScreen} 
                options={{ tabBarLabel: 'Cuenta',headerShown: false }}
            />
        </Tab.Navigator>
    );
}

function TechnicianTabs() {
    return (
        <Tab.Navigator
            initialRouteName="Tickets"
            screenOptions={({ route }) => ({
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName;
                    if (route.name === 'Tickets') {
                         return (
                               <Image
                                 source={TicketImage}
                                 style={{ width: size, height: size }}
                               />
                         );
                    } else if (route.name === 'EnProceso') {
                        return (
                           <Image
                             source={InProgress}
                             style={{ width: size, height: size }}
                           />
                         );
                    } else if (route.name === 'Cuenta') {
                        return (
                           <Image
                             source={Account}
                             style={{ width: size, height: size }}
                           />
                        );
                    }
                    return <Ionicons name={iconName} size={size} color={color} />;
                },
                tabBarActiveTintColor: '#000000',
                tabBarInactiveTintColor: '#000000',
                tabBarStyle: { backgroundColor: '#fdfcfc' },
            })}
        >
            <Tab.Screen 
                name="Tickets" 
                component={TicketsScreen} 
                options={{ tabBarLabel: 'Tickets' , headerShown: false }} 
            />
            <Tab.Screen 
                name="EnProceso" 
                component={InProcessScreen} 
                options={{ tabBarLabel: 'En Proceso' ,headerShown: false }} 
            />
            <Tab.Screen 
                name="Cuenta" 
                component={AccountScreen} 
                options={{ tabBarLabel: 'Cuenta' , headerShown: false }} 
            />
        </Tab.Navigator>
    );
}


// Main Navigation with Stack
export default function Navigation() {
    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                <Stack.Screen name="Login" component={LoginScreen} />

                <Stack.Screen name="MainTec" component={TechnicianTabs} />
                <Stack.Screen name="MainAdmin" component={AdminTabs} />


                <Stack.Screen name="TiketStep2" component={TiketStep2}/>
                <Stack.Screen name="AsigTicket" component={AsignationTiket}/>
                <Stack.Screen name="TechnicianDetails" component={TechnicianDetails}/>
                <Stack.Screen name="InProcessScreen" component={InProcessScreen}/>
            </Stack.Navigator>
        </NavigationContainer>
    );
}
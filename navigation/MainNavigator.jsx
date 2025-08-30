import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";

import HomeScrenn from "../screnns/HomeScrenn";
import JuegosScreen from "../screnns/JuegosScreen";
import ContactosScreen from "../screnns/ContactosScreen";

/// STACK
const Stack = createStackNavigator();
function MyStack() {
    return (
        <Stack.Navigator screenOptions={{headerShown: false}}>
            {/* Screens */}
            <Stack.Screen name="Home" component={HomeScrenn} 
            options={{ headerShown: false }}
            />
            <Stack.Screen name="Tab" component={MyTabs} />
             { /* Navegador de Tabs */ }
        </Stack.Navigator>
    );
}

/// Bottom Tabs
const Tab = createBottomTabNavigator();
function MyTabs() {
    return (
        <Tab.Navigator>
            <Tab.Screen name="Juegos" component={JuegosScreen} />
            <Tab.Screen name="Contactos" component={ContactosScreen} />
        </Tab.Navigator>
    );
}

export default function Navegador() {
    return (
        <NavigationContainer>
            <MyStack />
        </NavigationContainer>
    )
}
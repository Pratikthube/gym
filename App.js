import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import LoginScreen from './screens/login/LoginScreen';
import OTPScreen from './screens/login/OTPScreen';
import HomeScreen from './screens/home/HomeScreen';
import ProfileDetails from './screens/profileDetails/ProfileDetails';
import AppLogo from './components/ui/svg/AppLogo';

const Stack = createNativeStackNavigator();

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (!isLoggedIn) {
    return <SafeAreaProvider>
        <NavigationContainer style={styles.container}>
          <Stack.Navigator>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Verify" >
              {props => <OTPScreen {...props} setIsLoggedIn={setIsLoggedIn} />}
            </Stack.Screen>
          </Stack.Navigator>
        </NavigationContainer>
    </SafeAreaProvider>;
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer style={styles.container}>
        <Stack.Navigator screenOptions={{
            headerTitleAlign: 'center', // Centers the title
            headerRight: () => (
              <View style={styles.logo}>
              <AppLogo width={50} height={50}/>
              </View>
            ),
            headerTitleStyle: styles.headerTitle, // Apply custom style for the title
          }}>
          <Stack.Screen name="ProfileDetails" title="Profile Details" component={ProfileDetails} />
          <Stack.Screen name="Home" component={HomeScreen} />
          {/* <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Details" component={DetailsScreen} /> */}
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'pink',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#efb4f7ff',
  },
  logo:{
    marginRight:16
  },
  headerTitle:{

  }
});

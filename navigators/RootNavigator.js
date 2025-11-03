import React, { useEffect, useState } from 'react';
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AsyncStorage from '@react-native-async-storage/async-storage';
import Onborading from "../screens/Onboarding";
import Profile from "../screens/Profile";

const Stack = createNativeStackNavigator();

const RootNavigator = () => {
  const [isOnboarded, setIsOnboarded] = useState(true); // null → still loading
  
  useEffect(() => {
    const checkOnboardingStatus = async () => {
      const completed = await AsyncStorage.getItem('onboardingComplete');
      console.log("two",isOnboarded);
      //setIsOnboarded(!!completed);
      console.log("thre",isOnboarded);
    };
    console.log("one",isOnboarded);
    checkOnboardingStatus();
  }, []);

  return (
    <Stack.Navigator>
      {isOnboarded ? (
      <Stack.Screen name="Onborading" component={Onborading} />
      ) : (
      <Stack.Screen name="Profile" component={Profile} />
      )}
    </Stack.Navigator>
  );
};

export default RootNavigator;
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ProgramScreen from "@/screens/ProgramScreen";
import { HeaderTitle } from "@/components/HeaderTitle";
import { useScreenOptions } from "@/hooks/useScreenOptions";

export type ProgramStackParamList = {
  Program: undefined;
};

const Stack = createNativeStackNavigator<ProgramStackParamList>();

export default function ProgramStackNavigator() {
  const screenOptions = useScreenOptions();

  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen
        name="Program"
        component={ProgramScreen}
        options={{
          headerTitle: () => <HeaderTitle title="Rippler" />,
        }}
      />
    </Stack.Navigator>
  );
}

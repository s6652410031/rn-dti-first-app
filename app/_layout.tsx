import { Stack } from "expo-router";

export default function rootlayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{ 
            title: "INDEX", 
            headerTitleAlign: "center", 
            headerTitleStyle: { 
                color: "#ffffffff" 
            },
            headerStyle: { 
                backgroundColor: "#046ffaff" 
            } 
        }}
      />
      <Stack.Screen name="about" options={{ title: "ABOUT" }} />
      <Stack.Screen name="contact" options={{ title: "CONTACT" }} />
    </Stack>
  );
}

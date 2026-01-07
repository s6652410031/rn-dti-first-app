import { StyleSheet, Text, View } from "react-native";

export default function about() {
  return (
    <View>
      <Text style={styles.xx}>about</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  xx: {
    color: " #F400c4",
    fontWeight: "bold",
    textAlign: "center",
    fontSize: 30,
    marginTop: 50,
  },
});

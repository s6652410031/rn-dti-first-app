import { StyleSheet, Text, View } from "react-native";

export default function index() {
  return (
    <View>
      <Text style={styles.xx}>welcome to SAU</Text>
      <Text style={styles.yy}>Hello</Text>
      <link href={"/about"} style={styles.zz1}>Go to About</link>
      <link href={"/contact"} style={styles.zz2}>Go to Contact</link>
    </View>
  );
}

const styles = StyleSheet.create({
  xx: {
    color: " #FF0000",
    fontWeight: "bold",
    textAlign: "center",
    fontSize: 30,
    marginTop: 50,
  },

  yy: {
    marginTop: 30,
    color: " #00FF00",
    fontWeight: "bold",
    textAlign: "center",
    fontSize: 15,
  },

  zz1: {
    backgroundColor: "#ff2a00ff",
    padding: 5,
    margin: 10,
    borderRadius: 5,
    textAlign: "center",

  },
    zz2: {
    backgroundColor: "#ff2a00ff",
    padding: 5,
    margin: 10,
    borderRadius: 5,
    textAlign: "center",
  },
  
});

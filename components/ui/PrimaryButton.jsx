import { Pressable, StyleSheet, View, Text } from "react-native";

function PrimaryButton({ title, ...props }) {

  return <View style={styles.container} >
    <Pressable style={styles.button} {...props} >
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  </View>
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#2d138cff",
    borderRadius: 8,
    margin: 8,
    padding: 8,
    alignItems: "center",
    color : "white"
  },
  text: {
    color : "white",
    fontSize: 18,
  },
  button: {
  
  }
});

export default PrimaryButton;


import { Pressable, StyleSheet, View, Text } from "react-native";

function PrimaryButton({ title,isLoading, style, ...props }) {

  return <View style={[styles.container, style]} >
    <Pressable
      disabled={isLoading}
      style={({pressed}) => [
        styles.button,
        pressed ? styles.pressed : {},
        isLoading ? styles.disabled : {}
      ]}
      android_ripple={{ color: "hsla(252, 91%, 9%, 1.00)" }}
      {...props}
    >
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  </View>
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "hsla(253, 75%, 24%, 1.00)",
    borderRadius: 8,
    margin: 8,
    overflow: 'hidden', // This ensures the ripple effect stays within bounds
  },
  button: {
    padding: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },
  pressed: {
    backgroundColor: "hsla(252, 91%, 9%, 1.00)",
    opacity: 0.8,
  },
  disabled: {
    backgroundColor: "hsla(251, 56%, 39%, 1.00)",
    opacity: 0.6,
  }
});

export default PrimaryButton;


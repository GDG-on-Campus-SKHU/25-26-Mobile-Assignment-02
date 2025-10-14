import React from "react";
import { Text, StyleSheet, Pressable } from "react-native";
import PropTypes from "prop-types";

const ButtonTypes = {
  NUMBER: "NUMBER",
  OPERATOR: "OPERATOR",
};

const Colors = {
  NUMBER: ["#71717a", "#3f3f46"],
  OPERATOR: ["#f59e0b", "#b45309"],
};

const Button = ({ title, onPress, buttonStyle, buttonType = ButtonTypes.NUMBER }) => {
  const [normalBg, pressedBg] = Colors[buttonType] || Colors.NUMBER;

  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: pressed ? pressedBg : normalBg,
          borderWidth: 1,
          borderColor: "#000",
        },
        buttonStyle,
      ]}
      onPress={onPress}
    >
      <Text style={styles.title}>{title}</Text>
    </Pressable>
  );
};

Button.propTypes = {
  title: PropTypes.string.isRequired,
  onPress: PropTypes.func.isRequired,
  buttonStyle: PropTypes.oneOfType([PropTypes.object, PropTypes.array]),
  buttonType: PropTypes.oneOf(Object.values(ButtonTypes)),
};

const styles = StyleSheet.create({
  button: {
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    color: "#fff",
    fontSize: 50,
  },
});

export { ButtonTypes };
export default Button;

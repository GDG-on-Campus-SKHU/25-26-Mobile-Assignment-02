
import React, { useState } from "react";
import { StyleSheet, View, Text, useWindowDimensions } from "react-native";
import { StatusBar } from "expo-status-bar";
import Button, { ButtonTypes } from "./Components/Button";

function App() {
  const [input, setInput] = useState("");
  const [acc, setAcc] = useState(0);
  const [op, setOp] = useState(null);
  const [justEqual, setJustEqual] = useState(false);

  const { width } = useWindowDimensions();
  const ButtonWidth = width / 4;

  const display = input !== "" ? input : String(acc);

  const onDigit = (d) => {
    if (justEqual && op === null) {
      setAcc(0);
      setInput(d);
      setJustEqual(false);
      return;
    }
    if (input === "0") setInput(d);
    else setInput(input + d);
  };

  const apply = (a, b, oper) => {
    if (oper === "+") return a + b;
    if (oper === "-") return a - b;
    return b;
  };

  const onOperator = (nextOp) => {
    setJustEqual(false);
    if (input === "") {
      setOp(nextOp);
      return;
    }
    const n = Number(input);
    if (op === null) setAcc(n);
    else setAcc(apply(acc, n, op));
    setInput("");
    setOp(nextOp);
  };

  const onEqual = () => {
    if (op === null || input === "") return;
    const n = Number(input);
    const result = apply(acc, n, op);
    setAcc(result);
    setInput("");
    setOp(null);
    setJustEqual(true);
  };

  const onClear = () => {
    setInput("");
    setAcc(0);
    setOp(null);
    setJustEqual(false);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* 결과 영역 */}
      <View style={styles.resultContainer}>
        <Text style={styles.text}>{display}</Text>
      </View>

      {/* 버튼 영역 */}
      <View style={styles.buttonContainer}>
        {/* 왼쪽 숫자 패드 */}
        <View style={styles.leftPad}>
          <View style={styles.row}>
            <Button title="7" onPress={() => onDigit("7")} buttonStyle={{ width: ButtonWidth, height: ButtonWidth }} />
            <Button title="8" onPress={() => onDigit("8")} buttonStyle={{ width: ButtonWidth, height: ButtonWidth }} />
            <Button title="9" onPress={() => onDigit("9")} buttonStyle={{ width: ButtonWidth, height: ButtonWidth }} />
          </View>
          <View style={styles.row}>
            <Button title="4" onPress={() => onDigit("4")} buttonStyle={{ width: ButtonWidth, height: ButtonWidth }} />
            <Button title="5" onPress={() => onDigit("5")} buttonStyle={{ width: ButtonWidth, height: ButtonWidth }} />
            <Button title="6" onPress={() => onDigit("6")} buttonStyle={{ width: ButtonWidth, height: ButtonWidth }} />
          </View>
          <View style={styles.row}>
            <Button title="1" onPress={() => onDigit("1")} buttonStyle={{ width: ButtonWidth, height: ButtonWidth }} />
            <Button title="2" onPress={() => onDigit("2")} buttonStyle={{ width: ButtonWidth, height: ButtonWidth }} />
            <Button title="3" onPress={() => onDigit("3")} buttonStyle={{ width: ButtonWidth, height: ButtonWidth }} />
          </View>
          <View style={styles.row}>
            <Button title="0" onPress={() => onDigit("0")} buttonStyle={{ width: ButtonWidth * 2, height: ButtonWidth }} />
            <Button title="=" onPress={onEqual} buttonType={ButtonTypes.OPERATOR} buttonStyle={{ width: ButtonWidth, height: ButtonWidth }} />
          </View>
        </View>

        {/* 오른쪽 연산자 패드 */}
        <View style={styles.rightPad}>
          <Button title="C" onPress={onClear} buttonType={ButtonTypes.OPERATOR} buttonStyle={{ width: ButtonWidth, height: ButtonWidth }} />
          <Button title="-" onPress={() => onOperator("-")} buttonType={ButtonTypes.OPERATOR} buttonStyle={{ width: ButtonWidth, height: ButtonWidth }} />
          <Button title="+" onPress={() => onOperator("+")} buttonType={ButtonTypes.OPERATOR} buttonStyle={{ width: ButtonWidth, height: ButtonWidth * 2 }} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  text: { fontSize: 60, fontWeight: "700", color: "#ffffff", paddingBottom: 20, paddingRight: 20 },
  resultContainer: { flex: 1, justifyContent: "flex-end", alignItems: "flex-end" },
  buttonContainer: { flex: 1, flexDirection: "row" },
  leftPad: { flex: 1 },
  rightPad: { width: "25%", alignItems: "center", justifyContent: "flex-start" },
  row: { flexDirection: "row" },
});

export default App;

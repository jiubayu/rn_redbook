import React, { Dispatch, SetStateAction, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import QuickLogin from "./components/QuickLogin";
import InputLogin from "./components/InputLogin";

export type LoginType = 'quick' | 'input';
export type LoginProps = {
  check: boolean;
  setCheck: (check: boolean) => void;
  setLoginType: Dispatch<SetStateAction<LoginType>>;
};

function Login() {
  const [loginType, setLoginType] = useState<LoginType>('quick');
  const [check, setCheck] = useState<boolean>(false);
  return (
    <View style={styles.root}>
      {loginType === 'quick' ? (
        <QuickLogin setLoginType={setLoginType} check={check} setCheck={setCheck} />
      ) : (
        <InputLogin setLoginType={setLoginType} check={check} setCheck={setCheck} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    width: '100%',
    height: '100%',
    backgroundColor: 'white',
    flexDirection: 'column',
    alignItems: 'center',
  },
});

export default Login;
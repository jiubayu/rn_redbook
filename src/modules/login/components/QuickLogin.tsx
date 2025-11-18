import React, {Dispatch, SetStateAction, useState} from 'react';
// TouchableOpacity: 本组件用于封装视图，使其可以正确响应触摸操作。当按下的时候，封装的视图的不透明度会降低,类似Button
import {
  Image,
  LayoutAnimation,
  Linking,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import icon_logo_main from '@/assets/icon_main_logo.png';
import icon_selected from '@/assets/icon_selected.png';
import icon_unselected from '@/assets/icon_unselected.png';
import icon_arrow from '@/assets/icon_arrow.png';
import icon_wx_small from '@/assets/icon_wx_small.png';
import { LoginProps, LoginType } from '..';

function QuickLogin(props: LoginProps) {
  const {setLoginType, check, setCheck} = props;
  return (
    <View style={styles.root}>
      <View style={styles.protocolLayout}>
        <TouchableOpacity
          onPress={() => {
            setCheck(!check);
          }}>
          <Image
            style={styles.radioButton}
            source={check ? icon_selected : icon_unselected}
          />
        </TouchableOpacity>
        <Text style={styles.labelTxt}>我已阅读并同意</Text>
        <TouchableOpacity
          onPress={() => {
            Linking.openURL('https://www.baidu.com');
          }}>
          <Text style={{fontSize: 12, color: '#1020ff'}}>
            《用户协议》和《隐私政策》
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.otherLoginButton}
        onPress={() => {
          LayoutAnimation.easeInEaseOut();
          setLoginType('input');
        }}>
        <Text style={styles.otherLoginTxt}>其它登陆方式</Text>
        <Image style={styles.icon_arrow} source={icon_arrow} />
      </TouchableOpacity>

      <TouchableOpacity style={styles.wxLoginButton} activeOpacity={0.7}>
        <Image style={styles.icon_wx} source={icon_wx_small} />
        <Text style={styles.wxLoginTxt}>微信登陆</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.oneKeyLoginButton} activeOpacity={0.7}>
        <Text style={styles.oneKeyLoginTxt}>一键登陆</Text>
      </TouchableOpacity>

      <Image style={styles.logoMain} source={icon_logo_main} />
    </View>
  );
}

export default QuickLogin;

const styles = StyleSheet.create({
  root: {
    width: '100%',
    height: '100%',
    flexDirection: 'column-reverse',
    alignItems: 'center',
    paddingHorizontal: 56,
  },
  protocolLayout: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 40,
    marginTop: 12,
  },
  radioButton: {
    width: 20,
    height: 20,
  },
  labelTxt: {
    fontSize: 12,
    color: '#999',
    marginLeft: 6,
  },
  otherLoginButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 10,
    marginBottom: 100,
  },
  otherLoginTxt: {
    fontSize: 16,
    color: '#303080',
  },
  icon_arrow: {
    width: 16,
    height: 16,
    resizeMode: 'contain',
    marginLeft: 6,
    transform: [{rotate: '180deg'}],
  },
  wxLoginButton: {
    width: '100%',
    height: 56,
    backgroundColor: '#05c160',
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  icon_wx: {
    width: 40,
    height: 40,
  },
  wxLoginTxt: {
    fontSize: 18,
    color: 'white',
    marginLeft: 6,
  },
  oneKeyLoginButton: {
    width: '100%',
    height: 56,
    backgroundColor: '#ff2442',
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: 20,
  },
  oneKeyLoginTxt: {
    fontSize: 18,
    color: 'white',
    marginLeft: 6,
  },
  logoMain: {
    width: 180,
    height: 95,
    resizeMode: 'contain',
    position: 'absolute',
    top: 170,
  },
});

import React, {Component, PropsWithChildren} from 'react';
// DeviceEventEmitter是 React Native 提供的一个模块，用于实现跨组件的事件监听和消息传递，类似于观察者模式。它允许在不同组件之间发送和接收事件
import {Animated, AppRegistry, DeviceEventEmitter, StyleSheet, View} from 'react-native';

let keyValue = 0;
const rrcRNLoadingKey = 'rrc-rn-loading-key';

type Props = PropsWithChildren<any>;

class TopView extends Component<Props> {
  state = {
    elements: [] as Array<any>,
    translateX: new Animated.Value(0) as Animated.Value,
    translateY: new Animated.Value(0) as Animated.Value,
    scaleX: new Animated.Value(1) as Animated.Value,
    scaleY: new Animated.Value(1) as Animated.Value,
    toastElements: [] as Array<any>,
  };
  static addAlert(element: any) {
    let key = ++keyValue;
    DeviceEventEmitter.emit('add-overlay-alert', {key, element});
    return key;
  }

  static addLoading(element: any) {
    let key = rrcRNLoadingKey;
    DeviceEventEmitter.emit('add-overlay-loading', {key, element});
    return key;
  }

  static addToast(element: any) {
    let key = ++keyValue;
    DeviceEventEmitter.emit('add-overlay-toast', {key, element});
    return key;
  }

  static removeAlert(key: number) {
    DeviceEventEmitter.emit('remove-overlay-alert', {key});
  }

  static removeLoading() {
    DeviceEventEmitter.emit('remove-overlay-loading');
  }

  static removeToast(key: number) {
    DeviceEventEmitter.emit('remove-overlay-toast', {key});
  }

  static removeAll() {
    DeviceEventEmitter.emit('remove-all-overlay');
  }

  static transform(
    transform: any,
    animated: boolean,
    animatesOnly: boolean = false,
  ) {
    DeviceEventEmitter.emit('transform-root-alert', {
      transform,
      animated,
      animatesOnly,
    });
  }

  static restore(animated: boolean, animatesOnly: boolean = false) {
    DeviceEventEmitter.emit('restore-root-alert', {animated, animatesOnly});
  }

  constructor(props: any) {
    super(props);

    this.state = {
      elements: [],
      translateX: new Animated.Value(0) as Animated.Value,
      translateY: new Animated.Value(0) as Animated.Value,
      scaleX: new Animated.Value(1) as Animated.Value,
      scaleY: new Animated.Value(1) as Animated.Value,
      toastElements: [],
    };
  }

  componentDidMount() {
    DeviceEventEmitter.addListener('add-overlay-alert', this.addAlertToTopView);
    DeviceEventEmitter.addListener(
      'remove-overlay-alert',
      this.removeAlertFromTopView,
    );
    DeviceEventEmitter.addListener('remove-all-overlay-alert', this.removeAll);
    DeviceEventEmitter.addListener('transform-root-alert', this.transform);
    DeviceEventEmitter.addListener('restore-root-alert', this.restore);
    DeviceEventEmitter.addListener(
      'add-overlay-loading',
      this.addLoadingToTopView,
    );
    DeviceEventEmitter.addListener(
      'remove-overlay-loading',
      this.removeLoadingFromTopView,
    );
    DeviceEventEmitter.addListener('add-overlay-toast', this.addToastToTopView);
    DeviceEventEmitter.addListener(
      'remove-overlay-toast',
      this.removeLToastFromTopView,
    );
  }

  componentWillUnmount() {
    DeviceEventEmitter.removeAllListeners('add-overlay-alert');
    DeviceEventEmitter.removeAllListeners('remove-overlay-alert');
    DeviceEventEmitter.removeAllListeners('remove-all-overlay-alert');
    DeviceEventEmitter.removeAllListeners('transform-root-alert');
    DeviceEventEmitter.removeAllListeners('restore-root-alert');

    DeviceEventEmitter.removeAllListeners('add-overlay-loading');
    DeviceEventEmitter.removeAllListeners('remove-overlay-loading');

    DeviceEventEmitter.removeAllListeners('add-overlay-toast');
    DeviceEventEmitter.removeAllListeners('remove-overlay-toast');
  }

  addAlertToTopView = (e: any) => {
    this.setState({elements: [...this.state.elements, e]});
  };

  addLoadingToTopView = (e: any) => {
    this.setState({elements: [...this.state.elements.filter((item: any) => item.key !== rrcRNLoadingKey), e]});
  };

  addToastToTopView = (e: any) => {
    this.setState({toastElements: [...this.state.toastElements, e]});
  };

  removeAlertFromTopView = (e: any) => {
    this.setState({
      elements: this.state.elements.filter((item: any) => item.key !== e.key),
    });
  };

  removeLoadingFromTopView = (e: any) => {
    this.setState({
      elements: this.state.elements.filter((item: any) => item.key !== rrcRNLoadingKey),
    });
  };

  removeLToastFromTopView = (e: any) => {
    this.setState({
      toastElements: this.state.toastElements.filter(
        (item: any) => item.key !== e.key,
      ),
    });
  };

  removeAll() {
    this.setState({elements: []});
  }

  transform = (e: any) => {
    const {translateX, translateY, scaleX, scaleY} = this.state;
    const {transform, animated, animatesOnly} = e;
    let tx = 0,
      ty = 0,
      sx = 1,
      sy = 1;
    transform.map((item: any) => {
      if (item && typeof item === 'object') {
        for (let name in item) {
          let value = item[name];
          switch (name) {
            case 'translateX':
              tx = value;
              break;
            case 'translateY':
              ty = value;
              break;
            case 'scaleX':
              sx = value;
              break;
            case 'scaleY':
              sy = value;
              break;
          }
        }
      }
    });

    if (animated) {
      // spring: 基于阻尼谐振动 damped harmonic oscillation的弹性模型生成一个动画值。它会在toValue值更新的同时跟踪当前的速度状态，以确保动画连贯。可以链式调用。
      const animates = [
        Animated.spring(translateX, {toValue: tx, useNativeDriver: true}),
        Animated.spring(translateY, {toValue: ty, useNativeDriver: true}),
        Animated.spring(scaleX, {toValue: sx, useNativeDriver: true}),
        Animated.spring(scaleY, {toValue: sy, useNativeDriver: true}),
      ];
      // parallel: 并行执行多个动画。每个动画都独立运行，互不干扰。可以链式调用。
      animatesOnly
        ? animatesOnly(animates)
        : Animated.parallel(animates).start();
    } else {
      if (animatesOnly) {
        // timing: 基于时间的动画。它会在指定的时间内，以线性的方式改变属性值。可以链式调用。
        const animates = [
          // @ts-ignore
          Animated.timing(translateX, {toValue: tx, duration: 1}),
          // @ts-ignore
          Animated.timing(translateY, {toValue: ty, duration: 1}),
          // @ts-ignore
          Animated.timing(scaleX, {toValue: sx, duration: 1}),
          // @ts-ignore
          Animated.timing(scaleY, {toValue: sy, duration: 1}),
        ];
        animatesOnly(animates);
      } else {
        translateX.setValue(tx);
        translateY.setValue(ty);
        scaleX.setValue(sx);
        scaleY.setValue(sy);
      }
    }
  };

  restore(e: any) {
    const {translateX, translateY, scaleX, scaleY} = this.state;
    const {animated, animatesOnly} = e;
    if (animated) {
      let animates = [
        // @ts-ignore
        Animated.spring(translateX, {toValue: 0, friction: 9}),
        // @ts-ignore
        Animated.spring(translateY, {toValue: 0, friction: 9}),
        // @ts-ignore
        Animated.spring(scaleX, {toValue: 1, friction: 9}),
        // @ts-ignore
        Animated.spring(scaleY, {toValue: 1, friction: 9}),
      ];
      animatesOnly
        ? animatesOnly(animates)
        : Animated.parallel(animates).start();
    } else {
      if (animatesOnly) {
        const animates = [
          // @ts-ignore
          Animated.timing(translateX, {toValue: 0, duration: 1}),
          // @ts-ignore
          Animated.timing(translateY, {toValue: 0, duration: 1}),
          // @ts-ignore
          Animated.timing(scaleX, {toValue: 1, duration: 1}),
          // @ts-ignore
          Animated.timing(scaleY, {toValue: 1, duration: 1}),
        ];
        animatesOnly(animates);
      } else {
        translateX.setValue(0);
        translateY.setValue(0);
        scaleX.setValue(1);
        scaleY.setValue(1);
      }
    }
  }

  render() {
    let {elements, toastElements, translateX, translateY, scaleX, scaleY} =
      this.state;
    let transform = [{ translateX }, { translateY }, { scaleX }, { scaleY }];

    // 如果存在loading， 只加载loading，loading结束后加载其他的element
    if (elements.some((item: any) => item.key === rrcRNLoadingKey)) {
      const loadingItem = elements.find((item: any) => item.key === rrcRNLoadingKey);
      return (
        <View style={{flex: 1}}>
          <Animated.View style={{flex: 1, transform: transform}}>
            {this.props.children}
          </Animated.View>
          <View style={styles.overlayContainer}>{loadingItem}</View>
        </View>
      );
    }

    return (
      <View style={{flex: 1}}>
        <Animated.View style={{flex: 1, transform}}>
          {this.props.children}
        </Animated.View>

        {elements.length || toastElements.length ? (
          <View style={styles.overlayContainer} pointerEvents={'box-none'}>
            {
              // 如果最后一项是alert，应该查找并清除前几项中的actionSheet（如果有的话）
              // 目前alert和actionSheet是相容的，应该改为互斥的，即最后出现的可以打断之前出现的
              elements.at(-1) && (
                <View
                  key={'TopView' + elements.at(-1).key}
                  style={styles.overlay}>
                  {elements.at(-1).element}
                </View>
              )
            }
            {toastElements.length && (
              <View
                key={'TopView_Toast' + toastElements.at(-1).key}
                style={styles.overlay}
                pointerEvents={'box-none'}>
                {toastElements.at(-1).element}
              </View>
            )}
          </View>
        ) : null}
      </View>
    );
  }
}

export default TopView;

const styles = StyleSheet.create({
  overlayContainer: {
    backgroundColor: 'rgba(0, 0, 0, 0)',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    position: 'absolute',
  },
});

//@ts-ignore
if (!AppRegistry.registerComponentOld) {
  //@ts-ignore
  AppRegistry.registerComponentOld = AppRegistry.registerComponent;
}

// 这段代码重写了 React Native 的 AppRegistry.registerComponent 方法，为整个应用提供了一个全局的容器组件。
// 方法重写：所有通过这个方法注册的组件都会被自动包装在 <TopView> 组件中
// 全局弹层管理：Alert、Toast、Loading 等全局弹层可以显示在任何页面之上
// 动画支持：整个应用支持平移、缩放等动画效果，可以通过 TopView.transform() 和 TopView.restore() 控制
// 事件系统：基于 DeviceEventEmitter 的全局事件通信
AppRegistry.registerComponent = function (appKey, componentProvider) {
  class RootElement extends Component {
    render() {
      let Component = componentProvider();
      return (
        <TopView>
          <Component {...this.props} />
        </TopView>
      );
    }
  }

  // @ts-ignore
  return AppRegistry.registerComponentOld(appKey, () => RootElement);
};

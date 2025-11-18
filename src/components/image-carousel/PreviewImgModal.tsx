import React from "react";
import { Animated, Dimensions, Image, Modal, Platform, StyleSheet, TouchableOpacity, View, ViewStyle } from "react-native";
import { DataType } from ".";
import { styles } from "./style";

import icon_close_modal from '@/assets/icon_close_modal.png';

const {width} = Dimensions.get('screen');
const Os = Platform.OS;

function PreviewImgModal({
    data = [],
    blurRadius,
    imageViewer,
    switchViewer,
    scrollX,
    selectedIndex,
    setSelectedIndex,
    previewImageStyle,
    previewImageContainerStyle,
}: {
    data: DataType[];
    blurRadius: number;
    imageViewer: boolean;
    switchViewer: () => void;
    scrollX: Animated.Value;
    selectedIndex: number;
    setSelectedIndex: (index: number) => void;
    previewImageStyle: ViewStyle;
    previewImageContainerStyle: ViewStyle;
}) {
    return (
        <Modal
            visible={imageViewer}
            onDismiss={switchViewer}
            onRequestClose={switchViewer}>
            <View style={StyleSheet.absoluteFillObject}>
                {data.map((val, ind) => {
                    const inputRange = [
                        (ind - 1) * width,
                        ind * width,
                        (ind + 1) * width,
                    ];
                    const opacity = scrollX.interpolate({
                        inputRange,
                        outputRange: [0, 1, 0],
                    });
                    return (
                        <Animated.Image
                            key={`image-${ind}`}
                            // @ts-ignore
                            source={localImg ? val.img : {uri: val.img}}
                            style={[StyleSheet.absoluteFillObject, {opacity}]}
                            blurRadius={blurRadius}
                        />
                    );
                })}
            </View>

            <Animated.FlatList
                data={data}
                keyExtractor={(_, index) => index.toString()}
                onScroll={Animated.event(
                    [{nativeEvent: {contentOffset: {x: scrollX}}}],
                    {useNativeDriver: true},
                )}
                horizontal
                pagingEnabled
                initialScrollIndex={selectedIndex}
                pinchGestureEnabled={true}
                onScrollToIndexFailed={info => {
                    const wait = new Promise(resolve => setTimeout(resolve, 500));
                    wait.then(() => {
                        // @ts-ignore
                        slider.current?.scrollToIndex({
                            index: info.index,
                            animated: true,
                        });
                    });
                }}
                showsHorizontalScrollIndicator={false}
                renderItem={({item, index}) => {
                    return (
                        <View
                            style={[
                                styles.previewImageContainerStyle,
                                previewImageContainerStyle,
                            ]}>
                            {/* @ts-ignore */}
                            <Image
                                // @ts-ignore
                                source={localImg ? item.img : {uri: item.img}}
                                style={[
                                    styles.previewImageStyle,
                                    previewImageStyle,
                                ]}
                            />
                            <TouchableOpacity
                                onPress={() => {
                                    setSelectedIndex(index);
                                    switchViewer();
                                }}
                                style={{
                                    position: 'absolute',
                                    top: Os == 'ios' ? 30 : 12,
                                    left: 12,
                                }}>
                                <Image
                                    style={{
                                        width: 24,
                                        height: 24,
                                        tintColor: 'white',
                                    }}
                                    source={icon_close_modal}
                                />
                            </TouchableOpacity>
                        </View>
                    );
                }}
            />
        </Modal>
    );
}

export default PreviewImgModal;
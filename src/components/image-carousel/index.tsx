import React, { useCallback, useRef, useState } from 'react';
import {
    Animated,
    Dimensions,
    Image,
    ImageSourcePropType,
    LayoutAnimation,
    Platform,
    TouchableOpacity,
    View,
    ViewToken,
} from 'react-native';
import {PropsTypes} from './PropsTypes';

import {Indicator} from './indicator';
import {styles} from './style';

import icon_close_modal from '@/assets/icon_close_modal.png';
import PreviewImgModal from './PreviewImgModal';
import { FlatList } from 'react-native-gesture-handler';

const {width} = Dimensions.get('screen');
const Os = Platform.OS;
export type DataType = { img: ImageSourcePropType };

export const ImageCarousel = ({
    data = [],
    previewImageContainerStyle = {},
    previewImageStyle = {},
    carouselImageStyle = {},
    carouselImageContainerStyle = {},
    timer = 2000,
    autoPlay = false,
    showIndicator = true,
    activeIndicatorStyle = {},
    inActiveIndicatorStyle = {},
    indicatorContainerStyle = {},
    onItemChanged = (itemData: any) => {},
    localImg = false,
    onClick = (item: DataType, index: number) => {},
    preview = true,
    children,
    blurRadius = 50,
}: PropsTypes) => {
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [imageViewer, setImageViewer] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);
    
    const scrollX = useRef(new Animated.Value(0)).current;
       const slider = useRef<FlatList|null>(null);
    const timerRef = useRef<any>(null);
    
    const imageW = width * 0.7;

    const viewVisibleChange = useCallback(({viewableItems}: {viewableItems: ViewToken<any>[]}) => {
        if (viewableItems.length > 0) {
            let index = viewableItems[0].index;
            onItemChanged(viewableItems[0].item);
            setSelectedIndex(index!);
        }
    }, []);

        const switchViewer = useCallback(() => {
            LayoutAnimation.easeInEaseOut();
            setImageViewer(!imageViewer);
        }, [imageViewer]);


    return (
        <View>
            <PreviewImgModal
                data={data}
                blurRadius={blurRadius}
                imageViewer={imageViewer}
                switchViewer={() => setImageViewer(!imageViewer)}
                scrollX={scrollX}
                selectedIndex={selectedIndex}
                setSelectedIndex={setSelectedIndex}
                previewImageStyle={previewImageStyle}
                previewImageContainerStyle={previewImageContainerStyle}
            />

            <Animated.FlatList
                ref={slider}
                data={data}
                keyExtractor={(_, index) => index.toString()}
                onScroll={Animated.event(
                    [{nativeEvent: {contentOffset: {x: scrollX}}}],
                    {useNativeDriver: true},
                )}
                horizontal
                pagingEnabled
                snapToInterval={width}
                decelerationRate="fast"
                pinchGestureEnabled={true}
                showsHorizontalScrollIndicator={false}
                onViewableItemsChanged={viewVisibleChange}
                initialScrollIndex={selectedIndex}
                onScrollToIndexFailed={info => {
                    const wait = new Promise(resolve =>
                        setTimeout(resolve, 500),
                    );
                    wait.then(() => {
                        slider.current?.scrollToIndex({
                            index: info.index,
                            animated: true,
                        });
                    });
                }}
                renderItem={({item, index}) => (
                    <View style={[carouselImageContainerStyle]}>
                            <TouchableOpacity
                                activeOpacity={0.9}
                                onPress={() => {
                                    if (!preview) {
                                        onClick(item, index);
                                    } else {
                                        setSelectedIndex(index);
                                        switchViewer();
                                    }
                                }}>
                                <Image
                                    // @ts-ignore
                                    source={
                                        localImg ? item.img : {uri: item.img}
                                    }
                                    style={[
                                        styles.carouselImageStyle,
                                        carouselImageStyle,
                                    ]}
                                />
                            </TouchableOpacity>
                            {children}
                    </View>
                )}
            />

            <View
                style={{
                    width: '100%',
                    position: 'absolute',
                    alignSelf: 'center',
                    backgroundColor: 'red',
                    bottom: 20,
                }}>
                {showIndicator && (
                    <Indicator
                        data={data}
                        currenIndex={selectedIndex}
                        indicatorContainerStyle={indicatorContainerStyle}
                        activeIndicatorStyle={activeIndicatorStyle}
                        inActiveIndicatorStyle={inActiveIndicatorStyle}
                    />
                )}
            </View>
        </View>
    );
};

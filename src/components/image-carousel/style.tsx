import {StyleSheet, Dimensions} from 'react-native';

const {width, height} = Dimensions.get('screen');
export const styles = StyleSheet.create({
    carouselImageStyle: {
        width: width,
        // 控制图片如何适应容器的尺寸 ，决定图片的缩放方式和显示效果
        // contain：图片会被等比例缩放，以适应容器的尺寸，可能会有部分区域被裁剪
        // cover：图片会被等比例缩放，以填充容器的尺寸，可能会有部分区域被截取
        // center｜repeat：图片不会被缩放，居中显示，重复显示
        resizeMode: 'contain',
        height: 300,
    },
    previewImageContainerStyle: {
        width,
        justifyContent: 'center',
        alignItems: 'center',
    },
    previewImageStyle: {
        width: width - 32,
        resizeMode: 'contain',
        height: height - 72,
    },
});

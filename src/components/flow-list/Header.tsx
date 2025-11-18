import React from 'react';
import {useMemo} from 'react';
import {Text, View} from 'react-native';

function FlowListHeader(props: any) {
    const {ListHeaderComponent, headerLayout} = props;
    // console.log("🚀 ~ FlowListHeader ~ ListHeaderComponent:", ListHeaderComponent)
    if (!ListHeaderComponent) {
        return null;
    }
    const Header = useMemo(
        () =>
            typeof ListHeaderComponent === 'function'
                ? ListHeaderComponent()
                : ListHeaderComponent,
        [ListHeaderComponent],
    );

    return (
        // onLayout: 在挂载和布局更改时调用。一旦计算出布局，就会立即触发此事件
        // 注意：onLayout 事件在组件挂载时也会触发，因此你需要在事件处理函数中添加条件判断，避免在组件挂载时重复执行。
        <View onLayout={headerLayout}>{Header}</View>
    );
}

export default FlowListHeader;

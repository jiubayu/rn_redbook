import React, {Component, useMemo} from 'react';
import { FlatList, Platform, LayoutChangeEvent, View, Text} from 'react-native';
import FlowListHeader from './Header';
import FlowListItem from './FlowListItem';

type ItemType = {
    height?: number | null;
    columnIndex: number;
    offsetTop: number;
    item: any;
    index: number;
    length?: number;
};

type DataType = {
    height?: number;
    rowOffsetTop?: number;
    rowData: any;
};


const Item = (item:any) => (
    <View>
        <Text>1111</Text>
    </View>
);

const DATA = [
  {
    id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
    title: 'First Item',
  },
  {
    id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
    title: 'Second Item',
  },
  {
    id: '58694a0f-3da1-471f-bd96-145571e29d72',
    title: 'Third Item',
  },
];

class FlowList extends Component<any, any> {
    _listRef: FlatList<DataType> | null = null;
    _width = 0;
    _headerHeight = 0;
    _innerHeight = 0;
    _dataSource: DataType[] = [];
    _itemHeights: (number | null)[] = [];
    _allRendered = false;
    _itemDidUpdates: number[] = [];
    _itemRefs: (FlowListItem | null)[] = [];
    _updateTimeout: NodeJS.Timeout | number | null = null;
    // 判断是否是强制更新
    _isForce = false;

    constructor(props: any) {
        super(props);
    }

    headerLayout = ({nativeEvent}: LayoutChangeEvent) => {
        const {height} = nativeEvent.layout;
        if (this._headerHeight !== height) {
            this._headerHeight = height;
        }
    };

    // 更新item高度
    _updateIfNeeded = () => {
        const {numColumns = 2} = this.props;
        const itemDidUpdates = JSON.parse(JSON.stringify(this._itemDidUpdates));
        const itemHeights = JSON.parse(
            JSON.stringify(this._itemHeights),
        ).filter(Boolean);

        // 判断是否需要更新高度
        if (itemHeights.length && itemDidUpdates.some((o: number) => o === 2)) {
            if (
                itemDidUpdates.some(
                    (o: any, index: number) =>
                        o === null &&
                        this._itemRefs[Math.floor(index / numColumns)],
                )
            ) {
                if (this._updateTimeout) {
                    clearTimeout(this._updateTimeout);
                }
                this._updateTimeout = setTimeout(() => {
                    // forceUpdate: 确保在更新高度后再触发渲染
                    this.forceUpdate();
                }, 10);
            }
        }
    };

    // 首次加载计算的item位置
    _computePositions = (byRender: boolean = false) => {
        if (this._isForce) {
            this._isForce = false;
            return;
        }

        const { numColumns = 2, data } = this.props;
        
        const columnHeights: any[] = [];
        const originItems: ItemType[] = [];

        // 计算item位置: 根据offsetTop + height 确定item所属列
        (data || []).forEach((item: any, index: number) => {
            let columnIndex = 0;
            for (let idx = 1; idx < numColumns; idx++) {
                if (
                    (columnHeights[idx] || 0) <
                    (columnHeights[columnIndex] || 0)
                ) {
                    columnIndex = idx;
                    break;
                }
            }
            const offsetTop = columnHeights[columnIndex] || 0;
            const height = this._itemHeights[index];
            columnHeights[columnIndex] = offsetTop + (height || 0);
            const obj: ItemType = {
                height,
                columnIndex,
                offsetTop,
                item,
                index,
            };
            originItems.push(obj);
        });

        const containerHeight = columnHeights.sort((a, b) => b - a)[0] || 0;

        const dataSource: any[] = [];
        let rowIndex = 0;
        let rowData: ItemType[] = [];
        let rowOffsetTop = 0;

        // 根据计算好的item位置，将item分组
        originItems.forEach((data, dataIndex) => {
            if (rowData.length == numColumns) {
                rowOffsetTop += dataSource[rowIndex].height || 0;
                rowData = [];
                rowIndex++;
            }
            rowData.push(data);
            const bottomItem = rowData.sort(
                (a, b) =>
                    (b.height || 0) +
                    b.offsetTop -
                    ((a.height || 0) + a.offsetTop),
            )[0];
            const height =
                bottomItem.offsetTop - rowOffsetTop + (bottomItem.height || 0);
            dataSource[rowIndex] = {
                rowIndex,
                rowData,
                height,
                rowOffsetTop,
            };
            if (data.length && dataIndex == data.length - 1) {
                dataSource[rowIndex].height = containerHeight - rowOffsetTop;
            }
        });

        this._dataSource = dataSource;
        if (!byRender) {
            if (!this._allRendered) {
                this._allRendered = true;
            }
            this._isForce = true;
            this.forceUpdate();
        }
    };

    render() {
        const {
            style,
            data = [],
            ListHeaderComponent,
            numColumns = 2,
            onEndReachedThreshold = 0.2,
            onEndReached,
            contentContainerStyle = {},
            ListFooterComponent,
            onContentSizeChange,
            renderItem,
        } = this.props;
        
        this._computePositions(true);

        const columnWidth = this._width / numColumns;
        this._itemHeights.length = data.length;

        this._itemDidUpdates = [];
        this._itemDidUpdates.length = data.length;

        return (
            <FlatList
                {...this.props}
                ref={ref => (this._listRef = ref)}
                style={[{flex: 1}, style]}
                // numColumns:多列布局只能在非水平模式下使用，即必须是horizontal={false}。此时组件内元素会从左到右从上到下按 Z 字形排列
                numColumns={numColumns}
                data={this._dataSource}
                keyExtractor={(_, index) => `row_${index}`}
                contentContainerStyle={{
                    minHeight: '100%',
                    ...contentContainerStyle,
                }}
                // 对于大列表启用本属性可能可以提高性能。在 android 上此项默认启用。
                removeClippedSubviews={Platform.OS === 'android'}
                // onEndReachedThreshold: 决定当距离内容最底部还有多远时触发onEndReached回调。注意此参数是一个比值而非像素单位。
                // 比如，0.5 表示距离内容最底部的距离为当前列表可见长度的一半时触发。
                onEndReachedThreshold={onEndReachedThreshold}
                // 当列表被滚动到距离内容最底部不足onEndReachedThreshold的距离时调用。
                onEndReached={info => {
                    if (
                        JSON.parse(JSON.stringify(this._itemHeights)).every(
                            Boolean,
                        )
                    ) {
                        onEndReached && onEndReached(info);
                    }
                }}
                ListHeaderComponent={
                    <FlowListHeader
                        headerLayout={this.headerLayout}
                        ListHeaderComponent={ListHeaderComponent}
                    />
                }
                ListFooterComponent={
                    this._allRendered ? ListFooterComponent : null
                }
                // getItemLayout是一个可选的优化，用于避免动态测量内容尺寸的开销，不过前提是你可以提前知道内容的高度。
                getItemLayout={(data, index) => ({
                    length: this._dataSource[index].height || 0,
                    offset: this._dataSource[index].rowOffsetTop || 0,
                    index,
                })}
                onContentSizeChange={(w, h) => {
                    this._innerHeight = h;
                    if (this._width != w) {
                        this._width = w;
                        this.forceUpdate();
                    }
                    onContentSizeChange && onContentSizeChange(w, h);
                }}
                renderItem={({item, index}) => (
                    <FlowListItem
                        ref={(ref: FlowListItem | null) => {
                            this._itemRefs[index] = ref;
                        }}
                        rowIndex={index}
                        rowItem={item}
                        renderItem={renderItem}
                        columnWidth={columnWidth}
                        onItemDidUpdate={(flag: number) => {
                            const {rowData} = item;
                            const itemDidUpdates = JSON.parse(
                                JSON.stringify(this._itemDidUpdates),
                            );
                            rowData.forEach((data: any) => {
                                const {index} = data;
                                if (itemDidUpdates[index] === null) {
                                    this._itemDidUpdates[index] = flag;
                                }
                            });
                            this._updateIfNeeded();
                        }}
                        onItemHeightChange={(height: number, index: number) => {
                            const preHeight = this._itemHeights[index];
                            if (this._itemHeights[index] !== height) {
                                const preAllLoaded = !JSON.parse(
                                    JSON.stringify(this._itemHeights),
                                ).some((o: any) => o === null);
                                this._itemHeights[index] = height;

                                const allLoaded = !JSON.parse(
                                    JSON.stringify(this._itemHeights),
                                ).some((o: any) => o === null);

                                if (allLoaded) {
                                    if (preAllLoaded) {
                                        this._itemDidUpdates[index] = 2;
                                        if (
                                            preHeight &&
                                            height &&
                                            Math.abs(preHeight - height) >= 0.01
                                        ) {
                                            this._updateIfNeeded();
                                        }
                                    } else {
                                        // 新加载的项
                                        this._computePositions();
                                    }
                                }
                            }
                        }}
                    />
                )}
            />
        );
    }
}

export default FlowList;

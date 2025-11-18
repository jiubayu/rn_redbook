import React from 'react';
import {View} from 'react-native';

type ViewStyle = {
    height?: number;
    opacity?: number;
};

type FlowListItemProps = {
    rowIndex: number;
    rowItem: any;
    renderItem: ({
        item,
        index,
        columnIndex,
    }: {
        item: any;
        index: number;
        columnIndex: number;
    }) => React.ReactNode;
    columnWidth: number;
    onItemHeightChange: (height: number, index: number) => void;
    onItemDidUpdate: (index: number) => void;
};

type FlowListItemState = {
    opacity: number;
};

export default class FlowListItem extends React.Component<
    FlowListItemProps,
    FlowListItemState
> {
    constructor(props: FlowListItemProps) {
        super(props);

        this.state = {
            opacity: 0,
        };
    }

    shouldComponentUpdate(nextProps: FlowListItemProps) {
        if (JSON.stringify(this.props) != JSON.stringify(nextProps)) {
            return true;
        }
        const {onItemDidUpdate} = this.props;
        onItemDidUpdate(0);
        return false;
    }

    componentDidUpdate() {
        const {onItemDidUpdate} = this.props;
        onItemDidUpdate(1);
    }

    render() {
        const {rowIndex, rowItem, renderItem, columnWidth, onItemHeightChange} =
            this.props;

        const {rowData, rowOffsetTop, height} = rowItem;

        const extraStyle: ViewStyle = {};
        if (height > 0) {
            extraStyle.height = height;
        }
        if (!rowData.some((item: any) => item.height === undefined)) {
            extraStyle.opacity = 1;
            this.setState({opacity: 1});
        }

        return (
            <View
                style={{
                    flexDirection: 'row',
                    opacity: this.state.opacity,
                    ...extraStyle,
                }}
                key={`row_${rowIndex}`}>
                {rowData.map((data: any, dataIndex: number) => {
                    const {item, index, columnIndex, offsetTop} = data;
                    return (
                        <View
                            key={`row_${rowIndex}_item_${dataIndex}`}
                            style={{
                                position: 'absolute',
                                top: offsetTop - rowOffsetTop,
                                left: columnIndex * columnWidth,
                                width: columnWidth,
                            }}
                            onLayout={e => {
                                onItemHeightChange(
                                    e.nativeEvent.layout.height,
                                    index,
                                );
                            }}>
                            {renderItem &&
                                renderItem({item, index, columnIndex})}
                        </View>
                    );
                })}
            </View>
        );
    }
}

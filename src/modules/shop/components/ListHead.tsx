import { observer } from 'mobx-react';
import React from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';

const ListHeader = ({store}: any) => {
    const {categoryList} = store;

    return (
        <View style={styles.container}>
            {categoryList.map((item: any, index: number) => {
                return (
                    <View key={`${item.id}`} style={styles.categoryItem}>
                        <View style={styles.imgLayout}>
                            <Image
                                style={styles.itemImg}
                                source={{uri: item.image}}
                            />
                        </View>

                        <Text style={styles.itemNameTxt}>{item.name}</Text>
                    </View>
                );
            })}
        </View>
    );
};

export default observer(ListHeader);

const styles = StyleSheet.create({
    container: {
        width: '100%',
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    categoryItem: {
        width: '19%',
        alignItems: 'center',
        paddingVertical: 16,
    },
    imgLayout: {
        width: 40,
        height: 40,
        borderRadius: '50%',
        backgroundColor: '#f5f5f5',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
    },
    itemImg: {
        width: 40,
        height: 40,
        resizeMode: 'contain',
    },
    itemNameTxt: {
        fontSize: 12,
        color: '#333',
        marginTop: 6,
    },
});

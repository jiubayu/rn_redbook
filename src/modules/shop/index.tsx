import {observer, useLocalStore} from 'mobx-react';
import React, {useEffect} from 'react';
import {View, Text, StyleSheet, Image, Dimensions} from 'react-native';
import ShopTitle from './components/Title';
import FlowList from '@/components/flow-list/FlowList';
import ShopStore from '@/stores/ShopStore';
import ListHeader from './components/ListHead';

const {width: SCREEN_WIDTH} = Dimensions.get('window');
const ITEM_WIDTH = (SCREEN_WIDTH - 18) >> 1;

export default observer(() => {
    const store = useLocalStore(() => new ShopStore());

    useEffect(() => {
        store.requestGoodsList();
        setTimeout(() => {
            store.requestTop10Category();
        }, 10);
    }, []);

    const renderItem = ({item}: {item: GoodsSimple; index: number}) => {
        const styles = StyleSheet.create({
            item: {
                width: ITEM_WIDTH,
                borderRadius: 8,
                overflow: 'hidden',
                marginLeft: 6,
                marginTop: 6,
            },
            img: {
                width: '100%',
                height: 200,
                resizeMode: 'cover',
            },
            titleTxt: {
                fontSize: 14,
                color: '#333',
                marginTop: 6,
            },
            prefix: {
                fontSize: 14,
                color: '#333',
                fontWeight: 'bold',
                marginTop: 4,
            },
            priceTxt: {
                fontSize: 22,
                color: '#333',
                fontWeight: 'bold',
                textAlign: 'justify',
            },
            originTxt: {
                fontSize: 12,
                color: '#999',
                fontWeight: 'normal',
            },
            promotionTxt: {
                width: 78,
                fontSize: 12,
                color: '#999',
                borderRadius: 2,
                borderWidth: 1,
                borderColor: '#bbb',
                textAlign: 'center',
                marginTop: 4,
            },
        });
        return (
            <View style={styles.item}>
                <Image style={styles.img} source={{uri: item.image}} />
                <Text style={styles.titleTxt}>{item.title}</Text>
                {!!item.promotion && (
                    <Text style={styles.promotionTxt}>{item.promotion}</Text>
                )}
                <Text style={styles.prefix}>
                    ¥
                    <Text style={styles.priceTxt}>
                        {item.price}{' '}
                        {!!item.originPrice && (
                            <Text style={styles.originTxt}>
                                原价：{item.originPrice}
                            </Text>
                        )}
                    </Text>
                </Text>
            </View>
        );
    };

    // console.log('🚀 ~ Shop ~ store.goodsList:', store.goodsList);
    return (
        <View style={{width: '100%', height: '100%', backgroundColor: 'white'}}>
            <ShopTitle />
            <FlowList
                style={{flex: 1}}
                data={store.goodsList}
                keyExtractor={(item: any) => `${item.id}`}
                extraData={[store.categoryList]}
                renderItem={renderItem}
                numColumns={2}
                ListHeaderComponent={<ListHeader store={store} />}
            />
        </View>
    );
});

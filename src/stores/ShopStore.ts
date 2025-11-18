import {action, observable, flow, makeAutoObservable} from 'mobx';
import {request} from '@/utils/request';
import Loading from '@/components/widget/Loading';

const SIZE = 10;
export default class ShopStore {
    page: number = 1;

    goodsList: GoodsSimple[] = [];

    refreshing: boolean = false;

    categoryList: GoodsCategory[] = [];

    constructor() {
        makeAutoObservable(this);
    }

    resetPage = () => {
        this.page = 1;
    };

    @action
    requestGoodsList = async () => {
        if (this.refreshing) {
            return;
        }
        // Loading.show();
        try {
            this.refreshing = true;
            const params = {
                page: this.page,
                size: SIZE,
            };
            const response = await request('goodsList', params);
            // 正确处理嵌套的list字段
            const data = Array.isArray(response.data) ? response.data : (response.data?.list || []);
            // console.log("🚀 ~ ShopStore ~ data:", data)

            if (data?.length) {
                for (let i = 0; i < data.length; i++) {
                    data[i].image = `https://picsum.photos/id/${Math.round(
                        Math.random() * 1000,
                    )}/120/200`;
                }
                if (this.page === 1) {
                    this.goodsList = data;
                } else {
                    this.goodsList = [...this.goodsList, ...data];
                }
                // console.log('🚀 ~ ShopStore ~ this.goodsList:', this.goodsList);
                this.page = this.page + 1;
            } else {
                if (this.page === 1) {
                    this.goodsList = [];
                } else {
                    // 已经加载完了，没有更多数据
                }
            }
        } catch (error) {
            console.log(error);
        } finally {
            this.refreshing = false;
            // Loading.hide();
        }
    };

    @action
    requestTop10Category = function* (this: ShopStore) {
        try {
            // @ts-ignore
            const response = yield request('top10Category', {});
            // 正确处理嵌套的list字段
            const data = Array.isArray(response.data) ? response.data : (response.data?.list || []);
            for (let i = 0; i < data.length; i++) {
                data[i].image = `https://picsum.photos/seed/${Math.round(
                    Math.random() * 1000,
                )}/60/60`;
            }
            this.categoryList = data || [];
        } catch (error) {
            console.log(error);
        }
    };
}

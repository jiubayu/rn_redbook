import {action, observable, flow, makeAutoObservable} from 'mobx';
import {request} from '@/utils/request';
import Loading from '@/components/widget/Loading';

export default class MineStore {
    noteList: ArticleSimple[] = [];
    collectionList: ArticleSimple[] = [];
    favorateList: ArticleSimple[] = [];
    refreshing: boolean = false;

    info: any = {};

    constructor() {
        makeAutoObservable(this);
    }

    requestAll = async () => {
        // Loading.show();
        this.refreshing = true;
        Promise.all([
            this.requestNoteList(),
            this.requestCollectionList(),
            this.requestFavorateList(),
            this.requestInfo(),
        ]).then(() => {
            // Loading.hide();
            this.refreshing = false;
        });
    };

    requestNoteList = async () => {
        try {
            const {data} = await request('noteList', {});
            for (let i = 0; i < data.length; i++) {
                data[i].avatarUrl = `https://picsum.photos/id/${
                    10 + Math.round(Math.random() * 100)
                }/60/60`;
                data[i].image = `https://picsum.photos/id/${
                    10 + Math.round(Math.random() * 100)
                }/200/200`;
            }
            this.noteList = data || [];
        } catch (error) {
            console.log(error);
        }
    };

    requestCollectionList = async () => {
        try {
            const {data} = await request('collectionList', {});
            for (let i = 0; i < data.length; i++) {
                data[i].avatarUrl = `https://picsum.photos/id/${
                    10 + Math.round(Math.random() * 100)
                }/60/60`;
                data[i].image = `https://picsum.photos/id/${
                    10 + Math.round(Math.random() * 100)
                }/200/200`;
            }
            this.collectionList = data || [];
        } catch (error) {
            console.log(error);
        }
    };

    requestFavorateList = async () => {
        try {
            const {data} = await request('favorateList', {});
            for (let i = 0; i < data.length; i++) {
                data[i].avatarUrl = `https://picsum.photos/id/${
                    100 + Math.round(Math.random() * 50)
                }/60/60`;
                data[i].image = `https://picsum.photos/id/${
                    100 + Math.round(Math.random() * 50)
                }/200/200`;
            }
            this.favorateList = data || [];
        } catch (error) {
            console.log(error);
        }
    };

    requestInfo = async () => {
        try {
            const {data} = await request('accountInfo', {});
            console.log("🚀 ~ MineStore ~ data:", data)
            this.info = data || {};
        } catch (error) {
            console.log(error);
        }
    };
}

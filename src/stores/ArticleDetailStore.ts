import { observable } from "mobx";
import { request } from "@/utils/request"
import Loading from "@/components/widget/Loading";

export default class ArticleDetailStore {

    @observable detail: Article = {} as Article;

    requestArticleDetail = async (id: number) => {
        // Loading.show();
        try {
            const params = {
                id: id,
            };
            const { data } = await request('articleDetail', params);
            // console.log("🚀 ~ ArticleDetailStore ~ data:", data)
            const count = 1 + Math.round(Math.random() * 5);
            for (let i = 0; i < count; i++){
                // userName: string;
                // avatarUrl: string;
                // message: string;
                // dateTime: string;
                // location: string;
                // favoriteCount: number;
                // isFavorite: boolean;
                data.comments.push({
                    id: i + 1,
                    userId: 1,
                    userName: '@cname',
                    avatarUrl: `https://picsum.photos/id/${200+Math.round(Math.random() * 20)}/60/60`,
                    message: '@cparagraph(10, 20)',
                    dateTime: '@datetime',
                    location: '@county(true)',
                    favoriteCount: '@integer(1, 100)',
                    isFavorite: '@boolean',
                });
                data.images.push(`https://picsum.photos/seed/${200 + Math.round(Math.random() * 20)}/300/200`);
                // console.log("🚀 ~ ArticleDetailStore ~ data:", data)
            }
            this.detail = data || {};
        } catch (error) {
            console.log(error);
        } finally {
            // Loading.hide();
        }
    }
}

import {AxiosInstance} from 'axios';
import Mock from 'mockjs';

// 判断是否启用 mock（开发环境启用）
const isMockEnabled = __DEV__;

// 定义各接口的 mock 数据
const mockData = {
    '/user/login': {
        code: 0,
        msg: '登录成功',
        data: {
            token: 'mock-token-123456',
            userId: 1,
            nickname: '测试用户',
            avatar: 'https://picsum.photos/id/200/300',
        },
    },
    '/home/homeList': {
        data: Mock.mock({
            'list|20': [
                {
                    'id|+1': 1,
                    title: '@cword(5, 26)',
                    username: '@cword(2, 4)',
                    avatarUrl: 'https://i.pravatar.cc/150?img=12',
                    'favoriteCount|1-100': 100,
                    isFavorite: '@boolean',
                    image: `https://picsum.photos/id/200/300`,
                },
            ],
        }),
    },
    //       id: number;
    //   title: string;
    //   desc: string;
    //   tag: string[];
    //   dateTime: string;
    //   location: string;
    //   userId: number;
    //   userName: string;
    //   isFollow: boolean;
    //   avatarUrl: string;
    //   images: string[];
    //   favoriteCount: number;
    //   collectionCount: number;
    //   isFavorite: boolean;
    //   isCollection: boolean;
    //   comments?: ArticleComment[];
    '/article/articleDetail': {
        data: {
            id: 1,
            title: '@ctitle(10, 20)',
            desc: '@cparagraph(10, 20)',
            tag: ['#测试', '#标签'],
            dateTime: '@datetime',
            location: '@county(true)',
            userId: 1,
            userName: '@cname',
            isFollow: '@boolean',
            avatarUrl: 'https://picsum.photos/id/200/300',
            images: ['https://picsum.photos/id/200/300'],
            favoriteCount: '@integer(1, 100)',
            collectionCount: '@integer(1, 100)',
            isFavorite: '@boolean',
            isCollection: '@boolean',
            comments: [],
        },
    },
    //  id: number;
    // title: string;
    // image: string;
    // price: number;
    // originPrice: number | undefined;
    // promotion: string | undefined;
    '/goods/goodsList': {
        data: Mock.mock({
            'list|15': [
                {
                    'id|+1': 1,
                    title: '@ctitle(3,6)',
                    'price|10-1000': 1000,
                    originPrice: '@integer(50, 1000)',
                    'promotion|50-1000': 2000,
                    image: 'https://picsum.photos/seed/200/300',
                },
            ],
        }),
    },
    '/goods/top10Category': {
        data: Mock.mock({
            'list|10': [
                {
                    'id|+1': 1,
                    name: '@ctitle(2, 4)',
                    image: 'https://i.pravatar.cc/150?img=12',
                },
            ],
        }),
    },
    //  id: number;
    // name: lastMessage;
    // avatarUrl: string;
    // lastMessage?: string;
    // lastMessageTime?: string;
    '/message/messageList': {
        data: Mock.mock({
            'list|5': [
                {
                    'id|+1': 1,
                    name: '@name',
                    lastMessage: '@cword(3,10)',
                    lastMessageTime: '@datetime',
                    avatarUrl: '',
                },
            ],
        }),
    },
    //  unreadFavorate: number;
    // newFollow: number;
    // comment: number;
    '/message/unread': {
        data: {
            'comment|1-100': 100,
            'newFollow|1-100': 100,
            'unreadFavorate|1-100': 100,
        },
    },
    '/mine/accountInfo': {
        code: 0,
        msg: '请求成功',
        data: {
            userId: 1,
            nickname: '测试用户',
            avatar: 'https://picsum.photos/id/200/200',
            gender: '@integer(0, 1)',
            birthday: '@date',
            signature: '@csentence(5, 15)',
            followCount: '@integer(1, 1000)',
            fans: '@integer(1, 10000)',
            favorateCount: '@integer(1, 100)',
        },
    },
    '/mine/noteList': {
        data: Mock.mock({
            'list|10': [
                {
                    'id|+1': 1,
                    title: '@ctitle(5, 15)',
                    username: '@cword(2, 4)',
                    avatarUrl: 'https://i.pravatar.cc/150?img=12',
                    favoriteCount: '@integer(1, 100)',
                    isFavorite: '@boolean',
                    image: `https://picsum.photos/seed/200/300`,
                },
            ],
        }),
    },
    '/mine/collectionList': {
        data: Mock.mock({
            'list|6': [
                {
                    'id|+1': 1,
                    title: '@ctitle(5, 15)',
                    username: '@cword(2, 4)',
                    avatarUrl: 'https://i.pravatar.cc/150?img=12',
                    favoriteCount: '@integer(1, 100)',
                    isFavorite: '@boolean',
                    image: `https://picsum.photos/seed/200/300`,
                },
            ],
        }),
    },
    '/mine/favorateList': {
        data: Mock.mock({
            'list|7': [
                {
                    'id|+1': 1,
                    title: '@ctitle(5, 15)',
                    username: '@cword(2, 4)',
                    avatarUrl: 'https://i.pravatar.cc/150?img=12',
                    favoriteCount: '@integer(1, 100)',
                    isFavorite: '@boolean',
                    image: `https://picsum.photos/seed/200/300`,
                },
            ],
        }),
    },
};

let currentParams = {};

// 处理mock数据的函数
const handleMockResponse = (config: any) => {
    const {url, method} = config;
    // console.log('🚀 ~ handleMockResponse ~ config:', config);

    // 根据URL查找对应的mock数据
    const mockResponse = mockData[url as keyof typeof mockData];
    // console.log("🚀 ~ handleMockResponse ~ mockResponse:", mockResponse)
    if (mockResponse) {
        // 使用Mock.mock生成随机数据
        const responseData = Mock.mock(mockResponse);
        // 返回成功的响应
        return Promise.resolve({
            data: responseData.data?.list || responseData.data,
            status: 200,
            statusText: 'OK',
            headers: {},
            config: config,
        });
    }
    // 如果没有找到对应mock数据，继续请求真实接口
    return Promise.resolve(config);
};

export const setupMockInterceptor = (axiosInstance: AxiosInstance) => {
    if (!isMockEnabled) {
        return;
    }

    // 添加请求拦截器，用于调试
    axiosInstance.interceptors.request.use(
        config => {
            currentParams = config || {};
            return config;
        },
        error => {
            return Promise.reject(error);
        },
    );

    // 添加响应拦截器，用于返回mock数据
    axiosInstance.interceptors.response.use(
        response => {
            return response;
        },
        error => {
            // 首先尝试使用mock数据
            const mockResponse = handleMockResponse(currentParams);
            if (mockResponse) {
                return mockResponse;
            }
            // 如果没有mock数据，返回真实错误
            return Promise.reject(error);
        },
    );
};

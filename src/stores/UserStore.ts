import { action, flow, makeAutoObservable, observable } from "mobx";
import { request } from "../utils/request";
import { save } from "../utils/Storage";
import Loading from "@/components/widget/Loading";

class UserStore {
  userInfo: any;

  constructor() {
    makeAutoObservable(this);
  }

  setUserInfo(userInfo: any) {
    this.userInfo = userInfo;
  }

  requestLogin = async (
    // this: UserStore,
    // phone: string,
    // pwd: string,
    // callback: (success: boolean) => void,
  ) => {
    // Loading.show();
    try {
      const params = {
        // name: phone,
        // pwd: pwd,
      };
      
      console.log('发起登录请求:', params);
      const response = await request('login', params);
      console.log("🚀 ~ UserStore ~ response:", response)
      
      // 处理响应数据
      const { data } = response; // 注意这里有两层 data
      
      // console.log('登录响应:', { code, data, message });
      
      if (data) {
          save('userInfo', JSON.stringify(data));
          this.userInfo = data;
          console.log('登录成功，用户信息已保存');
          // callback(true);
      } else {
          console.log('登录失败:', '未知错误');
          this.userInfo = null;
          // callback(false);
      }
    }
    catch (error) {
      console.error('登录请求异常:', error);
      this.userInfo = null;
      // callback(false);
    }
    finally {
      // Loading.hide();
    }
  };
}

export default new UserStore();
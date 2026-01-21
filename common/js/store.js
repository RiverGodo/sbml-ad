import Vue from "vue";
import Vuex from "vuex";
import {request} from "./request";

Vue.use(Vuex);

const store = new Vuex.Store({
    state: {
        token: "",
        cartCount: 0, //购物车数量
        orderCount: {}, //订单数量
        session: {},
		userInfo:{}, //用户信息
    },
    getters: {
        hasLogin(state) {
            return !!state.token;
        },
    },
    mutations: {
        setStateAttr(state, param) {
            if (param instanceof Array) {
                for (let item of param) {
                    state[item.key] = item.val;
                }
            } else {
                state[param.key] = param.val;
            }
        },

		
        //更新token
        setToken(state, token) {
            state.token = token;
            uni.setStorageSync("token", token);
        },
        logout(state) {
            state.token = "";
            uni.removeStorageSync("token");
        },
		
		//更新用户信息
		setUserInfo (state, userInfo) {
			state.userInfo = userInfo;
		    uni.setStorageSync("userInfo", userInfo);
		},
    },
    actions: {
		
        //更新购物车数量
        async getCartCount({state, commit}) {
            let count = 0;
            if (state.token) {
                const res = await request("/cart/count");
                count = res.data || 0;
            }
            commit("setStateAttr", {key: "cartCount", val: count,});
        },
        async getSession({state, commit}) {
            const res = await request("/user/session");
            let data = res.data;
            commit("setStateAttr", {key: "session", val: data});
            if (!data.isLogin) {
                commit("logout");
            }
        },
        //更新用户订单数量
        async getOrderCount({state, commit}) {
            let data = {c0: 0, c1: 0, c2: 0, c3: 0,};
            if (state.token) {
                const res = await request("/order/getOrderCount");
                data = res.data;
            }
            commit("setStateAttr", {key: "orderCount", val: data});
        },
    },
});

export default store;
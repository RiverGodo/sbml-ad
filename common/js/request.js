import store from './store'
import {msg} from './util.js'
import config from './config.js'

function stop(that) {
	if (that && that.loading) {
		that.loading = false;
	}
	that && that.$refs.confirmBtn && that.$refs.confirmBtn.stop();
}

function checkIsTestPort(url) {
	var r = false;

	switch (url) {
		case '/notice/getDetail': {
			r = true;
		}
		break
	}
	console.log('是否测试接口 r:' + r);

	return r;
}

export const request = (url, data = {}, method = 'GET', ext = {}, that, failedCallback) => {

	return new Promise((resolve, reject) => {
		if (that && (method === 'POST' || ext.showLoading)) {
			if (that.loading) return;
			that.loading = true;
		}
		let header = method === 'GET' ? {} : {
			'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'
		}
		header['token'] = store.state.token;
		let prefix = config.prefix;

		if (checkIsTestPort(url)) {
			prefix = config.testPrefix;
		}

		uni.request({
			url: prefix + url,
			data,
			method,
			header,
			success: (res) => {
				stop(that);
				let result = res.data;
				if (res.statusCode !== 200) {
					stop(that);
					if (res.statusCode === 403) {
						msg("请求过于频繁")
						return;
					} else {
						msg("服务器打盹了");
						return;
					}
				}
				const code = result.code;
				if (code === 403) {
					msg(result.msg);
					if (url !== '/auth/signIn') {
						store.commit('logout');
					}
					uni.switchTab({
						url: '/pages/bar/home'
					})
					return;
				}
				if (code === 401) {
					if (ext.notCheckAuthInvalid) {
						resolve(result); //session接口不需要返回登录超时信息
					} else {
						msg('登录信息已过期，请重新登录');
						uni.navigateTo({
							url: "/pages/auth/login"
						});
						store.commit('logout');
					}
					return;
				}
				if (code === 403) {
					msg(result.msg);
					if (url !== '/user/login') {
						store.commit('logout');
						setTimeout(() => {
							uni.switchTab({
								url: '/pages/bar/home'
							})
						}, 1000);
					}
					return;
				}
				if (code === -1) {
					if (ext.notToast) {
						resolve(result); //为了某些需要展示错误信息的页面（而不是吐司弹窗），如商品详情页。
					} else {
						msg(result.msg);
					}
					return;
				}
				resolve(result);
			},
			fail: (error, d) => {
				msg("网络开小差了");
				console.log("error fetch", JSON.stringify(error), d, url);
				stop(that);
				failedCallback && failedCallback();
			}
		})
	}).catch(err => {
		stop(that);
		msg("异常错误～");
		console.log(err);
	})
}
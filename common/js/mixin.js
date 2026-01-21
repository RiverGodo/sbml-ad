import {
	request
} from './request.js'
import config from './config.js'

export default {
	data() {
		return {}
	},
	methods: {
		navTo(url, options = {}) {
			this.$util.throttle(() => {
				if (!url) {
					return;
				}
				if ((~url.indexOf('login=1') || options.login) && !this.$store.getters.hasLogin) {
					url = '/pages/auth/login';
				}
				if (~url.indexOf('type=switch')) {
					uni.switchTab({
						url
					})
				} else {
					uni.navigateTo({
						url
					})
				}
			}, 300)
		},
		chooseImage(successCallback, count = 1) {
			if (this.loading) return;
			uni.chooseImage({
				count: count, //最多可以选择的图片张数，默认9
				success: (res) => {
					this.loading = true;
					res.tempFilePaths.forEach((file) => {
						this.upload(file, successCallback)
					})
				},
				
				fail() {
					uni.hideLoading();
				}
			})
		},

		chooseLoginImage(successCallback) {
			if (this.isLoading) return;
		

			uni.chooseImage({
				count: 1, //最多可以选择的图片张数，默认9
				success: (res) => {
					this.isLoading = true;
					uni.showLoading({
						title: '上传加载中...'
					});
					res.tempFilePaths.forEach((v) => {
						uni.uploadFile({
							url: config.prefix + '/ad-user/upload',
							header: {
								token: uni.getStorageSync("token")
							},
							filePath: v,
							name: 'file',
							success: (result) => {

								this.isLoading = false;
								uni.hideLoading();
								let data = JSON.parse(result.data);
								let code = data.code;
								if (code === 401) {
									this.$util.msg(data.msg);
									this.$store.commit('logout');
									this.navTo("/pages/auth/login")
									return;
								}
								if (code === 403) {
									this.$util.msg(data.msg);
									this.$store.commit('logout');
									uni.switchTab({
										url: '/pages/tabbar/home'
									});
									return;
								}
								if (code !== 200) {
									this.$util.msg(data.msg);
									return;
								}
								successCallback && successCallback(data.data);
							},
							fail: () => {
								this.isLoading = false;
								this.$util.msg("网络开小差了～");
							}
						});
					})
				},
				
				fail() {
					uni.hideLoading();
				}
				
			})
		},
		upload(file, successCallback) {
			uni.uploadFile({

				url: config.prefix + '/ad-user/upload',
				header: {
					token: this.$store.state.token
				},
				filePath: file,
				name: 'file',
				success: (result) => {
					uni.hideLoading();
					this.loading = false;
					let data = JSON.parse(result.data);
					let code = data.code;
					if (code === 401) {
						this.$util.msg(data.msg);
						this.$store.commit('logout');
						this.navTo("/pages/auth/login")
						return;
					}
					if (code === 403) {
						this.$util.msg(data.msg);
						this.$store.commit('logout');
						uni.switchTab({
							url: '/pages/bar/home'
						});
						return;
					}
					if (code !== 200) {
						this.$util.msg(data.msg);
						return;
					}
					successCallback && successCallback(data.data);
				},
				fail: () => {
					uni.hideLoading();
					this.loading = false;
					this.$util.msg("网络开小差了～");
				}
			});
		},


		//获取指定尺寸的图片
		getSpecifySizePixels(successCallback, w, h) {
			if (this.isLoading) return;
			var that = this;
			uni.showLoading({
				title: '加载中...'
			});
			uni.chooseImage({
				count: 1,
				sizeType : ['sizeType'],
				sourceType: ['album'],

				success: function(res) {
					uni.getImageInfo({
						src: res.tempFilePaths[0],
						success: function(image) {
							console.log(image.width);
							console.log(image.height);
							if (w != image.width || h != image.height) {
								// uni.showToast({
								// 	title :'w:' + image.width + " h:" + image.height,
								// });
								that.$util.msg("图片尺寸不匹配");
								return;
							}

							uni.uploadFile({
								url: config.prefix + '/ad-user/upload',
								header: {
									token: uni.getStorageSync("token")
								},
								filePath: res.tempFilePaths[0],
								name: 'file',
								success: (result) => {

									this.isLoading = false;
									uni.hideLoading();
									let data = JSON.parse(result.data);
									let code = data.code;
									if (code === 401) {
										this.$util.msg(data.msg);
										this.$store.commit('logout');
										this.navTo("/pages/auth/login")
										return;
									}
									if (code === 403) {
										this.$util.msg(data.msg);
										this.$store.commit('logout');
										uni.switchTab({
											url: '/pages/tabbar/home'
										});
										return;
									}
									if (code !== 200) {
										this.$util.msg(data.msg);
										return;
									}
									successCallback && successCallback(data.data);
								},
								fail: () => {
									this.isLoading = false;
									this.$util.msg("网络开小差了～");
								}
							});
						}
					});
				},

				fail() {
					uni.hideLoading();
				}



			});

		},


		back() {
			uni.navigateBack();
		},
		$get(url, data = {}, ext = {}, failedCallback) {
			return new Promise((resolve, reject) => {
				request(url, data, 'GET', ext, this, failedCallback).then(result => {
					resolve(result);
				})
			})
		},
		$post(url, data = {}, ext = {}, failedCallback) {
			return new Promise((resolve, reject) => {
				request(url, data, 'POST', ext, this, failedCallback).then(result => {
					resolve(result);
				})
			})
		},
	},
}
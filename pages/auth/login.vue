<template>
	<view class="app">
		<view class="container">
			<view class="agreement center">
				<text class="iconfont" @click="checkAgreement">{{ agreement ? '&#xe63d;' : '&#xe63e;' }}
				</text>
				<text @click="checkAgreement" style="color:#969696">请认真阅读并同意</text>
				<text class="tit" @click="navToAgreementDetail(1)" style="color:#FF6F2E">《服务协议》</text>
				<text class="tit" @click="navToAgreementDetail(2)" style="color:#FF6F2E">《隐私政策》</text>
			</view>

			<view class="logo_container">
				<image :src="cdn_ad + '/static/ad/ad_logo_icon.png'" class="logo" mode="widthFix" />
			</view>
			<view class="_logo_text">
				<image :src="cdn_ad + '/static/ad/ad_login_text.png'" class="_logo_text_icon" mode="widthFix" />
			</view>
			<view class="wrapper">
				<mix-button ref="confirmBtn" :iconSize="30" icon="icon-wx-login" marginTop="60rpx" text="微信登录"
					@onConfirm="login()" />
			</view>
		</view>
	</view>
</template>

<script>
	import CommonWxHeader from "../../components/common-wx-header/common-wx-header.vue";

	export default {
		components: {
			CommonWxHeader
		},
		data() {
			return {
				agreement: true,
				inviteCode: '',
				cdn: this.$cdn,
				cdn_ad: this.$cdn_ad,
			}
		},

		onShow() {
			//如果已经登录则返回首页
			if (this.$util.isLogin()) {
				let pages = getCurrentPages();		
				uni.switchTab({
					url: '/pages/bar/home',
				})
			}
		},

		onLoad(options) {
			if (options.q) {
				this.inviteCode = this.$util.getLocationParams(decodeURIComponent(options.q), 'c')
			}
		},
		methods: {
			async jump(code, loginType) {
				console.log("微信登录 code:" + code + "  loginType:" + loginType);
				let param = {
					code
				};
				param.platform = "mp";
				const res = await this.$post('/ad-user/login', param);

				if (res != null && res.data != null) {
					this.$util.msg('登录成功');
					this.$store.commit('setToken', res.data.token);
					//首次登录
					if (res.data.isRegister) {
						this.navTo("/pages/set/bindPhoneNum?isRegister=1", {
							login: true
						})
					} else {
						let pages = getCurrentPages();
						if (pages.length > 1) {
							uni.navigateBack({
								delta: 1, //返回层数，2则上上页
							})
						} else {
							uni.switchTab({
								delta: pages.length,
							})
						}
					}
				}
			},
			async login() {
			
				if (!this.agreement) {
					this.$util.msg('请阅读并同意用户服务及隐私协议');
					this.$refs.confirmBtn.stop();
					return;
				}
				// #ifdef H5
				this.jump("dd3d");
				return;
				// #endif
				uni.login({
					provider: 'weixin', //使用微信登录
					onlyAuthorize: true,
					success: async (loginRes) => {
						this.jump(loginRes.code);
					},
					fail(err) {
						console.log(err)
					}
				});
			},
			navBack() {
				this.back();
			},
			//同意协议
			checkAgreement() {
				this.agreement = !this.agreement;
			},
			//打开协议
			navToAgreementDetail(type) {
				this.navTo('/pages/announce/detail?id=' + type)
			},
		}
	}
</script>

<style>
</style>
<style lang='scss' scoped>
	view,
	text {
		line-height: 1.8;
	}

	.app {
		width: 100%;
		height: 100%;
		background: #fff;
		display: flex;
		flex-direction: column;
	}

	.reg-wrap {
		padding: 10rpx 60rpx 0;
		font-size: 24rpx;
		color: #999;

		.reg-btn {
			padding: 20rpx 0;
			color: $base-color;
		}
	}

	.logo_container {

		display: flex;
		margin-top: 200rpx;
		align-items: center;
		justify-content: center;
	}

	._logo_text {
		margin-top: 48rpx;
		display: flex;
		align-items: center;
		justify-content: center;

	}

	._logo_text_icon {
		width: 309rpx;
		height: 117rpx;
	}

	.logo {

		width: 200rpx;
		height: 200rpx;
	}

	.wrapper {
		margin-top: 153rpx;

		z-index: 90;
		padding-bottom: 40rpx;
	}

	.container {

		position: relative;

		flex: 1;
		overflow: hidden;
	}

	.back-btn {
		display: flex;
		right: 30rpx;

		margin-left: 30rpx;

		width: 100%;
		height: 60rpx;

		display: flex;
		justify-content: flex-start;

		.iconfont {
			font-size: 50rpx;
			color: #000;
		}
	}

	.left-top-sign {
		font-size: 120rpx;
		color: #f8f8f8;
		position: relative;
		left: -12rpx;
	}

	.right-top-sign {
		position: absolute;
		left: -270rpx;
		top: -320rpx;
		border: 100rpx solid $base-color;
		opacity: 0.5;
		border-radius: 50%;
		padding: 180rpx;
	}

	.left-bottom-sign {
		position: absolute;
		right: -270rpx;
		bottom: -320rpx;
		border: 100rpx solid lightskyblue;
		border-radius: 50%;
		padding: 180rpx;
	}

	.welcome {
		position: relative;
		left: 60rpx;
		top: -90rpx;
		font-size: 46rpx;
		color: #555;
		text-shadow: 1px 0px 1px rgba(0, 0, 0, .3);
	}

	.input-content {
		padding: 0 60rpx;
	}

	.input-item {
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: center;
		padding: 0 30rpx;
		background: #f8f6fc;
		height: 100rpx;
		border-radius: 4px;
		margin-bottom: 50rpx;

		&:last-child {
			margin-bottom: 0;
		}

		.row {
			width: 100%;
		}

		.tit {
			padding-right: 20rpx;
			height: 50rpx;
			line-height: 56rpx;
			color: #999;

			&.tit1 {
				font-size: 30rpx;
			}

			&.tit2 {
				font-size: 34rpx;
			}
		}

		input {
			flex: 1;
			height: 60rpx;
			font-size: 28rpx;
			color: #333;
			width: 100%;
		}
	}

	/* 其他登录方式 */
	.other-wrapper {
		display: flex;
		flex-direction: column;
		align-items: center;
		padding-top: 20rpx;
		margin-top: 80rpx;

		.line {
			margin-bottom: 40rpx;

			.tit {
				margin: 0 32rpx;
				font-size: 24rpx;
				color: #606266;
			}

			&:before,
			&:after {
				content: '';
				width: 160rpx;
				height: 0;
				border-top: 1px solid #e0e0e0;
			}
		}

		.item {
			font-size: 24rpx;
			color: #606266;
			background-color: #fff;
			border: 0;

			&:after {
				border: 0;
			}
		}

		.icon {
			width: 90rpx;
			height: 90rpx;
			margin: 0 24rpx 16rpx;
		}
	}

	.agreement {
		position: absolute;
		left: 0;
		bottom: 0;
		z-index: 1;
		width: 750rpx;
		height: 90rpx;
		font-size: 24rpx;
		color: #999;

		.iconfont {
			font-size: 30rpx;
			color: #ccc;
			margin-right: 10rpx;
			margin-top: 1px;

			&.active {
				color: $base-color;
			}
		}

		.tit {
			color: $base-color;
		}
	}
</style>
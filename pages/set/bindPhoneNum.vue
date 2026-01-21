<template>
	<view class="_main_box">
		<text class="_title_text">{{titleText}}</text>
		<text class="_hint_text">{{hintText}}</text>


		<view class="_input_box">
			<view style="width: 190rpx; display: flex;">
				<text class="_input_title">手机号</text>
				<view class="_line"></view>
			</view>

			<text class="_input_text" v-if="mobileState">{{mobile}}</text>
			<input v-else class="_input_text" style="width: 100%;" v-model="mobile" type="number" maxlength="11" placeholder="请输入号码" />
		</view>


		<view class="_input_box">
			<view style="width: 190rpx; display: flex;">
				<text class="_input_title">验证码</text>
				<view class="_line"></view>
			</view>
		
			<input class="_input_text" style="width: 100%;" v-model="code" type="number" maxlength="6"
				placeholder="请输入验证码" />
	
			<view class="_code_box" @click="getCode()">
				<text class="_code_text">{{timeText}}</text>
			</view>
		</view>

		<view class="_button_box">
			<button @click="bindPhone" class="_button">{{buttonText}}</button>
		</view>
	</view>
</template>

<script>
	import bindMobileVue from './bindMobile.vue';
	export default {
		data() {
			return {
				codeShow: false,
				timeText: '获取验证码',
				timeNum: 60,
				mobile: '',
				mobileState: false, //true 不可输入 false 可输入
				code: '',
				isBind: true, //是否绑定
				titleText: '手机号码绑定',
				hintText: '请输入手机号码和验证码进行绑定',
				buttonText: '绑定号码',
				isRegister: 0, //是否首次登录绑定
			}
		},

		onUnload() {
			if (this.isRegister == 1) { //首次注册
				uni.switchTab({
					url: '/pages/bar/home'
				});
			}
		},

		onLoad(data) {

			this.isRegister = data.isRegister;
			//首次绑定
			if (this.isRegister == 1) {
				this.titleText = '手机号码绑定';
				this.hintText = '请输入手机号码和验证码进行绑定';
			} else {
				const userInfo = uni.getStorageSync('userInfo');
				if (userInfo != null) {
					this.mobile = userInfo.mobile
					if (this.mobile) {
						this.mobileState = true;
						this.isBind = false;
						this.titleText = '解绑手机号';
						this.hintText = '请获取验证码进行修改';
						this.buttonText = '解绑号码';
					} else {
						this.titleText = '绑定手机号';
						this.hintText = '请输入新手机号码和验证码';
					}
				}
			}
		},

		methods: {
			//获取验证码
			async getCode() {
				if (this.mobile) {
					if (!this.$util.checkStr(this.mobile, 'mobile')) {
						this.$util.msg('请输入正确的手机号码！')
						return
					}
					const res = await this.$post('/ad-user/sendOuterCode', {
						phone: this.mobile
					});

					if (res != null && res.code == 200) {
						this.codeShow = false;
						this.mobileState = true;
						this.timeNum = 60;
						var interval = setInterval(() => {
							--this.timeNum
							this.timeText = this.timeNum + 's';
						}, 1000)
						setTimeout(() => {
							clearInterval(interval)
							this.codeShow = true;
							this.timeNum = 60;
							this.timeText = '获取验证码';
							if (this.isBind) {
								this.mobileState = false;
							}
						}, 60000)
					}

				} else {
					this.$util.msg('请输入手机号码!');
				}
			},

			//绑定或解绑手机号码
			async bindPhone() {
				console.log('code：' + this.code)
				if (this.code) {
					if (this.isBind) {
						const res = await this.$post('/ad-user/bind', {
							code: this.code,
							phone: this.mobile
						});
						if (res != null && res.data != null) {
							this.$util.msg('绑定成功!');
							this.saveUserData();
						}
					} else {
						const res = await this.$post('/ad-user/unbind', {
							code: this.code
						});
						if (res != null && res.data != null) {
							this.$util.msg('解除绑定成功!');
							this.saveUserData();
						}
					}

				} else {
					this.$util.msg('请输入验证码!');
				}
			},

			//重新保存用户手机号码
			saveUserData() {
				const userInfo = uni.getStorageSync('userInfo');
				if (this.isBind) {
					userInfo.mobile = this.mobile;
				} else {
					userInfo.mobile = '';
				}
				this.$store.commit('setUserInfo', userInfo);
					const userInfo2 = uni.getStorageSync('userInfo');
					console.log ("解绑后的手机号码：" + userInfo2.mobile);
				//首次登录绑定跳入驻页面
				console.log("首次登录绑定跳入驻页面 this.isRegister：" + this.isRegister)
				if (this.isRegister == 1) {

					console.log("首次登录绑定跳入驻页面 进：")
					this.navTo("/pages/ad/my/applyAdmission/applyAdmission?isRegister=" + this.isRegister, {
						login: true
					});
				} else {
					this.back();
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	._main_box {
		display: flex;
		flex-direction: column;

		padding-left: 38rpx;
		padding-right: 38rpx;
		background-color: #FFFFFF;
		width: 100%;
		height: 100%;

		._title_text {
			margin-top: 90rpx;
			font-size: 48rpx;
			font-weight: bold;
			color: #000000;
			font-family: Source Han Sans CN;
		}

		._hint_text {
			margin-top: 54rpx;
			font-size: 26rpx;
			color: #969696;
			font-family: Source Han Sans CN;
		}

		//输入框
		._input_box {
			background: #fff;
			height: 90rpx;

			border: 1px solid #EEEEEE;
			border-radius: 45rpx;
			margin-top: 40rpx;

			display: flex;
			flex-direction: row;
			align-items: center;

			._input_title {
				width: 100rpx;
				font-size: 26rpx;
				font-weight: bold;
				margin-left: 44rpx;
				color: #000000;
			}

			._line {
				margin-left: 29rpx;
				height: 20rpx;
				width: 1rpx;
				background-color: #EEEEEE;
			}

			._input_text {
				margin-right: 30rpx;
				font-size: 26rpx;
				font-weight: bold;
				margin-left: 20rpx;
				text-align: left;
				color: #000000;
				font-family: Source Han Sans CN;
			}

			._code_box {
				margin-left: auto;
				width: 400rpx;
				background: #FF6F2E;
				height: 70rpx;
				//border: 1px solid #FF6F2E;
		
				border-radius: 35rpx;
				display: flex;
				margin-right: 12rpx;
				justify-content: center;
				align-items: center;

				._code_text {
					font-size: 26rpx;
					color: #FFFFFF;
					font-family: Source Han Sans CN;
				}
			}
		}

		//按钮
		._button_box {

			height: auto;
			width: 100%;
			margin-top: 100rpx;
			margin-bottom: 34rpx;

			._button {
				border-radius: 40rpx;
				height: 80rpx;
				font-weight: bold;
				font-family: Source Han Sans CN;
				font-size: 28rpx;
				color: #FFFFFF;
				background-color: #FF6F2E;
			}
		}
	}
</style>
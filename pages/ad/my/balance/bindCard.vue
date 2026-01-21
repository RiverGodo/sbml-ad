<template>
	<view class="cash">
		<view class="cash_t">
			<view class="cash_t1">
				绑定银行卡
			</view>
			<view class="cash_t2">
				请绑定持卡人本人的银行卡
			</view>
		</view>
		<view class="cash_m">
			<view class="cash_m_s w_flex_center">
				开户名称
				<input placeholder="请输入开户名称" type="text" v-model="userName">
			</view>
			<view class="cash_m_s w_flex_center">
				银行名称
				<input placeholder="请输入银行名称" type="text" v-model="name">
			</view>
			<view class="cash_m_s w_flex_center">
				支行名称
				<input placeholder="请输入支行名称" type="text" v-model="branch">
			</view>
			<view class="cash_m_s w_flex_center">
				银行卡号
				<input placeholder="请输入银行卡号" type="number" v-model="number">
			</view>
			<view class="cash_m_s w_flex_center">
				<text>验证码</text>
				<input style="text-align: left;" placeholder="请输入验证码" type="number" maxlength="6" v-model="code">

				<view class="code_box" @click="getCode()">{{codeHint}}</view>
				<!-- <mix-code class="mixcode" style=" color:#969696; background-color: #E1E1E1; height: 1rpx;"/> -->
			</view>
		</view>
		<view @click="confirm()" class="cash_b">
			绑定
		</view>


		<pop-hint ref="hintPop" affaimText="去绑定" affaimJumpUrl="/pages/set/bindPhoneNum" contentText="是否去绑定手机号码?"
			cancelJumpUrl="-1"></pop-hint>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				name: '',
				branch: '',
				number: '',
				userName: '',
				code: '',
				codeHint: '获取验证码',
				timeNum: 60,
			}
		},

		onShow() {
			this.getUserAdEnter();
		},

		methods: {

			//获取用户信息
			async getUserAdEnter() {
				const res = await this.$get('/ad-user/session');
				if (res != null && res.data != null) {
					if (!res.data.mobile) {
						this.$refs.hintPop.open();
					}
				}
			},
			//获取验证码
			async getCode() {
				const res = await this.$post('/ad-user/sendInnerCode');
				if (res != null && res.code == 200) {
					this.timeNum = 60;
					var interval = setInterval(() => {
						--this.timeNum
						this.codeHint = this.timeNum + 's';
					}, 1000)
					setTimeout(() => {
						clearInterval(interval)
						this.timeNum = 60;
						this.codeHint = '获取验证码';
					}, 60000)
				} else if (res.code == -3) {
					this.$refs.hintPop.open();
				}
			},


			async confirm() {
				if (this.$util.isEmpty(this.name)) {
					this.$util.msg('请正确输入银行名称');
					this.$refs.confirmBtn.stop();
					return;
				}
				if (this.$util.isEmpty(this.branch)) {
					this.$util.msg('请正确输入支行名称');
					this.$refs.confirmBtn.stop();
					return;
				}
				if (this.$util.isEmpty(this.number) || this.number.length < 9) {
					this.$util.msg('请正确输入银行卡号');
					this.$refs.confirmBtn.stop();
					return;
				}
				if (this.$util.isEmpty(this.userName)) {
					this.$util.msg('请正确输入开户名称');
					this.$refs.confirmBtn.stop();
					return;
				}
				if (this.$util.isEmpty(this.code)) {
					this.$util.msg('请正确输入验证码');
					this.$refs.confirmBtn.stop();
					return;
				}
				// await this.$post("/user-bank/del");
				await this.$post("/ad-user-bank/save", {
					name: this.name,
					branch: this.branch,
					number: this.number,
					userName: this.userName,
					code: this.code
				});
				this.$util.msg('添加成功');
				setTimeout(() => {
					this.back();
				}, 1000);
			}
		}
	}
</script>

<style lang="scss" scoped>
	.mixcode {
		padding: 30rpx 20rpx;
		border-radius: 8rpx;
	}

	.cash {
		background-color: #FFFFFF;
		height: 100%;
	}

	.cash_b {
		position: fixed;
		bottom: 23rpx;
		left: 0;
		right: 0;
		width: 690rpx;
		height: 80rpx;
		background: #FF712D;
		border-radius: 40rpx;
		margin: auto;
		font-size: 28rpx;
		font-family: Source Han Sans CN;
		font-weight: bold;
		color: #FFFFFF;
		line-height: 80rpx;
		text-align: center;
	}

	.cash_m {
		margin-top: 75rpx;

		.cash_m_s {
			margin: 0 30rpx;
			border: 1px solid #EEEEEE;
			border-radius: 20rpx;
			padding: 30rpx;
			margin-bottom: 40rpx;
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #000000;
			justify-content: space-between;

			input {
				margin-left: 20rpx;
				text-align: right;
			}

			text {
				width: 100rpx;
				min-width: 100rpx;
			}

			.cash_m_s_s {
				width: 160rpx;
				height: 60rpx;
				background: #E1E1E1;
				border-radius: 8rpx;
				margin-left: auto;
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #969696;
				line-height: 60rpx;
				text-align: center;
			}
		}
	}

	.cash_t {
		text-align: center;

		.cash_t1 {
			padding-top: 80rpx;
			font-size: 48rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #000000;
			margin-bottom: 44rpx;
		}

		.cash_t2 {
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #000000;
		}
	}

	.code_box {
		width: 160rpx;
		height: 60rpx;
		background: #E1E1E1;
		border-radius: 8rpx;
		color: #969696;
		font-size: 26rpx;
		display: flex;
		align-items: center;
		justify-content: center;
	}
</style>
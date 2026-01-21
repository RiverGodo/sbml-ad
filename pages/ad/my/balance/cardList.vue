<template>
	<view class="cl">
		<view v-if="cardList.length <= 0"  @click="jumpBankCard()" class="empty_card_box">
			<image class="empty_card_image" src="../../../../static/images/ad/icon/ad_add_icon.png"></image>
			<text style="margin-top: 30rpx; color: #969696; font-size: 26rpx;">暂未绑定银行卡</text>
		</view>
		<view @click="back()" v-for="(item,index) in cardList" :key="index" class="cl_s">
			<view @click.stop="delCard(item.id)" class="cl_s_f">解绑</view>
			<view class="cl_s_t">
				<view class="cl_s_t_1">
					{{item.name}}
				</view>
				<view class="cl_s_t_2">
					{{item.branch}}
				</view>
			</view>
			<view class="cl_s_n">
				{{item.number}}
			</view>
		</view>
		<!-- <button v-if="cardList.length === 0" @click="navTo('pages/ad/my/balance/bindCard')" class="cl_b"
			type="default">添加银行卡</button> -->
		<button @click="jumpBankCard()" class="cl_b" type="default">添加银行卡</button>


	</view>
</template>

<script>
	// import common from '../../../static/js/common';
	export default {
		data() {
			return {
				colorList: ['#4C60F3', '#57BEA1', '#EB574C', '#FF712D'],
				cardList: []
			}
		},
		onShow() {
			this.init();
		},
		methods: {
			//获取银行卡信息
			async init() {
				const res = await this.$get("/ad-user-bank/get");
				console.log(res);
				if (res.data && !this.cardList.length) {
					this.cardList.push(res.data)
				}
			},

			//跳绑定银行卡页面
			async jumpBankCard() {
				this.navTo("/pages/ad/my/balance/bindCard", {
					login: true
				});
			},

			delCard(id) {
				console.log(id);
				var that = this
				uni.showModal({
					confirmText: "解绑",
					content: "是否解绑银行卡",
					title: "温馨提示",
					success: async function(res) {
						if (res.confirm) {
							const res2 = await that.$post('/ad-user-bank/del')
							//	common.showToast('')
							that.$util.msg("解绑成功");
							setTimeout(() => {
								that.back();
							}, 1000)
						} else if (res.cancel) {
							console.log('用户点击取消');
						}
					}
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.cl {
		background: #F6F6F6;
		height: 100vh;
		padding-top: 40rpx;
		
		//空银行卡
		.empty_card_box {
			height: 261rpx;
			background: #FFFFFF;
			border: 1px solid #FF712D;
			border-radius: 20rpx;
			margin: 0rpx 30rpx;
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
			
			.empty_card_image {
				width: 41rpx;
				height: 40rpx;
			}
		}
		
		.cl_b {
			width: 690rpx;
			height: 80rpx;
			background: #FF712D;
			border-radius: 40rpx;
			font-size: 28rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #FFFFFF;
			line-height: 80rpx;
			text-align: center;
			margin: 0 auto;
			margin-top: 100rpx;
		}

		.cl_s_t {
			margin-left: 128rpx;
			padding-top: 42rpx;

			.cl_s_t_1 {
				font-size: 30rpx;
				font-family: Source Han Sans CN;
				font-weight: bold;
				color: #FFFFFF;
			}

			.cl_s_t_2 {
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #FFFFFF;
			}
		}

		.cl_s_n {
			margin-left: 128rpx;
			margin-top: 44rpx;
			font-size: 36rpx;
			font-family: Arial;
			font-weight: bold;
			color: #FFFFFF;
		}

		.cl_s {
			background: #ffffff;
			margin: 0 auto;
			width: 690rpx;
			height: 260rpx;
			background: #EB574C;
			border-radius: 20rpx;
			position: relative;

			.cl_s_f {
				position: absolute;
				right: 0;
				width: 119rpx;
				height: 50rpx;
				background: rgba(0, 0, 0, 0.2);
				// opacity: 0.2;
				border-radius: 0 20rpx 0 20rpx;
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #FFFFFF;
				text-align: center;
				line-height: 50rpx;
			}
		}
	}
</style>
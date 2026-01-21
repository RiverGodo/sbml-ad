<template>
	<view class="wrapper">
		<!-- <common-wx-header name="交易广场" /> -->
		<view :style="'background-image: url('+ backImg +');background-size: 100% 100%;background-repeat: no-repeat;'"
			class="wrapper_back">
			<view class="wrapper_img">
				<image :src="cdn_ad + '/static/ad/ad_deal_bg.png'" class="wrapper_i" />
			</view>
			<view class="wrapper_main">
				<view class="wrapper_main_t">
					请输入购买数量
				</view>
				<view class="wrapper_main_m">
					<input v-model="value" class="wrapper_main_m_i" placeholder="请输入数量" type="number" />
				</view>
				<mix-button ref="confirmBtn" marginTop="37rpx" style="width: 710rpx;" text="确  认"
					@onConfirm="handleBuy" />
			</view>
		</view>
		<mix-loading v-if="loading"></mix-loading> 
	</view>
</template>

<script>
	import MescrollMixin from "@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-mixins.js";

	export default {
		mixins: [MescrollMixin], 
		data() {
			return {
				loading: false,
				value: '',
				selIndex: 0,
				dataList: [], //商品列表
				upOption: {
					page: {
						size: 20
					},
					noMoreSize: 1,
					textNoMore: "我也是有底线的~",
					empty: {
						icon: '/static/images/empty/default.png'
					},
				},
				cdn_ad: this.$cdn_ad,
				backImg: this.$cdn_ad + '/static/ad/ad_moeny_bg.png',
			}
		},
		methods: {
			handleBuy() {
				if (!this.$util.isLogin()) {
					this.navTo('/pages/auth/login', {
						login: false
					});
					this.$refs.confirmBtn.stop();
					return
				}
				
				if (!this.value) {
					this.$util.msg('请输入购买数量');
					this.$refs.confirmBtn.stop();
					return;
				}
				uni.showModal({
					title: '温馨提示',
					content: '下单之后可能会匹配多个商户卖单，您确认购买吗？',
					confirmColor: "#FF6F2E",
					showCancel: true,
					success: async (res) => {
						if (res.confirm) {
							let res = await this.$post('/ad-buy-order/buy', {
								amount: this.value,
								way: 1,
								role: 1
							});
							this.navTo('/pages/ad/dealSquare/adExchange?id=' + res.data + "&number=" + this.value, {
								login: true
							}) 
						} else {
							this.$refs.confirmBtn.stop();
						}
					}
				});
			},

		}
	}
</script>

<style lang="scss" scoped>
	view,
	text {
		// line-height: 1.8;
	}

	page {
		background: $bg-color;
	}

	.wrapper {
		background: #fff;
		height: 100%;
		overflow: hidden;

		image {
			display: block;
			width: 100%;
		}

		.wrapper_back {
			width: 100%;
			height: 340rpx;
			padding-top: 25rpx;
		}

		.wrapper_img {
			width: 710rpx;
			height: 360rpx;
			// padding-top: 25rpx;
			border-radius: 10rpx;
			overflow: hidden;
			margin: 0 20rpx;

			.wrapper_i {
				width: 100%;
				height: 100%;
			}
		}

		.wrapper_main {
			.wrapper_main_t {
				font-size: 28rpx;
				font-family: Source Han Sans CN;
				font-weight: 700;
				color: #010101;
				// line-height: 48rpx;
				margin-left: 22rpx;
				margin-top: 54rpx;
				margin-bottom: 34rpx;
			}

			.wrapper_main_m {
				width: 710rpx;
				height: 71rpx;
				background: #FFFFFF;
				border: 1px solid #C5C5C5;
				border-radius: 35rpx;
				margin: 0 auto;

				.wrapper_main_m_i {
					height: 100%;
					// width: 100%;
					margin: 0 34rpx;
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
				}
			}
		}
	}

	.title {
		background-color: #fff;
		height: 80rpx;
		line-height: 80rpx;
		padding: 0 20rpx;
		font-size: 30rpx;
		color: #666;
		font-weight: bold;
	}

	.top {
		padding-top: 20rpx;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.item {
		margin-bottom: 20rpx;
		width: 340rpx;
		border-radius: 10rpx;

		&.official {
			width: 500rpx;

			.subject {
				background-color: $base-color;
			}
		}

		.subject {
			background-color: orange;
			text-align: center;
			padding: 10rpx;
			font-size: 28rpx;
			color: #fff;
		}

		.desc {
			padding-bottom: 20rpx;
			background-color: #fff;
			border-radius: 0 0 40rpx 40rpx;
			text-align: center;
			line-height: 100rpx;
			font-size: 24rpx;
			color: #999;

			.btn {
				margin: 0 auto;
				width: 100rpx;
				height: 60rpx;
				line-height: 60rpx;
				text-align: center;
				background-color: $base-color;
				color: #fff;
				border-radius: 40rpx;
				font-size: 24rpx;
			}
		}

	}

	.ads {
		padding: 20rpx;
		display: flex;
		flex-wrap: wrap;

		.item {
			margin-left: 30rpx;

			&:nth-child(2n + 1) {
				margin-left: 0;
			}

			.desc {
				.btn {
					background-color: orange;
				}
			}
		}
	}
</style>
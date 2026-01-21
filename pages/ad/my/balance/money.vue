<template>
	<view class="_main_box">
		<!--顶部余额-->
		<view class="_balance_box" :style="'background-image: url('+ bg +')'">
			<view class="_balance_text_box">
				<text class="_balance_hint">我的余额(元)</text>
				<text class="_balance_moeny">{{wallet.money}}</text>
			</view>

			<view class="_withdraw_deposit_box" @click="jumpWithdrawDeposit()">
				<text class="_withdraw_deposit_text">提现</text>
			</view>
		</view>

		<view class="_balance_list_box">
			<text class="_balance_text">收益流水</text>
			<mescroll-uni ref="mescrollRef" :bottombar="false" :up="upOption" height="69%" @down="downCallback"
				@init="mescrollInit" @up="loadDataList">

				<view v-for="(item,index) in dataList" :key="index" class="_list">
					<view class="_item_box">
						<view class="_item_other_box">
							<text class="_item_left_text">{{item.note}}</text>
							<text class="_item_right_text" style="color: #FC5531;">{{item.usable}}</text>
						</view>

						<view class="_item_other_box">
							<text class="_item_left_text"
								style="color: #969696; font-weight: normal;">交易时间:{{ new Date(item.createTime) | date }}</text>
							<text class="_item_right_text" style="color: #969696;">余额:{{item.latestUsable}}</text>
						</view>
					</view>
				</view>

			</mescroll-uni>
		</view>

	</view>
</template>

<script>
	import MescrollMixin from "@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-mixins.js";

	export default {
		mixins: [MescrollMixin],
		data() {
			return {
				cdn_ad: this.$cdn_ad,
				bg: this.$cdn_ad + '/static/ad/ad_balance_details_bg.png',
				wallet: {
					money: '--',
				},
				dataList: [],
				upOption: {
					page: {
						size: 10
					},
					noMoreSize: 1,
					textNoMore: "我也是有底线的~",
					empty: {
						icon: '/static/images/empty/default.png'
					},
				}
			}
		},
		onLoad() {
			this.getMoney();
		},
		methods: {
			//跳余额页面
			jumpWithdrawDeposit() {
				if (this.wallet.money > 0) {
					this.navTo("/pages/ad/my/balance/withdraw", {
						login: true
					})
				} else {
					this.$util.msg('暂无余额可提现');
				}
			},



			async getMoney() {
				const res = await this.$get('/wallet/balance');
				this.wallet.money = res.data.cash;
			},
			async loadDataList(e) {
				const res = await this.$get('/wallet/listMoneyLog', {
					currentPage: e.num,
					pageSize: e.size,
				}, {}, () => {
					this.mescroll.endErr()
				});
				let curPageData = res.data.records;
				let curPageLen = curPageData.length;
				let totalSize = res.data.total;
				if (e.num === 1) this.dataList = [];
				this.dataList = this.dataList.concat(curPageData);
				this.mescroll.endBySize(curPageLen, totalSize);
			}
		}
	}
</script>

<style lang="scss" scoped>
	._main_box {
		height: 100%;
		background-color: #F6F6F6;
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: 20rpx;

		._balance_box {
			width: 710rpx;
			height: 300rpx;
			flex-direction: row;
			border-radius: 20rpx;
			background-size: 100% 100%;
			display: flex;
			flex-direction: row;
			align-items: center;
			padding-left: 50rpx;
			padding-right: 50rpx;
			flex-shrink: 0;

			._balance_text_box {
				flex-direction: column;
				display: flex;

				align-items: flex-start;

				._balance_hint {
					font-size: 26rpx;
					color: #FFFFFF;
					font-family: Source Han Sans CN;
				}

				._balance_moeny {
					text-overflow: ellipsis;
					width: 450rpx;
					white-space: nowrap; //文本强制不换行；
					text-overflow: ellipsis; //文本溢出显示省略号；
					overflow: hidden; //溢出的部分隐藏；
					// webkit-line-clamp: 1;s
					word-break: break-all;
					// -webkit-box-orient: vertical; 
					margin-top: 27rpx;
					font-size: 80rpx;
					color: #FFFFFF;
					font-weight: bold;
					font-family: Source Han Sans CN;

				}
			}

			._withdraw_deposit_box {
				border: 1px solid #FFFFFF;
				margin-left: auto;
				width: 156rpx;
				height: 72rpx;
				border-radius: 36rpx;
				display: flex;
				justify-content: center;
				align-items: center;

				._withdraw_deposit_text {
					font-size: 26rpx;
					color: #FFFFFF;
					font-family: Source Han Sans CN;
				}
			}
		}


		//余额清单
		._balance_list_box {
			background-color: #FFFFFF;
			margin-top: 30rpx;
			border-radius: 20rpx;
			height: 100%;
			padding: 30rpx;
			width: 100%;

			._balance_text {
				font-size: 26rpx;
				color: #000;
				font-family: Source Han Sans CN;
				font-weight: bold;
			}

			._list {
				border-bottom: 1px solid #EEEEEE;

				padding-bottom: 30rpx;
				margin-top: 36rpx;

				._item_box {
					display: flex;
					flex-direction: column;
					margin-top: 11rpx;

					._item_other_box {
						display: flex;
						flex-direction: row;
						width: 100%;
						margin-top: 20rpx;

						._item_left_text {
							font-size: 26rpx;
							color: #000;
							font-family: Source Han Sans CN;
							font-weight: bold;

							overflow: hidden;
							text-overflow: ellipsis;
							white-space: nowrap;
						}

						._item_right_text {
							font-size: 26rpx;
							color: #000;
							margin-left: auto;
							font-family: Source Han Sans CN;
							font-weight: bold;
						}
					}
				}

			}

		}
	}

	.abl {
		margin: 0 20rpx;
		padding-top: 20rpx;

		.abl_b {
			position: fixed;
			left: 0;
			right: 0;
			bottom: 0;
			width: 100%;
			height: 98rpx;
			background: #FFFFFF;
			box-shadow: 0rpx 0rpx 3rpx 0rpx rgba(0, 0, 0, 0.14);
			display: flex;
			align-items: center;
			justify-content: center;

			.abl_b1_m {
				width: 711rpx;
				height: 81rpx;
				background: #01CF79;
				border: 1px solid #EEEEEE;
				border-radius: 40rpx;
				text-align: center;
				line-height: 80rpx;
				font-size: 28rpx;
				font-family: Source Han Sans CN;
				font-weight: bold;
				color: #FFFFFF;
				overflow: hidden;
			}

			.abl_b2_m {
				width: 711rpx;
				height: 81rpx;
				background: #FFFFFF;
				border: 1px solid #EEEEEE;
				border-radius: 40rpx;
				text-align: center;
				font-size: 28rpx;
				font-family: Source Han Sans CN;
				font-weight: bold;
				overflow: hidden;

				.abl_b2_m_l {
					width: 50%;
					color: #01CF79;
				}

				.abl_b2_m_r {
					width: 50%;
					background: #01CF79;
					height: 100%;
					color: #FFFFFF;
					align-items: center;
					justify-content: center;
					display: flex;
				}
			}
		}

		.abl_m {
			width: 100%;
			background-color: #FFFFFF;
			padding-bottom: 120rpx;
			margin-top: 46rpx;

			.abl_m_t {
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: bold;
				color: #000000;
				margin-bottom: 19rpx;
			}

			.abl_m_m {
				background: #FFFFFF;
				border: 1px solid #eee;
				border-radius: 20rpx;
			}

			.abl_m_m_s {
				border-bottom: 1px solid #EEEEEE;
				padding: 0 30rpx;
				padding-bottom: 30rpx;
				margin-top: 36rpx;

				.abl_m_m_s_t {
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					color: #000000;
					justify-content: space-between;
					margin-bottom: 22rpx;

					.txt {
						padding-right: 20rpx;
						line-height: 40rpx;
					}

					text {
						font-size: 26rpx;
						font-family: Arial;
						font-weight: bold;
						color: #FC5531;
					}
				}

				.abl_m_m_s_b {
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					color: #969696;
					justify-content: space-between;
				}
			}
		}

		.abl_t {
			// margin-top: 20rpx;
			width: 710rpx;
			height: 240rpx;

			border-radius: 20rpx;
			justify-content: space-around;
			text-align: center;

			.abl_t_s {
				width: 50%;

				.abl_t_s_t {
					font-size: 56rpx;
					font-family: Arial;
					font-weight: bold;
					color: #FFFFFF;
					margin-bottom: 35rpx;
				}

				.abl_t_s_b {
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					color: #FFFFFF;
				}

			}

		}
	}
</style>
<template>
	<view class="_main_box">
		<view class="_main_box">
			<mix-tabs ref="mixtab" :tabList="['全部','申请中','正在处理','已到账','已取消']" @changeTab="changeTab"></mix-tabs>
		</view>

		<mescroll-uni  ref="mescrollRef" :bottombar="false" :up="upOption" @down="downCallback" @init="mescrollInit"
			@up="loadDataList" height="95%">

			<view v-for="(item, index) in dataList" :key="index" class="_list_box">
				<view class="_item_box">
					<view class="_money_state_box">
						<view class="_money_box">
							<text class="_money_hint">提现金额：</text>
							<text class="_money_text">￥{{ item.amount }}</text>
						</view>
						<text class="_state_text">{{getwithdrawDepositState(item.status)}}</text>
					</view>

					<view class="_line"></view>

					<view class="_other_box">
						<text class="_other_hint">提现手续费：</text>
						<text class="_other_text" style="color: #FF6A2F;">￥{{item.fees}}</text>
					</view>

					<view class="_other_box">
						<text class="_other_hint">到账金额：</text>
						<text class="_other_text"
							style="color: #FF6A2F;">￥{{parseFloat(item.amount - item.fees).toFixed(2)}}</text>
					</view>

					<view class="_other_box">
						<text class="_other_hint">提现账号：</text>
						<text class="_other_text">{{getBankCard(item.bank)}}</text>
					</view>

					<view class="_other_box">
						<text class="_other_hint">提现时间：</text>
						<text class="_other_text">{{ new Date(item.createTime) | date }}</text>
					</view>

					<!--状态 0-等待提现 1-正在处理 2-提现成功 3-用户撤销 4-系统撤销-->
					<view class="_other_box" v-if="item.status == 3 || item.status == 4">
						<text class="_other_hint">原&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;因：</text>
						<text class="_other_text">{{item.cancelReason}}</text>
					</view>

					<view class="_other_box" v-if="item.status == 2">
						<text class="_other_hint">到账时间：</text>
						<text class="_other_text">{{ new Date(item.updateTime) | date }}</text>
					</view>


					<view class="_button_box" v-if="item.status == 1 || item.status == 0">
						<view class="_line"></view>
						<view class="_button" @click="submitAction(item)">
							<text class="_button_text">取消申请</text>
						</view>
					</view>
				</view>
			</view>
			<!-- <view v-for="(item, index) in dataList" :key="index" class="moneyWithdrawRecord-item">
        <view class="moneyWithdrawRecord-item-title">
          <text class="moneyWithdrawRecord-item-title-time">{{ new Date(item.createTime) | date }}</text>
          <view class="moneyWithdrawRecord-item-title-status" @click="submitAction(item)">
            <text>{{ item.statusStr }}</text>
            <text v-if="item.status === 0" class="cancel">撤销</text>
          </view>
        </view>
        <view class="moneyWithdrawRecord-item-content">
          <view class="row">
            <text>提现金额</text>
            <text>{{ item.amount }}</text>
          </view>
          <view class="row">
            <text>手续费</text>
            <text>{{ item.fees }}</text>
          </view>
          <view class="row">
            <text>到账金额</text>
            <text class="important">{{ parseFloat(item.amount - item.fees).toFixed(2) }}</text>
          </view>
        </view>
        <view v-show="item.status === 4" class="cancelReason">撤销原因：{{ item.cancelReason }}</view>
      </view> -->
		</mescroll-uni >
	</view>
</template>

<script>
	import MescrollMixin from '@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-mixins.js'

	export default {
		mixins: [MescrollMixin],
		data() {
			return {
				dataList: [],
				selIndex: null,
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
			}
		},
		methods: {
			changeTab(index) {
				if (index == 0) {
					index = null;
				} else if (index == 4) {
					index = 3;
				} else {
					index = index - 1;
				}
				this.selIndex = index;
				this.mescroll.resetUpScroll();
			},


			async loadDataList(e) {
				let param = {};
				if (this.selIndex != null) {
					param = {
						currentPage: e.num,
						pageSize: e.size,
						type: this.selIndex,
					};
				} else {
					param = {
						currentPage: e.num,
						pageSize: e.size,

					};
				}

				const res = await this.$get('/ad-withdraw-log/list', param,{

				}, {}, () => {
					this.mescroll.endErr()
				});
				let curPageData = res.data.records;
				let curPageLen = curPageData.length;
				let totalSize = res.data.total;
				//设置列表数据
				if (e.num === 1) this.dataList = [];
				this.dataList = this.dataList.concat(curPageData);
				this.mescroll.endBySize(curPageLen, totalSize);
			},
			submitAction(item) {
				uni.showModal({
					title: '温馨提示',
					content: '您确认撤销提现申请吗？',
					confirmColor: "#FC5C39",
					success: (res) => {
						if (res.confirm) {
							this.cancelAction(item);
						}
					}
				});
			},
			async cancelAction(item) {
				await this.$post("/ad-withdraw-log/cancel", {
					id: item.id
				});
				this.$util.msg('撤销成功');
				this.mescroll.resetUpScroll();
			},

			//解析获取银行卡信息
			getBankCard(backMsg) {
				var back = '--';
				console.log('解析获取银行卡信息:' + backMsg)
				let b = backMsg.split('|');
				//"洪 | 中国银行 | 东莞支行 | 454545454548532"
				if (b && b.length == 4) {
					back = b[3];
				}
				return back;
			},

			//获取提现状态 状态 0-等待提现 1-正在处理 2-提现成功 3-用户撤销 4-系统撤销
			getwithdrawDepositState(state) {
				switch (state) {
					case 0: {
						return '申请中';
					}
					break
					case 1: {
						return '正在处理';
					}
					break
					case 2: {
						return '提现成功';
					}
					break
					default:
						return '已取消';
				}
			}

		}
	}
</script>

<style lang="scss" scoped>
	view,
	text {
		line-height: 1.8;
	}

	._main_box {
		width: 100%;
		height: 100%;
		background-color: #F6F6F6;
		display: flex;
		flex-direction: column;

		.top_bar {
			width: 100%;
			height: 100rpx;
			background-color: #FFF;
		}

		._list_box {
			margin: 20rpx;
			background-color: #fff;
			border-radius: 10rpx;

			._item_box {
				width: 710rpx;

				background-color: #fff;
				border-radius: 20rpx;
				padding: 30rpx;
				display: flex;
				flex-direction: column;

				._money_state_box {
					display: flex;
					flex-direction: row;

					._money_box {
						display: flex;
						flex-direction: row;

						._money_hint {
							font-size: 26rpx;
							color: #000000;
							font-weight: bold;
							font-family: Source Han Sans CN;
						}

						._money_text {
							font-size: 26rpx;
							color: #FF6A2F;
							font-weight: bold;
							font-family: Source Han Sans CN;
						}
					}

					._state_text {
						font-size: 26rpx;
						color: #FF6A2F;
						font-family: Source Han Sans CN;
						margin-left: auto;
					}
				}

				._line {
					width: 100%;
					height: 1rpx;
					background-color: #E2E2E2;
					margin-top: 26rpx;
				}

				._other_box {
					display: flex;
					flex-direction: row;
					margin-top: 13rpx;
					margin-bottom: 13rpx;

					._other_hint {
						font-size: 26rpx;
						color: #969696;
						font-family: Source Han Sans CN;

					}

					._other_text {
						font-size: 26rpx;
						color: #000000;
						font-family: Source Han Sans CN;
						margin-left: auto;
					}
				}

				._button_box {
					display: flex;
					flex-direction: column;

					._button {
						margin-top: 20rpx;
						width: 163rpx;
						height: 50rpx;
						border: 1rpx solid #FF6A2F;
						border-radius: 25rpx;
						box-shadow: 0rpx 0rpx 3rpx 0rpx rgba(0, 0, 0, 0.14);
						justify-content: center;
						display: flex;
						align-items: center;
						margin-left: auto;

						._button_text {
							font-size: 24rpx;
							color: #FF6A2F;
							font-family: Source Han Sans CN;

						}
					}
				}
			}
		}
	}

	.moneyWithdrawRecord-item {
		margin: 20rpx 30rpx 0 30rpx;
		padding: 20rpx 30rpx 0 30rpx;
		background-color: #fff;
		border-radius: 10rpx;

		.moneyWithdrawRecord-item-title {
			display: flex;
			flex-direction: row;
			justify-content: space-between;
			align-items: center;
			width: 100%;
			border-bottom: 1rpx solid $line-color;
			padding-bottom: 20rpx;

			.moneyWithdrawRecord-item-title-time {
				color: #999;
				text-align: left;
				font-size: 28rpx;
			}

			.moneyWithdrawRecord-item-title-status {
				display: flex;
				flex-direction: row;
				align-items: center;

				text {
					font-size: 28rpx;

					&:nth-child(1) {
						color: #333;
					}

					&:nth-child(2) {
						color: $base-color;
					}
				}

				.cancel {
					border-left: 4rpx solid #ccc;
					padding-left: 10rpx;
					margin-left: 10rpx;
				}
			}
		}

		.moneyWithdrawRecord-item-content {
			padding: 20rpx 0;
			width: 100%;

			text {
				color: #000;
				text-align: left;
				font-size: 28rpx;

				&:first-child {
					color: #666;
				}

				&.important {
					color: $base-color;
				}
			}

			view {
				line-height: 50rpx;
				width: 100%;
				justify-content: space-between;
			}
		}

		.cancelReason {
			padding: 20rpx 0rpx;
			border-top: 1px solid $line-color;
			display: flex;
			font-size: 24rpx;
			color: #999;
		}
	}
</style>
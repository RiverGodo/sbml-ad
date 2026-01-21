<template>
	<view class="ol">
		<mix-tabs ref="mixtab" :tabList="['全部','待付款','已完成','已取消']" @changeTab="changeTab"></mix-tabs>
		<view class="ol_m">
			<mescroll-uni ref="mescrollRef" :bottombar="false" :up="upOption" height="90%" @down="downCallback"
				@init="mescrollInit" @up="loadDataList">
				<view v-for="(item, index) in cashList" :key="item.id" class="ol_m_s"
					@click="navTo('/pages_store/order/buyOrder/orderDetail?id=' + item.id, {login: true})">
					<view class="ol_m_l" style="display: flex; flex-direction: column;">
						<view class="ol_m_s_t w_flex_center">订单号：{{ item.orderNo }}
							<text>{{item.statusStr}}</text>
						</view>
						<view class="ol_m_s_m">

							<view class="ol_m_s_m_s">
								<text>购买数量：</text>
								{{ item.number }} 张
							</view>
							<view class="ol_m_s_m_s" style="color: #F40000;">
								<text>购买总额：</text>
								￥{{ item.totalMoney }}
							</view>
							<!-- 	<view v-if="item.orderNo" class="ol_m_s_m_s">
								<text>订单编号：</text>
								{{ item.orderNo }}
							</view> -->
							<!--  0-待付款 1-已完成 2-已取消 -->
							<view class="ol_m_s_m_s">
								<text>下单时间：</text>
								{{ new Date(item.createTime) | date }}
							</view>
							<view v-if="item.status == 1" class="ol_m_s_m_s">
								<text>支付时间：</text>
								{{ new Date(item.payTime) | date }}
							</view>
							<view v-if="item.status == 1" class="ol_m_s_m_s">
								<text>支付方式：</text>{{item.payTypeStr}}
							</view>
						</view>
					</view>
					
					<view class="ol_m_l" style="margin-top: 26rpx; ">
						<view v-if="item.status == 2" class="ol_m_s_m_s" style="margin-bottom: 0rpx;" >
							<text>取消原因：</text>{{item.cancelReason}}
						</view>
					</view>
					
					<view class="operation_box">
						<view v-if="item.status == 0" class="ol_m_r_c" @click="openCancelPop(item.id)">
							取消订单
						</view>
						<view v-if="item.status == 0" class="ol_m_r"
							@click.stop="navTo('/pages/ad/dealSquare/adExchange?id=' + item.id + '&number=' + item.number)">
							去支付
						</view>
					</view>
				</view>
			</mescroll-uni>
			<uni-popup ref="cancelPop" type="bottom" @change="cancelSelectPopClick">
				<view v-if="cancelState" class="cancel_reason_box">
					<text class="cancel_title">取消订单</text>
					<text class="cancel_hint_text">请选择取消订单的原因（必选）：</text>

					<view class="cancel_list_box">
						<radio-group class="value checked" style="font-size: 13px;">
							<view v-for="(item,index) in cancelReason" :key="index" @click="selectCancelReason(item)">
								<label class="radio">
									<radio color="#FF6A2F" style="margin-top: 20rpx; color: black;" 
										:value="item.reason">{{item.reason}}</radio>
								</label>
							</view>
						</radio-group>
					</view>
					<view class="affirm_button" @click="affirmCancelOrder()">提交</view>
				</view>
			</uni-popup>
			<!-- <uni-popup ref="popup" type="center">
				<view class="popup_c">
					<view class="popup_c_t">温馨提示</view>
					<view class="popup_c_m">您仍可以继续支付这笔订单，确定要撤销吗？</view>
					<view class="popup_c_b w_flex_center">
						<view class="popup_c_b_s b_s_l" @click="$refs.popup.close()">取消</view>
						<view class="popup_c_b_s b_s_r" @click="confirm()">确认</view>

					</view>
				</view>
			</uni-popup> -->
		</view>
	</view>
</template>

<script>
	import MescrollMixin from "@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-mixins.js";

	export default {
		mixins: [MescrollMixin],
		data() {
			return {
				cancelReason: [{
					reason: '不想要了',
				}, {
					reason: '商品错选/多选',
				}, {
					reason: '价格高了',
				}, {
					reason: '没用/少用/错用优惠',
				}],
				cancelReasonText: '', //选择的取消原因
				cancelOrderId: '', //取消订单ID
				cashList: [],
				cdn: this.$cdn,
				selIndex: 0,
				cancelState : true,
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
		onLoad(options) {
			let s = options.s;
			if (s) {
				this.selIndex = s * 1 + 1;
			}
		},
		onShow() {
			this.mescroll && this.mescroll.resetUpScroll();
		},
		mounted() {
			this.$refs.mixtab.selIndex = this.selIndex
		},
		methods: {
			changeTab(index) {
				this.selIndex = index;
				this.mescroll.resetUpScroll();
			},
			async loadDataList(e) {
				let param = {
					currentPage: e.num,
					pageSize: e.size,
					role: 1
				};
				if (this.selIndex !== 0) {
					param.status = this.selIndex - 1;
				}
				const res = await this.$get('/ad-buy-order/list', param, {
					showLoading: true
				}, () => {
					this.mescroll.endErr()
				});
				let curPageData = res.data.records;
				let curPageLen = curPageData.length;
				let totalSize = res.data.total;
				// //设置列表数据
				if (e.num === 1) this.cashList = [];
				this.cashList = this.cashList.concat(curPageData);
				this.mescroll.endBySize(curPageLen, totalSize);
			},

			//取消订单 
			openCancelPop(id) {
				this.cancelReasonText = '';
				this.$refs.cancelPop.open();
				this.cancelOrderId = id;
			},

			//选择取消的原因
			selectCancelReason(item) {
				console.log('选择取消原因：' + item.reason)
				this.cancelReasonText = item.reason;

			},
			
			//取消订单弹窗状态 
			cancelSelectPopClick (val) {
				this.cancelState = val.show;
				
			},

			//确认取消
			async affirmCancelOrder() {
				if (this.cancelReasonText) {
					this.$refs.cancelPop.close();
					let res = await this.$post('/ad-buy-order/cancel', {
						id: this.cancelOrderId,
						note: this.cancelReasonText,
					});
					
					this.mescroll.resetUpScroll();
				} else {
					this.$util.msg('请选择取消原因');
				}
		
			},
		}
	}
</script>

<style lang="scss" scoped>
	.cancel_reason_box {
		background: #FFFFFF;
		border-radius: 30rpx 30rpx 0rpx 0rpx;
		padding: 48rpx 30rpx 30rpx 30rpx;
		display: flex;
		flex-direction: column;

		.cancel_title {
			font-size: 36rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #000000;
		}

		.cancel_hint_text {
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #969696;
			margin-top: 27rpx;
		}

		.cancel_list_box {
			display: flex;
			flex-direction: column;
			margin-top: 20rpx;
		}

		.affirm_button {
			width: 100%;
			margin-top: 30rpx;
			height: 80rpx;
			border: 1px solid #FF6F2E;
			background: #FF6F2E;
			border-radius: 40rpx;
			font-size: 30rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #FFF;
			display: flex;
			align-items: center;
			justify-content: center;
			text-align: center;
		}
	}

	.popup_c {
		width: 584rpx;
		height: 346rpx;
		background: #FFFFFF;
		border-radius: 20rpx;
		position: relative;

		.popup_c_t {
			font-size: 28rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #23283B;
			text-align: center;
			padding-top: 40rpx;
			margin-bottom: 32rpx;
		}

		.popup_c_m {
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #969696;
			line-height: 48rpx;
			margin: 0 52rpx;
		}

		.popup_c_b {
			justify-content: space-around;
			border-top: 1px solid #EEEEEE;
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			position: absolute;
			width: 100%;
			left: 0;
			right: 0;
			bottom: 0;

			.popup_c_b_s {
				width: 50%;
				text-align: center;
				padding-top: 24rpx;
				padding-bottom: 22rpx;
			}

			.b_s_l {
				color: #969696;
				border-right: 1px solid #EEEEEE;
			}

			.b_s_r {
				color: #FC5531;
				border-left: 1px solid #EEEEEE;
			}
		}
	}
	
	.ol_m_s_m_s {
		font-size: 26rpx;
		font-family: Source Han Sans CN;
		font-weight: 400;
		color: #000000;
		margin-bottom: 30rpx;
	
		text {
			color: #969696;
		}
		
		text_money {
			color: #F40000;
		}
	}

	.ol_m {
		background-color: #F6F6F6;

		.ol_m_s {
			background: #FFFFFF;
			border-radius: 20rpx;
			margin: 0 20rpx;
			margin-top: 22rpx;
			margin-bottom: 25rpx;
			padding: 25rpx;
			justify-content: space-between;
			position: relative;


			.ol_m_s_t {
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #FC5531;
				justify-content: space-between;
				font-size: 28rpx;
				font-family: Source Han Sans CN;
				font-weight: bold;
				color: #010101;
				border-bottom: 1px solid #E2E2E2;
				padding-bottom: 22rpx;
				margin-bottom: 33rpx;

				text {
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					color: #FC5531;
				}

			}

			.ol_m_s_m {
				border-bottom: 1px solid #E2E2E2;

				
			}

			.operation_box {
				margin-top: 14rpx;
				display: flex;
				justify-content: flex-end;

				.ol_m_r {
					margin-left: 20rpx;
					width: 128rpx;
					height: 50rpx;
					background: #FF6F2E;
					border-radius: 25rpx;
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					color: #FFFFFF;
					text-align: center;
					line-height: 48rpx;

				}

				.ol_m_r_c {
					margin-left: 20rpx;
					width: 128rpx;
					height: 50rpx;
					border: 1px solid #FF6F2E;
					background: #FFFFFF;
					border-radius: 25rpx;
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					color: #FF6F2E;
					text-align: center;
					line-height: 48rpx;

				}
			}

		}
	}
</style>
<template>

	<view class="_main_box">

		<view class="_back_box"></view>

		<view class="_content_box">
			<!-- <view class="_bar_title_box">
				<text class="iconfont" style="color: #FFFFFF;" @click="returnPage()">&#xe629;</text>
				<text class="_bar_title_text">支付订单</text>
			</view> -->
			<common-wx-header name="支付订单" backColor="transparent" titleColor="#FFFFFF" isPossessReturn="true"
				style="width: 100%;" />
			<!--订单信息-->
			<view class="_play_order_message_box">
				<text class="_residue_time">支付剩余时间 {{timeText}}</text>
				<view class="_play_money_box">
					<text class="_money_icon">￥</text>
					<text class="_money_text">{{money}}</text>
				</view>
				<text class="_residue_time">购买数量：{{number}}</text>
			</view>

			<!--支付方式-->
			<view class="_list_box">
				<radio-group class="value checked" style="font-size: 13px;">

					<view v-for="(item,index) in payWays" :key="index" class="_item_box" @click="selectPay(item)">
						<image class="_play_type_icon" :src="getPayIcon(item.type)">
						</image>
						<view class="_play_text_box">
							<text class="_play_name">{{getPlayText(item.type)}}</text>
							<text class="_other_text">{{getPlayOtherText(item.type)}}</text>
						</view>

						<view class="_radio_box">

							<label class="radio">
								<radio color="#FF6A2F" :value="String(item)" :checked="item.select" />
							</label>
						</view>
					</view>
				</radio-group>
			</view>
			<view class="_button">
				<mix-button ref="confirmBtn" text="确认支付" @onConfirm="handlePay()"></mix-button>
			</view>

		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				payType: '', //存的是单选按钮选中的value值,性别值
				number: '',
				payWays: [],
				cdn: this.$cdn,
				id: 0,
				money: '--',
				usable: '0',
				orders: [],
				timeNum: 0, //倒计时剩余多少秒
				timeText: '', //计算的时间文本
				timer: null, //定时器
			}
		},
		onLoad(option) {
			this.id = option.id;
			this.number = option.number;
			console.log('去支付 订单ID：' + this.id + "  number：" + option.number);
			this.getOrder();
		},


		onUnload() {
			if (this.timer) {
				clearTimeout(this.timer);
				this.timer = null;
			}
		},
		methods: {
			async getOrder() {
				let res = await this.$get('/ad-buy-order/getBuyMsg', {
					id: this.id
				});
				this.orders = res.data.orders;
				this.money = res.data.money;
				//this.payWays = res.data.payWays;
				for (var i in res.data.payWays) {
					this.payWays.push({
						type: res.data.payWays[i],
						select: false
					});
				}

				this.usable = res.data.usable;
				this.timeNum = res.data.time;

				this.orderCountdown();
			},
			showPopup(type) {

				this.$refs.popup.open()
			},

			//返回
			returnPage() {
				this.back();
				clearInterval(this.timer);
			},


			//获取支付方式ICON  0-微信 1-余额
			getPayIcon(item) {
				if (item == 0) {
					return '../../../static/images/ad/play/ad_wechat_play_icon.png';
				} else if (item == 1) {
					return '../../../static/images/ad/play/ad_balance_play_icon.png';
				}
			},

			//获取支付方式的补充文本
			getPlayOtherText(item) {
				if (item == 0) {
					return '使用微信支付';
				} else if (item == 1) {
					return '可用余额：' + this.usable;
				}
			},

			//获取支付的类型文本
			getPlayText(item) {
				if (item == 0) {
					return '微信支付';
				} else if (item == 1) {
					return '余额支付';
				}

			},

			radioChange(evt) {
				console.log("evt:" + evt.detail.value.type);
				this.payType = evt.detail.value.type;
			},

			selectPay(item) {
				console.log("选择支付类型 type：" + item.type)
				for (var i in this.payWays) {
					if (this.payWays[i].type == item.type) {
						this.payWays[i].select = true;
						this.payType = item.type;
					} else {
						this.payWays[i].select = false;
					}
				}
			},

			async handlePay() {
				if (this.$util.isEmpty(this.payType)) {
					this.$util.msg('请选择支付方式');
					this.$refs.confirmBtn.stop();
					return;
				}
				let res = await this.$post('/ad-buy-order/pay', {
					payWay: this.payType,
					id: this.id
				});

				console.log("支付成：" + this.payType)
				if (this.payType == 1) {
					uni.redirectTo({
						url: '/pages/ad/dealSquare/adSuccess?id=' + this.id
					})
				} else {
					//调用微信官方支付接口弹出付款界面,输入密码扣款

					console.log('支付参数:' + JSON.stringify(res.data));
					let orderInfo = {
						"timeStamp": String(res.data.timestamp),
						"nonceStr": res.data.nonceStr,
						"package": 'prepay_id=' + res.data.prepayId,
						"signType": 'MD5',
						"paySign": res.data.sign,
						"provider": 'wxpay'
					}
					uni.requestPayment({
						...orderInfo,
						success: (e) => {
							console.log('success:' + JSON.stringify(e));
							// success:{"errMsg":"requestPayment:ok"}
							if (e.errMsg === "requestPayment:ok") {
								//已支付
								uni.redirectTo({
									url: '/pages/ad/dealSquare/adSuccess?id=' + this.id
								})
							} else {
								//未支付
							}
							// console.log('success:' + JSON.stringify(e));
						},
						fail: (err2) => {
							// fail:{"errMsg":"requestPayment:fail cancel"}
							console.log('fail:' + JSON.stringify(err2));
						}
					});


				}


			},

			//订单倒计时
			orderCountdown() {

				if (this.timeNum > 0) {
					this.timer = setInterval(() => {
						--this.timeNum;
						this.countDown(this.timeNum);
						console.log("订单倒计时1：" + this.timeNum + "  timeText:" + this.timeText)
					}, 1000)
				} else {
					clearInterval(this.timer);
				}

			},

			// 定义倒计时
			countDown(endtime) {
				//判断倒计时是否为0，如果为零即可清楚计时器
				if (endtime <= 0) {
					clearInterval(this.timer)
					this.timeText = "00:00";
					this.back();
				}
				this.timeText = this.$util.orderTimeString(endtime);
			},

		}
	}
</script>

<style lang="scss" scoped>
	._main_box {
		background-color: #F6F6F6;
		height: 100%;

		._back_box {
			width: 100%;
			height: 480rpx;
			background: linear-gradient(to right, #FF6B2E, #FFA727);
		}


		._content_box {
			width: 100%;
			height: 100%;
			display: flex;
	
			position: absolute;
			left: 0;
			top: 0;
			flex-direction: column;
			align-items: center;

			//顶部标题 返回
			._bar_title_box {
				width: 100%;
				display: flex;
				flex-direction: row;
				margin-top: 80rpx;
				align-items: center;

				._return_icon {
					width: 20rpx;
					height: 20rpx;
				}

				._bar_title_text {
					width: 100%;
					align-items: center;
					font-size: 36rpx;
					color: #FFF;
					font-weight: bold;
					margin-right: 20rpx;
					text-align: center;
				}
			}

			//支付订单信息
			._play_order_message_box {
				display: flex;
				flex-direction: column;
				
				align-items: center;

				._residue_time {
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					color: #FFFFFF;
					margin-top: 10rpx;
				}

				._play_money_box {
					display: flex;
					flex-direction: row;
					margin-top: 30rpx;
					align-items: flex-end;

					._money_icon {
						font-size: 36rpx;
						font-family: Source Han Sans CN;
						font-weight: bold;
						color: #FFFFFF;
						margin-bottom: 5rpx;
					}

					._money_text {
						font-size: 72rpx;
						font-family: Source Han Sans CN;
						font-weight: bold;
						color: #FFFFFF;
					}
				}


			}

			//支付方式
			._list_box {
				display: flex;
				flex-direction: column;

				margin-top: 20rpx;

				._item_box {
					background: #FFFFFF;
					border-radius: 20rpx;
					padding: 40rpx;
					width: 690rpx;
					margin-top: 38rpx;
					display: flex;
					flex-direction: row;

					._play_type_icon {
						width: 38rpx;
						height: 38rpx;
					}

					._play_text_box {
						display: flex;
						flex-direction: column;
						margin-left: 20rpx;

						._play_name {
							font-size: 36rpx;
							font-family: Source Han Sans CN;
							font-weight: bold;
							color: #000000;
						}

						._other_text {
							font-size: 26rpx;
							font-family: Source Han Sans CN;
							font-weight: 400;
							margin-top: 17rpx;
							color: #969696;
						}
					}

					._radio_box {
						width: 40rpx;
						height: 40rpx;

						margin-left: auto;
					}
				}
			}

			._button {
				display: flex;
				margin-top: auto;
				margin-bottom: 20rpx;

			}
		}

	}

	.popup_m {
		.popup_m_t {
			width: 710rpx;
			// height: 115.2rpx;
			background: #FFFFFF;
			margin: 0 auto;
			border-radius: 20rpx;

			.popup_m_t_t {
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #969696;
				// line-height: 31rpx;
				text-align: center;
				padding-top: 31rpx;
				margin-bottom: 24rpx;
			}

			.popup_m_t_s {
				justify-content: center;
				border-bottom: 1px solid #E2E2E2;
				padding-bottom: 30rpx;
				padding-top: 30rpx;

				.popup_m_t_s_i {
					width: 50rpx;
					height: 50rpx;
					margin-right: 10rpx;
				}
			}
		}

		.popup_m_b {
			width: 710rpx;
			height: 115.2rpx;
			background: #FFFFFF;
			margin: 0 auto;
			margin-bottom: 11rpx;
			margin-top: 21rpx;
			border-radius: 20rpx;
			font-size: 36rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #FC5531;
			line-height: 115.2rpx;
			text-align: center;
		}
	}

	.round_head {
		background: #01CF79;
		overflow: auto;
	}

	.round_head_m {
		padding: 30rpx 20rpx;
		height: 100%;
	}

	.ae_s {
		background: rgba(255, 255, 255, 0.5);
		border: 1px solid #C5C5C5;
		border-radius: 20rpx;
		padding: 25rpx;
		margin-bottom: 26rpx;
		justify-content: space-between;

		.ae_s_l {
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #000000;
		}

		.ae_s_r {
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #969696;

			.ae_s_r_i {
				width: 50rpx;
				height: 50rpx;
				margin-right: 14rpx;
			}
		}

		.ae_s_t {
			margin-bottom: 25rpx;
			display: flex;
			align-items: flex-start;

			.ae_s_t_i {
				width: 201rpx;
				height: 151rpx;
				margin-right: 22rpx;
			}

			.ae_s_t_r {
				.ae_s_t_r_t {
					font-size: 28rpx;
					font-family: Source Han Sans CN;
					font-weight: 500;
					color: #000000;
					line-height: 48rpx;
					margin-bottom: 14rpx;
				}

				.ae_s_t_r_b {
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					color: #969696;

					.ae_s_t_r_s {
						margin-bottom: 14rpx;
					}
				}
			}
		}

		.ae_s_b {
			display: flex;
			align-items: flex-end;
			justify-content: space-between;
			border-top: 1px solid #E2E2E2;
			padding-top: 17rpx;
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #000000;
		}
	}

	.ex_btn {
		position: fixed;
		bottom: 32rpx;
		left: 20rpx;
		right: 20rpx;
		background: #FFFFFF;
		border: 1px solid #E2E2E2;
		border-radius: 49rpx;
		width: 711rpx;
		height: 99rpx;
		justify-content: space-between;

		.ex_btn_l {
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #000000;
			margin-left: 28rpx;
		}

		.ex_btn_m {
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #969696;
		}

		.ex_btn_r {
			width: 262rpx;
			height: 98rpx;
			background: #969696;
			border-radius: 0 49rpx 49rpx 0;
			font-size: 36rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #FFFFFF;
			text-align: center;
			line-height: 98rpx;

			&.active {
				background: $base-color;
			}
		}
	}
</style>
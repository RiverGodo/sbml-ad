<template v-if="init">
	<view class="_main_box">
		<view class="_me">
		<!-- 	<view class="_setting_box" @click="jumpSetting()">
				<image :src="(cdn_ad + '/static/ad/ad_setting_icon.png')" class="_setting_icon" />
			</view> -->

			<!--用户信息-->
			<view class="_user_message" @click="jumpSettingUserMsg()">
				<image :src="userHeadImg? (cdn_ad + userHeadImg) :  (cdn_ad + '/static/ad/ad_default_icon.png')"
					class="_user_heard_icon" />
				<view class="_user_message_identity">
					<!--姓名 身份 -->
					<view class="_user_name_box">
						<view class="_user_name">{{userName}}</view>
						<view v-if="checkStatus == 2" :style="'background-image: url('+ backImg +');'"
							class="_user_identity_box">
							<!-- <image :src= "cdn_ad + '/static/ad/ad_identity.png'" class="_user_identity"></image> -->
							<view class="_user_identity_name">广告主</view>
						</view>
					</view>
					<view v-if="userData.id" class="_compile">AID：{{userData.id}}</view>
				</view>
			</view>

			<!--余额-->
			<view class="_balance_box">
				<view :style="'background-image: url('+ balanceMoney +');'" class="_balance_money"
					@click="jumpBalance()">
					<text class="_balance_money_text">余额</text>
					<text class="_balance_money_num">{{cash}}</text>
					<text class="_balance_money_hint">余额可以进行提现</text>
				</view>

				<view :style="'background-image: url('+ adBalanceBg +');'" class="_balance_money"
					@click="jumpAdBalance()">
					<text class="_balance_money_text">广告卡余额|（张）</text>
					<text class="_balance_money_num">{{adCard}}</text>
					<text class="_balance_money_hint" style="color: #C2C2FF;">广告卡可以用来推广</text>
				</view>
			</view>

			<!--其他-->
			<view class="_vessel_box">
				<view class="_other_box" @click="jumpSellAdOrder()">
					<image :src="cdn_ad + '/static/ad/ad_sell_order_icon.png'" class="_other_icon"></image>
					<text class="_other_text">出售广告卡订单</text>
					<view class="_other_more">
						<image src="../../static/images/my/ad_more.png" class="_other_icon"></image>
					</view>
				</view>

				<view class="_other_box" @click="jumpBuyAdOrder()">
					<image :src="cdn_ad + '/static/ad/ad_buy_order_icon.png'" class="_other_icon"></image>
					<text class="_other_text">购买广告卡订单</text>
					<view class="_other_more">
						<image src="../../static/images/my/ad_more.png" class="_other_icon"></image>
					</view>
				</view>



				<view class="_other_box" @click="jumpApplyAdmission()">
					<image :src="cdn_ad + '/static/ad/ad_apply_for_admission.png'" class="_other_icon"></image>
					<text class="_other_text">申请入驻</text>
					<view class="_other_more">
						<image src="../../static/images/my/ad_more.png" class="_other_icon"></image>
					</view>
				</view>

				<view class="_other_box" @click="navTo('/pages/ad/my/portrait', {login: true})">
					<image :src="cdn_ad + '/static/ad/ad_portrait_right_m_icon.png'" class="_other_icon"></image>
					<text class="_other_text">肖像权管理</text>
					<view class="_other_more">
						<image src="../../static/images/my/ad_more.png" class="_other_icon"></image>
					</view>
				</view>
				
				
				<view class="_other_box" @click="jumpSetting()">
					<image :src="cdn_ad + '/static/ad/ad_setting_icon.png'" class="_other_icon"></image>
					<text class="_other_text">设置</text>
					<view class="_other_more">
						<image src="../../static/images/my/ad_more.png" class="_other_icon"></image>
					</view>
				</view>
			</view>
		</view>
	</view>



</template>

<script>
	export default {

		onLoad() {

		},

		onShow() {
			console.log('首页')
			this.getUserMsg();
			
		},

		data() {
			return {
				init: false,
				session: {},
				cdn_ad: this.$cdn_ad,
				cdn: this.$cdn,
				userName: "未登录",
				userHeadImg: '',
				userData: {}, //用户信息
				checkStatus: 0, //广告主状态 0-未入驻 1-待审核 2-审核通过 3-已驳回
				backReason: '', //驳回理由
				backImg: this.$cdn_ad + "/static/ad/ad_identity.png",
				balanceMoney: this.$cdn_ad + "/static/ad/ad_money_balance.png",
				adBalanceBg: this.$cdn_ad + "/static/ad/ad_balance_bg.png",
				cash: 0.00,
				adCard: 0.00,
			}
		},
		methods: {
			//设置用户信息
			jumpSettingUserMsg() {
				this.navTo("/pages/set/info", {
					login: true
				})
			},

			//设置
			jumpSetting() {
				this.navTo("/pages/set/setting", {
					login: true
				})
			},

			//余额详情页面
			jumpBalance() {
				this.navTo("/pages/ad/my/balance/money", {
					login: true
				})
			},

			//广告卡余额页面
			jumpAdBalance() {
				this.navTo("/pages/ad/my/adBalance/adBalanceList", {
					login: true
				});
			},

			//跳出售广告卡订单
			jumpSellAdOrder() {
				this.navTo("/pages/ad/my/order/saleOrder/orderList", {
					login: true
				});
			},

			//跳购买广告卡订单 
			jumpBuyAdOrder() {
				this.navTo("/pages/ad/my/order/buyOrder/orderList", {
					login: true
				});
			},

			//跳申请入驻
			jumpApplyAdmission() {
				// 0-未入驻 1-待审核 2-审核通过 3-已驳回
				if (this.checkStatus == 0) {
					this.navTo("/pages/ad/my/applyAdmission/applyAdmission", {
						login: true
					});
				} else if (this.checkStatus == 1 || this.checkStatus == 3) {
					this.navTo("/pages/ad/my/applyAdmission/enterResult?checkStatus=" + this.checkStatus + "&backReason=" +
						this.backReason, {
							login: true
						});
				} else {
					this.$util.msg('当前用户已通过申请');
				}

			},

			//获取用户信息
			async getUserMsg() {
				const res = await this.$get('/ad-user/session');
				if (res != null && res.data != null) {
					if (res.data.isLogin) {
						this.userHeadImg = res.data.headImg;
						this.userName = res.data.nickName;
						this.checkStatus = res.data.checkStatus;
						this.userData = res.data;
						this.backReason = res.data.backReason;
						this.$store.commit('setUserInfo', res.data);
						this.getBalance();
					} else {
							this.$store.commit('setToken', '');
						this.initializeData ();
					}
				} else {
					this.initializeData ();
				}
			},

			//获取资产总览
			async getBalance() {
				const res = await this.$get('/wallet/balance');
				if (res != null && res.data != null) {
					this.cash = res.data.cash;
					this.adCard = res.data.adCard;
				}
			},
			
			//初始化数据
			initializeData () {
				this.userHeadImg = '';
				this.userName = '未登录';
				this.checkStatus = 0;
				this.userData = {};
				this.cash = 0.00;
				this.adCard = 0.00;
			},
		}
	}
</script>

<style lang="scss" scoped>
	._main_box {
		width: 100%;
		height: 100%;
		background: #FFFFFF;
	}

	._me {
		padding: 120rpx 25rpx 25rpx 25rpx;
		flex-direction: column;
		._setting_box {
			display: flex;
			justify-content: flex-end;
			margin-top: 90rpx;
			._setting_icon {
				background: #FFFFFF;
				width: 41.7rpx;
				height: 41.7rpx;
			}
		}

		//用户信息
		._user_message {
			
			display: flex;
			flex-direction: row;
			margin-top: 25rpx;
			margin: 7.5rpx;

			._user_heard_icon {
				width: 135rpx;
				height: 135rpx;
				border-radius: 50%;
			}

			._user_message_identity {
				display: flex;
				flex-direction: column;
				margin-left: 25rpx;
				justify-content: center;

				._user_name_box {
					display: flex;
					flex-direction: row;
					align-items: center;

					._user_name {
						font-size: 48rpx;
						font-family: Source Han Sans CN;
						font-weight: bold;
						color: #000000;
					}

					._user_identity_box {
						display: flex;
						background-size: 100% 100%;

						text-align: center;
						margin-left: 12rpx;
						height: 31rpx;
						// width: 101rpx;
						align-items: center;


						._user_identity_name {
							font-size: 18rpx;
							margin-left: 34rpx;
							margin-right: 10rpx;
							font-family: Source Han Sans CN;
							color: #FCD205;
						}
					}



				}

				._compile {
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					margin-top: 27rpx;
					color: #969696;
				}
			}
		}

		//余额
		._balance_box {
			display: flex;
			margin-top: 39rpx;
			justify-content: space-between;

			._balance_money {
				display: flex;

				background-size: 100% 100%;
				width: 325rpx;
				height: 160rpx;
				flex-direction: column;
				justify-content: center;
				padding-left: 36rpx;

				._balance_money_text {
					font-size: 22rpx;
					color: #969696;
					font-family: Source Han Sans CN;
				}

				._balance_money_num {
					font-size: 48rpx;
					color: #000000;
					font-weight: bold;
					font-family: Source Han Sans CN;
					margin-top: 12rpx;

					white-space: nowrap; //文本强制不换行；
					text-overflow: ellipsis; //文本溢出显示省略号；
					overflow: hidden; //溢出的部分隐藏；
				}

				._balance_money_hint {
					font-size: 22rpx;
					color: #F3D172;
					font-family: Source Han Sans CN;
					margin-top: 12rpx;
				}
			}



		}

		//其他
		._vessel_box {

			display: flex;
			flex-direction: column;

			._other_box {
				margin-top: 73rpx;
				margin-bottom: 9rpx;
				display: flex;
				flex-direction: row;
				align-items: center;

				._other_icon {
					width: 36rpx;
					height: 36rpx;
					background-size: 100% 100%;
				}

				._other_text {
					font-size: 28rpx;
					color: #232323;
					font-weight: bold;
					margin-left: 14rpx;
					font-family: Source Han Sans CN;
				}

				._other_more {
					display: flex;
					justify-content: flex-end;
					margin-left: auto;
				}

			}
		}
	}
</style>
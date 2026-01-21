<template>
	<view class="_main_box">
		<view class="_bg" :style="'background-image: url('+ bg +')'" />

		<view class="_content_box">
			<common-wx-header name="余额提现" backColor="transparent" titleColor="#FFFFFF" isPossessReturn="true" />
			<!-- <view class="_bar_title_box">
				<text class="iconfont" style="color: #FFFFFF;" @click="back()">&#xe629;</text>
				<text class="_bar_title_text">余额提现</text>
			</view> -->

			<!--余额-->
			<view class="_money_box">
				<text class="_money_hint">可提现金额（元）</text>
				<view class="_money_text_box">
					<text class="_money_text">{{params.cash}}</text>
					<view class="_withdraw_deposit_box" @click="jumpWithdrawDeposit()">
						<text class="_withdraw_deposit_text">提现记录</text>
					</view>
				</view>
			</view>

			<!--提现框-->
			<view class="_wilthdraw_box">
				<view class="_wilthdraw_hint_box">
					<view class="_wilthdraw_text_box">
						<text class="_wilthdraw_hint">提现手续费：</text>
						<text class="_wilthdraw_text">{{params.fee}}%</text>
					</view>

					<view v-if="arrivalAmount > 0" class="_wilthdraw_text_box" style="margin-left: auto;">
						<text class="_wilthdraw_hint">到账金额：</text>
						<text class="_wilthdraw_text">{{arrivalAmount}}元</text>
					</view>
				</view>

				<view class="_input_box">
					<text class="_money_icon">￥</text>
					<input v-model="num" :placeholder=" '最小提现数量：' + params.min" class="_money_input" type="number"
						@input="codeNumBlurMoney()" />
					<text class="_all_text" @click="allAction">全部提现</text>
				</view>

				<view class="_line"></view>

				<view class="_bank_card_box" style="margin-top: 20rpx;">
					<text class="_bank_hint">卡类型</text>

					<view class="_bank_card_box" style="margin-left: auto;" @click="jumpBankCard()">
						<text class="_bank_hint">{{bankCardMsg}}</text>
						<text class="iconfont">&#xe601;</text>
					</view>
				</view>
			</view>

			<mix-button ref="confirmBtn" marginTop="60rpx" text="申请提现" @onConfirm="openPop"></mix-button>
		</view>

		<!--提现验证码弹窗-->
		<uni-popup ref="popup" type="center" @change="maskClick">
			<view class="_pop_box">
				<text class="_pop_title_text">填写验证码</text>
				<text class="_pop_hint">验证码已发送至{{mobile}}</text>

				<view class="_code_box">

					<view class="phone_code_single_codeinput">
						<view v-for="(item,index) in 6" :key="index" @click="codefocusFun(index)"
							:style="(index == code.length? 'background-color:#FEF2F2;':'color: #313131;background-color:#eee; line-height: 0.8;')">

							<text v-if="code[index]" style="margin-top: -5rpx;">{{code[index]}}</text>
						</view>
					</view>


				</view>
				<view class="_code_button_box" @click="getCode()">
					<view class="_code_button_text" >{{timeText}}</view>
				</view>
				<view class="_phone_code_single_cinput">
					<input class="_phone_code_text" adjust-position="false" auto-blur="true" @blur="codeNumBlurFun"
						@input="codeNumInputFun" :focus="focus" v-model="code" type="number" maxlength="6" />
				</view>

			</view>
		</uni-popup>
		<pop-hint ref="hintPop" affaimText="去绑定" affaimJumpUrl="/pages/set/bindPhoneNum" contentText="是否去绑定手机号码?"
			cancelJumpUrl="-1"></pop-hint>
	</view>

</template>

<script>
	export default {
		components: {},

		data() {
			return {
				arrivalAmount: 0, //实际能到账的金额
				params: {
					min: '--',
					cash: '--',
					fee: 0
				},
				num: '',
				code: ['', '', '', '', '', ''],
				bg: this.$cdn_ad + '/static/ad/ad_moeny_bg.png',
				bankCardMsg: '绑定银行卡',

				//弹窗
				isReget: false, // 判断是否显示 ‘重新获取’按钮    
				timer: null, // 定时器
				isOpenPop: false,
				timeNum: 60, // 时间
				timeText: '', //倒计时
				focus: true, // 焦点
				isCode: true, // ‘确定’按钮是否禁用
				mobile: '', //手机号码
			}
		},

		onShow() {
			this.getBankCard();
			this.getParams();
			this.getUserAdEnter();
		},
		onLoad() {

		},

		methods: {
			//提现参数
			async getParams() {
				const res = await this.$get("/ad-withdraw-log/withdrawParams");
				this.params = res.data;
			},

			//获取用户信息
			async getUserAdEnter() {
				const res = await this.$get('/ad-user/session');
				if (res != null && res.data != null) {
					if (!res.data.mobile) {
						this.$refs.hintPop.open();
					} else {
						this.mobile = res.data.mobile;
					}
				}
			},

			//获取银行卡
			async getBankCard() {
				this.bankCardMsg = '绑定银行卡';
				const res = await this.$get("/ad-user-bank/get");
				if (res != null && res.data != null) {
					if (res.data.number && res.data.name) {
						let subStr = res.data.number.substr(res.data.number.length - 4, res.data.number.length)
						this.bankCardMsg = res.data.name + '(' + subStr + ')';
					}
				}
			},

			//跳至银行卡页面
			async jumpBankCard() {
				this.navTo("/pages/ad/my/balance/cardList", {
					login: true
				});
			},

			//提现记录
			jumpWithdrawDeposit() {
				this.navTo('/pages/ad/my/balance/withdrawLog');
			},

			allAction() {
				this.num = this.params.cash + "";
				this.codeNumBlurMoney();
			},

			//输入验证码弹窗
			openPop() {
				if (this.bankCardMsg == '绑定银行卡') {
					this.$util.msg('请先绑定银行卡号');
					this.$refs.confirmBtn.stop();
					return;
				}

				const userInfo = uni.getStorageSync('userInfo');
				if (userInfo != null && !userInfo.mobile) {
					this.$util.msg('请先绑定手机号码');
					this.$refs.confirmBtn.stop();
					return;
				}

				if (this.$util.isEmpty(this.num)) {
					this.$util.msg('请填写提现数量');
					this.$refs.confirmBtn.stop();
					return;
				}
				if (this.num * 1 < this.params.min * 1) {
					this.$util.msg('最小提现数量为：' + this.params.min);
					this.$refs.confirmBtn.stop();
					return;
				}
				this.timeNum = 60;
				this.timeText = '获取验证码';
				this.code = '';
				this.$refs.popup.open('center');
				this.$refs.confirmBtn.stop();
				this.isOpenPop = true;
				// 页面初始化进来库位获取焦点
				this.focus = true
				this.getCode();
			},

			//获取验证码
			async getCode() {
				if (this.timeText == '重新获取验证码' || this.timeText == '获取验证码') {
					//请求验证码
					clearInterval(this.timer);
					const res = await this.$post('/ad-user/sendInnerCode');
					if (res != null && res.code == 200) {
						this.timer = setInterval(() => {
							--this.timeNum;
							console.log("倒计时")
							this.timeText = this.timeNum + '秒后可重新发送';
						}, 1000)
						setTimeout(() => {
							clearInterval(this.timer)
							this.timeNum = 60;
							this.timeText = '重新获取验证码';
						}, 60000)
					}
				}
			},

			//计算可提现到账的钱
			codeNumBlurMoney(e) {
				if (this.num) {
					// 截取当前数据到小数点后两位
					let tempVal = parseFloat(this.num * (1 - this.params.fee)).toFixed(4)
					this.arrivalAmount = tempVal.substring(0, tempVal.length - 2)
				}
			},

			maskClick() {
				console.log('弹窗状态1111')

			},
			/**
			 * 输入框输入事件 
			 **/
			codeNumInputFun(e) {
				let val = e.detail.value
				this.code = val
				if (val.length == 6) {
					this.isCode = false;

					this.confirm();
				} else this.isCode = true
			},

			/**
			 * 输入框失去焦点事件 
			 **/
			codeNumBlurFun(e) {
				let val = e.detail.value
				this.focus = false
				if (val.length == 6)
					this.isCode = false
				else this.isCode = true
			},

			/**
			 * 输入框点击事件
			 * @param {Number} index 当前点击框索引
			 **/
			codefocusFun(index) {
				this.focus = true
			},

			/**
			 * 按钮点击事件
			 * */
			submitFun() {
				console.log("确认更换手机号")
			},

			showKeyboard() {
				uni.showKeyboard({
					defaultValue: '',
					maxLength: 20,
					multiple: false,
					confirmHold: true,
					fixed: true,
					success: () => {},
					fail: () => {},
					complete: () => {}
				})
			},

			//确认提现
			async confirm() {
				if (this.$util.isEmpty(this.code)) {
					this.$util.msg('请输入验证码');
					this.$refs.confirmBtn.stop();
					return;
				}
				const res = await this.$post("/ad-withdraw-log/withdraw", {
					amount: this.num,
					code: this.code,
				});
				this.$util.msg("提现申请已提交");
				this.$refs.popup.close();
				setTimeout(() => {
					this.navTo('/pages/ad/my/balance/withdrawLog');
				}, 1000);
			}
		}
	}
</script>

<style lang="scss" scoped>
	view,
	text {
		//line-height: 1.8;
	}


	._phone_code_single_cinput {
		width: 200%;
		height: 90rpx;
		position: absolute;
		margin-top: 180rpx;
		top: 0;
		left: 0;
		margin-left: -200rpx;
		// visibility: hidden;
		background-color: transparent;

		// background-color:#fff000;
		._phone_code_text {
			// color: #FFF;
			font-size: 30rpx;
			color: transparent;
			text-shadow: 0 0 0 red;
			width: 100%;
			height: 70rpx;
			// caret-color:#FEF2F2;
			letter-spacing: 80;
		}
	}

	._main_box {
		background-color: #F6F6F6;
		width: 100%;
		height: 100%;

		._bg {
			width: 100%;
			height: 476rpx;
			background-size: 100% 100%;
		}

		//详情
		._content_box {
			width: 100%;
			display: flex;


			position: absolute;
			left: 0;
			top: 0;
			flex-direction: column;

			//顶部标题 返回
			._bar_title_box {
				width: 100%;
				display: flex;
				flex-direction: row;
				margin-top: 56rpx;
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

			//余额 提现记录
			._money_box {
				padding-left: 30rpx;
				display: flex;
				flex-direction: column;
				position: relative;


				._money_hint {
					font-size: 26rpx;
					color: #FFFFFF;
					font-family: Source Han Sans CN;
				}

				._money_text_box {
					flex-direction: row;
					display: flex;
					align-items: center;
					height: 100rpx;

					._money_text {
						position: absolute;

						font-size: 80rpx;
						color: #FFFFFF;
						font-weight: bold;
						font-family: Source Han Sans CN;

						white-space: normal;
						text-overflow: ellipsis;
						overflow: hidden;
					}


					._withdraw_deposit_box {
						border: 1px solid #FFFFFF;
						margin-left: auto;
						width: 196rpx;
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
			}

			//提现
			._wilthdraw_box {
				width: 690rpx;
				margin-left: 30rpx;
				background-color: #FFF;
				border-radius: 20rpx;
				margin-top: 52rpx;
				padding: 30rpx;

				._wilthdraw_hint_box {
					display: flex;
					flex-direction: row;

					._wilthdraw_text_box {
						display: flex;
						flex-direction: row;

						._wilthdraw_hint {
							font-size: 26rpx;
							color: #969696;
							font-family: Source Han Sans CN;
						}

						._wilthdraw_text {
							font-size: 26rpx;
							color: #000000;
							font-family: Source Han Sans CN;
						}
					}

				}


				._input_box {
					display: flex;
					flex-direction: row;
					height: 151rpx;
					align-items: flex-end;

					._money_icon {
						font-weight: bold;
						font-size: 60rpx;
						color: #000000;
						margin-bottom: 20rpx;
					}

					._money_input {
						width: auto;
						width: 400rpx;
						flex-grow: 1;
						font-size: 40rpx;
						margin-left: 20rpx;
						height: 88rpx;
						padding-right: 20rpx;
						color: #FF712D;
						margin-bottom: 10rpx;
					}

					._all_text {

						font-size: 26rpx;
						color: #FF712D;
						margin-left: auto;
						margin-bottom: 30rpx;
					}
				}

				._line {
					height: 1rpx;
					background: #FF712D;
					border: 1px solid #ACACAC;
					opacity: 0.3;
				}

				//银行卡			
				._bank_card_box {
					display: flex;
					flex-direction: row;
					align-items: center;

					._bank_hint {
						font-size: 26rpx;
						color: #000000;
						font-weight: bold;
					}


				}


			}



		}
	}

	._pop_box {
		width: 584rpx;

		background-color: #FFFFFF;
		border-radius: 20rpx;
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: 40rpx;
		overflow: hidden;

		._pop_title_text {
			font-size: 28rpx;
			color: #23283B;
			font-weight: bold;
			font-family: Source Han Sans CN;
		}

		._pop_hint {
			margin-top: 33rpx;
			font-size: 26rpx;
			color: #969696;
			font-family: Source Han Sans CN;
		}

		._code_box {
			display: flex;
			flex-direction: row;
			margin-top: 49rpx;

			._code_num_box {
				width: 70rpx;
				height: 70rpx;
				margin-left: 8rpx;
				margin-right: 8rpx;
				background-color: #F6F6F6;

				font-size: 36rpx;
				color: #000;
				font-weight: bold;
				font-family: Source Han Sans CN;
				text-align: center;
			}
		}

		._code_button_box {
			width: 508rpx;
			height: 80rpx;
			border-radius: 40rpx;
			background-color: #FF712D;
			margin-top: 60rpx;
			display: flex;
			justify-content: center;
			align-items: center;

			._code_button_text {
				font-size: 26rpx;
				color: #fff;
				font-family: Source Han Sans CN;
				text-align: center;
			}
		}

	}



	.phone {
		background-color: #FFF;
		width: 100vw;
		height: 100vh;

		&_code {
			padding: 30rpx;

			&_label {
				font-size: 30rpx;
				color: #999;
			}

			&_count {
				margin-top: 30rpx;
				display: flex;
				flex-direction: row;
				justify-content: space-between;
				align-items: center;
				height: 100rpx;

				&_new {
					color: #e64340;
					font-size: 38rpx;
					font-weight: bold;
				}

				&_down {
					border: 1rpx solid #eee;
					border-radius: 10rpx;
					color: #999;
					height: 60rpx;
					line-height: 60rpx;
					padding: 0 20rpx;

					text {
						margin-left: 10rpx;
					}
				}
			}

			&_single {

				display: flex;
				align-items: center;
				width: 1rpx;
				height: 1rpx;

				&_cinput {
					position: fixed;
					margin-left: -200rpx;
					width: 1rpx;
					height: 1rpx;
				}

				&_codeinput {
					margin: auto;
					height: 100rpx;
					display: flex;

				}

				&_codeinput>view {
					margin-top: 5rpx;
					margin-left: 15rpx;
					width: 70rpx;
					height: 70rpx;
					line-height: 70rpx;
					font-size: 60rpx;
					font-weight: bold;
					color: #313131;
					text-align: center;
					border-radius: 10rpx;
				}

				&_codeinput>view:nth-child(1) {
					margin-left: 0rpx;
				}
			}
		}
	}
</style>
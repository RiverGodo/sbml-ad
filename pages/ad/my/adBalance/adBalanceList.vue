<template>
	<view class="_main_box">
		<view class="_ad_balance_box" :style="'background-image: url('+ bg +')'">
			<text class="_hint">广告卡余额(张)</text>
			<text class="_money_text">{{wallet.adCardNum}}</text>
			<!-- <text class="_ad_consume_text">累计消耗 19800（张）丨 本月消耗 198（张）</text> -->
		</view>

		<view class="_record_screen_box">
			<view class="_record_text">广告卡记录</view>
			<view class="_screen_box" @click="openScreenPop()">
				<text class="_screen_text">筛选</text>
				<text class="iconfont" style="color: black;">&#xe641;</text>
			</view>
		</view>
		<!--列表-->
		<view class="_list_box">
			<mescroll-uni ref="mescrollRef" :bottombar="false" :up="upOption" height="69%" @down="downCallback"
				@init="mescrollInit" @up="loadDataList">

				<view v-for="(item,index) in dataList" :key="index" class="_item_box">
					<view class="_item_box">
						<view class="_item_other_box">
							<text class="_item_left_text"> {{item.note}}</text>
							<text class="_item_right_text" style="color: #FC5531;">{{item.usable}}</text>
						</view>

						<view class="_item_other_box">
							<text class="_item_left_text"
								style="color: #969696; font-weight: normal;">交易时间:{{ new Date(item.createTime) | date }}</text>
							<text class="_item_right_text" style="color: #969696;">余额:{{item.latestUsable}}</text>
						</view>

						<view class="_line"></view>
					</view>
				</view>
			</mescroll-uni>
		</view>

		<view class="_button_box" @click="jumpSellAdCards()">
			<text class="_button_text">出售广告卡</text>
		</view>


		<!--筛选弹窗-->
		<w-picker ref="selector" :default-props="defaultProps" :visible.sync="visible" :options="list"
			:value="defaultAdType" default-type="name" mode="selector" @confirm="confirmPicker($event)"></w-picker>

	</view>
</template>

<script>
	import MescrollMixin from "@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-mixins.js";
	import customPicker from '@/uni_modules/uni_picker.vue';
	export default {
		mixins: [MescrollMixin],
		components: {
			customPicker
		},

		data() {
			return {
				visible: false, //筛选是否显示
				defaultAdType: '',
				defaultProps: {
					label: "label",
					value: "value"
				},
				list: [],
				checkedPickerVal: '身份证',


				wallet: {
					adCardNum: '--',
					adCardGaveNum: '--',
					type: 0,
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
				},
				bg: this.$cdn_ad + '/static/ad/ad_balance_details_bg.png',
				adType: '', //广告列表类型
			}
		},

		onShow() {
			this.getAdTypes()
			this.getMoney();
			this.mescroll && this.mescroll.resetUpScroll();

		},




		methods: {
			//获取广告卡余额
			async getMoney() {
				const res = await this.$get('/wallet/balance');
				this.wallet.adCardNum = res.data.adCard;
			},

			//获取广告卡出售列表数据
			async loadDataList(e) {
				const res = await this.$get('/wallet/listAdLog', {
					currentPage: e.num,
					pageSize: e.size,
					type: this.adType,
				}, {}, () => {
					this.mescroll.endErr()
				});

				let curPageData = res.data.records;
				let curPageLen = curPageData.length;
				let totalSize = res.data.total;
				if (e.num === 1) this.dataList = [];
				this.dataList = this.dataList.concat(curPageData);
				this.mescroll.endBySize(curPageLen, totalSize);
			},

			//获取筛选类型
			async getAdTypes() {
				const res = await this.$get('/wallet/adTypes');

				if (res != null && res.data != null) {
					let listData = Object.values(res.data)
					this.list = [];
					if (listData && listData.length > 0) {
						for (var i = 0; i < listData.length; i++) {
							let item = {
								label: listData[i],
								value: i
							};
							this.list.push(item);
						}

					}
				}
			},

			//跳出售广告卡页面
			jumpSellAdCards() {
				if (this.wallet.adCardNum > 0) {
					this.navTo("/pages/ad/my/adBalance/adBalanceSale?adCardNum=" + this.wallet.adCardNum, {
						login: true
					})
				} else {
					this.$util.msg("暂无更多广告卡可出售");
				}
			},

			//筛选弹窗
			openScreenPop() {
				this.visible = true;
			},

			//关闭
			closePicker() {
				this.visible = false;
			},

			//确定：接收子组件传来的参数
			confirmPicker(event) {
				if (this.adType != event.value) {
					this.upOption.noMoreSize = 1;
					this.adType = event.value;
					let qData = {
						num: this.upOption.noMoreSize,
						size: this.upOption.page.size
					};
					this.loadDataList(qData);
				}
			},

		}
	}
</script>

<style lang="scss" scoped>
	._main_box {

		padding: 20rpx;
		width: 100%;
		background-color: #F6F6F6;

		._ad_balance_box {
			width: 710rpx;
			height: 300rpx;

			border-radius: 20rpx;
			background-size: 100% 100%;
			display: flex;
			flex-direction: column;
			align-items: flex-start;
			justify-content: center;
			padding-left: 50rpx;
			padding-right: 50rpx;

			._hint {
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #FFFFFF;
				line-height: 48rpx;
			}

			._money_text {
				font-size: 72rpx;
				font-family: Arial;
				font-weight: bold;
				margin-top: 27rpx;
				color: #FFFFFF;
				line-height: 48rpx;
			}

			._ad_consume_text {
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #FFFFFF;
				line-height: 48rpx;
				margin-top: 30rpx;
				opacity: 0.8;
			}
		}

		//广告卡记录 筛选
		._record_screen_box {
			display: flex;
			flex-direction: row;
			align-items: center;
			margin-top: 40rpx;

			._record_text {
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: bold;
				color: #000000;
			}

			._screen_box {
				display: flex;
				flex-direction: row;
				align-items: center;
				margin-left: auto;

				._screen_text {
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					color: #000000;
					line-height: 48rpx;
				}

				._screen_icon {
					width: 27rpx;
					height: 27rpx;
					color: #000000;

				}
			}
		}

		//列表
		._list_box {
			padding-bottom: 120rpx;
			margin-top: 46rpx;
			width: 100%;
			background-color: #FFFFFF;
			border-radius: 20rpx;
			padding: 30rpx;
			padding-top: 10rpx;

			._item_box {
				display: flex;
				flex-direction: column;


				._item_other_box {
					display: flex;
					flex-direction: row;
					width: 100%;
					margin-top: 20rpx;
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

				._line {
					width: 100%;
					height: 1rpx;
					margin-top: 31rpx;
					background-color: #EEEEEE;
				}
			}
		}



		._button_box {
			width: 711rpx;
			height: 80rpx;
			background: #FF6A2F;
			// border: 1px solid #EEEEEE;
			border-radius: 40rpx;
			// text-align: center;
			font-size: 28rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			overflow: hidden;
			bottom: 0;
			position: absolute;

			._button_text {

				height: 100%;
				color: #FFFFFF;
				align-items: center;
				justify-content: center;
				display: flex;
			}
		}
	}
</style>
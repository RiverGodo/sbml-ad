<template>

	<view class="ad">

		<common-wx-header :name="data.statusStr" backColor="transparent" titleColor="#FFFFFF" isPossessReturn="true" />
		<view v-if="data.status == 0" class="ad_t">正在进行审核，请耐心稍等一会</view>
		<view v-if="data.status == 1" class="ad_t">正在投放广告，可以提前取消哦</view>
		<view v-if="data.status == 2" class="ad_t">结束时间：{{ new Date(data.overTime).getTime() | date }}</view>
		<view v-if="data.status == 3" class="ad_t">{{ data.backReason || "用户撤销" }}</view>
		<view class="ad_m">
			<view class="ad_m_t">参数详情</view>
			<view class="ad_m_t_m1">
				<view class="ad_m_t_m1_s">
					广告名称：
					<text>{{ data.name }}</text>
				</view>
				<view class="ad_m_t_m1_s">
					推广链接：
					<text>{{ data.link }}</text>
				</view>
				<view class="ad_m_t_m1_s">
					推广描述：
					<text>{{ data.brief }}</text>
				</view>
				<view class="ad_m_t_m1_s">
					投标时间：
					<text>{{ fromDate }}</text>
				</view>
				<view class="ad_m_t_m1_s">
					出价方式：
					<text>CPT</text>
				</view>
				<view class="ad_m_t_m1_s">
					出 价 额：
					<text>{{ data.adCardNum }}张广告卡</text>
				</view>
				<!-- <view class="ad_m_t_m1_s">
					广 告 图：
					<image :src="cdn + data.adImg" mode="widthFix" />
				</view> -->
			</view>
			<view class="ad_m_t">竞价时段</view>
			<view class="ad_m_t_m2">
				<view v-for="(items, key1) in data.adRatingMap" :key="key1" class="ad_m_t_m2_s">
					<view class="ad_m_t_m2_s_t">
						{{ key1 }}
					</view>
					<view>
						<view v-for="(item, key) in items" :key="key" class="ad_m_t_m2_s_s">
							<view class="_ad_rank_box">
								<view class="left">
									<text @click="checkRanking(data.status, item, key1)">{{ item.timeDesc }} </text>
									<view v-if="data.status === 1" class="ad_m_t_m2_s_s_i">
										<input :value="item.price * 100" type="number"
											@blur="(e) => changePrice(e, item.id)" />
									</view>
									<view v-else @click="checkRanking(data.status, item, key1)" class="ad_m_t_m2_s_s_i2">
										{{ parseInt(item.price * 100) }}
									</view>
									<text @click="checkRanking(data.status, item, key1)">分钱/秒</text>
								</view> 
								<view v-if="data.status == 0 || data.status == 1" class="right"
									@click="checkRanking(data.status, item, key1)">
									<text>排名</text>
									<text style="color: #FC5937;">{{item.rank}}</text>
									<text class="iconfont" style="margin-top: 3rpx;">
										&#xe601;
									</text>
								</view>


							</view>

							<view v-if="data.status === 2" class="_ad_exposure_box" @click="checkEarningsDetail(item.id, item.timeDesc, key1)">
								<view class="_ad_exposure_text_box">
									<text class="_ad_exposure_text">{{item.costAdCardNum}}</text>
									<text class="_ad_exposure_hint">已消耗</text>
								</view>
								<view class="_ad_exposure_line"></view>
								<view class="_ad_exposure_text_box">
									<text class="_ad_exposure_text">{{item.viewerNum}}</text>
									<text class="_ad_exposure_hint">观看人数</text>
								</view>
							</view>
						</view>
					</view>
				</view>
			</view>
		</view>


		<view class="ad_m" style="margin-top: 30rpx;">
			<view class="ad_m_t">广告详情</view>
			<view class="ad_m_t_m1">
				<view class="ad_m_t_m1_s">
					投放渠道：
					<text>单图广告</text>
				</view>
				<view class="ad_m_t_m1_s">
					广告描述：
					<text>{{ data.brief }}</text>
				</view>
				<view class="ad_m_t_m1_s">
					肖像权：
					<text>{{ portraitureRight (data.portraitId) }}</text>
				</view>



				<view class="ad_m_t_m1_s">图片素材：
					<image :src="cdn_ad + data.adImg" mode="widthFix" />
					<image :src="cdn_ad + data.columnAdImg" mode="widthFix" />
					<image :src="cdn_ad + data.columnAdImgSecond" mode="widthFix" />
				</view>
			</view>

		</view>

		<view style="height: 140rpx;"></view>
		<!-- <view v-if="data.status ===1" class="ad_b w_flex_center">
			<view class="ad_b_b b_l" @click.stop="over(data.id)">
				提前结束
			</view>
				<view v-if = "data.status ===2" class="ad_b_b b_r" style="margin-left: 7rpx;"
				@click.stop="navTo('/pages_store/ad/adAdd?id=' + data.id)">
				再来一单
			</view>
		</view> -->
	</view>

</template>

<script>
	export default {
		data() {
			return {
				cdn: this.$cdn,
				data: {},
				id: 0,
				fromDate: '',
				cdn_ad: this.$cdn_ad,
			}
		},
		onLoad(option) {
			this.id = option.id;
			this.getData();
		},
		methods: {
			async changePrice(e, id) {
				let res = await this.$post('/ad-operation/changePrice', {
					id,
					price: e.detail.value / 100
				})
				this.$util.msg('修改价格成功');
				this.getData();
			},
			async getData() {
				console.log("订单ID：" + this.id)
				let res = await this.$get('/ad-operation/detail', {
					id: this.id
				});
				this.data = res.data;
				uni.setNavigationBarTitle({
					title: this.data.statusStr
				});
				this.fomateTime()
			},
			async over(id) {
				uni.showModal({
					title: '温馨提示',
					content: '您的广告正在投放中，确定现在终止订单吗？',
					confirmColor: "#FF6F2E",
					showCancel: true,
					success: async (res) => {
						if (res.confirm) {
							let res = await this.$post('/ad-operation/over', {
								id
							});
							this.$util.msg("操作成功！")
							this.getData();
							this.mescroll && this.mescroll.resetUpScroll();
						}
					}
				});
			},

			//查看排名
			checkRanking(status, item, key) {
				console.log ('查看排名 ' + status)
				if (status == 0 || status == 1) {
					this.navTo('/pages/ad/issue/adRank?area=' + key + '&timeId=' + item.timeId);
				}
			},
			
			//查看收益详情
			checkEarningsDetail (id, timeDesc, area) {
				this.navTo('/pages/ad/issue/adProfitDetail?adId=' + id + '&adTime=' + timeDesc + '&area=' + area);
			},

			fomateTime() {
				let times = ''
				if (Object.keys(this.data.adRatingMap).length) {
					let doms = this.data.adRatingMap[Object.keys(this.data.adRatingMap)[0]]
					doms.forEach(element => {
						times += element.timeDesc + ' '
					});
				}
				this.fromDate = times
			},

			//是否有肖像权
			portraitureRight(portraitId) {
				if (portraitId) {
					return "是"
				}
				return "否"
			},

			//返回
			jumpReturn() {
				this.back()
			}

		}
	}
</script>

<style lang="scss" scoped>
	.ad {
		background: linear-gradient(to right, #FF6B2E, #FFA727);
		height: 280rpx;


		//顶部标题 返回
		._bar_title_box {
			width: 100%;

			display: flex;
			flex-direction: row;
			padding: 0rpx 30rpx;
			align-items: center;
			margin-bottom: 31rpx;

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

		.ad_b {
			position: fixed;
			bottom: 0;
			width: 100%;
			display: flex;
			justify-content: flex-end;
			background: #FFFFFF;
			box-shadow: 0rpx 5rpx 8rpx 0rpx #000000;
			padding: 8rpx 0;

			.ad_b_b {
				width: 223rpx;
				height: 82rpx;
				// border: 2px solid #EEEEEE;
				background-color: #FF6F2E;
				border-radius: 40rpx;
				text-align: center;
				line-height: 74rpx;
				font-size: 28rpx;
				margin-right: 20rpx;
				font-family: Source Han Sans CN;
				font-weight: bold;
				color: #FFFFFF;
				margin-left: auto;
			}

			.b_l {
				margin-left: auto;
			}

			.b_r {
				margin-right: 20rpx;
				background: #FC5531;
				color: #FFFFFF;
				border: 2px solid #FC5531;
			}
		}

		.ad_t {
			text-align: center;
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			margin-top: 31rpx;
			color: #FFFFFF;
			margin-bottom: 30rpx;
		}

		.ad_m {
			background: #FFFFFF;
			border-radius: 20rpx;
			margin: 0 20rpx;
			padding: 33rpx;

			.ad_m_t {
				font-size: 28rpx;
				font-family: Source Han Sans CN;
				font-weight: bold;
				color: #000000;
				margin-bottom: 32rpx;
			}

			.ad_m_t_m1 {
				margin-bottom: 49rpx;

				.ad_m_t_m1_s {
					image {
						width: 100%;
					}

					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					color: #969696;
					line-height: 60rpx;

					text {
						color: #000000;
					}
				}
			}

			.ad_m_t_m2 {
				.ad_m_t_m2_s {
					border: 1px solid #CECECE;
					border-radius: 10rpx;
					margin-bottom: 27rpx;
					padding: 30rpx;

					.ad_m_t_m2_s_t {
						font-size: 26rpx;
						font-family: Source Han Sans CN;
						font-weight: bold;
						color: #000000;
						line-height: 56rpx;
					}

					.ad_m_t_m2_s_s {
						font-size: 26rpx;
						font-family: Source Han Sans CN;
						color: #000000;
						margin: 20rpx 0;
						flex-direction: column;

						._ad_rank_box {
							flex-direction: row;
							display: flex;
							align-items: center;

							.left {
								display: flex;
								align-items: center;
								flex-shrink: 0;
							}

							.right {
								width: 100%;
								display: flex;
								align-items: center;
								text-align: right;
								justify-content: flex-end;
							}
						}

						._ad_exposure_box {
							background: #F6F6F6;
							border-radius: 10rpx;
							display: flex;
							margin-top: 20rpx;
							flex-direction: row;
							height: 146rpx;
							align-items: center;
							justify-content: space-around;

							._ad_exposure_text_box {
								display: flex;
								flex-direction: column;
								align-items: center;
								justify-content: center;

								._ad_exposure_text {
									font-size: 26rpx;
									font-family: Source Han Sans CN;
									font-weight: bold;
									color: #000000;

								}

								._ad_exposure_hint {
									font-size: 26rpx;
									font-family: Source Han Sans CN;
									font-weight: 400;
									color: #969696;
									margin-top: 20rpx;
								}
							}

							._ad_exposure_line {
								width: 1rpx;
								height: 90rpx;
								background: #F6F6F6;
								border: 1px solid #CECECE;
							}
						}
					}


					.ad_m_t_m2_s_s_i {
						width: 70rpx;
			
						padding: 0rpx 10rpx 0rpx 10rpx;
						height: 41rpx;
						border: 1px solid #CECECE;
						margin: 0rpx 10rpx;
						border-radius: 10rpx;
						display: flex;
						align-items: center;
						color: #FC5937;
						justify-content: center;

						input {
							font-size: 26rpx;
							font-family: Arial;
							font-weight: bold;
							color: #FC5937;
							line-height: 48rpx;
							text-align: center;
						}
					}

					.ad_m_t_m2_s_s_i2 {
						padding: 0rpx 10rpx 0rpx 10rpx;
						height: 41rpx;
						margin: 0rpx 10rpx;
						border-radius: 10rpx;
						display: flex;
						align-items: center;
						color: #FC5937;
						justify-content: center;
					}

					.iconfont {
						font-size: 14rpx;
					}
				}
			}
		}
	}
</style>
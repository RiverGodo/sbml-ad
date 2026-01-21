<template>
	<view class="home">
		<view :style="'background-image: url('+ backImg +');background-repeat: no-repeat;background-size:100% 100%'"
			class="home_top">
			<view class="home_title_box">
				<view class="home_t_t">
					<view class="home_t_t1">
						Helloin
					</view>
					<view class="home_t_t2 w_flex_center">
						欢迎入驻神笔孖良

					</view>
				</view>
				<view class="button_issue" @click="getUserAdEnter()">发布广告</view>

			</view>

			<view class="home_t_2 w_flex_center">
				<view class="home_t_2_s">
					<view class="home_t_2_s_t">广告卡余额</view>
					<view class="home_t_2_s_b">{{ data.usable }}
						<text style="font-size: 16rpx;">张卡</text>
					</view>
				</view>
				<view class="line"></view>
				<view class="home_t_2_s">
					<view class="home_t_2_s_t">累计消耗</view>
					<view class="home_t_2_s_b">{{ data.totalCost }}
						<text style="font-size: 16rpx;">张卡</text>
					</view>
				</view>
				<view class="line"></view>
				<view class="home_t_2_s">
					<view class="home_t_2_s_t">今日消耗</view>
					<view class="home_t_2_s_b">{{ data.todayCost }}
						<text style="font-size: 16rpx;">张卡</text>
					</view>
				</view>
			</view>
			<!-- 	<view class="home_t_3 w_flex_center">
				<view class="home_t_3_i w_flex_center">
					<text class="iconfont">&#xe622;</text>
					<input v-model="name" placeholder="输入名称搜索" type="text" @input="handleSearch" />
				</view>
				<view class="home_t_3_t" @click="$refs.popup.open()">筛选</view>
				<text class="iconfont" @click="$refs.popup.open()">&#xe636;</text>
			</view> -->
			<view class="_screen_box">
				<view class="_screen_input_box">
					<text class="iconfont">&#xe65b;</text>
					<input style="font-size: 26rpx;" v-model="name" placeholder="输入名称搜索" type="text"
						@input="handleSearch" />
					<view class="_search_button" @click="search">搜索</view>
				</view>

				<view @click="visible = true"
					style="display: flex; align-items: center; margin-left: auto; flex-shrink: 0;">
					<view class="_screen_text">{{selelctValue}}</view>
					<view
						style="width: 40rpx; height: 40rpx; display: flex; align-items: center; justify-content: center;">
						<image style="width: 15rpx; height: 8rpx;" src="../../static/images/ad/icon/screen_icon.png">
						</image>
					</view>
				</view>


			</view>
			<view class="home_list">
				<mescroll-uni ref="mescrollRef" :bottombar="false" :up="upOption" height="60%" @down="downCallback"
					@init="mescrollInit" @up="loadDataList">
					<view v-for="(item,index) in cashList" :key="item.id" class="home_list_s"
						@click="navTo('/pages/ad/issue/adDetail?id=' + item.id, {login: true})">

						<view class="home_l_s_t">{{ item.name }}</view>

						<view v-if="item.status === 0" class="home_l_s_flex colortype2">{{ item.statusStr }}</view>
						<view v-if="item.status === 1" class="home_l_s_flex colortype2">{{ item.statusStr }}</view>
						<view v-if="item.status === 2" class="home_l_s_flex colortype3">{{ item.statusStr }}</view>
						<view v-if="item.status === 3" class="home_l_s_flex colortype3">{{ item.statusStr }}</view>
						<view class="home_l_s_m">
							<view class="home_l_s_m_s">
								<view class="home_l_s_m_s_t">曝光量（次）</view>
								<view class="home_l_s_m_s_b">{{ item.seeTimes }}</view>
							</view>
							<view class="home_l_s_m_s">
								<view class="home_l_s_m_s_t">点击量（次）</view>
								<view class="home_l_s_m_s_b">{{ item.clickTimes }}</view>
							</view>
							<view class="home_l_s_m_s">
								<view class="home_l_s_m_s_t">点击率</view>
								<view class="home_l_s_m_s_b">{{ item.clickTimes / item.seeTimes | percent }}</view>
							</view>
							<view class="home_l_s_m_s">
								<view class="home_l_s_m_s_t">预付广告卡（张）</view>
								<view class="home_l_s_m_s_b">{{ item.adCardNum }}</view>
							</view>
							<view class="home_l_s_m_s">
								<view class="home_l_s_m_s_t">消耗广告卡（张）</view>
								<view class="home_l_s_m_s_b">{{ item.costAdCardNum }}</view>
							</view>
							<view class="home_l_s_m_s">
								<view class="home_l_s_m_s_t">曝光时长（秒）</view>
								<view class="home_l_s_m_s_b">{{ item.costTime }}</view>
							</view>
						</view>
						<view class="home_l_s_c w_flex_center">
							<view class="progress">
								<view
									:style="'width:' + (parseFloat(item.costAdCardNum/item.adCardNum * 100).toFixed(2)) + '%'"
									class="bar">
								</view>
								<view :class="item.costAdCardNum/item.adCardNum>0.5? 'tip_half': 'tip'" :style="item.costAdCardNum/item.adCardNum>0.5? calLeft((parseFloat(item.costAdCardNum/item.adCardNum * 100).toFixed(2)) + '%'):
         {left: (parseFloat(item.costAdCardNum/item.adCardNum * 100).toFixed(2)) + '%'}">
									{{ item.costAdCardNum / item.adCardNum | percent }}
								</view>
							</view>
						</view>
						<view class="home_l_s_b w_flex_center">
							<!--  0-待审核 1-投放中 2-投放结束 3-审核不通过 -->
							<view v-if="item.status === 1" class="home_l_s_b_s"
								@click.stop="over(item.id,  item.status)">提前结束</view>
							<view v-if="item.status === 2" class="home_l_s_b_s" @click.stop="jumpIssue(item.id)">重新投放
							</view>
							<view v-if="item.status === 0" class="home_l_s_b_s"
								@click.stop="over(item.id, item.status)">取消投放</view>
							<view v-if="item.status === 3" class="home_l_s_b_s" @click.stop="jumpIssue(item.id)">重新编辑
							</view>
						</view>
					</view>
				</mescroll-uni>
			</view>
		</view>
		<uni-popup ref="popup" type="bottom">
			<view class="popup_m">
				<view class="home_t_3 w_flex_center">
					<view class="home_t_3_i w_flex_center">
						<text class="iconfont">&#xe622;</text>
						<input v-model="name" placeholder="输入名称搜索" type="text" value="" />
					</view>
					<view class="home_t_3_t" @click="$refs.popup.open()">筛选</view>
					<text class="iconfont" @click="$refs.popup.open()">&#xe664;</text>
				</view>
				<view class="popup_m_s">
					<view class="popup_m_s_t">按状态搜索：</view>
					<view class="popup_m_s_m w_flex_center" @click="visible = true">
						<view class="popup_m_s_m_t">{{ selelctValue }}</view>
						<text class="iconfont">&#xe605;</text>
					</view>
				</view>
				<view class="popup_m_b w_flex_center">
					<view class="popup_m_b_s b_s_l" @click="reset">
						重置
					</view>
					<view class="popup_m_b_s b_s_r" @click="search">
						完成
					</view>
				</view>
			</view>
		</uni-popup>
		<w-picker ref="selector" :default-props="defaultProps" :options="selectorList" :value="selelctValue"
			:visible.sync="visible" default-type="name" mode="selector" @confirm="onConfirm($event)"></w-picker>


		<pop-hint ref="hintPop" :cancelText='cancelText' :affaimText="affaimText" :cancelJumpUrl="cancelJumpUrl"
			:affaimJumpUrl='affaimJumpUrl' :contentText='contentText' :isAffaimUrlBar='isAffaimUrlBar'
			:isCancelUrlBar='isCancelUrlBar' :isMaskClick='false'></pop-hint>
	</view>
</template>

<script>
	import MescrollMixin from "@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-mixins.js";

	export default {
		mixins: [MescrollMixin],
		data() {
			return {
				//左侧按键文字
				cancelText: '',
				//右侧按键文字
				affaimText: '',
				//点击取消跳的页面  空则为关闭弹窗 -1为返回上一页
				cancelJumpUrl: '',
				//点击右侧按键 跳的页面 空为关闭弹窗 -1为返回上一页
				affaimJumpUrl: '',
				//弹窗显示的内容
				contentText: '',
				//确认弹窗跳的连接 是否为bar页面
				isAffaimUrlBar: false,
				//取消弹窗跳的连接 是否为bar页面
				isCancelUrlBar: false,

				cashList: [],
				data: {},
				status: '',
				name: '',
				backImg: this.$cdn_ad + "/static/ad/ad_home_back.png",
				selectorList: [{
						name: '全部',
						id: -1
					}, {
						name: '待审核',
						id: 0
					},
					{
						name: '投放中',
						id: 1
					},
					{
						name: '投放结束',
						id: 2
					},
					{
						name: '未通过',
						id: 3
					}
				],
				selelctValue: '全部',
				visible: false,
				defaultProps: {
					label: "name",
					value: "id"
				},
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

		},

		onShow() {
			this.updateData();
		},
		mounted() {
			// #ifdef H5
			// 隐藏头部返回按钮
			// let ad = document.getElementsByClassName('uni-page-head-hd')[0]
			// ad.style.display = 'none'
			// #endif
		},
		methods: {
			handleSearch() {
				this.$util.debounce(() => {
					this.loadDataList({
						num: 1,
						size: 10
					})
				})
			},

			//0-待审核 1-投放中 2-投放结束 3-审核不通过
			async over(id, status) {
				var c = '您的广告正在投放中，确定现在终止订单吗？';
				if (status == 0) {
					c = '您的广告正在审核中，确定现在终止订单吗？';
				}
				uni.showModal({
					title: '温馨提示',
					content: c,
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
			calLeft(percent) {
				return {
					left: `calc(${percent} - 120rpx)`
				}
			},
			updateData() {
				this.getData();
				this.mescroll && this.mescroll.resetUpScroll();
			},
			//再来一单
			jumpIssue(id) {
				console.log('再来一单')
				this.navTo('/pages/bar/issue?adId=' + id)

			},

			//取消投放
			cancelIssue(id) {
				this.mescroll && this.mescroll.resetUpScroll();
			},



			//获取用户是否入驻
			async getUserAdEnter() {
				const res = await this.$get('/ad-user/session');
				if (res != null && res.data != null) {
					if (res.data.isLogin) {
						//0-未入驻 1-待审核 2-审核通过 3-已驳回
						if (res.data.checkStatus != 2) {
							this.userSession = res.data;
							this.openHintPop(res.data.checkStatus)
							return
						}

						this.navTo('/pages/bar/issue');
					} else {
						this.openHintPop();
					}
				}
			},
			//打开提示弹窗
			openHintPop(checkStatus) {
				//左侧按键文字
				this.cancelText = '取消';
				//点击取消跳的页面  空则为关闭弹窗 -1为返回上一页
				this.cancelJumpUrl = '/pages/bar/home';
				//确认弹窗跳的连接 是否为bar页面
				this.isAffaimUrlBar = false;
				//取消弹窗跳的连接 是否为bar页面
				this.isCancelUrlBar = true;
				if (!this.$util.isLogin()) {
					this.affaimText = '去登录';
					this.contentText = "您未登录，是否去登录!";
					this.affaimJumpUrl = '/pages/auth/login';
				} else {
					//0-未入驻 1-待审核 2-审核通过 3-已驳回
					if (checkStatus == 0) {
						this.affaimText = '去入驻';
						this.contentText = "您未入驻，暂不能发广告!";
						this.affaimJumpUrl = '/pages/ad/my/applyAdmission/applyAdmission';
					} else if (checkStatus == 1) {
						this.affaimText = '确认';
						this.contentText = "您入驻信息还在审核中!";
						this.affaimJumpUrl = '/pages/bar/home';
						this.isAffaimUrlBar = true;
					} else {
						this.affaimText = '去修改';
						this.contentText = "您入驻信息暂未通过!";
						this.affaimJumpUrl = '/pages/ad/my/applyAdmission/applyAdmission?reedit=true';
						this.isAffaimUrlBar = false;
					}
				}
				this.$refs.hintPop.open();
			},

			search() {
				// this.$refs.popup.close();
				this.mescroll && this.mescroll.resetUpScroll();
			},
			reset() {
				this.name = '';
				this.selelctValue = '全部';
				this.status = '';
			},
			onConfirm(event) {
				this.selelctValue = event.obj.name
				this.status = event.value;
				console.log('确认：' + this.selelctValue + "  this.status：" + this.status)
				this.mescroll && this.mescroll.resetUpScroll();
			},



			async getData() {
				let role = 1;
				let res = await this.$get("/ad-operation/listMineAdMsg", {
					role
				});
				if (res != null && res.data != null) {
					this.data = res.data;

				}
			},
			async loadDataList(e) {
				let param = {
					currentPage: e.num,
					pageSize: e.size,
					role: 1
				}

				if (this.status !== '' && this.status != -1) {
					param['status'] = this.status;
				}
				if (this.name !== '') {
					param['name'] = this.name;
				}
				const res = await this.$get('/ad-operation/listMine', param, {
					showLoading: true
				}, () => {
					console.log('请求失败！')

					this.mescroll.endErr()
				});
				if (res != null && res.data != null) {
					let curPageData = res.data.records;
					let curPageLen = curPageData.length;
					let totalSize = res.data.total;
					//设置列表数据
					if (e.num === 1) this.cashList = [];
					this.cashList = this.cashList.concat(curPageData);
					this.mescroll.endBySize(curPageLen, totalSize);
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	.popup_m {
		background: #fff;


		.popup_m_b {
			padding: 30rpx;
			margin-top: 47rpx;
			border-top: 1px solid #DADADA;

			.popup_m_b_s {
				width: 150rpx;
				height: 56rpx;
				border: 1px solid #EAEAEA;
				border-radius: 8rpx;
				font-size: 28rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #303133;
				text-align: center;
				line-height: 56rpx;
			}

			.b_s_l {
				margin-left: auto;
				margin-right: 30rpx;
			}

			.b_s_r {
				background: #FF6A2F;
				color: #FFFFFF;
				border: 1px solid #FF6A2F;
			}
		}

		.popup_m_s {
			.popup_m_s_t {
				font-size: 28rpx;
				font-family: Source Han Sans CN;
				font-weight: 500;
				color: #000000;
				margin-left: 27rpx;
				margin-top: 20rpx;
				margin-bottom: 32rpx;
			}

			.popup_m_s_m {
				width: 687rpx;
				height: 60rpx;
				border: 1px solid #EAEAEA;
				border-radius: 30rpx;
				margin: 0 auto;

				.popup_m_s_m_t {
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					color: #000000;
					margin-left: 30rpx;
					margin-right: auto;
				}

				.iconfont {
					font-size: 20rpx;
					margin-right: 30rpx;
				}
			}
		}

	}

	.home {
		background: #F6F6F6;
		height: 100%;

		.home_list {
			background: #F6F6F6;

			.home_list_s {

				border-radius: 20rpx;
				margin: 0rpx 20rpx 20rpx 20rpx;
				position: relative;
				display: flex;
				flex-direction: column;
				background-color: #FFFFFF;

				.home_l_s_flex {
					position: absolute;
					right: 0;
					top: 0;
					width: 141rpx;
					height: 51rpx;

					background: linear-gradient(180deg, #01D584, #02C15F);
					border-radius: 0rpx 20rpx 0rpx 20rpx;
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					color: #FFFFFF;
					text-align: center;
					line-height: 50rpx;
				}

				.home_l_s_flex2 {
					position: absolute;
					right: 0;
					top: 18.4%;

					width: 141rpx;
					height: 51rpx;

					background: linear-gradient(180deg, #01D584, #02C15F);
					border-radius: 0rpx 20rpx 0rpx 20rpx;
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					color: #FFFFFF;
					text-align: center;
					line-height: 50rpx;
				}

				.colortype2 {
					background: #FC5937;
				}

				.colortype3 {
					background: #BBBBBB;
				}

				.home_l_s_t {
					font-size: 28rpx;
					font-family: Source Han Sans CN;
					font-weight: bold;
					color: #000000;
					padding: 30rpx;
				}

				.home_l_s_m {
					display: flex;
					align-items: center;
					flex-wrap: wrap;
					justify-content: space-between;
					margin: 0 20rpx;

					.home_l_s_m_s {
						width: 210rpx;
						height: 121rpx;
						background: #FFFFFF;
						border: 1px solid #EEEEEE;
						border-radius: 20rpx;
						margin-bottom: 29rpx;
						padding-top: 25rpx;
						padding-left: 10rpx;

						.home_l_s_m_s_t {
							font-size: 24rpx;
							font-family: Source Han Sans CN;
							font-weight: 400;
							color: #969696;
							margin-bottom: 21rpx;
						}

						.home_l_s_m_s_b {
							font-size: 32rpx;
							font-family: Arial;
							font-weight: bold;
							color: #000000;

							text {
								font-size: 16rpx;
							}
						}
					}

				}
			}
		}

		.home_l_s_c {
			margin: 0 30rpx;
			padding-bottom: 20rpx;

			//.home_l_s_c_l {
			//	font-size: 24rpx;
			//	font-family: Source Han Sans CN;
			//	font-weight: 400;
			//	color: #000000;
			//	margin-right: 20rpx;
			//	text {
			//		color: #FC5937;
			//	}
			//}
			.progress {
				width: 100%;
				height: 20rpx;
				border-radius: 10rpx;
				background: #ccc;
				margin: 50rpx 0rpx 20rpx 0rpx;
				position: relative;

				.bar {
					position: absolute;
					top: 0;
					left: 0;
					width: 0%;
					height: 20rpx;
					border-radius: 10rpx;
					background: linear-gradient(360deg, rgba($base-color-admin, 1) 0%, rgba($base-color-admin, .5) 100%);
					;
					z-index: 1;
				}

				.tip {
					background: linear-gradient(360deg, rgba($base-color-admin, 1) 0%, rgba($base-color-admin, .5) 100%);
					font-size: 24rpx;
					padding: 0rpx 10rpx;
					height: 44rpx;
					line-height: 44rpx;
					border-radius: 10rpx 10rpx 10rpx 0rpx;
					color: white;
					position: absolute;
					top: -58rpx;
					left: 0%;
					z-index: 10;

					&:before {
						display: block;
						content: "";
						border-width: 6rpx;
						border-color: $base-color-admin white white $base-color-admin;
						position: absolute;
						top: 44rpx;
						border-style: solid;
						left: 0rpx;
					}
				}

				.tip_half {
					background: linear-gradient(360deg, rgba($base-color-admin, 1) 0%, rgba($base-color-admin, .5) 100%);
					font-size: 24rpx;
					height: 44rpx;
					line-height: 44rpx;
					text-align: center;
					width: 120rpx;
					border-radius: 10rpx 10rpx 0rpx 10rpx;
					color: white;
					position: absolute;
					top: -58rpx;
					left: 0rpx;
					z-index: 10;

					&:before {
						display: block;
						content: "";
						border-width: 6rpx;
						border-color: $base-color-admin $base-color-admin white white;
						position: absolute;
						top: 44rpx;
						border-style: solid;
						right: 0rpx;
					}
				}
			}
		}

		._screen_box {
			display: flex;
			flex-direction: row;
			padding: 20rpx;
			align-items: center;
			background-color: #FFFFFF;
			margin: 0rpx 20rpx 20rpx 20rpx;
			border-radius: 20rpx;

			._screen_input_box {
				width: 100%;
				height: 70rpx;
				margin-right: 8rpx;
				background: #FFFFFF;
				padding: 0rpx 8rpx 0rpx 20rpx;
				border: 1px solid #EFEFEF;
				border-radius: 35rpx;
				display: flex;
				align-items: center;
				flex-direction: row;

				._search_button {
					height: 60rpx;

					background: #FF6F2E;
					border-radius: 30rpx;
					display: flex;
					align-items: center;
					width: 120rpx;
					margin-left: auto;
					flex-shrink: 0;
					text-align: center;
					justify-content: center;
					color: #FFFFFF;
				}
			}

			._screen_text {
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #000000;
				margin-right: 10rpx;
				margin-left: auto;
			}


		}

		._screen_line {
			width: 100%;
			height: 1rpx;
			background-color: #EDEDED;
			display: flex;
		}

		.home_t_3 {
			background: #F6F6F6;
			padding: 33rpx 20rpx;
			// margin-top: 28rpx;

			.home_t_3_i {
				width: 590rpx;
				height: 71rpx;
				background: #FFFFFF;
				border: 1px solid #EFEFEF;
				border-radius: 35rpx;

				.iconfont {
					color: #969696;
					margin-left: 31rpx;
					margin-right: 6rpx;
				}

				input {
					width: 100%;
					margin-right: 20rpx;
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
				}
			}

			.home_t_3_t {
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #000000;
				margin-left: 21rpx;
				margin-right: 8rpx;
			}
		}


		.home_l_s_b {
			border-top: 1px solid #EEEEEE;
			padding: 17rpx 0;
			// margin-top: 22rpx;
			padding-right: 31rpx;
			display: flex;
			justify-content: flex-end;

			.home_l_s_b_s {
				width: 162rpx;
				height: 51rpx;
				border: 1px solid #FC5937;
				border-radius: 25rpx;
				font-size: 24rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #FC5937;
				text-align: center;
				line-height: 50rpx;
				margin-left: 20rpx;
			}
		}

		.home_top {
			height: 366rpx;
			padding-top: 100rpx;

			.home_title_box {
				display: flex;

				.home_t_t {
					margin: 0 25rpx;


					.home_t_t1 {
						font-size: 48rpx;
						font-family: Arial;
						font-weight: bold;
						color: #fff;
						margin-bottom: 28rpx;

					}

					.home_t_t2 {
						font-size: 48rpx;
						font-family: Source Han Sans CN;
						font-weight: bold;
						color: #fff;
						justify-content: space-between;

						.home_t_t2_r {
							font-size: 26rpx;
							font-family: Source Han Sans CN;
							font-weight: 400;
							color: #FFFFFF;
							width: 164rpx;
							height: 46rpx;
							background: #FC5531;
							border-radius: 23rpx;
							text-align: center;
							line-height: 46rpx;
						}
					}
				}

				.button_issue {
					width: 181rpx;
					height: 61rpx;
					border: 1px solid #FFFFFF;
					border-radius: 30rpx;
					font-size: 26rpx;
					font-weight: 400;
					margin-left: auto;
					margin-right: 20rpx;
					margin-top: 90rpx;
					color: #FFFFFF;
					display: flex;
					align-items: center;
					justify-content: center;
				}

			}

			.home_t_2 {
				background: #FFFFFF;
				border-radius: 30rpx;
				margin: 0 20rpx;
				margin-top: 55rpx;
				padding: 40rpx 50rpx;
				justify-content: space-around;
				border: 1px solid #f3f3f3;
				margin-bottom: 28rpx;

				.home_t_2_s {
					.home_t_2_s_t {
						font-size: 26rpx;
						font-family: Source Han Sans CN;
						font-weight: 400;
						color: #000000;
						margin-bottom: 25rpx;
					}

					.home_t_2_s_b {
						font-size: 36rpx;
						font-family: Arial;
						font-weight: bold;
						color: #FC5531;
					}
				}

				.line {
					width: 1rpx;
					height: 84rpx;
					background: #f3f3f3;
				}
			}

		}
	}
</style>
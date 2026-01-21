<template>
	<view class="_main_box">

		<view class="_details_box">
			<!--左侧-->
			<!-- 	<view class="_input_success_box">
				<view v-for="(item,index) in fillingLocation" :key="index">
					<view class="_positon_box" :style="'height:'+item.height+'rpx'">
						<view class="_input_success_line"></view>
						<view v-if="item.accomplish" class="_input_success_back_one_box">
							<view class="_input_success_back_two_box"></view>
						</view>
						<view v-else="item.accomplish" class="_input_success_back_one_box"
							style="background-color: #F6F6F6;  height: 19rpx;">
							<view class="_input_success_back_two_box" style="background-color: #969696;"></view>
						</view>
					</view>
				</view>
			</view> -->

			<!--右侧详情-->
			<view class="_details_right_box">
				<!--基本信息-->
				<view class="_essential_information_box">
					<view class="_aa_m_t">
						<view v-if="fillingLocation[0].accomplish" class="idout"></view>
						<view v-else class="idoutnon"></view>
						<text class="_essential_information_text">基本信息</text>
					</view>

					<view class="_input_box">
						<input v-model="adName" placeholder="请输入广告名称" type="text" style="font-size: 26rpx;width: 100%;"
							@input="onInput" />
					</view>

					<view class="_input_box">
						<input v-model="adLink" placeholder="请输入购买链接" type="text" style="font-size: 26rpx;width: 100%;"
							@input="onInput" />
					</view>
				</view>

				<!--广告创意-->
				<view class="_advertising_creative_box">
					<view class="_aa_m_t">
						<view v-if="fillingLocation[1].accomplish" class="idout"></view>
						<view v-else class="idoutnon"></view>
						<text class="_advertising_creative_text">广告创意</text>
					</view>


					<view class="_delivery_channel_box">
						<text class="_common_text">投放渠道：</text>
						<radio color="#FF6A2F"
							style="transform:scale(0.8);color: black;font-size: 26rpx;margin-top: -10rpx;"
							checked="true"></radio>
						<text class="_common_text">单图广告</text>
					</view>

					<view class="_ad_describe_box">
						<text class="_common_text">广告描述：</text>

						<view class="_input_box">
							<input v-model="adDescribe" placeholder="请输入广告描述" type="text"
								style="font-size: 26rpx;width: 100%;" />
						</view>

						<view class="_input_box" @click="jumpPortrait()">
							<text v-if="adPortraitId" class="_common_glay_text">{{adPortraitName}}</text>
							<text v-else class="_common_glay_text">是否有肖像版权</text>
							<text class="iconfont" style="margin-left: auto; margin-right: 20rpx;">&#xe601;</text>
						</view>
					</view>

					<view class="_material_box">
						<text class="_common_text">图片素材</text>
						<view v-for="(item,index) in selectImage" :key="index" class="_material_item_box">
							<view class="_material_item_left_box">
								<text class="_material_item_text">{{item.title}}</text>
								<text class="_material_item_hint">广告大小：{{item.width}}px*{{item.height}}px</text>
							</view>
							<view class="_picture_box">

								<view v-if="item.pic" @click="getImage(index, item.width, item.height)">
									<image class="_picture" mode="aspectFit" :src="cdn_ad + item.pic"></image>
								</view>
								<view v-else @click="getImage(index, item.width, item.height)">
									<image class="_picture" src="../../static/images/my/ad_export_permit_icon.png">
									</image>
								</view>


							</view>
						</view>
					</view>
				</view>

				<!--投放设置-->
				<view class="_pit_in_setting_box">

					<view class="_aa_m_t">
						<view v-if="fillingLocation[2].accomplish" class="idout"></view>
						<view v-else class="idoutnon"></view>
						<text class="_pit_in_title_text">投放设置</text>
					</view>
					<view class="_billing_box">
						<text class="_common_text">计费方式：</text>
						<radio color="#FF6A2F"
							style="transform:scale(0.8);color: black;font-size: 26rpx;margin-top: -10rpx;"
							checked="true"></radio>
						<text class="_common_text">CPT</text>
						<text class="_common_text" style="color: #969696; font-size: 22rpx;">(注：广告按照播放时长扣费）</text>
					</view>

					<view class="_time_frame_box">
						<text class="_common_text">广告时段：</text>

						<!--投放时间列表-->
						<view class="_time_frame_list">
							<view v-for="(item,index) in timeStrList" :key="index">
								<view class="_time_frame_item">
									<text class="_time_frame_text">{{item.timeStr}}</text>
									<view class="iconfont"
										style="font-size: 18rpx; margin-top: 2rpx; margin-left: 10rpx;">
										&#xe609;</view>
								</view>
							</view>
						</view>
						<view class="_add_time_frame" @click="addTimeQuantum()">新增时段</view>
					</view>

					<view class="_bid_box">
						<view class="_bid_text_box">
							<text class="_common_text">出价：</text>
							<text class="_common_text"
								style="color: #969696; font-size: 22rpx;">(已有广告卡{{adAllCards}}张)</text>
						</view>

						<view class="_bid_button_box">
							<input v-model="adCards" @input="onInput" placeholder="输入广告卡数量" type="number"
								style="font-size: 26rpx;width: 100%;" />
							<view class="_bid_button" @click="jumpPlayAdCard()">购买</view>
						</view>
					</view>
				</view>


				<!--选择投放地-->
				<view class="_select_drop_area_box">

					<view class="_aa_m_t">
						<view v-if="fillingLocation[3].accomplish" class="idout"></view>
						<view v-else class="idoutnon"></view>
						<text class="_common_text" style="font-weight: bold; font-size: 28rpx;">选择投放地</text>
					</view>
					<view class="_select_city_box" @click="popPlaceDrop ()">
						<text class="_select_city_name">{{selectCity}}</text>
						<view class="_bid_button">新增</view>
					</view>

					<!--选择投放的城市列表-->
					<view class="_select_city_list_box">
						<view v-for="(item,index) in territoryData" :key="index">
							<view class="_city_item_box">
								<view style="display: flex;">
									<text class="_common_text">{{item.district}}</text>
									<text @click="deletePlace(item)" class="iconfont"
										style="margin-left: auto; top: 26rpx; right: 26rpx;width: 34rpx;height: 34rpx;">&#xe791;</text>
								</view>

								<view v-for="(itemTime,index2) in item.listTime" :key="index2">
									<view class="_bidding_box">
										<view class='left'>
											<text class="_bidding_time_text"
												@click="checkranking(item, itemTime)">{{itemTime.timeStr}} </text>
											<view class="_bidding_money_box">
												<input
													style="font-size: 24rpx; align-items: center; text-align: center;"
													v-model="itemTime.baseMoney" type="number"
													@input="getRating(item,itemTime,index,index2)" />
											</view>

											<text class="_bidding_time_text" @click="checkranking(item, itemTime)">分钱/秒
											</text>
										</view>
										<view class='right' @click="checkranking(item, itemTime)">
											<text class="_bidding_time_text">排名:</text>
											<text class="_common_orange_text">{{itemTime.ranking}}</text>
											<text class="iconfont">&#xe601;</text>
										</view>

									</view>
								</view>
							</view>
						</view>
					</view>
				</view>
			</view>
		</view>
		<view class="ad_operation_button">
			<view class="ad_cancel_operation" @click="cancelCompile()">取消编辑</view>
			<view class="_establish_add" @click="establishAd()">创建广告</view>
		</view>


		<!--选择时间弹窗-->
		<uni-popup ref="popup" type="bottom">
			<view class="_pop_time_box">
				<view class="_pop_top_box">
					<text class="_pop_cancel" @click="cancelPop()">取消</text>
					<text class="_pop_text">可用时间段</text>
					<text class="_pop_affirm" @click="handleSelectTime()">确认</text>
				</view>

				<view class="_pop_item_box">
					<checkbox-group @change="checkboxChange">
						<view v-for="(item,index) in timeQuantum" :key="index">
							<view class="_item_box">
								<checkbox :checked="item.checked" class="_item_radio" :value="String(index)"></checkbox>
								<view class="_item_text">{{ item.timeStr }}</view>
							</view>
						</view>
					</checkbox-group>
				</view>

			</view>
		</uni-popup>

		<!--选择投放地方-->
		<w-picker ref="region" :hide-area="false" :value="defaultRegion" :visible.sync="territoryPop"
			default-type="value" mode="region" @confirm="regionPicker($event)"></w-picker>


	</view>
</template>

<script>
	export default {
		data() {
			return {



				userSession: {}, //用户信息

				cdn_ad: this.$cdn_ad,
				isSelectPortrait: false, //是否选择肖像返回
				adName: '', //广告名称
				adLink: '', //广告链接

				adDescribe: '', //广告描述
				adCards: '', //广告卡数量
				adAllCards: '', //总共有的广告卡数量
				adPortraitId: '', //肖像ID
				adPortraitName: '', //肖像名称
				//选择图片
				selectImage: [{
					pic: '',
					title: '闪屏广告位',
					width: 750,
					height: 1334,
				}, {
					pic: '',
					title: '运动广告位',
					width: 690,
					height: 300,
				}, {
					pic: '',
					title: '数据上传广告位',
					width: 600,
					height: 800,
				}],
				selectCity: '请选择城市',

				//填写定位 
				fillingLocation: [{
					accomplish: false,
				}, {
					accomplish: false,
				}, {
					accomplish: false,
				}, {
					accomplish: false,
				}],

				//时间段
				timeQuantum: [],
				timeStrList: [],

				defaultRegion: [], //省市区默认选择
				territoryPop: false, //省市区选择展示状态

				territoryData: [], //地域广告排名
			}
		},

		onLoad(options) {
			var id = options.adId;


			if (id) {
				this.clearData();
				this.getDetail(id)
			}



			//如果不是再来一单的 直接清理数据
			if (this.isSelectPortrait) {
				this.isSelectPortrait = false;
			} else {
				//this.clearData();
			}
		},

		onShow(options) {
			this.getTimeQuantum();
			this.getMineAdMsg();

			//选择肖像权返回的数据
			let that = this
			uni.$on('portraitData', function(data) {
				that.adPortraitId = data.id;
				that.adPortraitName = data.name;
			})
		},

		methods: {

			//再来一单
			async getDetail(id) {
				let res = await this.$get('/ad-operation/detail', {
					id: id
				});

				this.adName = res.data.name; //广告名称
				this.adLink = res.data.link; //广告链接
				this.adDescribe = res.data.brief; //广告描述
				this.adPortrait = res.data.portraitId; //肖像权
				this.adCards = res.data.adCardNum; //广告卡数量
				//时间段
				for (var i in res.data.adRatingMap) {
					var item = {};
					item.baseMoney = res.data.adRatingMap[i].price;
					item.timeId = res.data.adRatingMap[i].id;
					item.timeStr = res.data.adRatingMap[i].timeStr;
					this.timeStrList.push(item);
				}

				//广告图片
				this.selectImage[0].pic = res.data.columnAdImg;
				this.selectImage[1].pic = res.data.adImg;
				this.selectImage[2].pic = res.data.columnAdImgSecond;

				//时间段  地域
				var timeR = false;
				for (let i in res.data.adRatingMap) {
					let list = {};
					if (!timeR) {
						this.timeStrList = [];
					}
					for (let k in res.data.adRatingMap[i]) {
						let b = res.data.adRatingMap[i][k].area.split(' ');
						//城市信息
						list.province = b[0];
						list.city = b[1];
						list.district = b[2];
						list.picker = res.data.adRatingMap[i][k].area;
						list.listTime = [];
						if (!timeR) {
							//选择的时间
							var item = {};
							item.baseMoney = res.data.adRatingMap[i][k].price;
							item.id = res.data.adRatingMap[i][k].timeId;
							item.timeStr = res.data.adRatingMap[i][k].timeDesc;
							this.timeStrList.push(item);
						} else {
							break
						}
					}
					timeR = true;
					this.territoryData.push(list);
				}
				this.updateTimeRat();
			},

			//获取时间段
			async getTimeQuantum() {
				const res = await this.$get('/ad-operation/getTimeRange');
				if (res != null && res.data != null && res.data.length > 0) {
					this.timeQuantum = res.data;
					this.timeQuantum.forEach((item) => {

					})
				}
			},

			//获取广告卡数据
			async getMineAdMsg() {
				const res = await this.$get('/ad-operation/listMineAdMsg');
				if (res != null && res.data != null) {
					this.adAllCards = res.data.usable;
				}
			},



			//取消编辑
			cancelCompile() {
				this.clearData();
				this.getTimeQuantum();
				this.getMineAdMsg();
			},


			//创建广告
			async establishAd() {
				if (!this.adName) {
					this.$util.msg('请输入广告名称!');
					return
				}

				if (!this.adLink) {
					this.$util.msg('请输入购买链接!');
					return
				}

				if (!this.adDescribe) {
					this.$util.msg('请输入广告描述!');
					return
				}

				for (var i in this.selectImage) {
					if (this.selectImage[i].pic == '') {
						this.$util.msg('请补充图片素材!');
						return
					}
				}

				if (this.timeStrList.length <= 0) {
					this.$util.msg('请选择时间段!');
					return
				}

				if (!this.adCards) {
					this.$util.msg('请输入广告卡数量!');
					return
				}

				if (this.territoryData.length <= 0) {
					this.$util.msg('请选择投放地域!');
					return
				}

				let timeData = [];
				this.territoryData.forEach((item) => {
					item.listTime.forEach((item2) => {
						timeData.push({
							timeId: item2.timeId,
							area: item.picker,
							price: item2.baseMoney / 100,
						})
					})
				})

				let res = await this.$post('/ad-operation/publish', {
					adImg: this.selectImage[1].pic,
					columnAdImg: this.selectImage[0].pic,
					columnAdImgSecond: this.selectImage[2].pic,
					brief: this.adDescribe, //描述
					cardNum: this.adCards, //广告卡数量
					link: this.adLink, //链接
					name: this.adName, //广告名称
					portraitId: this.adPortraitId, //肖像权
					timeData: JSON.stringify(timeData)
				});
				if (res != null && res.code == 200) {
					uni.switchTab({
						url: '/pages/bar/home'
					});
				}
			},

			//选择图片
			getImage(index, width, height) {
				if (this.$util.isJumpLogin()) {
					this.isSelectPortrait = true;
					this.getSpecifySizePixels((file) => {
						this.selectImage[index].pic = file;
						this.isSelectPortrait = false;
					}, width, height);
				}

			},

			//跳肖像权页面选择肖像权
			jumpPortrait() {
				this.isSelectPortrait = true;
				this.navTo("/pages/ad/my/portrait?type=2", {
					login: true
				});
			},

			//校验判断定位icon状态 
			checkPositionState() {
				//判断基本信息
				if (this.adName && this.adLink) {
					this.fillingLocation[0].accomplish = true;
				} else {
					this.fillingLocation[0].accomplish = false;
				}

				//广告创意
				if (this.adDescribe) {
					let r = true;
					for (var i = 0; i < this.selectImage.length; i++) {
						if (!this.selectImage[i].pic) {
							r = false;
							break
						}
					}
					if (!r) {
						this.fillingLocation[1].accomplish = false;
					} else {
						this.fillingLocation[1].accomplish = true;
					}
				} else {
					this.fillingLocation[1].accomplish = false;
				}

				//投放设置
				var ts = false;
				if (this.adCards) {
					ts = true;
				} else {
					ts = false;
				}
				if (this.timeStrList.length > 0) {
					this.fillingLocation[2].accomplish = ts;
				} else {
					this.fillingLocation[2].accomplish = false;
				}

				//选择投放地
				if (this.territoryData != null && this.territoryData.length > 0) {
					this.fillingLocation[3].accomplish = true;
				} else {
					this.fillingLocation[3].accomplish = false;
				}
			},

			//监听输入框
			onInput(e) {
				console.log('this.adCards:' + this.adCards + "  this.adAllCards:" + this.adAllCards)
				if (parseInt(this.adCards) > parseInt(this.adAllCards)) {
					this.$util.msg('输入广告卡数量不能大于' + this.adAllCards)
					this.adCards = ""
				}
				this.checkPositionState();
			},

			//查看排名
			checkranking(item, itemTime) {
				this.isSelectPortrait = true;
				this.navTo('/pages/ad/issue/adRank?area=' + item.picker + '&timeId=' + itemTime.timeId)
			},

			//跳购买广告卡页面
			jumpPlayAdCard() {
				this.isSelectPortrait = true;
				uni.switchTab({
					url: '/pages/bar/ad'
				})
			},

			//选择投放时间段弹窗
			addTimeQuantum() {
				if (this.timeQuantum != null && this.timeQuantum.length > 0) {
					this.timeQuantum.forEach((element) => {
						element.checked = false
					})
					this.timeQuantum.forEach((element1) => {
						this.timeStrList.forEach((element2) => {
							if (element1.id == element2.id) {
								element1.checked = true
							}
						})
					})
					this.$forceUpdate()
					this.$refs.popup.open()
				} else {
					this.$util.msg('暂无更多时间段可选择！');
				}
			},

			//取消弹窗
			cancelPop() {
				this.$refs.popup.close()
			},

			//选择时间段 回调
			checkboxChange(event) {
				this.timeQuantum.forEach((element) => {
					element.checked = false
				})
				event.detail.value.forEach((element) => {
					this.timeQuantum[parseInt(element)].checked = true
				})
			},

			//选择时间
			handleSelectTime() {
				var listN = this.timeStrList.length;
				this.timeStrList = []
				this.timeQuantum.forEach((element) => {
					if (element.checked === true) {
						this.timeStrList.push(element)
					}
				})
				this.$refs.popup.close()
				this.updateTimeRat();
			},

			//选择投放地方弹窗
			popPlaceDrop() {
				if (this.timeStrList != null && this.timeStrList.length > 0) {
					this.territoryPop = true;
				} else {
					this.$util.msg('请先添加时间段！')
				}
			},

			//删除投放地址
			deletePlace(item) {
				if (this.territoryData != null && this.territoryData.length > 0) {
					console.log('删除地址 ' + this.territoryData.length)
					for (var i in this.territoryData) {
						if (this.territoryData[i].picker == item.picker) {
							this.territoryData.splice(i, 1);
							break
						}
					}
					console.log('删除地址2 ' + this.territoryData.length)
					this.checkPositionState();
				}
			},

			//选择城市
			async regionPicker(event) {
				this.selectCity = event.result;
				let b = event.result.split(' ');
				let list = {};
				if (this.timeStrList.length > 0) {
					//城市信息
					list.province = b[0];
					list.city = b[1];
					list.district = b[2];
					list.picker = event.result;
					list.listTime = [];
				}
				for (var i in this.territoryData) {
					if (this.territoryData[i].picker == event.result) {
						return
					}
				}
				this.territoryData.push(list);
				this.updateTimeRat();
			},




			//更新地域排名 
			updateTimeRat() {
				if (this.territoryData != null && this.territoryData.length > 0) {
					for (var i in this.territoryData) {
						this.territoryData[i].listTime = [];
						if (this.timeStrList != null && this.timeStrList.length > 0) {
							for (var k in this.timeStrList) {
								var item1 = {};
								item1.baseMoney = this.timeStrList[k].baseMoney * 100;
								item1.ranking = '-' ,
								item1.timeId = this.timeStrList[k].id;
								item1.timeStr = this.timeStrList[k].timeStr;
								this.territoryData[i].listTime.push(item1);
							}
						}
					}
				}
					
				var ratingVoList = [];
				for (let i in this.territoryData) {
					if (this.territoryData[i].listTime.length > 0) {
						for (let k in this.territoryData[i].listTime) {
							ratingVoList.push({
								area: this.territoryData[i].picker,
								price: this.territoryData[i].listTime[k].baseMoney / 100,
								timeId: this.territoryData[i].listTime[k].timeId
							});
						}
					}
				}

				if (ratingVoList && ratingVoList.length > 0) {
					this.getListRatingMap(ratingVoList);
				}

				this.checkPositionState();
			},

			//获取排名
			async getRating(item, itemTime, index, index2) {
				const res = await this.$get('/ad-operation/listRating', {
					area: item.picker,
					price: itemTime.baseMoney / 100,
					timeId: itemTime.timeId,
				});
				
				this.territoryData[index].listTime[index2].ranking = res.data;

			},

			//批量获取排名
			async getListRatingMap(ratingVoList) {
				console.log ('批量获取排名:' + JSON.stringify(ratingVoList))
				const res = await this.$get('/ad-operation/listRatingMap', {
					ratingVoList: JSON.stringify(ratingVoList)
				});
				
				
				if (res != null ) {
					for (let i in this.territoryData) { //地址
						if (this.territoryData[i].listTime.length > 0) {
							for (let k in this.territoryData[i].listTime) { //时间
								var key1 = this.territoryData[i].picker + '__' + this.territoryData[i].listTime[k].timeId;
								this.territoryData[i].listTime[k].ranking = res.data[key1]
							}
						}
					}
				}
				
			},
			
			

			//清理再来一单残留的数据
			clearData() {
				this.adName = ''; //广告名称
				this.adLink = ''; //广告链接

				this.adDescribe = ''; //广告描述
				this.adCards = ''; //广告卡数量
				this.adAllCards = ''; //总共有的广告卡数量
				this.adPortraitId = ''; //肖像ID
				this.adPortraitName = ''; //肖像名称
				//选择图片
				this.selectImage = [{
					pic: '',
					title: '闪屏广告位',
					width: 750,
					height: 1334,
				}, {
					pic: '',
					title: '运动广告位',
					width: 690,
					height: 300,
				}, {
					pic: '',
					title: '数据上传广告位',
					width: 600,
					height: 800,
				}];
				this.selectCity = '请选择城市';

				//填写定位 
				this.fillingLocation = [{
						accomplish: false,
					}, {
						accomplish: false,
					}, {
						accomplish: false,
					}, {
						accomplish: false,
					}],
					//时间段
					this.timeQuantum = [];
				this.timeStrList = [];
				this.defaultRegion = []; //省市区默认选择
				this.territoryPop = false; //省市区选择展示状态
				this.territoryData = []; //地域广告排名
			}
		}
	}
</script>

<style lang="scss" scoped>
	._main_box {
		background-color: #F6F6F6;
		display: flex;
		flex-direction: column;
		height: auto;

		._details_box {
			border-left: 1px solid #CECECE;
			display: flex;
			margin-top: 30rpx;
			margin-left: 40rpx;
			flex-direction: row;
			padding-left: 30rpx;
			padding-right: 20rpx;
			justify-content: flex-end;

			//左侧输入完成
			._input_success_box {
				display: flex;
				margin-top: 30rpx;
				position: relative;
				flex-direction: column;

				._positon_box {
					display: flex;
					flex-direction: column;
					position: relative;

					._input_success_line {
						width: 1rpx;
						height: 100%;
						position: absolute;

						margin-left: 18.5rpx;
						background-color: #CECECE;

					}


					._input_success_back_one_box {
						width: 36rpx;
						height: 36rpx;
						background-color: #FF6F2E;
						border-radius: 18rpx;
						position: relative;
						align-items: center;
						justify-content: center;
						display: flex;

						._input_success_back_two_box {
							width: 19rpx;
							height: 19rpx;
							background-color: #FFFFFF;
							border-radius: 50%;

						}
					}
				}


			}

			//右侧详情数据输入
			._details_right_box {
				display: flex;
				margin-left: 19rpx;
				flex-direction: column;

				//基本信息
				._essential_information_box {
					width: 646rpx;
					height: 280rpx;
					background: #FFFFFF;
					border-radius: 20rpx;
					padding: 30rpx 20rpx;

					._essential_information_text {
						font-size: 28rpx;
						font-family: Source Han Sans CN;
						font-weight: bold;
						color: #000000;
					}
				}

				//广告创意
				._advertising_creative_box {
					width: 646rpx;
					background: #FFFFFF;
					border-radius: 20rpx;
					padding: 30rpx 20rpx;
					margin-top: 26rpx;

					._advertising_creative_text {
						font-size: 28rpx;
						font-family: Source Han Sans CN;
						font-weight: bold;
						color: #000000;
					}

					//投放渠道：
					._delivery_channel_box {
						display: flex;
						flex-direction: row;
						margin-top: 38rpx;

						._delivery_channel_text {
							font-size: 26rpx;
							font-family: Source Han Sans CN;
							font-weight: 400;
							color: #000000;
						}

					}

					//广告描述
					._ad_describe_box {
						display: flex;
						flex-direction: column;
						margin-top: 36rpx;

					}

					//图片素材
					._material_box {
						display: flex;
						flex-direction: column;
						margin-top: 36rpx;



						._material_item_box {
							display: flex;
							flex-direction: row;
							margin-top: 30rpx;

							._material_item_left_box {
								display: flex;
								flex-direction: column;
								justify-content: center;

								._material_item_text {
									font-size: 26rpx;
									font-family: Source Han Sans CN;
									font-weight: 400;
									color: #000000;
								}

								._material_item_hint {
									font-size: 26rpx;
									font-family: Source Han Sans CN;
									font-weight: 400;
									margin-top: 20rpx;
									color: #969696;
								}
							}

							._picture_box {
								display: flex;
								flex-direction: row;
								margin-left: auto;
								width: 161rpx;
								height: 161rpx;
								background: #F6F6F6;

								._picture {
									width: 161rpx;
									height: 161rpx;
									background: #F6F6F6;
									border: 1px solid #EEEEEE;
									border-radius: 10rpx;
								}

							}
						}
					}
				}

				//投放设置
				._pit_in_setting_box {
					display: flex;
					flex-direction: column;
					margin-top: 26rpx;
					background: #FFFFFF;
					border-radius: 20rpx;
					padding: 30rpx 20rpx;

					._pit_in_title_text {
						font-size: 28rpx;
						font-family: Source Han Sans CN;
						font-weight: bold;
						color: #000000;
					}

					//计费方式
					._billing_box {
						display: flex;
						flex-direction: row;
						margin-top: 38rpx;

						._billing_text {
							font-size: 26rpx;
							font-family: Source Han Sans CN;
							font-weight: 400;
							color: #000000;
						}

					}

					//广告时段：
					._time_frame_box {
						display: flex;
						flex-direction: column;
						margin-top: 38rpx;

						._time_frame_list {
							display: flex;
							flex-direction: row;
							margin-top: 10rpx;
							flex-wrap: wrap;
							justify-content: space-between;

							._time_frame_item {
								margin-top: 20rpx;
								display: flex;
								flex-direction: row;
								background: #F6F6F6;
								border: 1px solid #CECECE;
								border-radius: 30rpx;
								padding-left: 20rpx;
								padding-right: 20rpx;
								height: 60rpx;

								align-items: center;
								justify-content: center;

								._time_frame_text {
									font-size: 25rpx;
									font-family: Source Han Sans CN;
									font-weight: 400;
									color: #000000;
								}
							}
						}

						._add_time_frame {
							height: 60rpx;
							background: #FF6F2E;
							border-radius: 30rpx;
							display: flex;
							align-items: center;
							margin-top: 10rpx;
							width: 240rpx;
							text-align: center;
							justify-content: center;
							color: #FFFFFF;
						}
					}

					//出价
					._bid_box {
						display: flex;
						flex-direction: column;
						margin-top: 38rpx;

						._bid_text_box {
							display: flex;
							flex-direction: row;

						}

						._bid_button_box {
							height: 80rpx;
							background: #F6F6F6;
							border-radius: 40rpx;
							margin-top: 34rpx;
							font-display: row;
							display: flex;
							align-items: center;
							padding-left: 35rpx;
							padding-right: 10rpx;


						}
					}
				}

				//选择投放地域
				._select_drop_area_box {
					display: flex;
					flex-direction: column;
					margin-top: 26rpx;
					background: #FFFFFF;
					border-radius: 20rpx;
					padding: 30rpx 20rpx;

					._select_city_box {
						display: flex;
						flex-direction: row;
						background-color: #F6F6F6;
						height: 80rpx;
						border-radius: 40rpx;
						margin-top: 30rpx;
						padding-left: 35rpx;
						padding-right: 8rpx;
						align-items: center;

						._select_city_name {
							font-size: 26rpx;
							font-family: Source Han Sans CN;
							font-weight: 400;
							color: #000000;
						}
					}

					._select_city_list_box {
						display: flex;
						flex-direction: column;
						margin-top: 10rpx;

						._city_item_box {
							border: 1px solid #CECECE;
							border-radius: 10rpx;
							margin-top: 30rpx;
							padding: 20rpx 10rpx;

							//竞价
							._bidding_box {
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

								display: flex;
								align-items: center;
								margin-top: 30rpx;
								justify-content: space-between;

								._bidding_time_text {
									font-size: 25rpx;
									font-family: Source Han Sans CN;
									color: #000000;
								}

								._bidding_money_box {
									width: 70rpx;
									padding: 0rpx 10rpx 0rpx 10rpx;
									height: 41rpx;
									border: 1px solid #CECECE;
									margin: 0rpx 10rpx;
									border-radius: 10rpx;
									display: flex;
									font-size: 24rpx;
									align-items: center;
									color: #FC5937;
									justify-content: center;
								}
							}

						}
					}
				}
			}
		}

		//创建广告  取消编辑
		.ad_operation_button {
			display: flex;
			margin: 40rpx 20rpx 80rpx 20rpx;

			.ad_cancel_operation {
				height: 70rpx;
				border: 0.5px solid #969696;
				width: 100%;
				border-radius: 35rpx 0rpx 0rpx 35rpx;
				display: flex;
				background-color: #FFFFFF;
				align-items: center;
				justify-content: center;
				font-size: 28rpx;
				font-weight: bold;
				color: #969696;
			}

			._establish_add {
				width: 100%;
				height: 70rpx;
				background: #FF6F2E;
				border-radius: 0 35rpx 35rpx 0;
				color: #FFFFFF;
				display: flex;
				align-items: center;
				justify-content: center;

			}
		}


	}

	._bid_button {
		width: 133rpx;
		height: 54rpx;
		background: #FF6F2E;
		border-radius: 27rpx;
		margin-left: auto;
		color: #FFFFFF;
		flex-shrink: 0;
		text-align: center;
		display: flex;
		justify-content: center;
		align-items: center;
	}

	._aa_m_t {
		font-size: 28rpx;
		font-family: Source Han Sans CN;
		font-weight: bold;
		color: #000000;
		position: relative;
	}

	.idout {
		width: 35rpx;
		height: 35rpx;
		background: #FFFFFF;
		border-radius: 50%;
		border: 8rpx solid #FF6F2E;
		position: absolute;
		left: -81rpx;
		top: 0;
		z-index: 2;
	}

	.idoutnon {
		width: 19rpx;
		height: 19rpx;
		background: #969696;
		border-radius: 50%;
		position: absolute;
		left: -73rpx;
		top: 8rpx;
		z-index: 2;
	}

	._common_text {
		font-size: 26rpx;
		font-family: Source Han Sans CN;
		font-weight: 400;
		color: #000000;
	}

	._common_glay_text {
		font-size: 26rpx;
		font-family: Source Han Sans CN;
		font-weight: 400;
		color: #969696;
	}

	._common_orange_text {
		font-size: 25rpx;
		font-family: Source Han Sans CN;
		font-weight: 400;
		text-align: center;
		color: #FC5531
	}

	._input_box {
		background: #F6F6F6;
		border: 1px solid #EEEEEE;
		border-radius: 35rpx;
		width: 100%;
		height: 70rpx;
		margin-top: 22rpx;
		display: flex;
		align-items: center;
		padding: 0rpx 30rpx;
	}


	._pop_time_box {
		background: #FFFFFF;
		border-radius: 30rpx 30rpx 0 0;
		overflow: hidden;
		padding: 30rpx;
		width: 100%;
		position: absolute;
		bottom: 0;

		._pop_top_box {
			display: flex;
			flex-direction: row;

			justify-content: space-between;

			._pop_cancel {
				font-size: 30rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #969696;
			}

			._pop_text {
				font-size: 30rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #000000;
			}

			._pop_affirm {
				font-size: 30rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #FC5C39;
			}
		}

		._pop_item_box {
			display: flex;
			flex-direction: row;
			margin-top: 20rpx;
			margin-bottom: 20rpx;
			align-items: center;
			justify-content: center;

			._item_box {
				margin-top: 20rpx;
				display: flex;
				flex-direction: row;
				align-items: center;
				justify-content: center;

				._item_radio {
					width: 30rpx;
					height: 30rpx;
				}

				._item_text {
					font-size: 30rpx;
					font-family: Arial;
					font-weight: 400;
					margin-left: 30rpx;
					margin-top: 20rpx;
					color: #000000;
				}
			}
		}
	}

	//选择时间段弹窗
	.popup_m {
		background: #FFFFFF;
		border-radius: 30rpx 30rpx 0 0;
		overflow: hidden;

		.popup_text {
			text-align: center;
			margin-top: 20rpx;
			margin-bottom: 60rpx;
		}

		.popup_m_t_cell {
			margin: 30rpx auto;
			width: 280rpx;
			justify-content: space-between;
		}

		.popup_m_b {
			width: 100%;
			height: 80rpx;
			background: #FC5531;
			text-align: center;
			line-height: 80rpx;
			color: #FFFFFF;
		}
	}
</style>
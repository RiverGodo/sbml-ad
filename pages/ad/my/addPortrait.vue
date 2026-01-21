<template>
	<view class="_main_box">

		<view class="_content_box">
			<text class="_text">肖像权姓名</text>
			<view class="_wrapper_main_m">
				<input v-model="value" class="_wrapper_main_m_i" placeholder="请输入肖像权对应名称" type="text" />
			</view>

			<text class="_text">使用期限</text>
			<view class="_select_date">
				<dyDatePicker class="select_data_text" placeholder="起始日期" :childValue="from" :minSelect="from_minSelect"
					:maxSelect="from_maxSelect" :iconshow="false" @getData="getFromData"></dyDatePicker>
				<text class="select_data_text" style="text-align: center;">至</text>
				<dyDatePicker class="select_data_text" style="text-align: right;" placeholder="截至日期" :childValue="to"
					:minSelect="to_minSelect2" :maxSelect="from_maxSelect2" :iconshow="false" @getData="getToData">
				</dyDatePicker>
				<!-- 	<uni-datetime-picker style=" border: 1rpx solid #DBDBDB;  border-radius: 20rpx; " v-model="date"
					type="daterange" start="1901-3-20" end="5000-5-20" height="81rpx" rangeSeparator="至" /> -->
			</view>

			<view class="_export_permit_box">
				<view class="_export_permit_text_box">
					<text class="_export_permit_text_t">使用许可书</text>
					<text class="_export_permit_text_b">请上传肖像权使用许可书</text>
				</view>

				<view v-if="adImg" class="_export_permit_image" @click="upload">
					<image mode="aspectFit" :src="cdn_ad + adImg" class="_image"></image>
				</view>
				<view v-else class="_export_permit_image" @click="upload">
					<image src="../../../static/images/my/ad_export_permit_icon.png" class="_image"></image>
				</view>
			</view>

		</view>
		<view class="_button_box">
			<button @click="affirmAdd" class="_button">确认添加</button>
		</view>
	</view>
</template>

<script>
	import dyDatePicker from '../../../components/dy-Date/dy-Date.vue'
	import {
		date
	} from '../../../common/js/util';

	export default {
		components: {
			dyDatePicker
		},
		data() {
			return {
				cdn_ad: this.$cdn_ad,
				value: '',
				date: ["", ""],
				adImg: '', //图片素材
				exportPermitImg: this.$cdn_ad + "/static/ad/ad_export_permit_icon.png",

				from_minSelect: '1900/01/01',
				from_maxSelect: '5050/12/31',
				from_maxSelect2: '5050/12/31',

				to_minSelect: '1900/01/01',
				to_minSelect2: '1900/01/01',
				to_maxSelect: '5050/12/31',
				from: '',
				to: '',
			}
		},
		methods: {
			//添加附件
			upload() {
				this.chooseLoginImage((file) => {
					console.log('肖像权添加图片：' + file)
					this.adImg = file;
				})
			},

			getFromData(time) {
				this.to_minSelect2 = time
				this.from = time
			},

			getToData(time) {
				this.to = time;
				this.from_maxSelect = time;
			},

			//确认添加
			async affirmAdd() {
				if (this.value == '') {
					this.$util.msg('肖像权姓名未填写!');
					return;
				}

				if (this.from == '' || this.to == '') {
					this.$util.msg('请选择使用期限!');
					return;
				}

				if (this.adImg == '') {
					this.$util.msg('请选择图片上传!');
					return;
				}
				console.log ('添加肖像权：this.from：' + this.from + "  this.to：" + this.to)
				let res = await this.$post('/ad-portrait/post', {
					beginTime: this.from,
					endTime: this.to,
					file: this.adImg,
					name: this.value
				});

				if (res != null && res.code == 200) {
					this.$util.msg('添加成功!');
					uni.navigateBack({
						delta: 1, //返回层数，2则上上页
					})
				}
			},
		}
	}
</script>

<style lang="scss" scoped>
	._main_box {
		background-color: #F6F6F6;
		width: 100%;
		height: 100%;
		display: flex;
		flex-direction: column;
		align-items: center;
		margin-bottom: 35rpx;

		._content_box {
			background-color: #FFFFFF;
			border-radius: 20rpx;
			width: 690rpx;
			padding: 30rpx;
			padding-top: 0rpx;
			margin-top: 30rpx;
			display: flex;
			flex-direction: column;

			._text {
				margin-top: 30rpx;
				font-size: 28rpx;
				color: #000000;
				font-weight: bold;
				font-family: Source Han Sans CN;

			}


			._wrapper_main_m {
				width: 630rpx;
				height: 81rpx;
				background: #FFFFFF;
				border: 1rpx solid #DBDBDB;
				border-radius: 20rpx;
				margin-top: 30rpx;

				._wrapper_main_m_i {
					height: 100%;
					// width: 100%;
					margin: 0 34rpx;
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
				}
			}

			._select_date {
				width: 630rpx;
				height: 81rpx;
				background: #FFFFFF;
				margin-top: 30rpx;
				border: 1px solid #DBDBDB;
				border-radius: 20rpx;
				display: flex;
				align-items: center;
				padding: 0rpx 30rpx;
				justify-content: space-between;

				.select_data_text {
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					width: 33.3%;
					color: #969696;
				}

			}

			//许可书
			._export_permit_box {
				margin-top: 55rpx;
				display: flex;
				flex-direction: row;
				align-items: center;
				justify-content: flex-start;

				._export_permit_text_box {
					display: flex;
					flex-direction: column;

					._export_permit_text_t {
						font-size: 28rpx;
						font-family: Source Han Sans CN;
						font-weight: bold;
						color: #000000;
					}

					._export_permit_text_b {
						font-size: 26rpx;
						font-family: Source Han Sans CN;
						margin-top: 30rpx;
						color: #969696;
					}
				}

				._export_permit_image {

					background-color: #F6F6F6;
					border-radius: 20rpx;
					margin-left: auto;

					._image {
						width: 240rpx;
						height: 180rpx;
					}
				}

			}
		}

		._button_box {

			height: auto;
			width: 100%;
			margin-top: auto;
			padding-left: 30rpx;
			padding-right: 30rpx;
			margin-bottom: 34rpx;

			._button {
				border-radius: 40rpx;
				height: 80rpx;
				font-family: Source Han Sans CN;
				font-size: 28rpx;
				color: #FFFFFF;
				background-color: #FF6F2E;
			}
		}
	}
</style>
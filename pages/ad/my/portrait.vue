<template>
	<view class="_main_box">

		<mescroll-uni ref="mescrollRef" :bottombar="false" :up="upOption" height="90%" 
			@down="downCallback" @init="mescrollInit" @up="loadDataList" style="width: 100%;">
			<view v-for="(item, index) in list" :key="item.id" @click="selectPortrait(item)" class="_list" >

				<view class="_list_text_box">
					<text class="_list_name">{{ item.name }}</text>
					<text class="_list_date">{{ transitionTime(item.beginTime)}}至{{transitionTime(item.endTime)}}</text>
					<view class="delete_button" @click="openDetelePop(item.id)">
						<text>删除</text>
					</view>
				</view>
				<view class="_list_image">
					<image class="_image" mode="aspectFit" :src="cdn_ad + item.portraitUrl"></image>
				</view>
			</view>
		</mescroll-uni>

		<view class="_button_box">
			<button class="_button" @click="navTo('/pages/ad/my/addPortrait' , {login: true})">添加肖像权</button>
		</view>

		<uni-popup ref="detelePop" type="center">
			<view class="detele_pop_box">
				<text class="text">温馨提示</text>
				<text class="hint_text">是否要删除肖像权</text>

				<view class="detele_button_box">
					<view class="detele_button cancel" @click="closeDetelePop()">取消</view>
					<view class="detele_button arrirm" @click="arrirmDetele()">确认</view>
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script>
	import MescrollMixin from "@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-mixins.js";
	export default {
		mixins: [MescrollMixin],
		onLoad(option) {
			this.type = option.type;
			//this.cardDetail();
		},

		onShow() {
			this.mescroll && this.mescroll.resetUpScroll();
		},

		data() {
			return {
				type: 0, //2为选择肖像权返回
				list: [],
				cdn_ad: this.$cdn_ad,
				deleteId: '', //需要删除的ID
				upOption: {
					page: {
						size: 10,
					},
					noMoreSize: 1,
					textNoMore: "我也是有底线的~",
					empty: {
						icon: '/static/images/empty/default.png'
					},
				}
			}
		},
		methods: {
			//选择肖像
			selectPortrait(item) {
				if (this.type == 2) {
					console.log('选择肖像:' + item.id + "  :" + item.name)
					uni.$emit('portraitData', item)
					uni.navigateBack({
						delta: 1
					})
				}
			},

			//转换时间
			transitionTime(time) {
				return this.$util.date("Y-m-d", new Date(time));
			},

			async loadDataList(e) {
				console.log('生命周期刷新  e：' + e)
				let param = {
				currentPage: e.num,
				pageSize: e.size,
				};
				const res = await this.$get('/ad-portrait/list', param, {
					showLoading: false
				}, () => {
					this.mescroll.endErr()
				});
				
				
				let curPageData = res.data.records;
				let curPageLen = curPageData.length;
				let totalSize = res.data.total;
				if (e.num === 1) this.list = [];
				this.list = this.list.concat(curPageData);
				this.mescroll.endBySize(curPageLen, totalSize);

			},

			async arrirmDetele() {
				this.$refs.detelePop.close();
				if (this.deleteId) {
					let res = await this.$post('/ad-portrait/delete', {
						id: this.deleteId
					});
					this.deleteId = '';
					this.list = [];
					this.mescroll && this.mescroll.resetUpScroll();
				}
			},

			openDetelePop(id) {
				this.deleteId = id;
				this.$refs.detelePop.open();
			},

			closeDetelePop() {
				this.deleteId = '';
				this.$refs.detelePop.close();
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

		._list {
			display: flex;
			width: 710rpx;
			height: 251rpx;
			background-color: #FFFFFF;
			border-radius: 20rpx;
			margin-top: 35rpx;
			margin-left: 20rpx;
			flex-direction: row;
			align-items: center;

			._list_text_box {
				margin-top: 35rpx;
				display: flex;
				width: 100%;
				flex-direction: column;
				align-items: flex-start;
				margin-left: 30rpx;

				._list_name {
					font-size: 26rpx;
					font-weight: bold;
					color: #000000;
					font-family: Source Han Sans CN;
				}

				._list_date {
					margin-top: 20rpx;
					font-size: 24rpx;
					color: #969696;
					font-family: Source Han Sans CN;

				}
			}

			._list_image {
				width: 230rpx;
				height: 180rpx;
				flex-shrink: 0;
				border-radius: 20rpx;
				background-color: #F6F6F6;
				margin-right: 41rpx;

				display: flex;
				padding: 8rpx;

				._image {
					height: auto;
					mode: scaleToFill;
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

		.delete_button {
			width: 130rpx;
			height: 60rpx;
			border-radius: 65rpx;
			border: 1px solid #DFDFDF;
			background: #F6F6F6;
			margin-top: 20rpx;
			color: #969696;
			display: flex;
			align-items: center;
			justify-content: center;
		}
	}

	.detele_pop_box {
		width: 460rpx;
		padding: 30rpx;
		display: flex;
		flex-direction: column;
		background-color: #FFFFFF;
		border-radius: 30rpx;
		align-items: center;

		.detele_button_box {
			margin-top: 50rpx;
			width: 100%;
			display: flex;
			justify-content: space-between;

			.detele_button {
				width: 180rpx;
				height: 80rpx;
				border-radius: 40rpx;
				display: flex;
				align-items: center;
				justify-content: center;

				&.cancel {
					background: #F6F6F6;
					color: #969696;
				}

				&.arrirm {
					background: #FF712D;
					color: #FFFFFF;
				}
			}
		}


	}

	.text {
		font-size: 48rpx;
		font-weight: bold;
		color: #000000;
		margin-top: 20rpx;
	}

	.hint_text {
		font-size: 26rpx;
		font-weight: 400;
		color: #969696;
		margin-top: 30rpx;
	}
</style>
<template>
	<view class="id">
		<view class="id_t w_flex_center">
			<text>排名</text>
			<!-- <text>广告主</text> -->
			<text>广告名</text>
			<text>价格</text>
			<text>报价时间</text>
		</view>
		<view class="id_m ">
			<mescroll-uni ref="mescrollRef" :up="upOption" height="92%" @down="downCallback" @init="mescrollInit"
				@up="loadDataList">
				<view v-for="(item,index) in incomeList" :key="index" class="id_m_s w_flex_center">
					<text style="color: #000000;">{{ item.rank }}</text>
					<!-- <text class="_common_text">{{ item.nickName }}</text> -->
					<text class="_common_text">{{ item.adName }}</text>
					<text style="color: #000000;">{{ item.price }}</text>
					<text
						style="color: #000000;">{{ $util.date("Y-m-d", $util.timeProcessing(item.updateTime)) }}</text>
				</view>
			</mescroll-uni>
		</view>
	</view>
</template>

<script>
	import MescrollMixin from "@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-mixins.js";

	export default {
		mixins: [MescrollMixin],
		data() {
			return {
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
				area: 0,
				timeId: 0,
				incomeList: []
			}
		},
		onLoad(option) {
			this.area = option.area
			this.timeId = option.timeId
		},
		methods: {
			async loadDataList(e) {
				// console.log(e);
				const res = await this.$get('/ad-operation/listRange', {
					currentPage: e.num,
					pageSize: e.size,
					area: this.area,
					timeId: this.timeId
				}, {
					showLoading: true
				}, () => {
					this.mescroll.endErr()
				});
				let curPageData = res.data.records;
				let curPageLen = curPageData.length;
				if (curPageLen > 0) {
					for (var i in curPageData) {
						curPageData[i].rank = ((e.num - 1) * e.size + (parseInt(i) + 1));
					}
				}
				let totalSize = res.data.total;
				//设置列表数据
				if (e.num === 1) this.incomeList = [];
				this.incomeList = this.incomeList.concat(curPageData);
				this.mescroll.endBySize(curPageLen, totalSize);
			}
		}
	}
</script>

<style lang="scss" scoped>
	.id {
		background: #fff;
		height: 100%;

		.id_t {
			height: 79rpx;
			background: #F6F6F6;
			border-radius: 0rpx;

			text {
				width: 33%;
				text-align: center;
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #000000;
			}
		}

		.id_m {
			margin-top: 33rpx;

			.id_m_s {
				margin-bottom: 45rpx;

				text {
					width: 33%;
					text-align: center;
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					color: #969696;
				}
			}
		}
	}

	._common_text {
		font-size: 26rpx;
		font-family: Source Han Sans CN;
		font-weight: 400;
		color: #000000;

		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
</style>
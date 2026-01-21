<template>
	<view class="_main_box">
		<image class="_icon" :src="img"></image>
		<text class="_text">{{text}}</text>
		<text v-if="backReason" class="_hint_text">{{backReason}}</text>
		<view @click="nextPage()" class="_button">{{next}}</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				img: this.$cdn_ad + "/static/ad/ad_success_icon.png",
				checkStatus: '',
				backReason: '',

				text: '',
				next: '',
			}
		},

		onLoad(option) {
			this.checkStatus = option.checkStatus;
			this.backReason = option.backReason;
			console.log ('backReason:' + this.backReason)
			this.setPage ();
		},

		methods: {
			setPage() {
				if (this.checkStatus == 1) {
					this.img = this.$cdn_ad + "/static/ad/ad_success_icon.png";
					this.text = '提交申请成功，待审核';
					this.next = '完成';
					this.backReason = '';
				} else if (this.checkStatus == 3) {
					this.img = this.$cdn_ad + "/static/ad/ad_fail_icon.png";
						this.text = '审核被驳回';
					this.next = '重新编辑';
				} else {
					this.back();
				}
			},

			nextPage() {
				if (this.checkStatus == 1) {
					console.log ('返回首页')
					uni.switchTab({
						url:'/pages/bar/mine'
					})
				} else { //重新编辑
					this.navTo("/pages/ad/my/applyAdmission/applyAdmission?reedit=" + true, {
						login: true
					});
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	._main_box {
		display: flex;
		flex-direction: column;
		height: 100%;
		width: 100%;
		// background-color: #FFFFFF;
		align-items: center;

		._icon {
			width: 150rpx;
			height: 150rpx;
			margin-top: 150rpx;
		}

		._text {
			font-size: 36rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #000000;
			margin-top: 63rpx;
		}

		._hint_text {
			margin-top: 51rpx;
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #969696;
		}

		._button {
			width: 500rpx;
			height: 80rpx;
			background: #FF6F2E;
			border-radius: 40rpx;
			margin-top: 90rpx;
			display: flex;
			color: #ffffff;
			font-size: 28rpx;
			font-family: Source Han Sans CN;
			font-weight: 500;
			align-items: center;
			justify-content: center;
		}
	}
</style>
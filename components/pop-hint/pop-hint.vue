<!-- 提示弹窗 -->
<template>
	<view class="main_box">
		<uni-popup ref="hintPop" type="center" :mask-click="isMaskClick">
			<view class="hint_pop_box">
				<text class="hint_title_text">{{title}}</text>
				<text class="hint_text">{{contentText}}</text>

				<view class="hint_button_box">
					<view class="hint_button cancel" @click="closeHintPop()">{{cancelText}}</view>
					<view class="hint_button affirm" @click="affirHintPop()">{{affaimText}}</view>
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script>
	export default {
		data() {
			return {

			}
		},

		props: {
			//标题
			title: {
				type: String,
				default: '温馨提示'
			},
			//左侧按键文字
			cancelText: {
				type: String,
				default: '取消'
			},
			//右侧按键文字
			affaimText: {
				type: String,
				default: '确认'
			},
			//点击取消跳的页面  空则为关闭弹窗 -1为返回上一页
			cancelJumpUrl: {
				type: String,
				default: ''
			},
			//点击右侧按键 跳的页面 空为关闭弹窗 -1为返回上一页
			affaimJumpUrl: {
				type: String,
				default: ''
			},
			//弹窗显示的内容
			contentText: {
				type: String,
				default: ''
			},
			//确认弹窗跳的连接 是否为bar页面
			isAffaimUrlBar: {
				type: Boolean,
				default: false
			},

			//取消弹窗跳的连接 是否为bar页面
			isCancelUrlBar: {
				type: Boolean,
				default: false
			},
			
			//蒙版点击是否关闭弹窗
			isMaskClick : {
				type: Boolean,
				default : true
			},
		},

		methods: {
			closeHintPop() {
				if (this.cancelJumpUrl) {
					if (this.cancelJumpUrl == '-1') {
						uni.navigateBack({
							delta: 1, //返回层数，2则上上页
						})
					} else {
						if (this.isCancelUrlBar) {
							this.jumpBar(this.cancelJumpUrl);
						} else {
							this.jumpPage(this.cancelJumpUrl);
						}
					}
				}

				this.$refs.hintPop.close();
			},

			affirHintPop() {
				if (this.affaimJumpUrl) {
					if (this.affaimJumpUrl == '-1') {
						uni.navigateBack({
							delta: 1, //返回层数，2则上上页
						})
					} else {
						if (this.isAffaimUrlBar) {
							this.jumpBar(this.affaimJumpUrl);
						} else {
							this.jumpPage(this.affaimJumpUrl);
						}
					}
				}

				this.$refs.hintPop.close();
			},

			open() {
				this.$refs.hintPop.open();
			},

			jumpBar(page) {
				uni.switchTab({
					url: page
				})
			},

			jumpPage(page) {
				this.navTo(page)
			},

		}
	}
</script>

<style lang="scss" scoped>
	.main_box {
		width: 100%;
		height: 100%;
	}

	.hint_pop_box {
		width: 460rpx;
		padding: 30rpx;
		display: flex;
		flex-direction: column;
		background-color: #FFFFFF;
		border-radius: 30rpx;
		align-items: center;

		.hint_button_box {
			margin-top: 50rpx;
			width: 100%;
			display: flex;
			justify-content: space-between;

			.hint_button {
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

				&.affirm {
					background: #FF712D;
					color: #FFFFFF;
				}
			}
		}


	}

	.hint_title_text {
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
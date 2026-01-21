<template>
	<view style="width: 100%;">
			<view :style="{height: statusBarHeight + 'px', width : '100%'}" class="status_bar" />
		
		<!-- #ifndef (MP-WEIXIN) -->
		<view style="padding-top: 50rpx;"
			class="_bar_title_box">
			<text v-if="isPossessReturn == 'true'" @click="back()" class="iconfont" style="color: #FFFFFF;">&#xe629;</text>
			<text class="_bar_title_text">{{name}}</text>
		</view>
		<!-- #endif -->
		<!-- #ifdef (MP-WEIXIN) -->
		<view
			:style="{height: customHeight + 'px', lineHeight: customHeight + 'px',backgroundColor:backColor, color :titleColor }"
			class="_bar_title_box">
			<text v-if="isPossessReturn == 'true'" @click="back()" class="iconfont" style="color: #FFFFFF;">&#xe629;</text>
			<text :style="{color: titleColor}" class="_bar_title_text">{{name}}</text>
		</view>
		<!-- <view :style="{height: customHeight + 'px',
		 lineHeight: customHeight + 'px',backgroundColor:backColor, color :titleColor }" class="title">{{ name }}
			<view class="_return_icon">
				<text @click="back()" class="iconfont" style="color: #FFFFFF;">&#xe629;</text>
			</view>
		</view> -->
		<!-- #endif -->
	</view>
</template>

<script>
	export default {
		name: 'commonWxHeader',
		data() {
			return {

			};
		},
		computed: {
			customHeight() {
				console.log("控件高度1：" + this.systemInfo.custom.height)
				console.log("控件高度2：" + this.systemInfo.statusBarHeight)
				return this.systemInfo.custom.height + 16;
			},
			statusBarHeight() {
				return this.systemInfo.statusBarHeight;
			}
		},
		props: {
			name: {
				type: String,
				default () {
					return ""
				}
			},
			backColor: {
				type: String,
				default () {
					return 'transparent'
				}
			},

			titleColor: {
				type: String,
				default () {
					return '#FFFFFF'
				}
			},

			isPossessReturn: {
				type: String,
				default () {
					return 'true'
				}
			},
		}
	}
</script>

<style lang="scss" scoped>
	.title {
		text-align: center;
		font-size: 36rpx;
		font-family: Source Han Sans CN;
		font-weight: bold;
	}

	.status_bar {
		width: 100%;
		background-color: 'transparent';
	}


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
</style>
<template>
	
	<view class="_main_box">
		<view class="_bg" :style="'background-image: url('+ bg +')'" />
	
		<view class="_content_box">
	<common-wx-header name="支付详情" backColor="transparent" titleColor="#FFFFFF"
		isPossessReturn="true" style="width: 100%;"/>
		<!-- 	<view class="_bar_title_box">
				<text class="iconfont" style="color: #FFFFFF;" @click="back()">&#xe629;</text>
				<text class="_bar_title_text">支付详情</text>
			</view> -->
	
			<view class="_success_box">
				<image class="_ply_success" :src = "cdn_ad + '/static/ad/ad_pay_success_icon.png'"></image>
				
				<view class="_ply_success_text_box">
					<text class="_ply_text_one">支付成功！</text>
					<text class="_ply_text_two">感谢你的购买</text>
				</view>
			</view>
			
			<view class="_button" @click="jumpOrder()">查看订单</view>
			
		</view>
	</view>

</template>

<script>
	export default {
		data() {
			return {
				bg: this.$cdn_ad + '/static/ad/ad_moeny_bg.png',
				cdn_ad : this.$cdn_ad,
				backImg: this.$cdn + "/static/cash-back2.png",
				successImg: this.$cdn + "/static/cash-success.png",
				id: 0,
			}
		},
		onLoad(option) {
			this.id = option.id
		},
		methods: {
			jumpOrder() {
				let url = '/pages/ad/my/order/buyOrder/orderList';
				uni.redirectTo({
					url
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	
	._main_box {
		background-color: #F6F6F6;
		width: 100%;
		height: 100%;
	
		._bg {
			width: 100%;
			height: 476rpx;
			background-size: 100% 100%;
		}
		
		//详情
		._content_box {
			width: 100%;
			display: flex;
		
			position: absolute;
			left: 0;
			top: 0;
			flex-direction: column;
		
			//顶部标题 返回
			._bar_title_box {
				width: 100%;
				display: flex;
				flex-direction: row;
				margin-top: 80rpx;
				align-items: center;
		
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
			
			//详情
			._success_box {
				display: flex;
				flex-direction: row;
				align-items: center;
				justify-content: center;
				margin-top: 20rpx;
				._ply_success {
					width: 150rpx;
					height: 150rpx;
				}
				
				._ply_success_text_box {
					display: flex;
					margin-left: 15rpx;
					flex-direction: column;
					
					._ply_text_one {
						font-size: 36rpx;
						font-weight: bold;
						color: #FFFFFF;
						font-family: Source Han Sans CN;
					}
					
					._ply_text_two {
						font-size: 26rpx;
						color: #FFFFFF;
						margin-top: 20rpx;
						font-family: Source Han Sans CN;
					}
				}
			}
			
			
			._button {
				width: 417rpx;
				height: 81rpx;
				background: #FFFFFF;
				border: 1px solid #E2E2E2;
				border-radius: 40rpx;
				font-size: 36rpx;
				font-family: Source Han Sans CN;
				font-weight: bold;
				color: #FF6F2E;
				line-height: 76rpx;
				
				margin: 0 auto;
				text-align: center;
				margin-top: 70rpx;
			}
		}
	}

</style>
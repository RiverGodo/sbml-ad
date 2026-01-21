<template>
	
	<view class="_main_box">
		
		<view class="_bg" :style="'background-image: url('+ backImg +')'"/>
		
		<view class="_content_box">
		<!-- 	<view class="_bar_title_box">
				<text class="iconfont" style="color: #FFFFFF;" @click="back()">&#xe629;</text>
				<text class="_bar_title_text">出售广告卡</text>
			</view> -->
			<common-wx-header name="出售广告卡" backColor="transparent" titleColor="#FFFFFF"
				isPossessReturn="true" style="width: 100%;"/>
				<view class="_content_other_box">
					<text class="_ad_balance_num">{{adCardNum}}</text>
					<text class="_ad_balance_hint">可出售数量</text>
					
					<view class="_ad_balance_input_box">
						<text class="_ad_balance_input_hint">请输入数量</text>
						
						<view class="_ad_balance_input">
							 <input v-model="number" placeholder="例：1000" type="number" style="width: 100%;"/>
						</view>
						
					</view>
				</view>
		
			
			<mix-button ref="confirmBtn" marginTop="60rpx" text="确定" @onConfirm="confirm()"></mix-button>
		</view>
		
	
	</view>
</template>

<script>
export default {
	data() {
		return {
			backImg: this.$cdn_ad + '/static/ad/ad_moeny_bg.png',
			number: '',
			adCardNum: '',
		}
	},
	
	onLoad(option) {
		this.adCardNum = option.adCardNum;
	},
  
	methods: {
		async confirm() {
			if (!this.number) {
				this.$util.msg("请输入出售数量");
				this.$refs.confirmBtn.stop();
				return;
			}
			let role = 1;
			let res = await this.$post("/ad-sale-order/sale", {amount: this.number, role});
			uni.redirectTo({
				url: "/pages/ad/my/order/saleOrder/orderList"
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
		align-items: center;
		
		._content_other_box {
			padding: 0rpx 30rpx;
			flex-direction: column;
			align-items: center;
			display: flex;
			flex-direction: column;
		
		}
		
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
		
		._ad_balance_num {
			font-size: 80rpx;
			font-family: Arial;
			font-weight: bold;
			color: #FFFFFF;
			// margin-top: 65rpx;
		}
		
		._ad_balance_hint {
			margin-top: 21rpx;
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 500;
			color: #FFFFFF;
		}
		
		
		._ad_balance_input_box {
			width: 690rpx;
			background-color: #FFF;
			border-radius: 20rpx;
			margin-top: 52rpx;
			padding: 30rpx;
			display: flex;
			flex-direction: column;
			
			._ad_balance_input_hint {
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 1000;
				color: #000000;
			}
			
			._ad_balance_input {
				padding-left: 37rpx;
				padding-right: 37rpx;
				margin-top: 30rpx;
				height: 80rpx;
				background: #FFFFFF;
				border: 1px solid #EEEEEE;
				border-radius: 40rpx;
				margin-bottom: 30rpx;
				display: flex;
				justify-content: flex-start;
				align-items: center;
			}
		
		}
	}
	
}

</style>
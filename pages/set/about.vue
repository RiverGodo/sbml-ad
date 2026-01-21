<template>
  <view class="_main_box">
    <image :src="cdn_ad + '/static/ad/ad_logo_icon.png'" class="_logo" mode="widthFix"></image>
    <image :src="cdn_ad + '/static/ad/ad_login_text.png'" class="_logo_text"></image>
	
	<view class="_other_box">
		<view class="_score_box"   @click="navTo('/pages/set/service?id=1')">
			<text class="_score_text">隐私协议</text>
		    <text class="iconfont">&#xe601;</text>
		</view>
		<view class="_score_box" @click="navTo('/pages/set/service?id=2')">
			<text class="_score_text">入驻协议</text>
		    <text class="iconfont">&#xe601;</text>
		</view>
		
		<view class="_score_box" @click="navTo('/pages/set/service?id=3')">
			<text class="_score_text">用户协议</text>
		    <text class="iconfont">&#xe601;</text>
		</view>
		
	<!-- 	<view class="_score_box">
			<text class="_score_text">版本</text>
		    <text class="_score_context" >V1.0.0</text>
		</view> -->
	</view>
<!--    <view class="main_center">
      <view class="main_center_s" @click="navTo('/pages/announce/detail?id=1')">
        用户协议
        <text class="iconfont">&#xe601;</text>
      </view>
      <view class="main_center_s" @click="navTo('/pages/announce/detail?id=2')">
        隐私政策
        <text class="iconfont">&#xe601;</text>。
      </view>
      <view class="main_center_s" @click="navTo('/pages/announce/detail?id=3')">
        广告主入驻服务协议
        <text class="iconfont">&#xe601;</text>
      </view>
    </view>
    <view class="main_b">Copyright@2022-2023神比孖良shbml.cn版权所有</view> -->
  </view>
</template>

<script>
export default {
  data() {
    return {
      cdn_ad: this.$cdn_ad
    }
  },
  methods: {},
  onLoad() {
  },
}
</script>

<style lang="scss" scoped>
.main_center {
  background: #FFFFFF;
  border: 1px solid #EEEEEE;
  border-radius: 20rpx;
  width: 711rpx;
  margin-top: 106rpx;

  .main_center_s {
    border-bottom: 1px solid #EEEEEE;
    padding: 37rpx 34rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
}

page {
  background-color: #fff;
}

._main_box {
  display: flex;
  flex-direction: column;
  align-items: center;
  
	._logo {
		background: #fff;
		// margin: 30rpx;
		width: 132rpx;
		height: 132rpx;
		margin-top: 179rpx;
		margin-bottom: 53rpx;
	}
	
	._logo_text {
		width: 309rpx;
		height: 117rpx;
		margin-top: 48rpx;
	}
	
	//去评分 版本更新
	._other_box {
		margin-top: 100rpx;
		display: flex;
		width: 100%;
		padding: 38rpx;
		flex-direction: column;
		
		._score_box {
			margin-top: 35rpx;
			display: flex;
			flex-direction: row;
			justify-content: space-between;

	
			._score_text {
				font-size: 28rpx;
				color: #000000;
				font-weight: bold;
				font-family: Source Han Sans CN;
			}
			
			._score_context {
				font-size: 28rpx;
				color: #000000;
				font-weight: bold;
				font-family: Source Han Sans CN;
			}
			
			._score_icon {
				margin-left: auto;
				
				width: 36rpx;
				height: 36rpx;
				background-size: 100% 100%;
			}
		}
	}
  
}

.title {
  font-size: 36rpx;
  font-family: Source Han Sans CN;
  font-weight: bold;
  color: #000000;
  margin-bottom: 39rpx;
}


.content {
  font-size: 26rpx;
  font-family: Source Han Sans CN;
  font-weight: 400;
  color: #000000;
  line-height: 48rpx;
  margin: 0 50rpx;
}

.main_b {
  text-align: center;
  font-size: 24rpx;
  font-family: Source Han Sans CN;
  font-weight: 400;
  color: #000000;
  line-height: 48rpx;
  padding-top: 260rpx;
}
</style>
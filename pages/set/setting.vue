<template>
  <view class="_main">
    <view class="_setting_top_box">
      <view class="_main_list" @click="navTo('/pages/set/info', {login: true})">
        <text>个人信息</text>
        <text class="iconfont more">&#xe601;</text>
      </view>
      <view class="_main_list" @click="navTo('/pages/set/about', {login: true})">
        <text>关于我们</text>
        <text class="iconfont more">&#xe601;</text>
      </view>
    </view>
	<view class="_logout_button">
		<mix-button ref="confirmBtn" marginTop="80rpx" text="退出" @onConfirm="logout"></mix-button>
	</view>
    
  </view>
</template>

<script>
export default {
  data() {
    return {}
  },
  methods: {
    async logout() {
      await this.$post('/ad-user/logout');
      this.$store.commit('logout');
      uni.switchTab({
        url: "/pages/bar/home"
      });
    },
  }
}
</script>

<style lang="scss" scoped>
view, text {
  line-height: 1.8;
}

._main {
	background-color: #F6F6F6;
	width: 100%;
	height: 100%;
	display: flex;
	flex-direction: column;
	._setting_top_box {
		background: #fff;
		height: auto;
		border-top: 1px solid #F3F3F3;
	}
	
	._logout_button {
		margin-top: auto;
		margin-bottom: 25rpx;
	}
}



._me_tc {
  text-align: center;
  padding: 30rpx 0;
  margin: 50rpx 40rpx 0 40rpx;
  font-size: 30rpx;
  color: #fff;
  background: $base-color;
}

._main_list {
  font-size: 28rpx;
  padding: 30rpx 30rpx;
  background-color: #fff;
  
  font-weight: bold;
  display: flex;
  align-items: center;
  color: #000;
  justify-content: space-between;

  .iconfont {
    color: #999;
    padding-right: 20rpx;
    font-size: 40rpx;
  }
}
</style>
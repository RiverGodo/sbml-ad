<template>

	<view class="_main_box">
		<!--头像-->
		<view class="_head_icon_box" @click="handleUploadImg">
			<image :src="headImg? (cdn_ad + headImg) :  (cdn_ad + '/static/ad/ad_default_icon.png')" alt=""
				class="_head_img" ></image>
			<view class="_camera_box">
				<image :src="cdn_ad + '/static/ad/ad_camera_icon.png'" class="_camera_icon"></image>
			</view>
		</view>

		<!--昵称 手机号码-->
		<view class="_other_box">

			<view class="_name_box">
				<text class="_name_text">昵称</text>
				<view>
					<input v-model="nickName" class="_name_context" placeholder="请输入昵称" type="text"></input>

				</view>
			</view>

			<view class="_name_box" @click="jumpBindMobile">
				<text class="_name_text">手机号</text>
				<view>
					<text class="_name_context">{{phoneNumber}}</text>
					<text class="iconfont">&#xe601;</text>
				</view>
			</view>
		</view>

		<view class="_button_box">
			<button @click="save" class="_button">保 存</button>
		</view>
	</view>

	<!--  <view class="_main">
    <view>
      <view class="_main_list"> 默认
        <text>头像</text>
        <img :src="headImg? (cdn + headImg) :  (cdn + '/logo.png')" alt="" class="head_img" @click="handleUploadImg">
      </view>
      <view class="_main_list">
        <text>昵称</text>
        <input v-model="nickName" class="_main_list_input" placeholder="请输入昵称"/>
      </view>
    </view>
    <mix-button ref="confirmBtn" marginTop="80rpx" text="确认修改" @onConfirm="confirm"></mix-button>
    <mix-loading v-if="loading" :mask="true"></mix-loading>
  </view> -->
</template>

<script>
	export default {
		data() {
			return {
				isUpdateHeadImg: false,
				loading: false,
				cdn_ad: this.$cdn_ad,
				headImg: '',
				nickName: '',
				phoneNumber: '暂未绑定手机号',
			}
		},
		onShow() {
			this.init();
		},
		methods: {
			init() {
				const userInfo = uni.getStorageSync('userInfo');
				if (userInfo != null) {
					console.log('用户ID：' + userInfo.id)
					this.headImg = userInfo.headImg
					this.nickName = userInfo.nickName
					if (userInfo.mobile != null && userInfo.mobile != "") {
						this.phoneNumber = userInfo.mobile
					} else {
						this.phoneNumber = '暂未绑定手机号';
					}

				}

			},

			//解除绑定手机号码
			jumpBindMobile() {
				this.navTo("/pages/set/bindPhoneNum?isRegister=0", {
					login: true
				})
			},


			//保存信息
			async save() {
				if (this.headImg && this.nickName) {
					console.log('头像：' + this.headImg)
					console.log('昵称：' + this.nickName)
					const res = await this.$post('/ad-user/changeInfo', {
						img: this.headImg,
						nickName: this.nickName
					});
					if (res != null && res.data != null) {
						this.$util.msg('保存成功');
					}
				} else {
					this.$util.msg('请填写信息');
				}
			},

			handleUploadImg() {
				this.chooseLoginImage((file) => {
					this.headImg = file
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	view,
	text {
		line-height: 1.8;
	}

	._main_box {

		height: 100%;
		display: flex;
		align-items: center;
		flex-direction: column;
		background-color: #FFFFFF;

		._head_icon_box {
			width: 200rpx;
			height: 200rpx;
			margin-top: 73rpx;

			position: relative;

			._head_img {
				width: 200rpx;
				height: 200rpx;
				border-radius: 100rpx;
			}

			._camera_box {
				width: 64rpx;
				height: 64rpx;
				background: #FFFFFF;
				border-radius: 50%;
				box-shadow: 0px 2px 9px -1px rgba(0, 0, 0, 0.1);
				display: flex;
				align-items: center;
				justify-content: center;
				position: absolute;
				right: 0;
				bottom: 0;

				._camera_icon {
					width: 32rpx;
					height: 32rpx;
				}
			}
		}

		._other_box {
			margin-top: 100rpx;
			display: flex;
			width: 100%;
			padding: 38rpx;
			flex-direction: column;

			._name_box {
				margin-top: 35rpx;
				display: flex;
				flex-direction: row;
				justify-content: space-between;


				._name_text {
					font-size: 28rpx;
					color: #000000;
					font-weight: bold;
					font-family: Source Han Sans CN;
				}

				._name_context {
					text-align: right;
					font-size: 28rpx;
					color: #000000;
					font-family: Source Han Sans CN;
				}

				._name_icon {
					margin-left: auto;

					width: 36rpx;
					height: 36rpx;
					background-size: 100% 100%;
				}
			}
		}

		._button_box {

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
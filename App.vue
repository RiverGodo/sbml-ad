<script>
	import Vue from 'vue'

	export default {
		onLaunch: async function() {
			const token = uni.getStorageSync("token");
			if (token) {
				this.$store.commit("setToken", token);
			}
			uni.getSystemInfo({
				success: (e) => {
					this.initSize(e);
				},
			});
		},
		methods: {
			initSize(e) {
				const systemInfo = e;
				let navigationBarHeight;
				let custom = {};
				// #ifndef MP
				custom = {
					height: 36,
					width: 88,
				};
				navigationBarHeight = 44;
				// #endif
				// #ifdef MP-WEIXIN
				custom = wx.getMenuButtonBoundingClientRect();
				navigationBarHeight = custom.bottom + custom.top - e.statusBarHeight * 2;
				// #endif
				systemInfo.custom = custom;
				systemInfo.navigationBarHeight = navigationBarHeight;
				Vue.prototype.systemInfo = systemInfo;
			},
		}
	}
</script>

<style lang="scss">
	page {
		height: 100%;
		background: $bg-color;
		color: #666;
		font-size: 24rpx;
		overflow: scroll;
	}

	/deep/ {
		.mescroll-empty {
			display: flex;
			align-items: center;
			justify-content: center;
			flex-direction: column;
		}
	}


	/* 解决小程序和app滚动条的问题 */

	/* #ifdef MP-WEIXIN || APP-PLUS */

	::-webkit-scrollbar {

		display: none;

	}

	/* #endif */

	/* 解决H5 的问题 */

	/* #ifdef H5 */

	uni-scroll-view .uni-scroll-view::-webkit-scrollbar {

		/* 隐藏滚动条，但依旧具备可以滚动的功能 */

		display: none
	}

	/* #endif */


	@import url("common/css/common.css");
	@import url("common/css/base.css");
</style>
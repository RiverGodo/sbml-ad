<template>
	<view class="_main_box">
		<view class="_common_outline_border">
			<view class="_common_title_box">
				<text class="_icon">*</text>
				<text class="_title_text">经营范围</text>
			</view>
			<view style="margin-top: 30rpx;">
				<uni-data-select style="line-height: 20rpx;" v-model="value" :localdata="range"
					@change="change"></uni-data-select>
			</view>

			<view class="_common_title_box _common_margin_top">
				<text class="_icon">*</text>
				<text class="_title_text">公司全称</text>
			</view>
			<view class="_common_input">
				<input style="font-size: 26rpx;width: 100%;" v-model="commercialTenantName" maxlength="20"
					placeholder="请输入公司全称" type="text" @input="codeNumInputFun" />
				<text class="_hint_text">{{commercialTenantLength}}/20</text>
			</view>


			<view class="_common_title_box _common_margin_top">
				<text class="_icon">*</text>
				<text class="_title_text">公司简称</text>
			</view>
			<view class="_common_input">
				<input style="font-size: 26rpx;width: 100%;" v-model="companyName" maxlength="20" placeholder="请输入公司简称"
					type="text" @input="codeNumInputFun" />
				<text class="_hint_text">{{companyLength}}/20</text>
			</view>

			<view class="_common_row">
				<view class="_common_column">
					<view class="_common_title_box">
						<text class="_icon">*</text>
						<text class="_title_text">营业执照</text>
					</view>
					<text class="_common_hint_text">请上传营业执照，需字面清晰，\n不模糊</text>
				</view>
				<image v-if="businessLicenseImg" mode="aspectFit" class="_common_image_box"
					:src="cdn_ad + businessLicenseImg" @click="getImg(1)"></image>
				<image v-else class="_common_image_box" src="../../../../static/images/my/ad_export_permit_icon.png"
					@click="getImg(1)"></image>
			</view>


			<view class="_common_row">
				<view class="_common_column">
					<view class="_common_title_box">
						<text class="_icon">*</text>
						<text class="_title_text">商标图</text>
					</view>
					<text class="_common_hint_text">需要体现您店铺特色</text>
				</view>
				<image v-if="brandImg" mode="aspectFit" class="_common_image_box" :src="cdn_ad + brandImg"
					@click="getImg(2)"></image>
				<image v-else class="_common_image_box" src="../../../../static/images/my/ad_export_permit_icon.png"
					@click="getImg(2)"></image>
			</view>


			<view class="_common_title_box _common_margin_top">
				<text class="_icon">*</text>
				<text class="_title_text">联系电话</text>
			</view>
			<view class="_common_input">
				<input style="font-size: 26rpx; width: 100%;" v-model="phoneNumber" maxlength="11" placeholder="请输入联系电话"
					type="number" />
			</view>
		</view>

		<view class="_common_outline_border" style="margin-top: 26rpx;">
			<view class="_common_title_box">
				<text class="_icon">*</text>
				<text class="_title_text">身份证正反照</text>
			</view>

			<text class="_common_hint_text">需清晰展示文字信息，身份证在有效期内</text>

			<view class="_common_row" style="justify-content: space-between;">
				<image v-if="identityFrontImg" class="_identity_image" mode="aspectFit" :src="cdn_ad + identityFrontImg"
					@click="getImg(3)"></image>
				<image v-else class="_identity_image" src="../../../../static/images/my/ad_export_permit_icon.png"
					@click="getImg(3)"></image>

				<image v-if="identityReverseImg" class="_identity_image" mode="aspectFit"
					:src="cdn_ad + identityReverseImg" @click="getImg(4)"></image>
				<image v-else class="_identity_image" src="../../../../static/images/my/ad_export_permit_icon.png"
					@click="getImg(4)"></image>
			</view>
		</view>

		<mix-button ref="confirmBtn" marginTop="42rpx" text="下一步" @onConfirm="submit()"></mix-button>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				cdn_ad: this.$cdn_ad,
				value: '',

				commercialTenantName: '', //商户名称
				commercialTenantLength: '0', //输入公司全称文字长度
				companyName: '', //公司简称
				companyLength: '0', //公司简称输入文字长度
				phoneNumber: '', //电话号码
				businessLicenseImg: '', //营业执照
				brandImg: '', //商标图
				identityFrontImg: '', //身份证正面
				identityReverseImg: '', //身份证背面
				range: [], //经营范围选项
				isRegister: 0,
			}
		},



		onUnload() {
			if (this.isRegister == 1) { //首次注册
				uni.switchTab({
					url: '/pages/bar/home'
				});
			}
		},


		onLoad(option) {
			this.isRegister = option.isRegister;
			console.log('this.isRegister:' + this.isRegister)
			this.getRange();

			//重新编辑
			if (option.reedit) {
				this.getApplyAdmissionData();
			}
		},



		methods: {
			change(e) {

			},

			//获取经营范围选项
			async getRange() {
				const res = await this.$get("/ad-user/range");
				if (res != null && res.data != null) {
					for (var i in res.data) {
						this.range.push({
							value: i,
							text: res.data[i],
						})
					}
				}
			},

			//监听键盘输入
			codeNumInputFun(e) {
				this.commercialTenantLength = this.commercialTenantName.length;
				console.log ('数量' + this.companyName.length)
				this.companyLength = this.companyName.length;
			},

			//获取图片 1营业执照 2商标图 3身份证正面 4身份证反面
			getImg(type) {
				this.chooseLoginImage((file) => {
					switch (type) {
						case 1: {
							this.businessLicenseImg = file;
						}
						break
						case 2: {
							this.brandImg = file;
						}
						break
						case 3: {
							this.identityFrontImg = file;
						}
						break
						case 4: {
							this.identityReverseImg = file;
						}
						break
					}

				})
			},

			//获取重新编辑的数据
			async getApplyAdmissionData() {
				const res = await this.$get('/ad-user/user');
				if (res != null && res.data != null) {
					// this.value = res.data.cateName;
					this.commercialTenantName = res.data.company;
					this.phoneNumber = res.data.companyPhone;
					this.companyName = res.data.companyShort;
					this.identityReverseImg = res.data.identityBackend;
					this.identityFrontImg = res.data.identityFront;
					this.businessLicenseImg = res.data.licenseUrl;
					this.brandImg = res.data.logo;
					
					this.commercialTenantLength = this.commercialTenantName.length;
					this.companyLength = this.companyName.length;
					
					console.log ('this.value:' + this.value)
					
					if (this.range != null && this.range.length > 0) {
						for (var i in this.range) {
							if (this.range[i].text ==  res.data.cateName) {
								this.value = i;
								break
							}
						}
					}
				}
			},



			//提交
			async submit() {
				if (this.$util.isEmpty(this.value)) {
					this.$util.msg('请选择经营范围');
					this.$refs.confirmBtn.stop();
					return;
				}

				if (this.$util.isEmpty(this.commercialTenantName)) {
					this.$util.msg('请输入公司全称');
					this.$refs.confirmBtn.stop();
					return;
				}

				if (this.$util.isEmpty(this.companyName)) {
					this.$util.msg('请输入商户简称');
					this.$refs.confirmBtn.stop();
					return;
				}

				if (this.$util.isEmpty(this.businessLicenseImg)) {
					this.$util.msg('请上传营业执照图片');
					this.$refs.confirmBtn.stop();
					return;
				}

				if (this.$util.isEmpty(this.brandImg)) {
					this.$util.msg('请上传商标图片');
					this.$refs.confirmBtn.stop();
					return;
				}

				if (this.$util.isEmpty(this.phoneNumber)) {
					this.$util.msg('请输入联系号码');
					this.$refs.confirmBtn.stop();
					return;
				}

				if (this.$util.isEmpty(this.identityFrontImg)) {
					this.$util.msg('请上传身份证正面图片');
					this.$refs.confirmBtn.stop();
					return;
				}

				if (this.$util.isEmpty(this.identityReverseImg)) {
					this.$util.msg('请上传身份证背面图片');
					this.$refs.confirmBtn.stop();
					return;
				}
				console.log ('经营范围：' + this.range[parseInt(this.value)].text)
				let res = await this.$post('/ad-user/apply', {
					cateName: this.range[parseInt(this.value)].text,
					company: this.commercialTenantName,
					companyPhone: this.phoneNumber,
					companyShort: this.companyName,
					identityBackend: this.identityReverseImg,
					identityFront: this.identityFrontImg,
					licenseUrl: this.businessLicenseImg,
					logo: this.brandImg,
				});
				
				

				this.navTo("/pages/ad/my/applyAdmission/enterResult?checkStatus=1", {
					login: true
				});
			},
		},

	}
</script>

<style lang="scss" scoped>
	._main_box {
		display: flex;
		flex-direction: column;
		padding: 20rpx;
	}

	._common_row {
		display: flex;
		flex-direction: row;
		margin-top: 38rpx;
	}

	._common_column {
		display: flex;
		flex-direction: column;
		justify-content: center;
	}

	._common_title_box {
		display: flex;
		flex-direction: row;

		._icon {
			font-size: 28rpx;
			font-family: Source Han Sans CN;
			font-weight: 700;
			color: #FF0000;
		}

		._title_text {
			font-size: 28rpx;
			font-family: Source Han Sans CN;
			font-weight: 700;
			color: #000000;

		}
	}

	._common_outline_border {
		background: #FFFFFF;
		border-radius: 20rpx;
		margin: 10rpx;
		padding: 30rpx;
		display: flex;
		flex-direction: column;
	}

	._common_input {
		width: 100%;
		height: 81rpx;
		border: 1px solid #DBDBDB;
		border-radius: 20rpx;
		display: flex;
		flex-direction: row;
		margin-top: 30rpx;
		padding: 0rpx 30rpx;
		align-items: center;

		._input_text {
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #000000;
		}

		._hint_text {
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #969696;
			margin-left: auto;
		}
	}

	._common_hint_text {
		font-size: 26rpx;
		font-family: Source Han Sans CN;
		font-weight: 400;
		color: #969696;
		margin-top: 20rpx;
		line-height: 42rpx;
	}

	._common_margin_top {
		margin-top: 40rpx;
	}

	._common_image_box {
		width: 240rpx;
		height: 180rpx;
		margin-left: auto;
		background-color: #F6F6F6;
		border-radius: 20rpx;
	}

	._identity_image {
		width: 303rpx;
		height: 227rpx;
		background-color: #F6F6F6;
		border-radius: 20rpx;
	}
</style>
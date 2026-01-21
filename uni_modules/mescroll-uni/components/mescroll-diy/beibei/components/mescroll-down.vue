<!-- 下拉刷新区域 -->
<template>
  <view v-if="mOption.use" :style="{'background':mOption.bgColor,'color':mOption.textColor}" class="mescroll-downwarp">
    <view class="downwarp-content">
      <image class="downwarp-slogan" mode="widthFix" src="https://www.mescroll.com/img/beibei/mescroll-slogan.jpg?v=1"/>
      <view v-if="isDownLoading" class="downwarp-loading mescroll-rotate"></view>
      <view v-else :style="{'transform':downRotate}" class="downwarp-progress"></view>
      <view class="downwarp-mascot"></view>
    </view>
  </view>
</template>

<script>
export default {
  props: {
    option: Object, // down的配置项
    type: Number // 下拉状态（inOffset：1， outOffset：2， showLoading：3， endDownScroll：4）
  },
  computed: {
    // 支付宝小程序需写成计算属性,prop定义default仍报错
    mOption() {
      return this.option || {}
    },
    // 是否在加载中
    isDownLoading() {
      return this.type === 3
    },
    // 旋转的角度
    downRotate() {
      return this.type === 2 ? 'rotate(180deg)' : 'rotate(0deg)'
    }
  }
};
</script>

<style>
@import "../../../mescroll-uni/components/mescroll-down.css";
@import "./mescroll-down.css";
</style>

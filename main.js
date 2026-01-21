import Vue from 'vue'
import App from './App'
import store from './common/js/store'
import mixin from './common/js/mixin'

import {checkStr, date, debounce, isEmpty, msg, prePage, throttle, isLogin, isJumpLogin, dateString, orderTimeString, timeProcessing} from 'common/js/util.js'

Vue.filter('date', (timeStamp, format = 'Y-m-d H:i') => {
    if (!timeStamp) return '';
    return date(format, timeStamp);
})

Vue.filter('price', (price, fixed = 0) => {
    if (!price || isNaN(price)) {
        return 0
    }
    return (fixed > 0 ? parseFloat(price).toFixed(fixed) : +parseFloat(price).toFixed(2));
})

Vue.filter('percent', (percent) => {
    if (!percent || isNaN(percent)) {
        return "0%"
    }
    return parseFloat(percent * 100).toFixed(2) + "%";
})

Vue.mixin(mixin)
Vue.prototype.$store = store
Vue.prototype.$util = {msg, debounce, throttle, date, isEmpty, checkStr, prePage, isLogin, isJumpLogin, dateString, orderTimeString, timeProcessing}

Vue.prototype.$cdn = "https://cc.51uhj.com/";
Vue.prototype.$cdn_ad = "https://sbml-img.51uhj.com";
Vue.prototype.$urlHead = "https://mobile.shbml.cn";
Vue.config.productionTip = false;

App.mpType = 'app'
const app = new Vue({
    ...App
})
app.$mount()
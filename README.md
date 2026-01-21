## 广告聚合APP

本项目是基于 **uni-app** 的前端应用，使用 `Vue` 作为开发语言，适配多端（H5 / 小程序 / App 等）运行场景，主要功能集中在广告相关业务模块（发布、交易、我的广告中心等）。

---

## 技术栈

- **框架**：uni-app（Vue 语法）
- **语言**：JavaScript / Vue SFC (`.vue`)
- **样式**：`uni.scss`、`common/css` 下的全局样式，组件内 `scoped` 样式
- **组件 / 模块**：
  - 自定义组件：`components` 目录（如 `mix-*` 系列组件、时间选择器、地址选择器等）
  - 第三方 uni_modules：`uni_modules`（如 `mescroll-uni`、`mp-html`、`rt-uni-update` 等）

---

## 目录结构简要说明

- `App.vue`：应用入口组件，配置全局样式、全局生命周期等
- `main.js`：应用入口 JS，注册全局组件、挂载全局方法等
- `manifest.json`：uni-app 项目基础配置（应用信息、平台配置、打包配置等）
- `pages.json`：页面路由、tabBar、全局窗口样式配置
- `uni.scss`：全局 SCSS 变量与样式（可用于主题色等统一配置）
- `common/`：
  - `css/`：项目通用样式文件（`base.css`、`common.css`）
  - `js/`：通用 JS 工具（如 `config.js`、`request.js`、`store.js`、`util.js` 等）
  - `fonts/`：字体图标资源
- `components/`：项目自定义通用组件（头部、按钮、弹窗、日期时间选择器、富文本解析等）
- `pages/`：业务页面
  - `pages/ad/`：广告业务相关页面（发布、交易广场、我的广告等）
  - `pages/auth/`：登录、账号绑定等认证相关页面
  - `pages/bar/`：底部 tabBar 对应页面（首页、广告、发布、我的等）
  - `pages/set/`：设置、关于、用户信息等页面
- `static/`：静态资源（图片等）
- `uni_modules/`：uni-app 官方推荐的模块化目录，存放第三方或自定义模块（如滚动加载、图标、富文本解析、更新组件等）

> 以上仅为核心目录简要说明，实际以项目代码为准。

---

## 功能概览

- **底部导航**
  - `首页`（`pages/bar/home`）：整体概览与主要业务入口聚合。
  - `广告`（`pages/bar/ad`）：广告列表、交易广场等广告相关功能入口。
  - `我的`（`pages/bar/mine`）：个人中心，聚合资产、订单、设置、肖像权等。

- **广告管理**
  - 新增广告：`pages/ad/adAdd`、`pages/bar/issue`（入口）、`pages/ad/adAddSuccess`（新增成功）、`pages/ad/adSelectAddress`（选择投放地址）。
  - 广告详情与收益：`pages/ad/issue/adDetail`（广告详情）、`pages/ad/issue/adProfitDetail`（广告收益详情）、`pages/ad/issue/adRank`（广告榜单）。

- **交易广场 / 广告卡**
  - 交易广场：`pages/ad/dealSquare/adExchange`（广告卡交易/兑换）、`pages/ad/dealSquare/adSuccess`（交易成功）。
  - 广告卡管理：`pages/ad/my/adBalance/adBalanceList`（广告卡列表）、`pages/ad/my/adBalance/adBalanceSale`（广告卡出售）。

- **资产与订单管理**
  - 余额相关：`pages/ad/my/balance/money`（余额）、`pages/ad/my/balance/withdraw`（提现）、`pages/ad/my/balance/withdrawLog`（提现记录）。
  - 银行卡管理：`pages/ad/my/balance/cardList`（我的银行卡）、`pages/ad/my/balance/bindCard`（绑定银行卡）。
  - 订单管理：`pages/ad/my/order/buyOrder/orderList`（购买广告卡订单）、`pages/ad/my/order/saleOrder/orderList`（出售广告卡订单）。

- **肖像权与入驻**
  - 肖像权管理：`pages/ad/my/portrait`（我的肖像权）、`pages/ad/my/addPortrait`（添加肖像权）。
  - 申请入驻：`pages/ad/my/applyAdmission/applyAdmission`（申请入驻）、`pages/ad/my/applyAdmission/enterResult`（入驻申请结果）。

- **用户账号与设置**
  - 登录与账号绑定：`pages/auth/login`（登录）、`pages/auth/account/bindMobile`、`pages/set/bindMobile`、`pages/set/bindPhoneNum`（手机号绑定）。
  - 个人信息与设置：`pages/set/info`（个人信息）、`pages/set/userInfo`（用户信息详情）、`pages/set/setting`（设置）。
  - 关于与公告：`pages/set/about`（关于我们）、`pages/set/service`（公告详情）。

---

## 典型业务流程（示例）

- **1. 新用户登录与账号完善**
  1. 访问 `登录` 页面（`pages/auth/login`）完成登录。
  2. 按需跳转到绑定手机号相关页面（`pages/auth/account/bindMobile` 或 `pages/set/bindMobile` / `bindPhoneNum`）完成手机号绑定。
  3. 在 `个人信息` / `用户信息` 页面（`pages/set/info`、`pages/set/userInfo`）完善资料。

- **2. 申请入驻并管理肖像权**
  1. 在 `我的` 页面进入 `申请入驻`（`pages/ad/my/applyAdmission/applyAdmission`），提交资料。
  2. 在 `申请结果` 页面（`enterResult`）查看审核状态。
  3. 在 `我的肖像权`（`pages/ad/my/portrait`）查看已有肖像权，可通过 `添加肖像权`（`addPortrait`）新增记录。

- **3. 新增广告与查看广告效果**
  1. 通过底部 `新增广告` 入口（`pages/bar/issue`）或其他入口进入 `新增广告` 页面（`pages/ad/adAdd`），填写广告信息并提交。
  2. 提交成功后跳转到 `新增成功` 页面（`pages/ad/adAddSuccess`），如需选择投放具体地址可进入 `广告投放地址选择`（`adSelectAddress`）。
  3. 广告上线后，在 `广告详情` 页面（`adDetail`）查看广告信息，在 `广告收益详情`（`adProfitDetail`）查看收益情况，在 `广告榜单`（`adRank`）中查看广告排名。

- **4. 广告卡交易与资产管理**
  1. 进入 `交易广场`（`pages/ad/dealSquare/adExchange`）进行广告卡购买/出售等操作，完成后进入 `交易成功` 页面（`adSuccess`）。
  2. 在 `广告卡列表`（`adBalanceList`）中查看持有的广告卡，必要时可在 `广告卡出售` 页面（`adBalanceSale`）进行出售。
  3. 在 `余额` 页面（`money`）查看账户余额，必要时在 `提现`（`withdraw`）页面发起提现，并在 `提现记录`（`withdrawLog`）中查看记录。
  4. 在 `我的银行卡`（`cardList`）管理银行卡信息，通过 `绑定银行卡`（`bindCard`）添加或修改银行卡。

---

## 开发与运行

### 1. 使用 HBuilderX 运行（推荐）

1. 安装 **HBuilderX**（带 `uni-app` 支持版本）。
2. 打开 HBuilderX，选择 **文件 > 导入 > 从本地目录导入**，选择本项目根目录：  

3. 在 HBuilderX 顶部工具栏选择运行目标平台（如：**运行到浏览器**、**运行到微信小程序** 等）。
4. 根据需要配置 `manifest.json` 中相应平台的 `AppID`、图标、名称等信息。

### 2. 使用 CLI 方式（如项目后续新增 `package.json`）

当前仓库根目录未看到统一的 `package.json`，如需使用 CLI（`npm` / `yarn`）方式：

1. 在项目根目录新增/完善 `package.json`（可使用 `vue-cli` 或 `uni-app cli` 初始化）。
2. 安装依赖：

```bash
npm install
```

3. 根据 CLI 工具配置，执行开发/打包命令，例如：

```bash
npm run dev
npm run build
```

> 以上命令仅为示例，请以实际创建的 `package.json` 脚本为准。

---

## 打包发布

打包建议通过 **HBuilderX** 进行：

- H5 打包：`菜单栏 > 发行 > 网站-H5`
- 小程序打包：`菜单栏 > 发行 > 小程序-微信 / 支付宝 / 字节跳动等`
- App 打包：`菜单栏 > 发行 > 原生App-云打包`

具体打包选项（如图标、启动图、应用名称等）在 `manifest.json` 中配置。

---

## 接口与配置

- 通用配置、接口地址等通常在 `common/js/config.js` 中维护。
- 网络请求封装、拦截、错误处理等逻辑通常在 `common/js/request.js` 中。
- 如果有简单状态管理或本地缓存封装，可能在 `common/js/store.js` 及 `common/js/util.js` 中。

> 如需修改接口环境（测试/正式）、域名等，请优先查看并修改 `common/js` 相关配置文件。

---

## 代码规范与建议

- 页面尽量按业务模块放在 `pages` 下对应目录，保持路径与 `pages.json` 中配置一致。
- 通用 UI 组件、弹窗、按钮等统一放在 `components` 下，方便复用与维护。
- 尽量复用 `uni_modules` 中已有功能组件（如列表下拉刷新、富文本、更新弹窗等），减少重复造轮子。
- 全局样式与主题色优先在 `uni.scss` 与 `common/css` 中统一配置。

---

## 常见问题（可根据实际使用逐步补充）

- **Q：运行时报路径找不到？**  
  A：检查 `pages.json` 中页面路径是否与 `pages` 目录下真实文件路径一致（大小写需完全匹配）。

- **Q：打包小程序时报 AppID 或权限错误？**  
  A：在 `manifest.json` 中对应平台的配置中，填写正确的 AppID、签名等信息，并确保具备相应平台的开发权限。

---

## 后续可补充内容

建议后续根据实际项目情况，继续在本 `README.md` 中补充：

- 接口文档地址、联调说明
- 环境说明（开发 / 测试 / 生产）
- 重要组件/工具函数使用说明

## 👥 作者

- **wsq** - 924384288@qq.com （需要后端代码请联系我）

## ☕ 支持作者

如果这个项目对你有帮助，请作者喝杯奶茶吧！

![打赏二维码](https://raw.githubusercontent.com/RiverGodo/gallery/main/pay.png)


# 分流去广告配置（分享版）

不含任何订阅链接，订阅填你自己的。规则集全部引用原作者链接，自动更新。

## 苹果版（小火箭 Shadowrocket）

配置直链：
https://raw.githubusercontent.com/Axjimi/shadowrocket-adblock-split-config/main/shadowrocket.conf

用法：
1. 先点底部「配置」。订阅节点填你自己的，不要用别人的。
2. 右上角 + → 粘贴上面的配置直链下载，下载后点选启用打勾。
3. 首页全局路由选「配置」，分流才生效。
4. Manual 是总开关，想连哪个国家就在那选；HK/TW/JP/SG/US 是地区组，自动测速。国内直连，国外没在规则里的走总开关。

去广告：
- 域名层已内置广告终结者（Cats-Team/AdRules 官方版）等规则集，导入配置即生效。
- 开屏广告要另加模块：小火箭「模块」里添加下面链接，开启 MITM，生成证书 → 安装证书 → 系统设置里信任证书。
  - 开屏模块：https://raw.githubusercontent.com/Zoe993/MoKuai/main/modules/StartUpAds.sgmodule
  - MITM 模块：https://raw.githubusercontent.com/Voya9e/Clash-meta-Config/main/mitm-android.sgmodule
- 证书在自己手机本地生成，不要用别人的证书。

图文教程（9 步）：

![第1步](guide/01-home.jpg)
![第2步](guide/02-config.jpg)
![第3步](guide/03-detail.jpg)
![第4步](guide/04-https.jpg)
![第5步](guide/05-cert.jpg)
![第6步](guide/06-profile.jpg)
![第7步](guide/07-about.jpg)
![第8步](guide/08-trust.jpg)
![第9步](guide/09-update.jpg)

## 安卓版（FlClash）

脚本：flclash-override.js
用法：
1. FlClash 配置页导入你自己的订阅，更新节点。
2. 工具/覆写里新建脚本，粘贴 flclash-override.js 内容并启用。
3. 手动选择是总开关，地区组自动测速。国内直连，国外没在规则里的走总开关。
4. 开屏去广告：设置里开 MITM（HTTPS 解密），生成 CA 证书，Root 把证书装进系统证书，再在模块栏添加上面的开屏和 MITM 模块链接。没 Root 装不了系统证书，开屏可能去不干净。

## 说明

- 策略组：广告拦截默认 REJECT；苹果规则直接直连；微软默认直连可切换；谷歌/ChatGPT/Claude 走代理可直接选地区组。
- 规则集引用 limbopro、blackmatrix7、Cats-Team/AdRules 等公开仓库，自动更新。
- 去广告较全但不保证百分百，哪个 App 还漏，告诉维护者补规则。

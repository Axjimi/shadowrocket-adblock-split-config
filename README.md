# 小火箭分流去广告配置

Shadowrocket（小火箭）分流 + 去广告配置，分享版，不含任何订阅链接。

## 用法

1. 在小火箭里导入 `shadowrocket.conf`（配置 → 右上角 + → 粘贴 Raw 链接，或下载文件导入）。
2. 打开配置编辑，把 `[Proxy Group]` 里 `policy-path=` 后面的占位地址换成你自己的订阅链接，保存后更新订阅。
3. 去广告模块：在小火箭「模块」里添加下面两个模块链接，开启 MITM，生成并安装证书，在系统设置里信任证书。

## 策略组

- 🔀 手动选择：总出口，未命中规则的流量都走这里选的节点
- 🛑 广告拦截：默认 REJECT
- 🍎 苹果服务 / Ⓜ️ 微软服务：默认直连，可切换
- 🐞 谷歌服务 / 🤖 ChatGPT / 🤖 Claude：走代理

规则集引用公开仓库（limbopro、blackmatrix7），会自动更新。

## 去广告模块

- 开屏广告：https://raw.githubusercontent.com/Zoe993/MoKuai/main/modules/StartUpAds.sgmodule
- MITM 去广告：https://raw.githubusercontent.com/Voya9e/Clash-meta-Config/main/mitm-android.sgmodule

注意：MITM 需要安装并信任证书，只对开启了 MITM 的域名解密，证书在自己手机本地生成，不要用别人的证书。

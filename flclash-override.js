// FlClash 分流覆写脚本（分享版）
// 用法：FlClash 里先导入你自己的订阅，再把本脚本粘到覆写里启用
// 不含任何订阅链接，不含个人定制分组
function main(config) {
  const regionFilter = {
    "🇭🇰 香港节点": "(香港|HK|Hong Kong|🇭🇰)",
    "🇹🇼 台湾节点": "(台湾|台灣|TW|Taiwan|🇹🇼)",
    "🇯🇵 日本节点": "(日本|JP|Japan|东京|大阪|🇯🇵)",
    "🇸🇬 新加坡节点": "(新加坡|SG|Singapore|狮城|🇸🇬)",
    "🇺🇸 美国节点": "(美国|US|USA|United States|洛杉矶|纽约|🇺🇸)",
  };
  const regions = Object.keys(regionFilter);
  const groups = [
    ["🛑 广告拦截", ["REJECT", "DIRECT"]],
    ["🍎 苹果服务", ["DIRECT"]],
    ["🐞 谷歌服务", []],
    ["Ⓜ️ 微软服务", ["DIRECT"]],
    ["🤖 ChatGPT", []],
    ["🤖 Claude", []],
  ];
  config["proxy-groups"] = [
    ...groups.map(([name, proxies]) => ({
      name, type: "select", proxies: [...proxies, "🔀 手动选择", ...regions],
    })),
    { name: "🔀 手动选择", type: "select", proxies: ["DIRECT", ...regions], "include-all": true },
    ...regions.map(name => ({
      name, type: "url-test", url: "http://www.gstatic.com/generate_204",
      interval: 600, tolerance: 100, "include-all": true, filter: regionFilter[name],
    })),
  ];
  const rp = (url) => ({ type: "http", behavior: "classical", format: "text", interval: 86400, url, proxy: "🔀 手动选择" });
  const B = "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash";
  const L = "https://raw.githubusercontent.com/limbopro/Adblock4limbo/refs/heads/main/rule/Surge";
  config["rule-providers"] = {
    adblock4limbo: rp(`${L}/Adblock4limbo_surge.list`),
    easylistchina: rp(`${L}/easylistchina_surge.list`),
    easylist: rp(`${L}/easylist_surge.list`),
    advertising: rp(`${B}/AdvertisingLite/AdvertisingLite.list`),
    antiad: { type: "http", behavior: "domain", format: "yaml", interval: 86400, url: "https://raw.githubusercontent.com/privacy-protection-tools/anti-AD/master/anti-ad-clash.yaml", proxy: "🔀 手动选择" },
    airports: rp("https://raw.githubusercontent.com/limbopro/Profiles4limbo/main/airports.list"),
    apple: rp(`${B}/Apple/Apple.list`),
    google: rp(`${B}/Google/Google.list`),
    microsoft: rp(`${B}/Microsoft/Microsoft.list`),
    openai: rp(`${B}/OpenAI/OpenAI.list`),
    claude: rp(`${B}/Claude/Claude.list`),
    gemini: rp(`${B}/Gemini/Gemini.list`),
    telegram: rp(`${B}/Telegram/Telegram.list`),
  };
  config.rules = [
    "RULE-SET,adblock4limbo,🛑 广告拦截",
    "RULE-SET,easylistchina,🛑 广告拦截",
    "RULE-SET,easylist,🛑 广告拦截",
    "RULE-SET,advertising,🛑 广告拦截",
    "RULE-SET,antiad,🛑 广告拦截",
    "RULE-SET,airports,🔀 手动选择",
    "RULE-SET,openai,🤖 ChatGPT",
    "RULE-SET,claude,🤖 Claude",
    "RULE-SET,gemini,🐞 谷歌服务",
    "RULE-SET,telegram,🔀 手动选择",
    "RULE-SET,google,🐞 谷歌服务",
    "RULE-SET,apple,🍎 苹果服务",
    "RULE-SET,microsoft,Ⓜ️ 微软服务",
    "GEOIP,CN,DIRECT",
    "MATCH,🔀 手动选择",
  ];
  return config;
}

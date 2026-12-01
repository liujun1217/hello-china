/* Audit city-guide coverage against all 34 provincial-level regions of China.
   Usage: node tools/check-coverage.mjs [--strict]
   --strict exits 1 when any region is missing (useful for CI). */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sandbox = { window: {} };
vm.createContext(sandbox);
for (const file of ["cities.js", "cities-extra.js", "cities-extra2.js", "cities-extra3.js"]) {
  const src = fs.readFileSync(path.join(ROOT, "assets/js/data", file), "utf8");
  vm.runInContext(src, sandbox, { filename: file });
}
const cities = (sandbox.window.HELLO_CHINA_CITIES || {}).cities || [];

const CITY_PROVINCE = {
  beijing: "北京", shanghai: "上海", tianjin: "天津", chongqing: "重庆",
  shijiazhuang: "河北", taiyuan: "山西", datong: "山西", hohhot: "内蒙古",
  shenyang: "辽宁", dalian: "辽宁", changchun: "吉林", harbin: "黑龙江",
  nanjing: "江苏", wuxi: "江苏", xuzhou: "江苏", changzhou: "江苏", suzhou: "江苏",
  nantong: "江苏", lianyungang: "江苏", huaian: "江苏", yancheng: "江苏",
  yangzhou: "江苏", zhenjiang: "江苏", "taizhou-js": "江苏", suqian: "江苏",
  hangzhou: "浙江", hefei: "安徽", huangshan: "安徽", fuzhou: "福建", xiamen: "福建",
  nanchang: "江西", jingdezhen: "江西", jinan: "山东", qingdao: "山东",
  zhengzhou: "河南", luoyang: "河南", wuhan: "湖北", changsha: "湖南",
  zhangjiajie: "湖南", guangzhou: "广东", shenzhen: "广东", nanning: "广西",
  guilin: "广西", haikou: "海南", sanya: "海南", chengdu: "四川",
  guiyang: "贵州", kunming: "云南", dali: "云南", lhasa: "西藏",
  xian: "陕西", lanzhou: "甘肃", dunhuang: "甘肃", xining: "青海",
  yinchuan: "宁夏", urumqi: "新疆", taipei: "台湾",
  "hong-kong": "香港", macau: "澳门"
};

const REGIONS = [
  "北京", "天津", "河北", "山西", "内蒙古", "辽宁", "吉林", "黑龙江",
  "上海", "江苏", "浙江", "安徽", "福建", "江西", "山东", "河南", "湖北",
  "湖南", "广东", "广西", "海南", "重庆", "四川", "贵州", "云南", "西藏",
  "陕西", "甘肃", "青海", "宁夏", "新疆", "台湾", "香港", "澳门"
];

const SUGGESTED = {
  天津: "天津", 河北: "石家庄", 山西: "大同", 内蒙古: "呼和浩特",
  辽宁: "大连", 吉林: "长春", 黑龙江: "哈尔滨", 安徽: "黄山",
  福建: "厦门", 江西: "景德镇", 山东: "青岛", 河南: "洛阳",
  湖北: "武汉", 湖南: "张家界", 广东: "广州", 海南: "三亚",
  重庆: "重庆", 贵州: "贵阳", 云南: "大理", 西藏: "拉萨",
  甘肃: "敦煌", 青海: "西宁", 宁夏: "银川", 新疆: "乌鲁木齐"
};

const covered = new Map();
for (const c of cities) {
  const region = CITY_PROVINCE[c.id];
  if (!region) { console.warn("Unmapped city:", c.id); continue; }
  if (!covered.has(region)) covered.set(region, []);
  covered.get(region).push(c.name && c.name.en ? c.name.en : c.id);
}

const missing = REGIONS.filter((r) => !covered.has(r));
console.log(`Provincial coverage: ${REGIONS.length - missing.length}/${REGIONS.length}`);
console.log("\nCovered:");
for (const r of REGIONS) {
  if (covered.has(r)) console.log(`  ${r}: ${covered.get(r).join(", ")}`);
}
if (missing.length) {
  console.log("\nMissing:");
  for (const r of missing) console.log(`  ${r}  -> suggested: ${SUGGESTED[r] || "—"}`);
}
console.log(`\nCities: ${cities.length}; missing regions: ${missing.length}`);

if (process.argv.includes("--strict") && missing.length) process.exit(1);

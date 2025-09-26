const defaults = { mode: "test", debugLevel: "error", logFolder: "root" };
const userSetting = { mode: "production", debugLevel: "trace" }

const merged1 = Object.assign({}, defaults, userSetting);

const merged2 = { ...defaults, ...userSetting };

let merged3 = {}
for (let key in defaults) merged3[key] = defaults[key];
for (let key in userSetting) merged3[key] = userSetting[key];

console.log(merged1, merged2, merged3);

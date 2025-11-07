const { Client, GatewayIntentBits, Partials } = require('discord.js');
const express = require('express');
const app = express();

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers
    ],
    partials: [Partials.Message, Partials.Channel]
});

const NAME_CHANNEL = 1252567732973469726n;
const ROLE_CHANNEL = 1303318565692379206n;
const PERM1 = 1429303519286001775n;
const PERM2 = 1430452230552555570n;
const ROLE_LINK = "https://discord.com/channels/1152208552161718293/1303318565692379206";
const NAME_LINK = "https://discord.com/channels/1152208552161718293/1252567732973469726";
const SPECIAL_PROTECTED_ROLE = 1428856035531296768n;

const perm1Allowed = new Set([
    1223781041244733500n, 1158157691814957076n, 1158155834124144670n, 1158155815518220369n,
    1158155656747036733n, 1158155501507444746n, 1158155336105078814n, 1158155118676562071n,
    1158154869799137280n, 1158154604480041010n, 1228781657620877384n, 1406086129375252542n,
    1277643953029513318n, 1228330708192329729n, 1158167506897338472n, 1430031028780531814n,
    1252364894829936773n, 1392515173545148486n, 1298705932980715641n,
    1431289565452304384n, 1431289677180305591n, 1431289691562315898n, 1431289707211264131n,
    1431289721849511957n, 1431289734998655129n, 1431289748751913172n, 1431289765109436487n,
    1431289784722260123n, 1431289801012809831n, 1431289815533621369n, 1431289655084580927n,
    1431289640203190484n, 1431289622805352468n, 1431289601154224259n,
    1420047641848446996n, 1420047578648809593n, 1428857364731396096n,
    1406086445998931999n, 1158161444244820070n, 1158161440457359420n, 1228331294656823408n,
    1158161470018826300n, 1158161447319240705n, 1405217513675034665n,
    1427231056356053082n, 1409926251224895570n, 1409925380776792064n, 1409925571890249779n,
    1409926577491546223n, 1409926700263014421n, 1409925800505118820n, 1409925876661096591n,
    1409925671827800145n, 1158471507983483030n, 1409570384579137617n,
    1430452230552555570n, 1429303519286001775n, 1255177501349777509n
]);

const perm2Allowed = new Set([
    1158155336105078814n, 1158155118676562071n, 1158154869799137280n, 1158154604480041010n,
    1228781657620877384n, 1406086129375252542n, 1277643953029513318n, 1228330708192329729n,
    1158167506897338472n, 1430031028780531814n, 1252364894829936773n, 1392515173545148486n,
    SPECIAL_PROTECTED_ROLE, 1255177501349777509n
]);

const nameToId = new Map([
    ["gang commander", 1223781041244733500n], ["كوماندر", 1223781041244733500n],
    ["gang boss", 1158157691814957076n], ["بوس", 1158157691814957076n],
    ["gang co boss", 1158155834124144670n], ["كو بوس", 1158155834124144670n],
    ["gang manager", 1158155815518220369n], ["منجر", 1158155815518220369n],
    ["gang co manager", 1158155656747036733n], ["كو مانجر", 1158155656747036733n],
    ["gang advisor", 1158155501507444746n], ["ادفايزر", 1158155501507444746n],
    ["gang criminal", 1158155336105078814n], ["كريمينل", 1158155336105078814n],
    ["gang serial killer", 1158155118676562071n], ["سيريل كيلر", 1158155118676562071n],
    ["gang killer", 1158154869799137280n], ["كيلر", 1158154869799137280n],
    ["gang member", 1158154604480041010n], ["ممبر", 1158154604480041010n],
    ["under test", 1228781657620877384n], ["تحت الاختبار", 1228781657620877384n],
    ["death battalion", 1406086129375252542n], ["كتيبه", 1406086129375252542n], ["ديث باتليون", 1406086129375252542n],
    ["bad boys", 1277643953029513318n], ["باد بويز", 1277643953029513318n],
    ["red devils", 1228330708192329729n], ["ريد دفلز", 1228330708192329729n],
    ["grove", 1158167506897338472n], ["قروف", 1158167506897338472n],
    ["old school", 1430031028780531814n], ["اولد سكول", 1430031028780531814n],
    ["vagos", 1252364894829936773n], ["فاقوس", 1252364894829936773n],
    ["last call", 1392515173545148486n], ["لاست كول", 1392515173545148486n],
    ["out of functional service", 1298705932980715641n], ["خارج الخدمة الوظيفية", 1298705932980715641n],
    ["point 1", 1431289565452304384n], ["1 بوينت", 1431289565452304384n],
    ["point 2", 1431289677180305591n], ["2 بوينت", 1431289677180305591n],
    ["point 3", 1431289691562315898n], ["3 بوينت", 1431289691562315898n],
    ["point 4", 1431289707211264131n], ["4 بوينت", 1431289707211264131n],
    ["point 5", 1431289721849511957n], ["5 بوينت", 1431289721849511957n],
    ["point 6", 1431289734998655129n], ["6 بوينت", 1431289734998655129n],
    ["point 7", 1431289748751913172n], ["7 بوينت", 1431289748751913172n],
    ["point 8", 1431289765109436487n], ["8 بوينت", 1431289765109436487n],
    ["point 9", 1431289784722260123n], ["9 بوينت", 1431289784722260123n],
    ["point 10", 1431289801012809831n], ["10 بوينت", 1431289801012809831n],
    ["point 11", 1431289815533621369n], ["11 بوينت", 1431289815533621369n],
    ["point 12", 1431289655084580927n], ["12 بوينت", 1431289655084580927n],
    ["point 13", 1431289640203190484n], ["13 بوينت", 1431289640203190484n],
    ["point 14", 1431289622805352468n], ["14 بوينت", 1431289622805352468n],
    ["point 15", 1431289601154224259n], ["15 بوينت", 1431289601154224259n],
    ["verbal functional warning", 1420047641848446996n], ["تحذير شفهي وظيفي", 1420047641848446996n], ["شفوي", 1420047641848446996n], ["تحذير شفهي", 1420047641848446996n], [" شفهي", 1420047641848446996n],
    ["first functional warning", 1420047578648809593n], ["إنذار وظيفي اول", 1420047578648809593n], ["تحذير اول", 1420047578648809593n], [" اول", 1420047578648809593n],
    ["second functional warning", 1428857364731396096n], ["إنذار وظيفي ثاني", 1428857364731396096n], ["تحذير ثاني", 1428857364731396096n], [" ثاني", 1428857364731396096n],
    ["special protected role", SPECIAL_PROTECTED_ROLE], ["رتبة محمية", SPECIAL_PROTECTED_ROLE],
    ["manager death battalion", 1406086445998931999n], ["منجر كتيبه", 1406086445998931999n], ["منجر ديث باتليون ", 1406086445998931999n],
    ["bad boys manager", 1158161444244820070n], ["منجر باد بويز", 1158161444244820070n],
    ["grove manager", 1158161440457359420n], ["منجر قروف", 1158161440457359420n],
    ["red devils manager", 1228331294656823408n], ["منجر ريد دفلز", 1228331294656823408n],
    ["last call manager", 1158161470018826300n], ["منجر لاست كول", 1158161470018826300n],
    ["vagos manager", 1158161447319240705n], ["منجر فاقوس", 1158161447319240705n],
    ["old school manager", 1405217513675034665n], ["منجر اولد سكول", 1405217513675034665n],
    ["certified negotiator", 1427231056356053082n], ["مفاوض معتمد", 1427231056356053082n],
    ["leave manager", 1409926251224895570n], ["مسؤول الاجازات", 1409926251224895570n],
    ["promotion manager", 1409925380776792064n], ["مسؤول الترقيات", 1409925380776792064n],
    ["inventory manager", 1409925571890249779n], ["مسؤول الجرد", 1409925571890249779n],
    ["training manager", 1409926577491546223n], ["مسؤول التدريبات", 1409926577491546223n],
    ["class manager", 1409926700263014421n], ["مسؤول الصف", 1409926700263014421n],
    ["criminal record manager", 1409925800505118820n], ["مسؤول السجل الإجرامي", 1409925800505118820n],
    ["attendance manager", 1409925876661096591n], ["مسؤول دفتر الحضور", 1409925876661096591n],
    ["warning manager", 1409925671827800145n], ["مسؤول التحذيرات", 1409925671827800145n],
    ["interview manager", 1158471507983483030n], ["مسؤول المقابلات", 1158471507983483030n],
    ["gang warnings manager", 1409570384579137617n], ["مسؤول تحذيرات العصابات", 1409570384579137617n],
    ["star", 1430452230552555570n], ["نجمه", 1430452230552555570n],
    ["lmkn", 1429303519286001775n], ["نقطه", 1429303519286001775n]
]);

function levenshtein(a, b) {
    const dp = Array(a.length + 1).fill().map(() => Array(b.length + 1).fill(0));
    for (let i = 0; i <= a.length; i++) for (let j = 0; j <= b.length; j++) {
        if (i === 0) dp[i][j] = j;
        else if (j === 0) dp[i][j] = i;
        else dp[i][j] = Math.min(dp[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1), dp[i-1][j] + 1, dp[i][j-1] + 1);
    }
    return dp[a.length][b.length];
}

function findRoleId(name) {
    const norm = name.trim().toLowerCase();
    if (nameToId.has(norm)) return nameToId.get(norm);

    let bestId = null, minDist = Infinity, countMin = 0;
    for (const [key, id] of nameToId) {
        const dist = levenshtein(norm, key);
        if (dist < minDist) { minDist = dist; bestId = id; countMin = 1; }
        else if (dist === minDist) countMin++;
    }
    if (minDist <= 2 && countMin === 1) return bestId;
    return null;
}

client.on('clientReady', () => console.log(`البوت شغال وجاهز! ${client.user.tag}`));

client.on('messageCreate', async message => {
    if (!message.guild || message.author.bot) return;
    if (message.channel.id !== NAME_CHANNEL && message.channel.id !== ROLE_CHANNEL) return;

    console.log(`رسالة من ${message.author.tag}: ${message.content}`);

    if (message.channel.id === NAME_CHANNEL) {
        if (/(رتبه|رتب|ازاله)/i.test(message.content)) {
            await message.reply(`الرجاء التوجه الي ${ROLE_LINK}`);
            return;
        }

        const mentions = message.mentions.users;
        if (mentions.size !== 1) return;

        const targetUser = mentions.first();
        if (targetUser.id === message.author.id) {
            await message.reply("ممنوع طلب لنفسك");
            return;
        }

        const newName = message.content.replace(/<@!?\d+>/g, "").trim();
        if (!newName) return;

        if (/[\u0600-\u06FF]/.test(newName)) {
            await message.reply("ممنوع الاسم بالعربي");
            return;
        }

        let member = message.guild.members.cache.get(targetUser.id);
        if (!member) member = await message.guild.members.fetch(targetUser.id).catch(() => null);
        if (!member) {
            await message.reply("المستخدم المستهدف غير موجود في السيرفر");
            return;
        }

        const requester = message.member;
        const hasPerm1 = requester.roles.cache.has(PERM1);
        const hasPerm2 = requester.roles.cache.has(PERM2);
        if (!hasPerm1 && !hasPerm2) {
            await message.reply("ليس لديك صلاحية");
            return;
        }

        const allowed = hasPerm1 ? perm1Allowed : perm2Allowed;
        const hasUnauthorizedRole = member.roles.cache.some(r => !allowed.has(r.id) && r.id !== SPECIAL_PROTECTED_ROLE);
        if (hasUnauthorizedRole) {
            await message.reply("ممنوع بسبب رتب الشخص");
            return;
        }

        try {
            await member.setNickname(newName);
            await message.reply("```diff\n-تـم تـحـديـث الاسم-\n```");
            console.log(`تم تغيير اسم ${member.user.tag} إلى ${newName}`);
        } catch (error) {
            await message.reply(`خطأ في تغيير الاسم: ${error.message}`);
            console.error(error);
        }
    }

    if (message.channel.id === ROLE_CHANNEL) {
        if (/اسم/i.test(message.content)) {
            await message.reply(`الرجاء التوجه الي ${NAME_LINK}`);
            return;
        }

        const mentions = message.mentions.users;
        if (mentions.size !== 1) return;

        const targetUser = mentions.first();
        if (targetUser.id === message.author.id) {
            await message.reply("ممنوع طلب لنفسك");
            return;
        }

        const afterMention = message.content.replace(/<@!?\d+>/g, "").trim().replace(/\s+/g, " ");
        if (!afterMention) return;

        let member = message.guild.members.cache.get(targetUser.id);
        if (!member) member = await message.guild.members.fetch(targetUser.id).catch(() => null);
        if (!member) {
            await message.reply("المستخدم المستهدف غير موجود في السيرفر");
            return;
        }

        const requester = message.member;
        const hasPerm1 = requester.roles.cache.has(PERM1);
        const hasPerm2 = requester.roles.cache.has(PERM2);
        if (!hasPerm1 && !hasPerm2) {
            await message.reply("ليس لديك صلاحية");
            return;
        }

        const allowed = hasPerm1 ? perm1Allowed : perm2Allowed;
        const hasUnauthorizedRole = member.roles.cache.some(r => !allowed.has(r.id) && r.id !== SPECIAL_PROTECTED_ROLE);
        if (hasUnauthorizedRole) {
            await message.reply("ممنوع بسبب رتب الشخص");
            return;
        }

        const parts = afterMention.split(" ");
        if (parts.length > 0 && parts[0] === "ازاله") {
            if (parts.length >= 3 && parts[1] === "جميع" && parts[2] === "الرتب") {
                for (const role of member.roles.cache.values()) {
                    if (role.id !== SPECIAL_PROTECTED_ROLE) {
                        await member.roles.remove(role).catch(() => {});
                    }
                }
                await message.reply("```diff\n- تـم تـحـديـث الرتب -\n```");
                console.log("تم إزالة جميع الرتب عدا المحمية");
            } else {
                const roleName = parts.slice(1).join(" ");
                const roleId = findRoleId(roleName);
                if (roleId == null || !allowed.has(roleId) || roleId === SPECIAL_PROTECTED_ROLE) {
                    await message.reply("رتبه غير موجودة أو غير مصرحة");
                    console.log(`الرتبة غير موجودة: ${roleName}`);
                    return;
                }
                const role = message.guild.roles.cache.get(roleId);
                if (role) {
                    await member.roles.remove(role).catch(() => {});
                }
                await message.reply("```diff\n- تـم تـحـديـث الرتب -\n```");
                console.log(`تم إزالة الرتبة: ${roleName}`);
            }
        } else {
            const roleNames = afterMention.split("+");
            const toAdd = [];
            for (const rn of roleNames) {
                const trimmed = rn.trim();
                if (trimmed) {
                    const roleId = findRoleId(trimmed);
                    if (roleId != null && allowed.has(roleId)) {
                        toAdd.push(roleId);
                    }
                }
            }
            if (toAdd.length === 0) {
                await message.reply("رتب غير موجودة أو غير مصرحة");
                console.log("لا توجد رتب صالحة للإضافة");
                return;
            }
            for (const roleId of toAdd) {
                const role = message.guild.roles.cache.get(roleId);
                if (role) {
                    await member.roles.add(role).catch(() => {});
                }
            }
            await message.reply("```diff\n- تـم تـحـديـث الرتب -\n```");
            console.log(`تم إضافة الرتب: ${toAdd}`);
        }
    }
});

app.get('/', (req, res) => res.send('<h1 style="color:green;text-align:center;margin-top:200px;">GANG BOT IS ALIVE 24/7</h1>'));
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

client.login(process.env.TOKEN);
const fs = require('fs');

const content = fs.readFileSync('d:/Study/LastWarSurvivar/index.html', 'utf-8');
const match = content.match(/const STAGES = (\[[\s\S]*?\]);\s*let currentStageId/);
if (!match) process.exit(1);

const STAGES = eval(match[1]);

const weapons = {
    pistol: { damage: 1, fireRate: 0.35 },
    ak47: { damage: 1, fireRate: 0.1 },
    gatling: { damage: 2, fireRate: 0.05 }
};

STAGES.forEach(stage => {
    if (stage.id < 5) return;
    console.log(`\n\n=== STAGE ${stage.id} ===`);
    let troops = Math.round(Math.pow(stage.id, 1.5) * 5); // Start troops
    let weapon = weapons.pistol;

    stage.objects.forEach(obj => {
        let z = obj.z;
        let typeStr = obj.type.toString();

        let desc = typeStr;
        let hp = 0;
        let enemySpeed = 1.0;

        if (typeStr === '2101') {
            desc = "Barrel";
            let hps = obj.hp.toString().split(',').map(Number);
            hp = hps[0];
            let rawReward = obj.reward.toString().replace('병력', '').replace(' ', '').split(',')[0].trim();
            troops += Number(rawReward.replace('+', ''));
            console.log(`[Z: ${z}] BARREL (HP ${hp}). Troops updated to ${troops}`);
        } else if (typeStr.includes('22')) {
            desc = "Gate";
            let ops = obj.reward.split('/')[0].trim();
            let op = ops.charAt(0);
            let val = parseFloat(ops.replace(/[^\d.]/g, ''));
            if (op === '+') troops += val;
            else if (op === '-') troops -= val;
            else if (op === 'x') troops = Math.floor(troops * val);
            else if (op === '÷') troops = Math.floor(troops / val);
            console.log(`[Z: ${z}] GATE (${ops}). Troops updated to ${troops}`);
        }
        if (typeStr.includes('2301')) {
            weapon = weapons.ak47;
            console.log(`[Z: ${z}] WEAPON UPGRADE to AK47. DPS is now ${weapon.damage / weapon.fireRate * troops}`);
        } else if (typeStr === '1101') {
            hp = obj.hp * (obj.count || 1);
            let time = 35 / 15;
            let avgDmg = weapon.damage * 1.1;
            let totalDps = (avgDmg / weapon.fireRate) * troops;
            let dmg = totalDps * time;
            console.log(`[Z: ${z}] WAVE (Total HP ${hp}). Player DMG: ${dmg.toFixed(1)}. Survived? ${dmg >= hp ? 'YES' : 'NO'}`);
            if (dmg < hp) troops = Math.max(1, troops - Math.ceil((hp - dmg) / 10));
        } else if (typeStr === '1102') {
            hp = obj.hp * (obj.count || 1);
            let time = 35 / 16;
            let avgDmg = weapon.damage * 1.1;
            let totalDps = (avgDmg / weapon.fireRate) * troops;
            let dmg = totalDps * time;
            console.log(`[Z: ${z}] BIG WAVE (Total HP ${hp}). Player DMG: ${dmg.toFixed(1)}. Survived? ${dmg >= hp ? 'YES' : 'NO'}`);
            if (dmg < hp) troops = Math.max(1, troops - Math.ceil((hp - dmg) / 10));
        } else if (typeStr === '1701') {
            hp = obj.hp;
            enemySpeed = obj.speed || 1.5;
            let time = 35 / (15 + enemySpeed);
            let avgDmg = weapon.damage * 1.1;
            let effectiveTroops = Math.min(troops, 1000);
            let totalDps = (avgDmg / weapon.fireRate) * effectiveTroops;
            let dmg = totalDps * time;
            console.log(`[Z: ${z}] MID-BOSS (HP ${hp}). Player DMG: ${dmg.toFixed(1)}. Survived? ${dmg >= hp ? 'YES' : 'NO'}`);
            if (dmg >= hp) { weapon = weapons.gatling; console.log(`   -> GATLING UPGRADE acquired`); }
        } else if (typeStr === '1801') {
            hp = obj.hp * (obj.count || 1);
            let time = 35 / 15;
            let avgDmg = weapon.damage * 1.1;
            let totalDps = (avgDmg / weapon.fireRate) * troops;
            let dmg = totalDps * time;
            console.log(`[Z: ${z}] BOSS GUARDS (HP ${hp}). Player DMG: ${dmg.toFixed(1)}. Survived? ${dmg >= hp ? 'YES' : 'NO'}`);
        } else if (typeStr === '1901') {
            hp = obj.hp;
            let time = 35 / 15.5;
            let avgDmg = weapon.damage * 1.1;
            let effectiveTroops = Math.min(troops, 1000); // Boss in center, max 1000 hit him
            let totalDps = (avgDmg / weapon.fireRate) * effectiveTroops;
            let dmg = totalDps * time;
            console.log(`[Z: ${z}] BOSS (HP ${hp}). Player DMG: ${dmg.toFixed(1)}. Survived? ${dmg >= hp ? 'YES' : 'NO'}`);
        }
    });
});

const fs = require('fs');

try {
    const content = fs.readFileSync('d:/Study/LastWarSurvivar/index.html', 'utf-8');
    const match = content.match(/const STAGES = (\[[\s\S]*?\]);\s*let currentStageId/);
    if (!match) {
        console.log("No STAGES found in index.html");
        process.exit(1);
    }

    let stagesData = match[1];
    const STAGES = eval(stagesData);

    let out = "스테이지\tZ좌표\t오브젝트타입\tHP(수치)\t보상및기믹\t설명\n";

    STAGES.forEach(st => {
        st.objects.forEach(obj => {
            let stageName = "스테이지 " + st.id;
            let z = obj.z;
            let type = obj.type;

            let hp = obj.hp !== undefined ? obj.hp : 0;
            let reward = obj.reward || "-";
            if (typeof reward === 'string' && /^[+\-=]/.test(reward)) {
                reward = "'" + reward;
            }
            let desc = "";

            if (type == '2101') {
                desc = "통나무";
            } else if (type.includes('22')) {
                desc = "게이트";
            } else if (type.includes('2301') && !type.includes('22')) {
                desc = "무기 상자";
                if (hp === 0) hp = "0";
                if (reward === "-") reward = "AK47";
            } else if (type == '1101') {
                desc = `좀비 웨이브 (${obj.count}마리)`;
            } else if (type == '1102') {
                desc = `빅 좀비 웨이브 (${obj.count}마리)`;
            } else if (type == '1701') {
                desc = "중간 보스";
            } else if (type == '1801') {
                desc = "보스 가드";
                if (obj.count) {
                    hp = `${hp} (x${obj.count})`;
                }
            } else if (type == '1901') {
                desc = "스테이지 보스";
            } else if (type == '3101') {
                desc = "톱니바퀴 함정";
            }

            if (type.includes('22') && type.includes('2301')) {
                desc = "선택 게이트 / 무기 상자";
            }

            out += `${stageName}\t${z}\t${type}\t${hp}\t${reward}\t${desc}\n`;
        });
    });

    fs.writeFileSync('d:/Study/LastWarSurvivar/data_to_paste.tsv', out, 'utf-8');
    console.log("Successfully generated data_to_paste.tsv");
} catch (e) {
    console.error("Error:", e);
}

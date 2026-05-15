// --- Stage Data ---
const STAGES = [
    {
        id: 1, length: 780,
        objects: [
            { z: -40, type: 2101, hp: '3, 5', reward: '병력 +4, +8' },
            { z: -70, type: 2301, hp: 0, reward: 'AK47 획득' },
            { z: -100, type: '2201, 2202', hp: 0, reward: '+20 / x2' },
            { z: -140, type: 1101, hp: 40, count: 4 },
            { z: -170, type: 1101, hp: 40, count: 5 },
            { z: -220, type: 2101, hp: '80, 120', reward: '병력 +15, +25' },
            { z: -250, type: '2203, 2201', hp: 0, reward: '-50 / +30' },
            { z: -280, type: 1101, hp: 60, count: 10, group: 2 },
            { z: -320, type: 1101, hp: 80, count: 6 },
            { z: -350, type: 2101, hp: 180, reward: '병력 +40' },
            { z: -380, type: '2202, 2204', hp: 0, reward: 'x3 / ÷2' },
            { z: -420, type: 1101, hp: 80, count: 5 },
            { z: -460, type: 1101, hp: 100, count: 10, group: 2 },
            { z: -510, type: 2101, hp: '300, 400', reward: '병력 +60, +100' },
            { z: -550, type: '2201, 2202', hp: 0, reward: '+50 / x2' },
            { z: -590, type: 1101, hp: 120, count: 10, group: 2 },
            { z: -630, type: 1102, hp: 200, count: 4 },
            { z: -770, type: 1801, hp: 1800, count: 2 },
            { z: -780, type: 1901, hp: 5000 }
        ]
    }, {
        id: 2, length: 560,
        objects: [
            { z: -50, type: 2101, hp: '20, 30', reward: '병력 +10, +15' },
            { z: -90, type: '2201, 2301', hp: 0, reward: '+30 / AK47' },
            { z: -140, type: 1101, hp: 80, count: 10, group: 2 },
            { z: -180, type: 1102, hp: 150, count: 3 },
            { z: -230, type: 2101, hp: '150, 250', reward: '병력 +30, +45' },
            { z: -270, type: '2203, 2202', hp: 0, reward: '-100 / x2' },
            { z: -310, type: 1101, hp: 120, count: 12, group: 2 },
            { z: -350, type: 1102, hp: 220, count: 4 },
            { z: -400, type: 2101, hp: 450, reward: '병력 +80' },
            { z: -440, type: '2202, 2204', hp: 0, reward: 'x3 / ÷3' },
            { z: -480, type: 1102, hp: 300, count: 5 },
            { z: -540, type: 1801, hp: 2500, count: 2 },
            { z: -560, type: 1901, hp: 8000 }
        ]
    }, {
        id: 3, length: 520,
        objects: [
            { z: -40, type: 2101, hp: '50, 80', reward: '병력 +20, +30' },
            { z: -80, type: '2202, 2202', hp: 0, reward: 'x1.5 / x1.5' },
            { z: -130, type: 1102, hp: 200, count: 8, group: 2 },
            { z: -180, type: 2101, hp: '300, 400', reward: '병력 +50, +60' },
            { z: -230, type: '2301, 2203', hp: 0, reward: 'AK47 / -150' },
            { z: -280, type: 1102, hp: 350, count: 10, group: 2 },
            { z: -340, type: 2101, hp: 800, reward: '병력 +120' },
            { z: -390, type: '2201, 2202', hp: 0, reward: '+100 / x2.5' },
            { z: -440, type: 1102, hp: 500, count: 6 },
            { z: -500, type: 1801, hp: 4000, count: 3 },
            { z: -520, type: 1901, hp: 15000 }
        ]
    }, {
        id: 4, length: 510,
        objects: [
            { z: -50, type: 2101, hp: 150, reward: '병력 +40' },
            { z: -100, type: '2203, 2204', hp: 0, reward: '-50 / ÷2' },
            { z: -150, type: 2301, hp: 0 },
            { z: -200, type: 1102, hp: 400, count: 12, group: 2 },
            { z: -260, type: '2202, 2202', hp: 0, reward: 'x3 / x3' },
            { z: -320, type: 2101, hp: '1000, 1500', reward: '병력 +200, +250' },
            { z: -380, type: 1102, hp: 800, count: 8 },
            { z: -430, type: '2203, 2202', hp: 0, reward: '-500 / x4' },
            { z: -480, type: 1801, hp: 6000, count: 4 },
            { z: -510, type: 1901, hp: 30000 }
        ]
    }
];
let currentStageId = 1;

// Load Level Data
function buildLevel() {
    if (worldGroup) scene.remove(worldGroup);
    if (playerGroup) scene.remove(playerGroup);
    if (bgGroup) scene.remove(bgGroup);

    particles.forEach(p => { if (p.mesh && p.mesh.parent) p.mesh.parent.remove(p.mesh); });
    if (typeof flyingTroops !== 'undefined') {
        flyingTroops.forEach(ft => scene.remove(ft.mesh));
        flyingTroops = [];
    }

    targets = []; triggers = []; particles = [];
    floatingLayer.innerHTML = '';
    currentRange = 35;
    isVictorySequence = false;

    bulletPool.forEach(b => { b.active = false; b.mesh.visible = false; });
    troopPool.forEach(t => { t.active = false; t.mesh.visible = false; });
    activeVisualTroops = [];

    bgGroup = new THREE.Group(); scene.add(bgGroup);
    const roadMat = new THREE.MeshLambertMaterial({ color: CONFIG.colors.road });
    const road = new THREE.Mesh(new THREE.PlaneGeometry(16, 2000), roadMat);
    road.rotation.x = -Math.PI / 2; road.position.z = -100;
    bgGroup.add(road);

    worldGroup = new THREE.Group(); scene.add(worldGroup);

    const lineMat = new THREE.MeshBasicMaterial({ color: 0x555555 });
    for (let i = 0; i < 40; i++) {
        const line = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 3), lineMat);
        line.rotation.x = -Math.PI / 2; line.position.set(0, 0.05, -i * 6);
        bgGroup.add(line);
        particles.push({ mesh: line, life: Infinity, isLine: true });
    }

    const borderGeo = new THREE.BoxGeometry(0.5, 1, 2000);
    const borderMat = new THREE.MeshLambertMaterial({ color: 0x555555 });
    const leftBorder = new THREE.Mesh(borderGeo, borderMat);
    leftBorder.position.set(-7.5, 0.5, -100); bgGroup.add(leftBorder);
    const rightBorder = new THREE.Mesh(borderGeo, borderMat);
    rightBorder.position.set(7.5, 0.5, -100); bgGroup.add(rightBorder);

    playerGroup = new THREE.Group(); playerGroup.position.set(0, 0, 0); scene.add(playerGroup);
    troopPool.forEach(t => { playerGroup.add(t.mesh); });
    setLogicalTroops(1);

    // Parse specific stage
    const stageData = STAGES.find(s => s.id === currentStageId) || STAGES[0];
    levelLength = stageData.length;

    stageData.objects.forEach(obj => {
        const typeStr = obj.type.toString();
        // Barrel (2101)
        if (typeStr === '2101') {
            const hps = obj.hp.toString().split(',').map(s => Number(s.trim()));
            const reqs = obj.reward.toString().replace('병력', '').replace(' ', '').split(',').map(s => Number(s.replace('+', '').trim()));
            if (hps.length === 1) {
                createBarrel(0, obj.z, hps[0], reqs[0]);
            } else {
                createBarrel(-2.5, obj.z, hps[0], reqs[0]);
                createBarrel(2.5, obj.z, hps[1], reqs[1]);
            }
        }
        // Dual Gates (2201, 2202, 2203, 2204)
        else if (typeStr.includes(',')) {
            const types = typeStr.split(',').map(s => s.trim());
            if (types[0].startsWith('22') && types[1].startsWith('22')) {
                // Parse ops from reward e.g. '+20 / x2'
                const ops = obj.reward.split('/');
                const parseOp = (str) => {
                    str = str.trim();
                    let op = str.charAt(0);
                    if (op === '÷') op = '/';
                    let val = Number(str.substring(1));
                    if (op !== '+' && op !== '-' && op !== 'x' && op !== '/') {
                        op = '+'; val = Number(str);
                    }
                    return { op, val };
                };
                const left = parseOp(ops[0]);
                const right = parseOp(ops[1]);
                createDualGate(obj.z, left.op, left.val, right.op, right.val);
            }
            // Gate + Weapon case
            else if (types[0].startsWith('22') && types[1] === '2301') {
                const ops = obj.reward.split('/');
                let opStr = ops[0].trim();
                let op = opStr.charAt(0);
                let val = Number(opStr.substring(1));
                
                // Create single gate on left
                const texData = createTextTexture(${op}, (op==='+'||op==='x') ? '#3B82F6' : '#EF4444');
                const mat = new THREE.MeshBasicMaterial({ map: texData.texture, transparent: true, opacity: 0.85, side: THREE.DoubleSide });
                const mesh = new THREE.Mesh(new THREE.PlaneGeometry(7.5, 4), mat);
                mesh.position.set(-3.75, 2, obj.z);
                worldGroup.add(mesh);
                triggers.push({
                    type: 'mathGate', mesh, z: obj.z, active: true, op, val, isPos: (op==='+'||op==='x'), isLeft: true,
                    onTrigger: function (playerX, crowdRadius) {
                        if (this.active && playerX < 0) {
                            this.active = false; worldGroup.remove(this.mesh); modifyCrowd(this.op, this.val);
                        }
                    }
                });

                // Weapon on right
                createWeaponBox(3.5, obj.z);
            }
            else if (types[0] === '2301' && types[1].startsWith('22')) {
               const ops = obj.reward.split('/');
                let opStr = ops[1].trim();
                let op = opStr.charAt(0);
                let val = Number(opStr.substring(1));
                
                // Create single gate on right
                const texData = createTextTexture(${op}, (op==='+'||op==='x') ? '#3B82F6' : '#EF4444');
                const mat = new THREE.MeshBasicMaterial({ map: texData.texture, transparent: true, opacity: 0.85, side: THREE.DoubleSide });
                const mesh = new THREE.Mesh(new THREE.PlaneGeometry(7.5, 4), mat);
                mesh.position.set(3.75, 2, obj.z);
                worldGroup.add(mesh);
                triggers.push({
                    type: 'mathGate', mesh, z: obj.z, active: true, op, val, isPos: (op==='+'||op==='x'), isLeft: false,
                    onTrigger: function (playerX, crowdRadius) {
                        if (this.active && playerX > 0) {
                            this.active = false; worldGroup.remove(this.mesh); modifyCrowd(this.op, this.val);
                        }
                    }
                });

                // Weapon on left
                createWeaponBox(-3.5, obj.z);
            }
        }
        // Weapon Box (2301)
        else if (typeStr === '2301') {
            createWeaponBox(0, obj.z);
        }
        // Normal Zombie (1101) or Big Zombie (1102)
        else if (typeStr === '1101' || typeStr === '1102') {
            const isBig = typeStr === '1102';
            if (obj.group === 2) {
                // Split into two groups
                const half = Math.floor(obj.count / 2);
                createZombieCluster(-3.5, obj.z, half, obj.hp, isBig);
                createZombieCluster(3.5, obj.z, obj.count - half, obj.hp, isBig);
            } else {
                createZombieCluster(0, obj.z, obj.count, obj.hp, isBig);
            }
        }
        // Boss Guards (1801)
        else if (typeStr === '1801') {
            if (obj.count === 2) {
                spawnBossEntity(-4.5, obj.z, obj.hp, 0.6, 1.2, false);
                spawnBossEntity(4.5, obj.z, obj.hp, 0.6, 1.2, false);
            } else if (obj.count === 3) {
                spawnBossEntity(-4.5, obj.z, obj.hp, 0.6, 1.2, false);
                spawnBossEntity(0, obj.z, obj.hp, 0.6, 1.2, false);
                spawnBossEntity(4.5, obj.z, obj.hp, 0.6, 1.2, false);
            } else if (obj.count === 4) {
                spawnBossEntity(-6, obj.z, obj.hp, 0.6, 1.2, false);
                spawnBossEntity(-2, obj.z, obj.hp, 0.6, 1.2, false);
                spawnBossEntity(2, obj.z, obj.hp, 0.6, 1.2, false);
                spawnBossEntity(6, obj.z, obj.hp, 0.6, 1.2, false);
            }
            
            // Trigger warning before guards/boss
            triggers.push({
                type: 'warning', z: obj.z + 100, active: true, radius: 100,
                onTrigger: function () {
                    this.active = false;
                    uiBossWarning.classList.remove('hidden');
                    setTimeout(() => uiBossWarning.classList.add('hidden'), 2500);
                    currentSpeed = CONFIG.player.baseSpeed * 0.4;
                    currentRange = 80;
                    equipWeapon(currentWeapon);
                    spawnFloatingText("RANGE MAX!!", new THREE.Vector3(playerGroup.position.x, 2, 0), '#00FFFF');
                }
            });
        }
        // Main Boss (1901)
        else if (typeStr === '1901') {
            spawnBossEntity(0, obj.z, obj.hp, 1.0, 1.2, true);
        }
    });

}

// 名字库
const nameData = {
    maleChars: [
        { char: '浩', meaning: '浩大、广阔' },
        { char: '宇', meaning: '宇宙、气宇不凡' },
        { char: '轩', meaning: '高远、气度不凡' },
        { char: '辰', meaning: '星辰、时辰' },
        { char: '浩然', meaning: '正大光明、胸怀坦荡' },
        { char: '子轩', meaning: '高远志向、气度不凡' },
        { char: '梓', meaning: '梓木、茁壮成长' },
        { char: '睿', meaning: '睿智、明智' },
        { char: '明', meaning: '光明、聪明' },
        { char: '俊', meaning: '俊美、才智出众' },
        { char: '泽', meaning: '恩泽、滋润' },
        { char: '博', meaning: '博大、博学' },
        { char: '俊逸', meaning: '俊美飘逸' },
        { char: '伟', meaning: '伟大、卓越' },
        { char: '晨', meaning: '早晨、朝气蓬勃' },
        { char: '辰', meaning: '星辰、时光' },
        { char: '天', meaning: '天空、高远' },
        { char: '昊', meaning: '广阔天空' },
        { char: '铭', meaning: '铭记、铭刻' },
        { char: '毅', meaning: '坚毅、毅勇' },
        { char: '凯', meaning: '胜利、凯旋' },
        { char: '涛', meaning: '波涛、气势磅礴' },
        { char: '阳', meaning: '阳光、积极向上' },
        { char: '乐', meaning: '快乐、乐观' },
        { char: '诚', meaning: '真诚、诚实' },
        { char: '恒', meaning: '恒心、持之以恒' },
        { char: '君', meaning: '君子、品格高尚' },
        { char: '鹏', meaning: '大鹏展翅' },
        { char: '健', meaning: '健康、强健' }
    ],
    femaleChars: [
        { char: '怡', meaning: '怡然自得、心情愉悦' },
        { char: '雅', meaning: '优雅、高雅' },
        { char: '萱', meaning: '忘忧草、快乐无忧' },
        { char: '悦', meaning: '喜悦、愉悦' },
        { char: '欣', meaning: '欣喜、欣欣向荣' },
        { char: '梦', meaning: '梦想、美好憧憬' },
        { char: '若', meaning: '如若、美好' },
        { char: '诗', meaning: '诗意、文雅' },
        { char: '晴', meaning: '晴朗、阳光' },
        { char: '涵', meaning: '涵养、内涵' },
        { char: '雪', meaning: '纯洁、晶莹' },
        { char: '婷', meaning: '亭亭玉立' },
        { char: '月', meaning: '月光、温柔' },
        { char: '雨', meaning: '润泽、生机' },
        { char: '琳', meaning: '美玉' },
        { char: '慧', meaning: '智慧' },
        { char: '瑞', meaning: '祥瑞' },
        { char: '馨', meaning: '温馨、馨香' },
        { char: '艺', meaning: '艺术、才华' },
        { char: '雯', meaning: '云彩、美好' },
        { char: '静', meaning: '安静、文静' },
        { char: '思', meaning: '思念、思考' },
        { char: '佳', meaning: '美好、优秀' },
        { char: '宁', meaning: '安宁、宁静' },
        { char: '颖', meaning: '聪颖' },
        { char: '瑶', meaning: '美玉' },
        { char: '芳', meaning: '芬芳' },
        { char: '婉', meaning: '婉约' },
        { char: '妍', meaning: '美丽' },
        { char: '薇', meaning: '蔷薇花' }
    ],
    neutralChars: [
        { char: '然', meaning: '自然、从容' },
        { char: '嘉', meaning: '美好、优秀' },
        { char: '一', meaning: '第一、纯一' },
        { char: '思', meaning: '思念、思考' },
        { char: '子', meaning: '子女、有爱心' },
        { char: '安', meaning: '平安、安康' },
        { char: '可', meaning: '可爱、可以' },
        { char: '和', meaning: '和谐、温和' },
        { char: '乐', meaning: '快乐' },
        { char: '明', meaning: '光明、聪明' },
        { char: '文', meaning: '文雅、文化' },
        { char: '君', meaning: '君子、品格' },
        { char: '知', meaning: '知性、智慧' },
        { char: '宇', meaning: '宇宙、胸怀' },
        { char: '辰', meaning: '星辰' },
        { char: '欣', meaning: '欣喜' },
        { char: '睿', meaning: '睿智' },
        { char: '博', meaning: '博学' },
        { char: '涵', meaning: '涵养' },
        { char: '朗', meaning: '明朗' },
        { char: '和', meaning: '和谐' },
        { char: '宁', meaning: '安宁' },
        { char: '谦', meaning: '谦逊' },
        { char: '雅', meaning: '文雅' },
        { char: '然', meaning: '自然' },
        { char: '予', meaning: '给予' },
        { char: '之', meaning: '助词' },
        { char: '以', meaning: '用以' },
        { char: '若', meaning: '如若' }
    ]
};

// 常见姓氏（用于随机生成时补全）
const commonSurnames = ['李', '王', '张', '刘', '陈', '杨', '赵', '黄', '周', '吴'];

// 获取名字库
function getNameChars(gender) {
    if (gender === 'male') return nameData.maleChars;
    if (gender === 'female') return nameData.femaleChars;
    return nameData.neutralChars;
}

// 随机选择一个字符
function getRandomChar(chars) {
    return chars[Math.floor(Math.random() * chars.length)];
}

// 生成名字
function generateName(surname, gender, count) {
    const chars = getNameChars(gender);
    const names = [];

    if (!surname.trim()) {
        // 如果没有输入姓氏，随机选择一个
        surname = commonSurnames[Math.floor(Math.random() * commonSurnames.length)];
    }

    for (let i = 0; i < count; i++) {
        // 随机决定生成单字名还是双字名（70%双字，30%单字）
        const isDouble = Math.random() > 0.3;
        let name, meaning;

        if (isDouble) {
            const char1 = getRandomChar(chars);
            let char2 = getRandomChar(chars);

            // 确保两个字不重复
            while (char2.char === char1.char) {
                char2 = getRandomChar(chars);
            }

            name = char1.char + char2.char;
            meaning = `${char1.meaning}、${char2.meaning}`;
        } else {
            const char = getRandomChar(chars);
            name = char.char;
            meaning = char.meaning;
        }

        names.push({
            surname: surname,
            name: name,
            fullName: surname + name,
            meaning: meaning,
            id: Date.now() + i
        });
    }

    return names;
}

// 渲染名字列表
function renderNames(names, containerId, showFavorite = false) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';

    names.forEach(item => {
        const card = document.createElement('div');
        card.className = 'name-card';
        card.innerHTML = `
            <div class="name-content">
                <div class="name-text">${item.fullName}</div>
                <div class="name-meaning">${item.meaning}</div>
            </div>
            <button class="favorite-btn ${showFavorite ? 'active' : ''}" data-id="${item.fullName}">
                ${showFavorite ? '❤️' : '🤍'}
            </button>
        `;

        container.appendChild(card);
    });

    // 绑定收藏按钮事件
    container.querySelectorAll('.favorite-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const fullName = btn.dataset.id;
            toggleFavorite(fullName, names.find(n => n.fullName === fullName));
        });
    });
}

// 收藏功能
let favorites = JSON.parse(localStorage.getItem('babyNameFavorites')) || [];

function toggleFavorite(fullName, nameData) {
    const index = favorites.findIndex(f => f.fullName === fullName);

    if (index === -1) {
        // 添加收藏
        favorites.push(nameData);
    } else {
        // 取消收藏
        favorites.splice(index, 1);
    }

    localStorage.setItem('babyNameFavorites', JSON.stringify(favorites));
    updateFavoritesDisplay();
}

function updateFavoritesDisplay() {
    const favoriteList = document.getElementById('favoriteList');
    const emptyHint = document.getElementById('emptyFavorites');
    const clearBtn = document.getElementById('clearFavorites');

    if (favorites.length === 0) {
        favoriteList.style.display = 'none';
        emptyHint.style.display = 'block';
        clearBtn.style.display = 'none';
    } else {
        favoriteList.style.display = 'flex';
        emptyHint.style.display = 'none';
        clearBtn.style.display = 'block';
        renderNames(favorites, 'favoriteList', true);
    }
}

function clearFavorites() {
    if (confirm('确定要清空所有收藏吗？')) {
        favorites = [];
        localStorage.setItem('babyNameFavorites', JSON.stringify(favorites));
        updateFavoritesDisplay();
    }
}

// 生成按钮点击事件
document.getElementById('generateBtn').addEventListener('click', () => {
    const surname = document.getElementById('surname').value.trim();
    const gender = document.querySelector('input[name="gender"]:checked').value;
    const count = parseInt(document.getElementById('nameCount').value);

    if (!surname.trim()) {
        // 没有姓氏时，提示会使用随机姓氏
        const names = generateName('', gender, count);
        renderNames(names, 'nameList');
        document.getElementById('results').style.display = 'block';
        return;
    }

    const names = generateName(surname, gender, count);
    renderNames(names, 'nameList');
    document.getElementById('results').style.display = 'block';

    // 滚动到结果区域
    document.getElementById('results').scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// 清空收藏按钮
document.getElementById('clearFavorites').addEventListener('click', clearFavorites);

// 初始化收藏显示
updateFavoritesDisplay();

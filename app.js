// 全局变量
let itemsData = [];
let backpack = [];
const TARGET_VALUE = 600000;

// DOM 元素
const itemsContainer = document.getElementById('items-container');
const backpackItems = document.getElementById('backpack-items');
const currentValueElement = document.getElementById('current-value');
const completionRateElement = document.getElementById('completion-rate');
const progressFillElement = document.getElementById('progress-fill');
const riskMessageElement = document.getElementById('risk-message');
const resetBtn = document.getElementById('reset-btn');

// 初始化
async function init() {
    try {
        // 加载 JSON 数据
        const response = await fetch('items.json');
        const data = await response.json();
        itemsData = data.items;
        
        // 生成物资卡片
        renderItems();
        
        // 绑定事件
        bindEvents();
        
        // 初始计算
        updateCalculations();
    } catch (error) {
        console.error('加载数据失败:', error);
    }
}

// 渲染物资卡片
function renderItems() {
    itemsContainer.innerHTML = '';
    
    itemsData.forEach(item => {
        const itemCard = document.createElement('div');
        itemCard.className = 'item-card';
        itemCard.dataset.itemId = item.id;
        
        itemCard.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="item-image">
            <div class="item-name">${item.name}</div>
            <div class="item-price">${formatNumber(item.price)} 哈弗币</div>
        `;
        
        itemsContainer.appendChild(itemCard);
    });
}

// 绑定事件
function bindEvents() {
    // 物资卡片点击事件
    itemsContainer.addEventListener('click', (e) => {
        const itemCard = e.target.closest('.item-card');
        if (itemCard) {
            const itemId = itemCard.dataset.itemId;
            addToBackpack(itemId);
        }
    });
    
    // 背包物品移除事件
    backpackItems.addEventListener('click', (e) => {
        if (e.target.classList.contains('remove-btn')) {
            const itemId = e.target.dataset.itemId;
            removeFromBackpack(itemId);
        }
    });
    
    // 清空背包按钮
    resetBtn.addEventListener('click', resetBackpack);
}

// 添加物品到背包
function addToBackpack(itemId) {
    const item = itemsData.find(item => item.id === itemId);
    if (item) {
        backpack.push(item);
        renderBackpack();
        updateCalculations();
    }
}

// 从背包移除物品
function removeFromBackpack(itemId) {
    backpack = backpack.filter(item => item.id !== itemId);
    renderBackpack();
    updateCalculations();
}

// 清空背包
function resetBackpack() {
    backpack = [];
    renderBackpack();
    updateCalculations();
}

// 渲染背包
function renderBackpack() {
    backpackItems.innerHTML = '';
    
    backpack.forEach(item => {
        const backpackItem = document.createElement('div');
        backpackItem.className = 'backpack-item';
        
        backpackItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="backpack-item-image">
            <div class="backpack-item-info">
                <div class="backpack-item-name">${item.name}</div>
                <div class="backpack-item-price">${formatNumber(item.price)} 哈弗币</div>
            </div>
            <button class="remove-btn" data-item-id="${item.id}">移除</button>
        `;
        
        backpackItems.appendChild(backpackItem);
    });
}

// 更新计算
function updateCalculations() {
    // 计算当前价值
    const currentValue = backpack.reduce((total, item) => total + item.price, 0);
    
    // 计算达成率
    const completionRate = Math.min((currentValue / TARGET_VALUE) * 100, 100);
    
    // 更新 UI
    currentValueElement.textContent = formatNumber(currentValue);
    completionRateElement.textContent = `${Math.round(completionRate)}%`;
    progressFillElement.style.width = `${completionRate}%`;
    progressFillElement.textContent = `${Math.round(completionRate)}%`;
    
    // 更新风险评估
    updateRiskAssessment(currentValue, completionRate);
}

// 更新风险评估
function updateRiskAssessment(currentValue, completionRate) {
    let riskLevel, message;
    
    if (completionRate < 50) {
        riskLevel = 'low';
        message = '风险较低：价值未达到目标的一半，建议继续收集物资';
    } else if (completionRate < 90) {
        riskLevel = 'medium';
        message = '风险中等：价值接近目标，注意安全，随时准备撤离';
    } else {
        riskLevel = 'high';
        message = '风险较高：价值已达到或超过目标，建议立即撤离';
    }
    
    // 更新 UI
    riskMessageElement.className = `risk-message risk-${riskLevel}`;
    riskMessageElement.textContent = message;
}

// 格式化数字
function formatNumber(num) {
    return num.toLocaleString();
}

// 防抖函数
function debounce(func, wait) {
    let timeout;
    return function() {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, arguments), wait);
    };
}

// 使用防抖优化更新计算
const debouncedUpdateCalculations = debounce(updateCalculations, 50);

// 启动应用
init();
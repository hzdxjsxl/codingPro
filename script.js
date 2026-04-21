const cities = ['北京', '上海', '广州', '深圳', '杭州', '成都', '武汉', '西安'];
const citiesContainer = document.getElementById('cities-container');
const weatherEffects = document.createElement('div');
weatherEffects.className = 'weather-effects';
document.body.appendChild(weatherEffects);

// 模拟天气数据
const mockWeatherData = {
    '北京': {
        main: { temp: 22 },
        weather: [{ main: 'Clear', description: '晴天' }]
    },
    '上海': {
        main: { temp: 24 },
        weather: [{ main: 'Clouds', description: '多云' }]
    },
    '广州': {
        main: { temp: 28 },
        weather: [{ main: 'Rain', description: '小雨' }]
    },
    '深圳': {
        main: { temp: 27 },
        weather: [{ main: 'Clear', description: '晴天' }]
    },
    '杭州': {
        main: { temp: 23 },
        weather: [{ main: 'Clouds', description: '阴天' }]
    },
    '成都': {
        main: { temp: 21 },
        weather: [{ main: 'Rain', description: '中雨' }]
    },
    '武汉': {
        main: { temp: 25 },
        weather: [{ main: 'Clear', description: '晴天' }]
    },
    '西安': {
        main: { temp: 19 },
        weather: [{ main: 'Snow', description: '小雪' }]
    }
};

// 获取天气数据
async function getWeatherData(city) {
    // 模拟API调用延迟
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockWeatherData[city] || null;
}

// 生成穿衣建议
function getClothingAdvice(temp, weather) {
    if (temp < 5) {
        return '天气寒冷，建议穿厚外套、羽绒服、毛衣、围巾等保暖衣物。';
    } else if (temp < 15) {
        return '天气较凉，建议穿外套、毛衣、长裤等。';
    } else if (temp < 25) {
        return '天气舒适，建议穿长袖衬衫、薄外套等。';
    } else {
        return '天气炎热，建议穿短袖、短裤、裙子等清凉衣物。';
    }
}

// 获取天气图标
function getWeatherIcon(weather) {
    const main = weather.main;
    if (main === 'Clear') return '☀️';
    if (main === 'Rain') return '🌧️';
    if (main === 'Snow') return '❄️';
    if (main === 'Clouds') return '☁️';
    return '🌤️';
}

// 创建天气动态效果
function createWeatherEffects(weather) {
    weatherEffects.innerHTML = '';
    document.body.className = '';
    
    const main = weather.main;
    
    if (main === 'Clear') {
        document.body.className = 'sunny';
        const sun = document.createElement('div');
        sun.className = 'sun';
        weatherEffects.appendChild(sun);
    } else if (main === 'Rain') {
        document.body.className = 'rainy';
        for (let i = 0; i < 50; i++) {
            const rain = document.createElement('div');
            rain.className = 'rain';
            rain.style.left = Math.random() * 100 + '%';
            rain.style.animationDelay = Math.random() * 2 + 's';
            rain.style.animationDuration = (Math.random() * 0.5 + 0.3) + 's';
            weatherEffects.appendChild(rain);
        }
    } else if (main === 'Snow') {
        document.body.className = 'snowy';
        for (let i = 0; i < 50; i++) {
            const snow = document.createElement('div');
            snow.className = 'snow';
            snow.style.left = Math.random() * 100 + '%';
            snow.style.animationDelay = Math.random() * 3 + 's';
            snow.style.animationDuration = (Math.random() * 2 + 2) + 's';
            weatherEffects.appendChild(snow);
        }
    } else if (main === 'Clouds') {
        document.body.className = 'cloudy';
        for (let i = 0; i < 3; i++) {
            const fog = document.createElement('div');
            fog.className = 'fog';
            fog.style.animationDelay = i * 3 + 's';
            weatherEffects.appendChild(fog);
        }
    }
}

// 渲染天气卡片
async function renderWeatherCards() {
    citiesContainer.innerHTML = '';
    let dominantWeather = { main: 'Clear' };
    
    for (const city of cities) {
        const data = await getWeatherData(city);
        if (data) {
            const card = document.createElement('div');
            card.className = 'city-card';
            
            const weatherIcon = getWeatherIcon(data.weather[0]);
            const clothingAdvice = getClothingAdvice(data.main.temp, data.weather[0]);
            
            card.innerHTML = `
                <h2 class="city-name">${city}</h2>
                <div class="weather-info">
                    <div class="weather-icon">${weatherIcon}</div>
                    <div class="temperature">${Math.round(data.main.temp)}°C</div>
                </div>
                <div class="weather-desc">${data.weather[0].description}</div>
                <div class="clothing-advice">
                    <strong>穿衣建议:</strong> ${clothingAdvice}
                </div>
            `;
            
            citiesContainer.appendChild(card);
            
            // 以第一个城市的天气作为主导天气效果
            if (city === cities[0]) {
                dominantWeather = data.weather[0];
            }
        }
    }
    
    // 创建天气动态效果
    createWeatherEffects(dominantWeather);
}

// 初始化页面
renderWeatherCards();

// 每30分钟刷新一次
setInterval(renderWeatherCards, 30 * 60 * 1000);
// 等待DOM完全加载
document.addEventListener('DOMContentLoaded', function() {
    // 初始化所有功能
    initLoader();
    initNavbar();
    initBackToTop();
    initPortfolio();
    initTimeline();
    initContactForm();
    initSmoothScrolling();
    initScrollAnimations();
    initThemeControls();
});

// ===== 加载动画 =====
function initLoader() {
    const loader = document.querySelector('.loader');
    
    // 页面加载完成后隐藏加载动画
    window.addEventListener('load', function() {
        setTimeout(function() {
            loader.classList.add('loaded');
            
            // 动画完成后移除loader元素
            setTimeout(function() {
                loader.style.display = 'none';
            }, 500);
        }, 800);
    });
}

// ===== 导航栏功能 =====
function initNavbar() {
    const header = document.querySelector('header');
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links a');
    
    // 切换移动端菜单
    menuToggle.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        menuToggle.innerHTML = navLinks.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });
    
    // 点击导航链接后关闭菜单（移动端）
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            navLinks.classList.remove('active');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
    
    // 滚动时改变导航栏样式
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // 高亮当前部分对应的导航链接
        highlightNavLink();
    });
    
    // 初始高亮导航链接
    highlightNavLink();
}

// 高亮当前部分的导航链接
function highlightNavLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= (sectionTop - 150)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// ===== 返回顶部按钮 =====
function initBackToTop() {
    const backToTopBtn = document.querySelector('.back-to-top');
    
    // 显示/隐藏返回顶部按钮
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    // 点击返回顶部
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===== 作品集功能 =====
function initPortfolio() {
    const portfolioGrid = document.querySelector('.portfolio-grid');
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    // 作品数据
    const portfolioItems = [
        {
            id: 1,
            title: "《少年的你》",
            category: "movie",
            description: "2019年 · 饰演小北 · 金像奖最佳新演员",
            img: "https://images.unsplash.com/photo-1489599809516-9827b6d1cf13?ixlib=rb-4.0.3&auto=format&fit=crop&w=1374&q=80"
        },
        {
            id: 2,
            title: "《送你一朵小红花》",
            category: "movie",
            description: "2020年 · 饰演韦一航 · 票房超14亿",
            img: "https://images.unsplash.com/photo-1489599809516-9827b6d1cf13?ixlib=rb-4.0.3&auto=format&fit=crop&w=1374&q=80"
        },
        {
            id: 3,
            title: "《长津湖》",
            category: "movie",
            description: "2021年 · 饰演伍万里 · 中国影史票房冠军",
            img: "https://images.unsplash.com/photo-1489599809516-9827b6d1cf13?ixlib=rb-4.0.3&auto=format&fit=crop&w=1374&q=80"
        },
        {
            id: 4,
            title: "《奇迹·笨小孩》",
            category: "movie",
            description: "2022年 · 饰演景浩 · 金鸡奖最佳男主角提名",
            img: "https://images.unsplash.com/photo-1489599809516-9827b6d1cf13?ixlib=rb-4.0.3&auto=format&fit=crop&w=1374&q=80"
        },
        {
            id: 5,
            title: "《温差感》",
            category: "music",
            description: "个人音乐专辑 · 销量突破2000万",
            img: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
        },
        {
            id: 6,
            title: "《我乐意沉默释放内心焰火》",
            category: "music",
            description: "个人单曲 · 音乐平台榜单冠军",
            img: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
        },
        {
            id: 7,
            title: "街舞表演",
            category: "dance",
            description: "《这！就是街舞》明星队长 · 燃炸舞台",
            img: "https://images.unsplash.com/photo-1547153760-18fc86324498?ixlib=rb-4.0.3&auto=format&fit=crop&w=1374&q=80"
        },
        {
            id: 8,
            title: "《Together》",
            category: "music",
            description: "公益单曲 · 传递温暖与希望",
            img: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
        }
    ];
    
    // 渲染作品集
    function renderPortfolio(items) {
        portfolioGrid.innerHTML = '';
        
        items.forEach(item => {
            const portfolioItem = document.createElement('div');
            portfolioItem.className = `portfolio-item`;
            portfolioItem.setAttribute('data-category', item.category);
            
            // 获取类别中文名称
            let categoryName = '';
            switch(item.category) {
                case 'movie': categoryName = '电影'; break;
                case 'music': categoryName = '音乐'; break;
                case 'dance': categoryName = '舞蹈'; break;
                default: categoryName = '作品';
            }
            
            portfolioItem.innerHTML = `
                <img src="${item.img}" alt="${item.title}">
                <div class="portfolio-overlay">
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                </div>
                <div class="portfolio-category">${categoryName}</div>
            `;
            
            portfolioGrid.appendChild(portfolioItem);
        });
    }
    
    // 初始渲染
    renderPortfolio(portfolioItems);
    
    // 筛选功能
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // 移除所有按钮的active类
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // 给当前点击的按钮添加active类
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            // 筛选作品
            let filteredItems;
            if (filterValue === 'all') {
                filteredItems = portfolioItems;
            } else {
                filteredItems = portfolioItems.filter(item => item.category === filterValue);
            }
            
            // 重新渲染筛选后的作品
            renderPortfolio(filteredItems);
            
            // 添加动画效果
            animatePortfolioItems();
        });
    });
    
    // 为作品项添加动画
    function animatePortfolioItems() {
        const items = document.querySelectorAll('.portfolio-item');
        
        items.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                item.style.transition = 'opacity 0.5s, transform 0.5s';
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }
    
    // 初始动画
    setTimeout(() => {
        animatePortfolioItems();
    }, 500);
}

// ===== 时间线功能 =====
function initTimeline() {
    const timelineContainer = document.querySelector('.timeline');
    
    // 时间线数据
    const timelineData = [
        {
            year: "2013",
            title: "正式出道",
            description: "以TFBOYS组合成员身份正式出道，发布组合首支单曲《Heart》"
        },
        {
            year: "2018",
            title: "考入中央戏剧学院",
            description: "以文化、专业双料第一的成绩考入中央戏剧学院表演系本科班"
        },
        {
            year: "2019",
            title: "电影《少年的你》",
            description: "主演电影《少年的你》，凭借小北一角获得金像奖最佳新演员奖"
        },
        {
            year: "2020",
            title: "电影《送你一朵小红花》",
            description: "主演抗癌题材电影，票房突破14亿元，演技获广泛认可"
        },
        {
            year: "2021",
            title: "电影《长津湖》",
            description: "参演抗美援朝题材电影，刷新多项中国影史票房纪录"
        },
        {
            year: "2022",
            title: "电影《奇迹·笨小孩》",
            description: "主演现实题材电影，获得第36届中国电影金鸡奖最佳男主角提名"
        },
        {
            year: "2023",
            title: "继续艺术探索",
            description: "持续在电影、音乐、舞蹈等多领域进行艺术创作和突破"
        }
    ];
    
    // 渲染时间线
    function renderTimeline() {
        timelineContainer.innerHTML = '';
        
        timelineData.forEach((item, index) => {
            const timelineItem = document.createElement('div');
            timelineItem.className = `timeline-item ${index % 2 === 0 ? 'even' : 'odd'}`;
            
            timelineItem.innerHTML = `
                <div class="timeline-content">
                    <span class="timeline-year">${item.year}</span>
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                </div>
            `;
            
            timelineContainer.appendChild(timelineItem);
        });
    }
    
    // 初始渲染
    renderTimeline();
    
    // 为时间线项添加动画
    function animateTimelineItems() {
        const items = document.querySelectorAll('.timeline-item');
        
        items.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = index % 2 === 0 ? 'translateX(-50px)' : 'translateX(50px)';
            
            setTimeout(() => {
                item.style.transition = 'opacity 0.8s, transform 0.8s';
                item.style.opacity = '1';
                item.style.transform = 'translateX(0)';
            }, index * 200);
        });
    }
    
    // 初始动画
    setTimeout(() => {
        animateTimelineItems();
    }, 800);
}

// ===== 联系表单功能 =====
function initContactForm() {
    const contactForm = document.getElementById('messageForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // 获取表单数据
            const formData = new FormData(contactForm);
            const name = contactForm.querySelector('input[type="text"]').value;
            const email = contactForm.querySelector('input[type="email"]').value;
            const message = contactForm.querySelector('textarea').value;
            
            // 简单验证
            if (!name || !email || !message) {
                showNotification('请填写所有字段', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showNotification('请输入有效的电子邮件地址', 'error');
                return;
            }
            
            // 模拟表单提交
            showNotification('消息发送中...', 'info');
            
            setTimeout(() => {
                // 模拟成功响应
                showNotification('消息发送成功！感谢您的关注。', 'success');
                contactForm.reset();
            }, 1500);
        });
    }
    
    // 显示通知
    function showNotification(message, type) {
        // 移除现有的通知
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // 创建新通知
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
                <span>${message}</span>
            </div>
            <button class="notification-close"><i class="fas fa-times"></i></button>
        `;
        
        // 添加样式
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background-color: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
            color: white;
            padding: 15px 20px;
            border-radius: 10px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.3);
            display: flex;
            align-items: center;
            justify-content: space-between;
            min-width: 300px;
            z-index: 10000;
            animation: slideIn 0.3s ease;
        `;
        
        // 添加动画样式
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            .notification-content {
                display: flex;
                align-items: center;
                gap: 10px;
            }
            .notification-close {
                background: transparent;
                border: none;
                color: white;
                cursor: pointer;
                margin-left: 15px;
            }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(notification);
        
        // 添加关闭按钮事件
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', function() {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                notification.remove();
            }, 300);
        });
        
        // 自动移除通知
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'slideOut 0.3s ease';
                setTimeout(() => {
                    notification.remove();
                }, 300);
            }
        }, 5000);
    }
    
    // 验证电子邮件格式
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
}

// ===== 平滑滚动 =====
function initSmoothScrolling() {
    // 为所有内部链接添加平滑滚动
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // 计算滚动位置（考虑固定导航栏的高度）
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== 滚动动画 =====
function initScrollAnimations() {
    // 观察器配置
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    // 创建观察器
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    // 观察需要动画的元素
    const animateElements = document.querySelectorAll('.card, .feature, .contact-item, .portfolio-item');
    animateElements.forEach(element => {
        observer.observe(element);
    });
    
    // 添加动画类
    const style = document.createElement('style');
    style.textContent = `
        .card, .feature, .contact-item, .portfolio-item {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .card.animated, .feature.animated, .contact-item.animated, .portfolio-item.animated {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);
}

// ===== 主题控制 =====
function initThemeControls() {
    // 创建主题切换按钮
    const themeToggle = document.createElement('button');
    themeToggle.id = 'themeToggle';
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    themeToggle.title = '切换主题';
    
    // 添加样式
    themeToggle.style.cssText = `
        position: fixed;
        bottom: 90px;
        right: 30px;
        width: 50px;
        height: 50px;
        background-color: var(--accent-color);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        display: flex;
        justify-content: center;
        align-items: center;
        font-size: 1.2rem;
        z-index: 99;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(themeToggle);
    
    // 检查本地存储的主题偏好
    const currentTheme = localStorage.getItem('theme') || 'dark';
    
    if (currentTheme === 'light') {
        setLightTheme();
    }
    
    // 切换主题
    themeToggle.addEventListener('click', function() {
        const isDarkTheme = document.body.classList.contains('light-theme');
        
        if (isDarkTheme) {
            setDarkTheme();
        } else {
            setLightTheme();
        }
    });
    
    // 设置深色主题
    function setDarkTheme() {
        document.body.classList.remove('light-theme');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        localStorage.setItem('theme', 'dark');
    }
    
    // 设置浅色主题
    function setLightTheme() {
        document.body.classList.add('light-theme');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        localStorage.setItem('theme', 'light');
        
        // 添加浅色主题样式
        const lightThemeStyles = `
            .light-theme {
                --primary-color: #f5f5f5;
                --secondary-color: #e0e0e0;
                --accent-color: #e94560;
                --accent-light: #ff6b81;
                --text-color: #333333;
                --text-secondary: #666666;
                --card-bg: rgba(255, 255, 255, 0.9);
                --card-border: rgba(0, 0, 0, 0.1);
            }
            
            .light-theme header {
                background-color: rgba(245, 245, 245, 0.95);
            }
            
            .light-theme .section-dark {
                background-color: #e0e0e0;
            }
            
            .light-theme footer {
                background-color: #e0e0e0;
            }
        `;
        
        // 添加或更新样式
        let styleElement = document.getElementById('lightThemeStyles');
        if (!styleElement) {
            styleElement = document.createElement('style');
            styleElement.id = 'lightThemeStyles';
            document.head.appendChild(styleElement);
        }
        styleElement.textContent = lightThemeStyles;
    }
}

// ===== 额外功能：打字机效果 =====
function initTypewriterEffect() {
    const heroTitle = document.querySelector('.hero-title');
    if (!heroTitle) return;
    
    const originalText = heroTitle.innerHTML;
    const highlightText = '<span class="highlight">多面艺术家</span>';
    const plainText = '易烊千玺：多面艺术家';
    
    // 清除原有内容
    heroTitle.innerHTML = '';
    
    // 创建光标元素
    const cursor = document.createElement('span');
    cursor.className = 'cursor';
    cursor.innerHTML = '|';
    cursor.style.cssText = `
        display: inline-block;
        animation: blink 1s infinite;
        color: var(--accent-color);
        font-weight: normal;
    `;
    
    // 添加光标动画样式
    const style = document.createElement('style');
    style.textContent = `
        @keyframes blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    // 打字机效果
    let i = 0;
    const speed = 100;
    
    function typeWriter() {
        if (i < plainText.length) {
            // 添加普通字符
            if (plainText.charAt(i) !== '多') {
                heroTitle.innerHTML = plainText.substring(0, i + 1) + cursor.outerHTML;
            } else {
                // 到达高亮部分
                heroTitle.innerHTML = '易烊千玺：' + highlightText + cursor.outerHTML;
                i = plainText.length - 1; // 跳到末尾
            }
            i++;
            setTimeout(typeWriter, speed);
        } else {
            // 完成打字，移除光标
            heroTitle.innerHTML = originalText;
        }
    }
    
    // 延迟开始打字效果
    setTimeout(typeWriter, 1000);
}

// 在DOM加载完成后初始化打字机效果
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(initTypewriterEffect, 1500);
});
// 多语言配置
const translations = {
    'zh-CN': {
        // 导航
        'nav_about': '关于我',
        'nav_projects': '我的项目',
        'nav_skills': '专业技能',
        'nav_contact': '联系我',
        
        // 头部
        'header_title': '欢迎来到我的个人作品集',
        'header_subtitle': '探索我的创意世界与技术实现',
        
        // 悬浮窗
        'float_nav_title': '快速导航',
        'float_contact_title': '联系方式',
        'float_email': '邮箱',
        'float_phone': '电话',
        
        // 关于我部分
        'about_title': '关于我',
        'about_avatar_change': '📷 更换头像',
        'about_intro_1': '你好！我是Python Developer，专注于消息中间件、实时数据处理和高可用架构设计。拥有丰富的后端开发经验，擅长构建高性能、可扩展的系统架构。',
        'about_intro_2': '我热爱解决复杂的技术问题，对新技术保持持续的学习热情。在业余时间，我喜欢Rust编程语言，同时也是动漫爱好者，特别喜欢《幸运星》、《孤独摇滚》和《摇曳露营》等作品。',
        'about_intro_3': '我的职业生涯跨越了多个知名科技公司，从清华大学的计算机科学基础，到斯坦福大学的深造，再到Google和OpenAI的工作经历，每一步都让我在技术道路上不断成长。',
        
        // 核心技能
        'skills_core_title': '核心技能',
        
        // 专业经历
        'experience_title': '专业经历',
        'experience_openai_title': 'OpenAI - 软件工程师',
        'experience_openai_desc': '参与大规模AI系统的开发和优化，负责后端架构设计和实时数据处理模块。',
        'experience_google_title': 'Google - 软件工程师',
        'experience_google_desc': '负责分布式系统的开发和维护，参与消息中间件的设计与实现。',
        'experience_stanford_title': '斯坦福大学 - 计算机科学硕士',
        'experience_stanford_desc': '专攻分布式系统和机器学习，深入研究高可用架构设计。',
        'experience_tsinghua_title': '清华大学 - 计算机科学学士',
        'experience_tsinghua_desc': '获得优秀毕业生称号，打下扎实的计算机科学基础。',
        
        // 个人成就
        'achievements_title': '个人成就',
        'achievement_tsinghua': '清华大学优秀毕业生',
        'achievement_tsinghua_desc': '2014年获得清华大学优秀毕业生称号',
        'achievement_mvp': '微软MVP',
        'achievement_mvp_desc': '微软最有价值专家认证',
        'achievement_huawei': '华为开发者认证',
        'achievement_huawei_desc': '华为云开发者专家认证',
        
        // 项目部分
        'projects_title': '我的项目',
        'project_mobile_title': '📱 移动应用开发',
        'project_mobile_desc': '设计并开发了一款面向健康管理的移动应用，集成了数据分析和用户追踪功能，帮助用户养成健康的生活习惯。',
        'project_website_title': '🌐 响应式网站',
        'project_website_desc': '为一家科技初创公司打造了响应式企业网站，提升了品牌形象并增加了客户转化率。采用最新的前端技术栈实现。',
        'project_backend_title': '⚙️ 后端系统开发',
        'project_backend_desc': '开发了一套高可用的后端服务系统，支持大数据处理和实时分析，为企业决策提供数据支持。',
        'project_ai_title': '🤖 AI应用集成',
        'project_ai_desc': '将人工智能技术集成到现有产品中，开发了智能推荐系统和自然语言处理模块，提升了用户体验。',
        'project_view_details': '查看详情',
        
        // 技能部分
        'skills_title': '专业技能',
        'skills_frontend': '前端开发',
        'skills_backend': '后端开发',
        'skills_others': '其他技能',
        
        // 联系部分
        'contact_title': '联系我',
        'contact_intro': '如果您对我的作品感兴趣，欢迎通过以下方式联系我：',
        'contact_social_title': '社交媒体',
        'contact_github': 'GitHub',
        'contact_email': '邮箱',
        'contact_send_message': '发送消息',
        'contact_name_label': '您的姓名',
        'contact_name_placeholder': '请输入您的姓名',
        'contact_email_label': '电子邮箱',
        'contact_email_placeholder': '请输入您的电子邮箱',
        'contact_message_label': '留言内容',
        'contact_message_placeholder': '请输入您的留言内容',
        'contact_send_button': '发送消息',
        
        // 表单验证
        'form_error_required': '请填写所有必填字段',
        'form_error_email': '请输入有效的邮箱地址',
        'form_loading': '正在发送消息...',
        'form_success': '消息发送成功！我会尽快回复您。',
        'form_error': '发送失败，请稍后重试或直接使用邮箱联系',
        'form_validation_required': '此字段为必填项',
        'form_validation_email': '请输入有效的邮箱地址',
        'form_validation_message_min': '留言内容至少需要10个字符',
        
        // 页脚
        'footer_title': '个人作品集',
        'footer_desc': '展示我的技术能力和项目经验',
        'footer_copyright': '版权所有 © 2025 个人作品集. 保留所有权利.'
    },
    'en-US': {
        // 导航
        'nav_about': 'About Me',
        'nav_projects': 'My Projects',
        'nav_skills': 'Professional Skills',
        'nav_contact': 'Contact Me',
        
        // 头部
        'header_title': 'Welcome to My Portfolio',
        'header_subtitle': 'Explore My Creative World and Technical Implementation',
        
        // 悬浮窗
        'float_nav_title': 'Quick Navigation',
        'float_contact_title': 'Contact Info',
        'float_email': 'Email',
        'float_phone': 'Phone',
        
        // 关于我部分
        'about_title': 'About Me',
        'about_avatar_change': '📷 Change Avatar',
        'about_intro_1': 'Hello! I am Python Developer, specializing in message middleware, real-time data processing, and high-availability architecture design. With extensive backend development experience, I excel at building high-performance, scalable system architectures.',
        'about_intro_2': 'I am passionate about solving complex technical problems and maintain continuous learning enthusiasm for new technologies. In my spare time, I enjoy Rust programming language and am also an anime enthusiast, particularly fond of works like "Lucky Star", "Bocchi the Rock", and "Laid-Back Camp".',
        'about_intro_3': 'My career spans multiple renowned tech companies, from the computer science foundation at Tsinghua University, to advanced studies at Stanford University, to work experience at Google and OpenAI, each step has helped me grow continuously on the technical path.',
        
        // 核心技能
        'skills_core_title': 'Core Skills',
        
        // 专业经历
        'experience_title': 'Professional Experience',
        'experience_openai_title': 'OpenAI - Software Engineer',
        'experience_openai_desc': 'Participated in the development and optimization of large-scale AI systems, responsible for backend architecture design and real-time data processing modules.',
        'experience_google_title': 'Google - Software Engineer',
        'experience_google_desc': 'Responsible for the development and maintenance of distributed systems, participated in the design and implementation of message middleware.',
        'experience_stanford_title': 'Stanford University - MS Computer Science',
        'experience_stanford_desc': 'Specialized in distributed systems and machine learning, conducted in-depth research on high-availability architecture design.',
        'experience_tsinghua_title': 'Tsinghua University - BS Computer Science',
        'experience_tsinghua_desc': 'Received Outstanding Graduate award, built solid computer science foundation.',
        
        // 个人成就
        'achievements_title': 'Personal Achievements',
        'achievement_tsinghua': 'Tsinghua University Outstanding Graduate',
        'achievement_tsinghua_desc': 'Received Tsinghua University Outstanding Graduate award in 2014',
        'achievement_mvp': 'Microsoft MVP',
        'achievement_mvp_desc': 'Microsoft Most Valuable Professional certification',
        'achievement_huawei': 'Huawei Developer Certification',
        'achievement_huawei_desc': 'Huawei Cloud Developer Expert certification',
        
        // 项目部分
        'projects_title': 'My Projects',
        'project_mobile_title': '📱 Mobile App Development',
        'project_mobile_desc': 'Designed and developed a health management mobile application, integrating data analysis and user tracking features to help users develop healthy lifestyle habits.',
        'project_website_title': '🌐 Responsive Website',
        'project_website_desc': 'Created a responsive corporate website for a tech startup, enhancing brand image and increasing customer conversion rate. Implemented with the latest frontend technology stack.',
        'project_backend_title': '⚙️ Backend System Development',
        'project_backend_desc': 'Developed a high-availability backend service system, supporting big data processing and real-time analysis, providing data support for enterprise decision-making.',
        'project_ai_title': '🤖 AI Application Integration',
        'project_ai_desc': 'Integrated artificial intelligence technology into existing products, developed intelligent recommendation systems and natural language processing modules, enhancing user experience.',
        'project_view_details': 'View Details',
        
        // 技能部分
        'skills_title': 'Professional Skills',
        'skills_frontend': 'Frontend Development',
        'skills_backend': 'Backend Development',
        'skills_others': 'Other Skills',
        
        // 联系部分
        'contact_title': 'Contact Me',
        'contact_intro': 'If you are interested in my work, please feel free to contact me through the following ways:',
        'contact_social_title': 'Social Media',
        'contact_github': 'GitHub',
        'contact_email': 'Email',
        'contact_send_message': 'Send Message',
        'contact_name_label': 'Your Name',
        'contact_name_placeholder': 'Please enter your name',
        'contact_email_label': 'Email Address',
        'contact_email_placeholder': 'Please enter your email address',
        'contact_message_label': 'Message Content',
        'contact_message_placeholder': 'Please enter your message content',
        'contact_send_button': 'Send Message',
        
        // 表单验证
        'form_error_required': 'Please fill in all required fields',
        'form_error_email': 'Please enter a valid email address',
        'form_loading': 'Sending message...',
        'form_success': 'Message sent successfully! I will reply to you as soon as possible.',
        'form_error': 'Failed to send, please try again later or contact directly via email',
        'form_validation_required': 'This field is required',
        'form_validation_email': 'Please enter a valid email address',
        'form_validation_message_min': 'Message content requires at least 10 characters',
        
        // 页脚
        'footer_title': 'Portfolio',
        'footer_desc': 'Showcasing my technical abilities and project experience',
        'footer_copyright': 'Copyright © 2025 Portfolio. All rights reserved.'
    }
};

// 当前语言
let currentLanguage = 'zh-CN';

// 获取浏览器语言偏好
function getBrowserLanguage() {
    const lang = navigator.language || navigator.userLanguage;
    if (lang.startsWith('zh')) {
        return 'zh-CN';
    } else {
        return 'en-US';
    }
}

// 初始化语言
function initLanguage() {
    // 优先使用用户之前的选择，否则使用浏览器语言
    const savedLang = localStorage.getItem('preferredLanguage');
    if (savedLang && translations[savedLang]) {
        currentLanguage = savedLang;
    } else {
        currentLanguage = getBrowserLanguage();
    }
    
    // 更新页面语言
    updatePageLanguage();
    updateLanguageSelector();
}

// 更新页面语言
function updatePageLanguage() {
    // 更新HTML lang属性
    document.documentElement.lang = currentLanguage;
    
    // 更新页面标题
    document.title = translations[currentLanguage]['footer_title'] + ' - ' + 
                    (currentLanguage === 'zh-CN' ? '专业开发者展示平台' : 'Professional Developer Portfolio');
    
    // 更新所有带有data-i18n属性的元素
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[currentLanguage][key]) {
            // 检查是否是输入框的placeholder
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = translations[currentLanguage][key];
            } else {
                element.textContent = translations[currentLanguage][key];
            }
        }
    });
    
    // 更新表单验证消息
    if (window.formValidationMessages) {
        window.formValidationMessages = {
            required: translations[currentLanguage]['form_validation_required'],
            email: translations[currentLanguage]['form_validation_email'],
            messageMin: translations[currentLanguage]['form_validation_message_min']
        };
    }
}

// 切换语言
function switchLanguage(lang) {
    if (translations[lang]) {
        currentLanguage = lang;
        localStorage.setItem('preferredLanguage', lang);
        updatePageLanguage();
        updateLanguageSelector();
        
        // 触发语言切换事件
        window.dispatchEvent(new CustomEvent('languageChanged', { detail: { language: lang } }));
    }
}

// 更新语言选择器
function updateLanguageSelector() {
    const selector = document.querySelector('.language-selector');
    if (selector) {
        const buttons = selector.querySelectorAll('.lang-btn');
        buttons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-lang') === currentLanguage) {
                btn.classList.add('active');
            }
        });
    }
}

// 创建语言选择器
function createLanguageSelector() {
    const selector = document.createElement('div');
    selector.className = 'language-selector';
    selector.innerHTML = `
        <button class="lang-btn ${currentLanguage === 'zh-CN' ? 'active' : ''}" data-lang="zh-CN" title="中文">
            中文
        </button>
        <button class="lang-btn ${currentLanguage === 'en-US' ? 'active' : ''}" data-lang="en-US" title="English">
            EN
        </button>
    `;
    
    // 添加事件监听
    selector.addEventListener('click', (e) => {
        if (e.target.classList.contains('lang-btn')) {
            const lang = e.target.getAttribute('data-lang');
            switchLanguage(lang);
        }
    });
    
    return selector;
}

// 导出函数供其他文件使用
window.i18n = {
    translations,
    currentLanguage,
    initLanguage,
    switchLanguage,
    updatePageLanguage,
    createLanguageSelector,
    getCurrentLanguage: () => currentLanguage,
    t: (key) => translations[currentLanguage][key] || key
};
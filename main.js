// DOM 操作和交互效果

document.addEventListener('DOMContentLoaded', () => {
    // 初始化多语言
    initLanguage();
    // 创建页面两侧滚动装饰效果
    const createScrollDecorations = () => {
        const leftDecoration = document.querySelector('.left-decoration');
        const rightDecoration = document.querySelector('.right-decoration');
        
        if (!leftDecoration || !rightDecoration) return;
        
        // 左侧装饰元素
        for (let i = 0; i < 8; i++) {
            const element = document.createElement('div');
            element.className = 'decoration-element';
            element.style.width = `${Math.random() * 100 + 50}px`;
            element.style.height = element.style.width;
            element.style.background = `rgba(${Math.floor(Math.random() * 50 + 79)}, ${Math.floor(Math.random() * 50 + 172)}, ${Math.floor(Math.random() * 50 + 254)}, ${Math.random() * 0.05 + 0.05})`;
            element.style.top = `${Math.random() * 100}%`;
            element.style.left = `${Math.random() * 100}%`;
            element.dataset.speed = (Math.random() * 0.4 + 0.1).toString(); // 0.1-0.5的速度系数
            leftDecoration.appendChild(element);
        }
        
        // 右侧装饰元素
        for (let i = 0; i < 8; i++) {
            const element = document.createElement('div');
            element.className = 'decoration-element';
            element.style.width = `${Math.random() * 100 + 50}px`;
            element.style.height = element.style.width;
            element.style.background = `rgba(${Math.floor(Math.random() * 50 + 255 - 79)}, ${Math.floor(Math.random() * 50 + 172)}, ${Math.floor(Math.random() * 50 + 79)}, ${Math.random() * 0.05 + 0.05})`;
            element.style.top = `${Math.random() * 100}%`;
            element.style.right = `${Math.random() * 100}%`;
            element.dataset.speed = (Math.random() * 0.4 + 0.1).toString(); // 0.1-0.5的速度系数
            rightDecoration.appendChild(element);
        }
        
        // 添加小点点装饰
        for (let i = 0; i < 15; i++) {
            const dot1 = document.createElement('div');
            dot1.className = 'decoration-dot';
            dot1.style.width = `${Math.random() * 4 + 2}px`;
            dot1.style.height = dot1.style.width;
            dot1.style.top = `${Math.random() * 100}%`;
            dot1.style.left = `${Math.random() * 30 + 35}px`;
            dot1.dataset.speed = (Math.random() * 0.6 + 0.2).toString();
            leftDecoration.appendChild(dot1);
            
            const dot2 = document.createElement('div');
            dot2.className = 'decoration-dot';
            dot2.style.width = `${Math.random() * 4 + 2}px`;
            dot2.style.height = dot2.style.width;
            dot2.style.top = `${Math.random() * 100}%`;
            dot2.style.right = `${Math.random() * 30 + 35}px`;
            dot2.dataset.speed = (Math.random() * 0.6 + 0.2).toString();
            rightDecoration.appendChild(dot2);
        }
    };
    
    // 初始化装饰元素
    createScrollDecorations();
    
    // 滚动时更新装饰元素位置
    const updateScrollDecorations = () => {
        const scrollY = window.scrollY;
        const decorationElements = document.querySelectorAll('.decoration-element, .decoration-dot');
        
        decorationElements.forEach(element => {
            const speed = parseFloat(element.dataset.speed);
            const initialTop = parseFloat(element.style.top);
            const newPosition = (initialTop + scrollY * speed) % 200; // 200%的高度范围
            element.style.transform = `translateY(${newPosition - initialTop}px)`;
        });
    };
    
    // 初始调用滚动更新
    updateScrollDecorations();
    
    // 滚动时更新装饰元素
    window.addEventListener('scroll', updateScrollDecorations);
    
    // 滚动时更新悬浮窗位置
    const updateFloatingWindows = () => {
        const floatingWindows = document.querySelectorAll('.floating-window');
        const scrollY = window.scrollY;
        const windowHeight = window.innerHeight;
        
        floatingWindows.forEach(window => {
            // 计算新的Y位置，使悬浮窗保持在视口中间，但随页面滚动有轻微移动
            const newY = (windowHeight / 2) + (scrollY * 0.1);
            window.style.transform = `translateY(${newY - window.offsetHeight / 2}px)`;
        });
    };
    
    // 初始调用悬浮窗位置更新
    updateFloatingWindows();
    
    // 滚动时更新悬浮窗位置
    window.addEventListener('scroll', updateFloatingWindows);
    
    // 窗口大小改变时重新计算悬浮窗位置
    window.addEventListener('resize', updateFloatingWindows);
    // 视差滚动效果
    const parallaxEffect = () => {
        const scrollY = window.scrollY;
        const header = document.querySelector('header');
        const svgDecorations = document.querySelectorAll('.svg-decoration');
        const circles = document.querySelectorAll('.circle');
        
        // Header视差效果
        if (header) {
            header.style.backgroundPositionY = `${scrollY * 0.5}px`;
        }
        
        // SVG装饰元素视差
        svgDecorations.forEach((svg, index) => {
            svg.style.transform = `scale(2) translateY(${scrollY * 0.05 * (index + 1)}px)`;
        });
        
        // 圆形装饰元素视差
        circles.forEach((circle, index) => {
            circle.style.transform = `translateY(${scrollY * 0.02 * (index + 1)}px)`;
        });
    };
    
    // 初始调用视差效果
    parallaxEffect();
    
    // 滚动时调用视差效果
    window.addEventListener('scroll', parallaxEffect);
    // 导航栏滚动效果
    const navLinks = document.querySelectorAll('nav ul li a');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            targetSection.scrollIntoView({ behavior: 'smooth' });
        });
    });
    
    // 项目图片加载动画效果
    const projectImages = document.querySelectorAll('.project-image img');
    projectImages.forEach(img => {
        // 初始设置
        img.style.opacity = '0.5';
        img.style.transform = 'scale(0.95)';
        img.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        
        // 图片加载完成后添加动画
        img.onload = function() {
            setTimeout(() => {
                img.style.opacity = '1';
                img.style.transform = 'scale(1)';
            }, 100);
        };
        
        // 如果图片已经加载完成（从缓存）
        if (img.complete) {
            setTimeout(() => {
                img.style.opacity = '1';
                img.style.transform = 'scale(1)';
            }, 100);
        }
        
        // 添加图片点击效果
        img.addEventListener('click', function() {
            img.style.transform = 'scale(1.1)';
            setTimeout(() => {
                img.style.transform = 'scale(1)';
            }, 300);
        });
    });

    // 头像上传功能
    const avatarInput = document.getElementById('avatar-input');
    const avatarPreview = document.getElementById('avatar-preview');

    avatarInput.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                // 添加淡入效果
                avatarPreview.style.opacity = '0';
                setTimeout(() => {
                    avatarPreview.src = e.target.result;
                    avatarPreview.style.transition = 'opacity 0.5s ease';
                    avatarPreview.style.opacity = '1';
                }, 300);
            };
            reader.readAsDataURL(file);
        }
    });

    // 表单提交处理
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // 获取表单数据
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            
            // 表单验证
            if (!name || !email || !message) {
                showFormStatus(window.i18n.t('form_error_required'), 'error');
                return;
            }
            
            // 邮箱格式验证
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showFormStatus(window.i18n.t('form_error_email'), 'error');
                return;
            }
            
            // 显示提交中状态
            showFormStatus(window.i18n.t('form_loading'), 'loading');
            
            try {
                // 模拟API调用（实际项目中这里应该是真实的API端点）
                await simulateFormSubmission({ name, email, message });
                
                // 显示成功状态
                showFormStatus(window.i18n.t('form_success'), 'success');
                
                // 重置表单
                contactForm.reset();
                
                // 3秒后清除状态信息
                setTimeout(() => {
                    hideFormStatus();
                }, 3000);
                
            } catch (error) {
                showFormStatus(window.i18n.t('form_error'), 'error');
            }
        });
    }
    
    // 显示表单状态
    function showFormStatus(message, type) {
        if (!formStatus) return;
        
        formStatus.textContent = message;
        formStatus.className = `form-status form-status-${type}`;
        formStatus.style.display = 'block';
        
        // 添加淡入动画
        setTimeout(() => {
            formStatus.style.opacity = '1';
        }, 10);
    }
    
    // 隐藏表单状态
    function hideFormStatus() {
        if (!formStatus) return;
        
        formStatus.style.opacity = '0';
        setTimeout(() => {
            formStatus.style.display = 'none';
        }, 300);
    }
    
    // 模拟表单提交
    function simulateFormSubmission(data) {
        return new Promise((resolve, reject) => {
            // 模拟网络延迟
            setTimeout(() => {
                // 90% 成功率
                if (Math.random() > 0.1) {
                    console.log('表单数据:', data);
                    resolve({ success: true, data });
                } else {
                    reject(new Error('网络错误'));
                }
            }, 1500);
        });
    }
    
    // 社交媒体链接点击事件
    const socialLinks = document.querySelectorAll('.social-link-item a');
    socialLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            // 如果是邮箱链接，阻止默认行为并打开邮件客户端
            if (href.startsWith('mailto:')) {
                e.preventDefault();
                window.location.href = href;
            }
            
            // 添加点击反馈效果
            link.style.transform = 'scale(0.95)';
            setTimeout(() => {
                link.style.transform = 'scale(1)';
            }, 150);
        });
    });
    
    // 表单字段实时验证
    const formInputs = document.querySelectorAll('#contact-form input, #contact-form textarea');
    formInputs.forEach(input => {
        input.addEventListener('blur', () => {
            validateField(input);
        });
        
        input.addEventListener('input', () => {
            // 清除错误状态
            input.classList.remove('error');
            const errorMessage = input.parentElement.querySelector('.error-message');
            if (errorMessage) {
                errorMessage.remove();
            }
        });
    });
    
    // 验证单个字段
    function validateField(field) {
        const value = field.value.trim();
        const fieldName = field.getAttribute('name');
        
        // 清除之前的错误信息
        const existingError = field.parentElement.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
        
        if (!value) {
            showFieldError(field, '此字段为必填项');
            return false;
        }
        
        if (fieldName === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                showFieldError(field, '请输入有效的邮箱地址');
                return false;
            }
        }
        
        if (fieldName === 'message' && value.length < 10) {
            showFieldError(field, '留言内容至少需要10个字符');
            return false;
        }
        
        return true;
    }
    
    // 显示字段错误信息
    function showFieldError(field, message) {
        field.classList.add('error');
        
        const errorElement = document.createElement('div');
        errorElement.className = 'error-message';
        errorElement.textContent = message;
        errorElement.style.color = '#ff4757';
        errorElement.style.fontSize = '0.8rem';
        errorElement.style.marginTop = '0.3rem';
        
        field.parentElement.appendChild(errorElement);
    }

    // 滚动时的淡入动画
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const fadeInOnScroll = () => {
        fadeElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementBottom = element.getBoundingClientRect().bottom;
            
            // 元素进入视口时显示
            if (elementTop < window.innerHeight - 100 && elementBottom > 0) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // 初始设置
    fadeElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    });
    
    // 首次调用
    fadeInOnScroll();
    
    // 滚动时调用
    window.addEventListener('scroll', fadeInOnScroll);

    // 页面加载动画
    const body = document.body;
    body.style.opacity = '0';
    body.style.transition = 'opacity 1s ease';
    
    setTimeout(() => {
        body.style.opacity = '1';
    }, 300);

    // 技能标签悬停效果增强
    const skillTags = document.querySelectorAll('.skill-tag');
    skillTags.forEach(tag => {
        tag.addEventListener('mouseenter', () => {
            tag.style.transform = 'translateY(-3px) scale(1.05)';
        });
        tag.addEventListener('mouseleave', () => {
            tag.style.transform = 'translateY(0) scale(1)';
        });
    });

    // 按钮动画效果
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mousedown', () => {
            button.style.transform = 'translateY(2px) scale(0.98)';
        });
        button.addEventListener('mouseup', () => {
            button.style.transform = 'translateY(-2px) scale(1)';
        });
    });

    // 平滑滚动
    window.scrollTo({ behavior: 'smooth' });
    
    // 增强的项目卡片悬停效果
    const projects = document.querySelectorAll('.project');
    projects.forEach(project => {
        project.addEventListener('mouseenter', () => {
            // 添加随机的微小旋转效果
            const randomRotate = (Math.random() - 0.5) * 2; // -1到1度
            project.style.transform = `translateY(-8px) rotate(${randomRotate}deg)`;
            project.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.1)';
        });
        
        project.addEventListener('mouseleave', () => {
            project.style.transform = 'translateY(0) rotate(0)';
            project.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.05)';
        });
    });
    
    // 添加滚动进度指示器
    const progressIndicator = document.createElement('div');
    progressIndicator.className = 'scroll-progress';
    document.body.appendChild(progressIndicator);
    
    const updateScrollProgress = () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressIndicator.style.width = scrolled + '%';
    };
    
    window.addEventListener('scroll', updateScrollProgress);
    
    // 为页面添加动态背景效果
    const createBackgroundDecorations = () => {
        const mainContent = document.querySelector('main');
        
        for (let i = 0; i < 5; i++) {
            const decoration = document.createElement('div');
            decoration.className = 'background-decoration';
            decoration.style.position = 'absolute';
            decoration.style.width = `${Math.random() * 200 + 50}px`;
            decoration.style.height = `${Math.random() * 200 + 50}px`;
            decoration.style.borderRadius = '50%';
            decoration.style.background = `rgba(${Math.floor(Math.random() * 50 + 79)}, ${Math.floor(Math.random() * 50 + 172)}, ${Math.floor(Math.random() * 50 + 254)}, 0.03)`;
            decoration.style.top = `${Math.random() * 100}%`;
            decoration.style.left = `${Math.random() * 100}%`;
            decoration.style.transform = `translate(-50%, -50%)`;
            decoration.style.zIndex = '-1';
            decoration.style.animation = `float ${Math.random() * 10 + 10}s ease-in-out infinite`;
            decoration.style.animationDelay = `${Math.random() * 5}s`;
            
            if (mainContent) {
                mainContent.appendChild(decoration);
            }
        }
    };
    
    createBackgroundDecorations();
    
    // 增强的按钮交互效果
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mousemove', (e) => {
            const rect = button.getBoundingClientRect();
            const x = e.clientX - rect.left; // 相对于按钮的X位置
            const y = e.clientY - rect.top; // 相对于按钮的Y位置
            
            button.style.setProperty('--x', `${x}px`);
            button.style.setProperty('--y', `${y}px`);
        });
    });
});
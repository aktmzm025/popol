// ===== 변수 선언 =====
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');
const navbar = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const backToTopBtn = document.querySelector('.back-to-top');
const navLinks = document.querySelectorAll('.nav-link');

// ===== 커스텀 커서 =====
window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;
    
    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;
    cursorDot.style.opacity = '1';
    
    cursorOutline.style.left = `${posX}px`;
    cursorOutline.style.top = `${posY}px`;
    cursorOutline.style.opacity = '1';
});

// 링크나 버튼에 호버 시 커서 확대
document.querySelectorAll('a, button, .project-card').forEach(element => {
    element.addEventListener('mouseenter', () => {
        cursorOutline.style.transform = 'translate(-50%, -50%) scale(1.5)';
        cursorDot.style.transform = 'translate(-50%, -50%) scale(1.5)';
    });
    
    element.addEventListener('mouseleave', () => {
        cursorOutline.style.transform = 'translate(-50%, -50%) scale(1)';
        cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
    });
});

// ===== 네비게이션 스크롤 효과 =====
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Back to Top 버튼 표시
    if (window.scrollY > 500) {
        backToTopBtn.classList.add('visible');
    } else {
        backToTopBtn.classList.remove('visible');
    }
});

// ===== 햄버거 메뉴 =====
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// 네비게이션 링크 클릭 시 메뉴 닫기
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ===== 스무스 스크롤 =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== Back to Top 버튼 =====
backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===== 스크롤 애니메이션 =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // 스킬 바 애니메이션
            if (entry.target.classList.contains('skill-item')) {
                const progressBar = entry.target.querySelector('.skill-progress');
                const progress = progressBar.getAttribute('data-progress');
                setTimeout(() => {
                    progressBar.style.width = progress + '%';
                }, 200);
            }
        }
    });
}, observerOptions);

// 애니메이션할 요소들 관찰
document.querySelectorAll('.project-card, .skill-category, .improvement-card, .contact-card, .about-text, .stat-item').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// 스킬 아이템 관찰
document.querySelectorAll('.skill-item').forEach(el => {
    observer.observe(el);
});

// ===== 프로젝트 카드 클릭 이벤트 =====
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', (e) => {
        // 링크 클릭이 아닌 경우에만 작동
        if (e.target.tagName !== 'A') {
            const projectLink = card.querySelector('.project-link');
            if (projectLink) {
                window.location.href = projectLink.getAttribute('href');
            }
        }
    });
});

// ===== Contact Form 처리 =====
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // 폼 데이터 가져오기
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');
        
        // 실제 구현에서는 여기서 서버로 데이터를 전송
        console.log('Form submitted:', { name, email, subject, message });
        
        // 성공 메시지 표시
        alert('메시지가 성공적으로 전송되었습니다! 빠른 시일 내에 답변 드리겠습니다.');
        
        // 폼 초기화
        contactForm.reset();
    });
}

// ===== 타이핑 효과 (Hero 섹션) =====
const typingText = document.querySelector('.hero-title');
if (typingText) {
    const text = typingText.innerHTML;
    typingText.innerHTML = '';
    typingText.style.opacity = '1';
    
    let index = 0;
    const typeWriter = () => {
        if (index < text.length) {
            typingText.innerHTML += text.charAt(index);
            index++;
            setTimeout(typeWriter, 50);
        }
    };
    
    // 페이지 로드 후 타이핑 효과 시작
    setTimeout(typeWriter, 500);
}

// ===== 숫자 카운트 애니메이션 =====
const animateValue = (element, start, end, duration) => {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = value + (element.dataset.suffix || '');
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
};

// Stat 숫자에 애니메이션 적용
const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            const statNumber = entry.target.querySelector('.stat-number');
            const finalValue = parseInt(statNumber.textContent);
            statNumber.dataset.suffix = statNumber.textContent.replace(/[0-9]/g, '');
            animateValue(statNumber, 0, finalValue, 2000);
            entry.target.classList.add('animated');
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-item').forEach(stat => {
    statObserver.observe(stat);
});

// ===== 액티브 네비게이션 하이라이트 =====
const sections = document.querySelectorAll('section[id]');

const highlightNav = () => {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLink?.classList.add('active');
        } else {
            navLink?.classList.remove('active');
        }
    });
};

window.addEventListener('scroll', highlightNav);

// ===== 페이지 로드 시 애니메이션 =====
window.addEventListener('load', () => {
    // 히어로 섹션 애니메이션
    document.querySelector('.hero-content')?.classList.add('visible');
    
    // 프리로더 제거 (있는 경우)
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }, 1000);
    }
});

// ===== 키보드 접근성 개선 =====
document.addEventListener('keydown', (e) => {
    // ESC 키로 모바일 메뉴 닫기
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// ===== 성능 최적화: 스크롤 이벤트 쓰로틀링 =====
let scrollTimeout;
window.addEventListener('scroll', () => {
    if (scrollTimeout) {
        window.cancelAnimationFrame(scrollTimeout);
    }
    scrollTimeout = window.requestAnimationFrame(() => {
        highlightNav();
    });
});

// ===== 콘솔 메시지 =====
console.log('%c개발자 포트폴리오', 'color: #00f5ff; font-size: 24px; font-weight: bold;');
console.log('%c포트폴리오를 방문해 주셔서 감사합니다!', 'color: #ff00ff; font-size: 14px;');
console.log('%c관심이 있으시다면 연락 주세요: developer@example.com', 'color: #7000ff; font-size: 12px;');
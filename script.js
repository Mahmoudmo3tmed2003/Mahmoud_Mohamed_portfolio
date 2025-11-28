document.addEventListener('DOMContentLoaded', () => {
    // 1. تحديث السنة الحالية في التذييل
    const currentYearSpan = document.getElementById('current-year');
    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }

    // 2. تفعيل الكتابة الآلية (Typewriter Effect)
    const typewriterApp = document.getElementById('typewriter-app');
    if (typewriterApp) {
        new Typewriter(typewriterApp, {
            loop: true,
            delay: 75,
            cursor: '|', // جعل شكل المؤشر فيروزي
        })
        
        .typeString('محلل بيانات احترافي متخصص في إيجاد الرؤى')
        .pauseFor(1500)
        .deleteAll()
        .typeString('خبير باستخدام Excel و Power BI و SQL و Python')
        .pauseFor(1500)
        .deleteAll()
        .typeString('أعمل على تحويل البيانات الضخمة إلى قرارات استراتيجية فعالة')
        .pauseFor(3000)
        .start();
    }

    // 3. تفعيل التمرير السلس (Smooth Scroll)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });

                // تحديث حالة الـ Active في شريط التنقل
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                this.classList.add('active');
            }
        });
    });
    
    // إعداد الرابط الافتراضي (الرئيسية) ليكون Active عند التحميل
    const initialLink = document.querySelector('a[href="#home"]');
    if (initialLink) {
        initialLink.classList.add('active');
    }
    
    // 4. **الإضافة الجديدة: تفعيل قائمة الموبايل (Menu Toggle) للفتح والإغلاق**
    const menuToggle = document.getElementById('menu-toggle');
    const mainNav = document.getElementById('main-nav');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('hidden');
        });

        // إغلاق القائمة عند اختيار أي رابط
        document.querySelectorAll('#main-nav a').forEach(link => {
            link.addEventListener('click', () => {
                // إغلاق القائمة (إضافة كلاس hidden) بعد الضغط على الرابط
                mainNav.classList.add('hidden'); 
            });
        });
    }
});
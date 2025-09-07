// Check if There Is Storage Color Option
let mainColors = localStorage.getItem("color_option");
if (mainColors !== null) {
    document.documentElement.style.setProperty('--main-color', mainColors);
    // Remove Active Class From All Colors List Item
    document.querySelectorAll(".colors-list li").forEach(element => {
        element.classList.remove("active");
        // Add Active Class On Element With Data-Color === Local Storage Item
        if (element.dataset.color === mainColors) {
            element.classList.add("active");
        }
    });
}
// Random Background Option
let backgroundOption = true;
// Variable To Control The Background Interval
let backgroundInterval;
// Check If There's Local Storage Background Item
let backgroundLocalItem = localStorage.getItem("background-option");
// Check If Random Background Local Storage Is Not Empty
if (backgroundLocalItem !== null) {
    backgroundOption = (backgroundLocalItem === 'true'); // Convert string to boolean
    // Remove Active Class From All Span
    document.querySelectorAll(".random-backgrounds span").forEach(element => {
        element.classList.remove("active");
    });
    if (backgroundLocalItem === 'true') {
        document.querySelector(".random-backgrounds .yes").classList.add("active");
    }
    if (backgroundLocalItem === 'false') {
        document.querySelector(".random-backgrounds .no").classList.add("active");
    }
}
// Toggle Spin Class On Icon
let settingBox = document.querySelector(".setting-box");
const toggleSetting = document.querySelector(".toggle-setting");

toggleSetting.onclick = function () {
    this.querySelector(".fa-gear").classList.toggle("fa-spin");
    settingBox.classList.toggle("open");
};

// Support keyboard navigation for settings toggle
toggleSetting.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.onclick();
    }
});
// Switch Colors
const colorsLi = document.querySelectorAll(".colors-list li");
colorsLi.forEach(li => {
    li.addEventListener("click", (e) => {
        document.documentElement.style.setProperty('--main-color', e.target.dataset.color);
        localStorage.setItem("color_option", e.target.dataset.color);
        e.target.parentElement.querySelectorAll(".active").forEach(element => {
            element.classList.remove("active");
        });
        e.target.classList.add("active");
    });
});
// Switch Random Background Option
const randomBackEl = document.querySelectorAll(".random-backgrounds span");
randomBackEl.forEach(span => {
    span.addEventListener("click", (e) => {
        e.target.parentElement.querySelectorAll(".active").forEach(element => {
            element.classList.remove("active");
        });
        e.target.classList.add("active");
        if (e.target.dataset.background === 'yes') {
            backgroundOption = true;
            randomizeImgs();
            localStorage.setItem("background-option", 'true'); // Store as string
        } else {
            backgroundOption = false;
            clearInterval(backgroundInterval);
            localStorage.setItem("background-option", 'false'); // Store as string
        }
    });
});
// Select Landing Page Element
let landingPage = document.querySelector(".landing-page");
// Get Array Of Imgs
let imgsArray = ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg"];
// Function To Randomize Imgs
function randomizeImgs() {
    if (backgroundOption) {
        let currentIndex = 0;
        backgroundInterval = setInterval(() => {
            // تحديث المؤشر للصورة التالية
            currentIndex = (currentIndex + 1) % imgsArray.length;
            // إضافة تأثير انتقالي للخلفية
            landingPage.style.opacity = '0.8';
            setTimeout(() => {
                landingPage.style.backgroundImage = 'url("img/' + imgsArray[currentIndex] + '")';
                landingPage.style.opacity = '1';
            }, 300);
        }, 5000);

        // تعيين الصورة الأولى فوراً
        landingPage.style.backgroundImage = 'url("img/' + imgsArray[0] + '")';
    } else {
        // تعيين خلفية افتراضية عند إلغاء تفعيل الخلفيات العشوائية
        landingPage.style.backgroundImage = 'url("img/' + imgsArray[0] + '")';
    }
}
// Start randomizing images if the option is enabled
randomizeImgs();


// Select Skills Selector
let ourSkills = document.querySelector(".skills");
let skillsFilled = false;
const allSkills = document.querySelectorAll(".skill-box .skill-progress span");

function handleSkillsVisibility() {
    // استخدام Intersection Observer API للأداء الأفضل
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !skillsFilled) {
                // تطبيق التأثير التدريجي على كل مهارة
                allSkills.forEach((skill, index) => {
                    setTimeout(() => {
            skill.style.width = skill.dataset.progress;
                    }, index * 200); // تأخير تدريجي لكل مهارة
        });
        skillsFilled = true;
            } else if (!entry.isIntersecting && skillsFilled) {
                // إعادة تعيين المهارات عند الخروج من منطقة العرض
        allSkills.forEach(skill => {
            skill.style.width = '0';
        });
        skillsFilled = false;
    }
        });
    }, {
        threshold: 0.3 // يتم تفعيل المراقب عندما يكون 30% من القسم مرئياً
    });

    // بدء مراقبة قسم المهارات
    observer.observe(ourSkills);
}

window.addEventListener('scroll', handleSkillsVisibility);
window.addEventListener('load', handleSkillsVisibility);
// Create Popup With Images
let ouerGallery = document.querySelectorAll(".gallery img");
ouerGallery.forEach(img => {
    img.addEventListener('click', (e) => {
        // Creat Overlay Element
        let overlay = document.createElement("div");
        // Add Class To Overlay
        overlay.className = 'popup-overlay';

        // Append Overlay To Body
        document.body.appendChild(overlay);
        // Creat Image Element
        let image = document.createElement("img");
        // Creat The Popup Box
        let popupBox = document.createElement("div");
        // Add Class To Popup Box
        popupBox.className = 'popup-box';
        if (img.alt !== null) {
            // Creat Heading
            let imgHeading = document.createElement("h3");
            // Creat Text For Heading
            let imgText = document.createTextNode(img.alt);
            // Append The Text To The Heading
            imgHeading.appendChild(imgText);
            // Append The Heading To The Popup Box
            popupBox.appendChild(imgHeading);
        }

        // Creat The Image 
        let popupImage = document.createElement("img");
        // Set Image Source 
        popupImage.src = img.src;
        // Add Image To Popup Box
        popupBox.appendChild(popupImage);
        // Append Popup Box To Body
        document.body.appendChild(popupBox);
        // Creat The Close Button Text
        let closeButton = document.createElement("span");
        // Creat The Close Button Text
        let closeButtonText = document.createTextNode("X");
        // Append Text To The Close Button
        closeButton.appendChild(closeButtonText);
        // Add Class To The Close Button
        closeButton.className = 'close-button';
        // Add Close Buttom To The Popup Box
        popupBox.appendChild(closeButton);
    });
});
// Close Popup
document.addEventListener("click", function (e) {
    if (e.target.className === 'close-button' || e.target.className === 'popup-overlay') {
        // Remove The Current Popup
        document.querySelector('.popup-box')?.remove();
        // Remove OverLay
        document.querySelector(".popup-overlay")?.remove();
    }
});

// Close Popup with Escape key
document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
        document.querySelector('.popup-box')?.remove();
        document.querySelector(".popup-overlay")?.remove();
    }
});

// Select All Bullets
const allBullets = document.querySelectorAll(".bullets");

allBullets.forEach(bullet => {
    bullet.addEventListener("click", () => {
        scrollToSection(bullet.dataset.section);
    });
    
    // Support keyboard navigation
    bullet.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            scrollToSection(bullet.dataset.section);
        }
    });
});

// Helper function to scroll to section
function scrollToSection(sectionSelector) {
    if (sectionSelector) {
        const targetSection = document.querySelector(sectionSelector);
        if (targetSection) {
            const headerHeight = document.querySelector('.header-area').offsetHeight;
            const targetPosition = targetSection.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth',
                block: 'start',
                inline: 'nearest'
            });
        }
    }
}

// Select All Links
const allLinks = document.querySelectorAll(".links a");

allLinks.forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        scrollToSection(link.dataset.section);
        });
    });

// Function to update active bullet based on current section
function updateActiveBullet() {
    const sections = document.querySelectorAll('.about-us, .skills, .gallery, .timeline, .features, .testimonials, .contact');
    const bullets = document.querySelectorAll('.nav-bullets .bullets');
    const links = document.querySelectorAll('.links a');
    
    let currentSection = '';
    const scrollPosition = window.scrollY + window.innerHeight / 3;
    
    sections.forEach((section, index) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            currentSection = section.className;
            // إضافة تأثير ظهور تدريجي للقسم الحالي
            if (section.style.opacity !== '1') {
                section.style.opacity = '1';
                section.style.transform = 'translateY(0)';
            }
        }
    });
    // Remove active class from all bullets
    bullets.forEach(bullet => {
        bullet.classList.remove('active');
    });
    // Remove active class from all links
    links.forEach(link => {
        link.classList.remove('active');
    });
    // Add active class to current bullet
    bullets.forEach(bullet => {
        if (bullet.dataset.section && bullet.dataset.section.includes(currentSection)) {
            bullet.classList.add('active');
        }
    });
    // Add active class to current link
    links.forEach(link => {
        if (link.dataset.section && link.dataset.section.includes(currentSection)) {
            link.classList.add('active');
        }
    });
    // التحقق من القسم المرئي حاليًا وإظهاره بتأثير تدريجي
    const isElementInViewport = (el) => {
        const rect = el.getBoundingClientRect();
        return (
            rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.bottom >= 0
        );
    };
    sections.forEach(section => {
        if (isElementInViewport(section) && section.style.opacity === '0') {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }
    });
}

// Debounce function to improve performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// تهيئة الأقسام للتأثيرات الانتقالية
function initSections() {
    const sections = document.querySelectorAll('.about-us, .skills, .gallery, .timeline, .features, .testimonials');
    sections.forEach(section => {
        // إضافة تأثير البداية (خارج الشاشة)
        section.style.opacity = '0';
        section.style.transform = 'translateY(50px)';
        section.style.transition = 'opacity 0.8s ease-in-out, transform 0.8s ease-in-out';
    });
}

// Add scroll event listener to update active bullet with debouncing
window.addEventListener('scroll', debounce(updateActiveBullet, 100));
window.addEventListener('load', () => {
    updateActiveBullet();
    initSections();
    // تأخير قصير لتطبيق التأثيرات بعد تحميل الصفحة
    setTimeout(updateActiveBullet, 300);
});

let bulletsSpan = document.querySelectorAll(".bullets-option span");
let bulletsContainer =document.querySelector(".nav-bullets");
let bulletLocalItem =localStorage.getItem("bullets-option");
if(bulletLocalItem !== null){
    bulletsSpan.forEach(span =>{
        span.classList.remove("active")
    });
    if(bulletLocalItem=== 'block'){
        bulletsContainer.style.display='block';
        document.querySelector(".bullets-option .yes").classList.add("active");
    }else{
        bulletsContainer.style.display='none';
        document.querySelector(".bullets-option .no").classList.add("active");
    }
}
bulletsSpan.forEach(span =>{
    span.addEventListener("click", (e) =>{
        // إزالة الفئة النشطة من جميع العناصر
        bulletsSpan.forEach(s => s.classList.remove("active"));
        // إضافة الفئة النشطة للعنصر المحدد
        span.classList.add("active");

        if(span.dataset.display === 'show'){
            bulletsContainer.style.display='block';
            localStorage.setItem("bullets-option", 'block');
        }else{
            bulletsContainer.style.display='none';
            localStorage.setItem("bullets-option", 'none');
        }
    })
})

// Reset Button
document.querySelector(".reset-options").onclick=function(){
    localStorage.removeItem("color_option");
    localStorage.removeItem("background-option");
    localStorage.removeItem("bullets-option");
    window.location.reload();
}

// Mobile menu toggle
const toggleMenuBtn = document.querySelector('.toggle-menu');
const linksUl = document.querySelector('.links');
if (toggleMenuBtn && linksUl) {
    toggleMenuBtn.addEventListener('click', function() {
        linksUl.classList.toggle('show');
    });
}
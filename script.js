document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('header');
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  const navLinks = document.querySelectorAll('.nav-link');
  const scrollTopBtn = document.getElementById('scrollTopBtn');

  // 1. เปิด-ปิดเมนูบนหน้าจอมือถือ
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', isOpen);
  });

  // ปิดเมนูอัตโนมัติเมื่อคลิกลิงก์บนมือถือ
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // 2. เปลี่ยนเงา Header และแสดงปุ่มกลับขึ้นด้านบนเมื่อเลื่อนหน้าจอ
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
      scrollTopBtn.classList.add('show');
    } else {
      header.classList.remove('scrolled');
      scrollTopBtn.classList.remove('show');
    }
  });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // 3. ระบบกรองหมวดหมู่ข่าวประชาสัมพันธ์
  const filterButtons = document.querySelectorAll('.filter-btn');
  const newsCards = document.querySelectorAll('.news-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // เปลี่ยนสถานะปุ่ม Active
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      newsCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || filterValue === category) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // 4. อนิเมชันแสดงเนื้อหาเมื่อเลื่อนหน้าจอ (Scroll Reveal)
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach(el => revealObserver.observe(el));

  // 5. จำลองการส่งฟอร์มติดต่อ (สำหรับโครงงานนักศึกษา)
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('senderName').value.trim();
      formFeedback.textContent = `ขอบคุณคุณ ${name} ระบบได้รับข้อความของคุณเรียบร้อยแล้ว (ตัวอย่างการส่งข้อมูล)`;
      contactForm.reset();
    });
  }
});
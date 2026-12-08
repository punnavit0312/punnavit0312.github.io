(function () {
  'use strict';
    const EN = {
      navExp: 'Experience', navSkills: 'Skills', navAuto: 'Automation', navContact: 'Contact',
      eyebrow: 'Software QA Engineer · Core Banking · Bangkok', name: 'Punnavit Keawseeda',
      intro: '5+ years in software testing and development. I verify core banking and General Ledger transactions with SQL and API testing, and coordinate daily work for an 11-person QA team.',
      ctaContact: 'Contact for interview', ctaResume: 'Download resume',
      stats: [{ n: '5+', label: 'years in testing and dev' }, { n: '6,400+', label: 'test cases managed' }, { n: '11', label: 'QA members coordinated' }, { n: '3', label: 'banks: SCB, UOB, KTB' }],
      expTitle: "Where I've tested", skillsTitle: 'Core competencies', autoTitle: 'Automation experience',
      jobs: [
        { period: 'Jul 2025 – Present', company: 'Siam Commercial Bank (SCB)', role: 'Software Tester', points: [
          'Assign and track daily testing tasks for 11 QA members in Jira and Excel to keep workload balanced.',
          'Manage and execute a suite of 6,400+ test cases, at 90% progress on current test plans with remaining defect re-tests.',
          'Query PostgreSQL to verify General Ledger transactions against source documents and trace root causes such as calculation logic or document mismatch.',
          'Test requests and responses in Postman for core banking flows, including account opening and repayments.',
          'Log, track and verify defects in Jira with developers and business teams for release readiness.',
          'Structure test repositories in Playwright and Cypress for upcoming automation work.']},
        { period: 'Jan 2024 – Jun 2025', company: 'United Overseas Bank (UOB)', role: 'Software Tester', points: [
          'Executed end-to-end test scenarios for financial trading applications from client functional requirements.',
          'Validated database records and cross-system transactions with PostgreSQL and IBM AS400.',
          'Reported defects and worked directly with Singapore-based development teams on resolution.',
          'Maintained test documentation, execution logs and knowledge-sharing pages in Confluence.']},
        { period: 'Dec 2022 – Dec 2023', company: 'Lansing Business System (KTB Outsource)', role: 'Software Tester', points: [
          'Designed and executed manual test cases for Krungthai Bank enterprise applications.',
          'Ran functional testing, reported bugs in Jira and supported UAT cycles.',
          'Shared testing status and defect updates across teams in Jira and Slack.']},
        { period: 'Aug 2021 – Dec 2022', company: 'Digital Organic', role: 'Software Engineer', points: [
          'Developed and tested client apps, including serial-port software for gold weighing equipment and e-commerce platforms.',
          'Handled basic unit testing and validated database logic with PostgreSQL and Postman.',
          'Gathered client requirements and designed UI/UX mockups in Figma and Adobe XD.']}
      ],
      skills: [
        { title: 'Testing & QA Management', tags: ['Test Strategy', 'Task Delegation', 'Functional Testing', 'Regression Testing', 'End-to-End Testing', 'UAT Support'] },
        { title: 'Banking & Domain', tags: ['Core Banking Systems', 'Financial Trading Apps', 'GL Reconciliation', 'Defect Root Cause Analysis'] },
        { title: 'Technical & Databases', tags: ['SQL', 'PostgreSQL', 'IBM AS400', 'API Validation (Postman)'] },
        { title: 'Automation & Tools', tags: ['Cypress', 'Playwright', 'Jira', 'Confluence', 'Trello', 'Excel'] }
      ],
      cypress: 'Created web automation scripts for core user journeys, UI validation, and reusable custom commands.',
      playwright: 'Setting up test repository structures and preparing test design patterns to support future project requirements.',
      certLabel: 'Certification', eduLabel: 'Education · Aug 2016 – Jun 2020',
      degree: 'B.Sc. Information Science (Enterprise Software)', uni: 'Suranaree University of Technology',
      contactTitle: "Let's talk about your QA team", contactSub: 'Chatuchak, Bangkok 10900 · Open to Software QA roles in banking and fintech'
    };
    const TH = {
      navExp: 'ประสบการณ์', navSkills: 'ทักษะ', navAuto: 'Automation', navContact: 'ติดต่อ',
      eyebrow: 'Software QA Engineer · Core Banking · กรุงเทพฯ', name: 'ปัณวิต แก้วสีดา',
      intro: 'ประสบการณ์กว่า 5 ปีด้านการทดสอบและพัฒนาซอฟต์แวร์ ตรวจสอบธุรกรรม Core Banking และ General Ledger ด้วย SQL และ API Testing พร้อมประสานงานและกระจายงานประจำวันให้ทีม QA 11 คน',
      ctaContact: 'ติดต่อนัดสัมภาษณ์', ctaResume: 'ดาวน์โหลดเรซูเม่',
      stats: [{ n: '5+', label: 'ปี ด้านการทดสอบและพัฒนา' }, { n: '6,400+', label: 'test cases ที่ดูแล' }, { n: '11', label: 'คน ในทีม QA ที่ประสานงาน' }, { n: '3', label: 'ธนาคาร: SCB, UOB, KTB' }],
      expTitle: 'ประสบการณ์การทำงาน', skillsTitle: 'ทักษะหลัก', autoTitle: 'ประสบการณ์ด้าน Automation',
      jobs: [
        { period: 'ก.ค. 2568 – ปัจจุบัน', company: 'ธนาคารไทยพาณิชย์ (SCB)', role: 'Software Tester', points: [
          'มอบหมายและติดตามงานทดสอบรายวันของทีม QA 11 คนผ่าน Jira และ Excel เพื่อกระจายงานให้สมดุล',
          'ดูแลและรันชุด test case กว่า 6,400 รายการ ความคืบหน้าแผนทดสอบปัจจุบัน 90% และกำลัง re-test defect ที่เหลือ',
          'ใช้ PostgreSQL query ฐานข้อมูลเพื่อตรวจสอบธุรกรรม General Ledger เทียบกับเอกสารต้นทาง และหาสาเหตุ เช่น logic การคำนวณผิดหรือเอกสารไม่ตรงกัน',
          'ทดสอบ request/response ด้วย Postman ใน flow ของ Core Banking เช่น การเปิดบัญชีและการชำระคืน',
          'บันทึก ติดตาม และ verify defect ใน Jira ร่วมกับทีมพัฒนาและทีมธุรกิจ เพื่อให้พร้อม release',
          'วางโครงสร้าง test repository ด้วย Playwright และ Cypress รองรับงาน automation ที่จะมาถึง']},
        { period: 'ม.ค. 2567 – มิ.ย. 2568', company: 'ธนาคารยูโอบี (UOB)', role: 'Software Tester', points: [
          'ทดสอบ end-to-end ของแอปพลิเคชัน financial trading ตาม functional requirement ของลูกค้า',
          'ตรวจสอบข้อมูลในฐานข้อมูลและธุรกรรมข้ามระบบด้วย PostgreSQL และ IBM AS400',
          'รายงาน defect และทำงานร่วมกับทีมพัฒนาที่สิงคโปร์โดยตรงเพื่อแก้ปัญหาให้ทันเวลา',
          'ดูแลเอกสารการทดสอบ execution log และเอกสารแบ่งปันความรู้บน Confluence']},
        { period: 'ธ.ค. 2565 – ธ.ค. 2566', company: 'Lansing Business System (Outsource ให้ KTB)', role: 'Software Tester', points: [
          'ออกแบบและรัน manual test case ให้แอปพลิเคชันองค์กรของธนาคารกรุงไทย',
          'ทำ functional testing รายงานบั๊กใน Jira และสนับสนุนรอบ UAT',
          'อัปเดตสถานะการทดสอบและ defect ให้ทีมต่าง ๆ ผ่าน Jira และ Slack']},
        { period: 'ส.ค. 2564 – ธ.ค. 2565', company: 'Digital Organic', role: 'Software Engineer', points: [
          'พัฒนาและทดสอบแอปพลิเคชันให้ลูกค้า เช่น ซอฟต์แวร์สื่อสารผ่าน serial port สำหรับเครื่องชั่งทอง และแพลตฟอร์ม e-commerce',
          'ทำ unit testing เบื้องต้น และตรวจสอบ logic ฐานข้อมูลด้วย PostgreSQL และ Postman',
          'เก็บ requirement จากลูกค้าโดยตรง และออกแบบ UI/UX mockup ด้วย Figma และ Adobe XD']}
      ],
      skills: [
        { title: 'การทดสอบและบริหารงาน QA', tags: ['Test Strategy', 'มอบหมายและกระจายงาน', 'Functional Testing', 'Regression Testing', 'End-to-End Testing', 'UAT Support'] },
        { title: 'ความรู้ด้านธนาคาร', tags: ['Core Banking Systems', 'Financial Trading Apps', 'GL Reconciliation', 'Defect Root Cause Analysis'] },
        { title: 'เทคนิคและฐานข้อมูล', tags: ['SQL', 'PostgreSQL', 'IBM AS400', 'API Validation (Postman)'] },
        { title: 'Automation และเครื่องมือ', tags: ['Cypress', 'Playwright', 'Jira', 'Confluence', 'Trello', 'Excel'] }
      ],
      cypress: 'เขียนสคริปต์ web automation สำหรับ user journey หลัก การตรวจสอบ UI และ custom command ที่นำกลับมาใช้ซ้ำได้',
      playwright: 'วางโครงสร้าง test repository และเตรียม test design pattern รองรับความต้องการของโปรเจกต์ในอนาคต',
      certLabel: 'ใบรับรอง', eduLabel: 'การศึกษา · ส.ค. 2559 – มิ.ย. 2563',
      degree: 'ปริญญาตรี สาขาเทคโนโลยีสารสนเทศ (หลักสูตรซอฟต์แวร์วิสาหกิจ)', uni: 'มหาวิทยาลัยเทคโนโลยีสุรนารี',
      contactTitle: 'พร้อมร่วมงานกับทีม QA ของคุณ', contactSub: 'จตุจักร กรุงเทพฯ 10900 · เปิดรับตำแหน่ง Software QA สายธนาคารและฟินเทค'
    };

    function esc(x) {
      return String(x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
    }

    function render(lang) {
      var t = lang === 'en' ? EN : TH;
      document.documentElement.lang = lang;
      document.querySelectorAll('[data-i18n]').forEach(function (el) {
        var k = el.getAttribute('data-i18n');
        if (typeof t[k] === 'string') el.textContent = t[k];
      });
      document.getElementById('stats').innerHTML = t.stats.map(function (s) {
        return '<div class="stat"><span class="stat-n">' + esc(s.n) + '</span><span class="stat-label">' + esc(s.label) + '</span></div>';
      }).join('');
      document.getElementById('jobs').innerHTML = t.jobs.map(function (j) {
        return '<article class="job"><div class="job-meta"><span class="job-period">' + esc(j.period) + '</span><h3>' + esc(j.company) +
          '</h3><span class="job-role">' + esc(j.role) + '</span></div><ul>' +
          j.points.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul></article>';
      }).join('');
      document.getElementById('skillsGrid').innerHTML = t.skills.map(function (s) {
        return '<div class="card card-line"><h3>' + esc(s.title) + '</h3><div class="tags">' +
          s.tags.map(function (g) { return '<span class="tag">' + esc(g) + '</span>'; }).join('') + '</div></div>';
      }).join('');
      document.querySelectorAll('.lang button').forEach(function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang ? 'true' : 'false');
      });
      try { localStorage.setItem('lang', lang); } catch (e) {}
    }

    var params = new URLSearchParams(location.search);
    var saved = null;
    try { saved = localStorage.getItem('lang'); } catch (e) {}
    var start = params.get('lang') || saved || 'th';
    if (start !== 'en') start = 'th';

    document.querySelectorAll('.lang button').forEach(function (b) {
      b.addEventListener('click', function () { render(b.getAttribute('data-lang')); });
    });
    document.getElementById('year').textContent = new Date().getFullYear();
    render(start);

})();

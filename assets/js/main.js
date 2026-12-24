/* ==========================================================================
   ISSAC-B × IDDASIA — Interactive Behaviors
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Drawer
  const menuToggle = document.querySelector('.menu-toggle');
  const siteNav = document.querySelector('.site-nav');

  if (menuToggle && siteNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = siteNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        siteNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Scroll Reveal Animations
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -10px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  // 3. FAQ Accordion + Search Filter
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const btn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!btn || !answer) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      // Close siblings cleanly
      faqItems.forEach((other) => {
        if (other !== item) {
          other.classList.remove('open');
          const oa = other.querySelector('.faq-answer');
          if (oa) oa.style.maxHeight = null;
          const ob = other.querySelector('.faq-question');
          if (ob) ob.setAttribute('aria-expanded', 'false');
        }
      });

      if (isOpen) {
        item.classList.remove('open');
        answer.style.maxHeight = null;
        btn.setAttribute('aria-expanded', 'false');
      } else {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  const faqSearch = document.getElementById('faq-search');
  if (faqSearch) {
    faqSearch.addEventListener('input', () => {
      const query = faqSearch.value.trim().toLowerCase();
      faqItems.forEach((item) => {
        const text = item.textContent.toLowerCase();
        item.style.display = text.includes(query) ? '' : 'none';
      });
    });
  }

  // 4. Interactive Membership Fee Calculator (Official Rules from iddasia.co.in)
  const calcContainer = document.getElementById('fee-calculator');
  if (calcContainer) {
    let category = 'company'; // 'company' | 'individual'
    let period = 'standard'; // 'standard' (Jan-Jun) | 'prorata' (Jul-Dec)

    const formatINR = (num) => '₹' + num.toLocaleString('en-IN') + '/-';

    const updateCalc = () => {
      const admissionFee = 5000;
      const annualFee = period === 'prorata' ? 5000 : 10000;
      const subtotal = admissionFee + annualFee;
      const gst = Math.round(subtotal * 0.18);
      const total = subtotal + gst;

      const labelEl = document.getElementById('calc-cat-label');
      const admissionEl = document.getElementById('calc-admission');
      const annualEl = document.getElementById('calc-annual');
      const gstEl = document.getElementById('calc-gst');
      const totalEl = document.getElementById('calc-total');
      const noteEl = document.getElementById('calc-note');

      if (labelEl) {
        labelEl.textContent =
          category === 'company'
            ? 'Ordinary Member (Company / Agency)'
            : 'Ordinary Member (Individual Investigator)';
      }
      if (admissionEl) admissionEl.textContent = formatINR(admissionFee);
      if (annualEl) annualEl.textContent = formatINR(annualFee);
      if (gstEl) gstEl.textContent = formatINR(gst);
      if (totalEl) totalEl.textContent = formatINR(total);
      if (noteEl) {
        noteEl.textContent =
          period === 'prorata'
            ? 'Mid-Year Pro-Rata Applied (on or after 1st July): 50% of Annual Membership Fee + full one-time Admission Fee + 18% GST. Valid through 31st December.'
            : 'Full Calendar Year Rate (1st January – 31st December): Renewable on or before 31st December each year. Fees are non-refundable & non-transferable.';
      }
    };

    calcContainer.querySelectorAll('[data-calc-category]').forEach((btn) => {
      btn.addEventListener('click', () => {
        calcContainer
          .querySelectorAll('[data-calc-category]')
          .forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        category = btn.getAttribute('data-calc-category');
        updateCalc();
      });
    });

    calcContainer.querySelectorAll('[data-calc-period]').forEach((btn) => {
      btn.addEventListener('click', () => {
        calcContainer
          .querySelectorAll('[data-calc-period]')
          .forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        period = btn.getAttribute('data-calc-period');
        updateCalc();
      });
    });

    updateCalc();
  }

  // 5. Interactive 2-Step Membership Application Form (mirrors iddasia.co.in official form)
  const applyForm = document.getElementById('issac-apply-form');
  if (applyForm) {
    const step1 = document.getElementById('step-1');
    const step2 = document.getElementById('step-2');
    const step3 = document.getElementById('step-3');
    const stepperItems = document.querySelectorAll('.stepper-item');
    const errorBox = document.getElementById('form-error');
    const nextBtn = document.getElementById('to-step-2');
    const backBtn = document.getElementById('back-to-step-1');
    const submitBtn = document.getElementById('submit-application');

    const setStep = (activeIndex) => {
      [step1, step2, step3].forEach((s, idx) => {
        if (s) s.classList.toggle('active', idx === activeIndex);
      });
      stepperItems.forEach((item, idx) => {
        item.classList.toggle('active', idx === activeIndex);
        item.classList.toggle('done', idx < activeIndex);
      });
      if (errorBox) errorBox.textContent = '';
      window.scrollTo({ top: applyForm.offsetTop - 120, behavior: 'smooth' });
    };

    const validateFields = (container) => {
      const required = container.querySelectorAll('[required]');
      for (const field of required) {
        if (field.type === 'checkbox' && !field.checked) {
          field.focus();
          return `Please confirm: ${field.getAttribute('data-label') || 'required declaration'}`;
        }
        if (!field.value || !field.value.trim()) {
          field.focus();
          return `Please fill in: ${field.getAttribute('data-label') || field.name}`;
        }
        if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim())) {
          field.focus();
          return 'Please enter a valid email address.';
        }
      }
      return '';
    };

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        const msg = validateFields(step1);
        if (msg) {
          errorBox.textContent = msg;
          return;
        }
        setStep(1);
      });
    }

    if (backBtn) {
      backBtn.addEventListener('click', () => setStep(0));
    }

    if (submitBtn) {
      applyForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const msg = validateFields(step2);
        if (msg) {
          errorBox.textContent = msg;
          return;
        }

        const data = new FormData(applyForm);
        const selectedServices = Array.from(
          applyForm.querySelectorAll('input[name="services"]:checked')
        ).map((el) => el.value);

        const category = data.get('membershipCategory') || 'Ordinary Member (Company)';
        const isMidYear = data.get('joiningWindow') === 'prorata';
        const admission = 5000;
        const annual = isMidYear ? 5000 : 10000;
        const gst = Math.round((admission + annual) * 0.18);
        const total = admission + annual + gst;

        const year = new Date().getFullYear();
        const randomCode = String(Math.floor(100000 + Math.random() * 900000));
        const refId = `ISSACB-${year}-${randomCode}`;

        const summaryText = [
          `ISSAC-B MEMBERSHIP APPLICATION DOSSIER`,
          `Reference ID: ${refId}`,
          `Generated: ${new Date().toLocaleString()}`,
          `----------------------------------------`,
          `Category: ${category}`,
          `Full Name: ${data.get('fullName')}`,
          `Date of Birth: ${data.get('dob')}`,
          `Email: ${data.get('email')}`,
          `Phone / WhatsApp: ${data.get('phone')}`,
          `Preferred Mailing: ${data.get('mailingPref')}`,
          `Employment Status: ${data.get('employmentStatus')}`,
          `Country / City: ${data.get('cityCountry')}`,
          `Business / Agency Name: ${data.get('companyName') || 'Independent Investigator'}`,
          `Residential Address: ${data.get('residentialAddress')}`,
          `Business Address: ${data.get('businessAddress') || 'N/A'}`,
          `----------------------------------------`,
          `Job Title: ${data.get('jobTitle')}`,
          `Legal Status: ${data.get('legalStatus')}`,
          `Incorporation Date: ${data.get('incDate') || 'N/A'}`,
          `GST Number: ${data.get('gstNo') || 'N/A'}`,
          `PDAR / PSARA License No.: ${data.get('licenseNo')}`,
          `PF / ESI Regn. No.: ${data.get('pfNo') || 'N/A'} / ${data.get('esiNo') || 'N/A'}`,
          `Duties / Specialization: ${data.get('duties') || 'N/A'}`,
          `Selected Services (${selectedServices.length}): ${selectedServices.join(', ') || 'None specified'}`,
          `----------------------------------------`,
          `FEE CALCULATION (${isMidYear ? 'Mid-Year Pro-Rata, on/after July 1' : 'Full Calendar Year'})`,
          `Admission Fee (One-Time): ₹${admission.toLocaleString('en-IN')}/-`,
          `Annual Membership Fee: ₹${annual.toLocaleString('en-IN')}/-`,
          `GST (18%): ₹${gst.toLocaleString('en-IN')}/-`,
          `TOTAL PAYABLE: ₹${total.toLocaleString('en-IN')}/-`,
          `----------------------------------------`,
          `Official Submission: info@iddasia.co.in | WhatsApp: +91 94283 77550`,
          `HQ: SF-18, Kadambam Complex, Kothi Char Rasta, Raopura, Vadodara, Gujarat - 390001`
        ].join('\n');

        document.getElementById('ref-id-display').textContent = refId;
        document.getElementById('summary-applicant').textContent = data.get('fullName');
        document.getElementById('summary-category').textContent = category;
        document.getElementById('summary-license').textContent = data.get('licenseNo');
        document.getElementById('summary-fee').textContent = `₹${total.toLocaleString('en-IN')}/- (incl. 18% GST)`;
        document.getElementById('summary-raw').textContent = summaryText;

        const mailtoBtn = document.getElementById('btn-send-email');
        if (mailtoBtn) {
          mailtoBtn.href = `mailto:info@iddasia.co.in?subject=${encodeURIComponent(
            `ISSAC-B Membership Application — ${refId}`
          )}&body=${encodeURIComponent(summaryText)}`;
        }

        const waBtn = document.getElementById('btn-send-whatsapp');
        if (waBtn) {
          const waText = `Hello IDDASIA / ISSAC-B Team,\nI have prepared my ISSAC-B Membership Application Dossier.\n\nRef ID: ${refId}\nName: ${data.get('fullName')}\nCategory: ${category}\nLicense/ID: ${data.get('licenseNo')}\nTotal Payable: ₹${total.toLocaleString('en-IN')}/-\n\nPlease share the document upload & payment instructions.`;
          waBtn.href = `https://wa.me/919428377550?text=${encodeURIComponent(waText)}`;
        }

        const dlBtn = document.getElementById('btn-download-dossier');
        if (dlBtn) {
          dlBtn.onclick = () => {
            const blob = new Blob([summaryText], { type: 'text/plain;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${refId}-dossier.txt`;
            document.body.appendChild(a);
            a.click();
            a.remove();
            URL.revokeObjectURL(url);
          };
        }

        setStep(2);
      });
    }
  }

  // 6. Contact Inquiry Form (Email / WhatsApp dispatch with clear confirmation)
  const contactForm = document.getElementById('contact-inquiry-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(contactForm);
      const subject = `ISSAC-B Inquiry: ${data.get('topic')} — ${data.get('name')}`;
      const body = [
        `Name: ${data.get('name')}`,
        `Organization / Role: ${data.get('org') || 'N/A'}`,
        `Email: ${data.get('email')}`,
        `Phone / WhatsApp: ${data.get('phone')}`,
        `Topic: ${data.get('topic')}`,
        ``,
        `Message:`,
        `${data.get('message')}`
      ].join('\n');

      const resultEl = document.getElementById('contact-result');
      if (resultEl) {
        resultEl.style.display = 'block';
        const mailLink = resultEl.querySelector('#contact-mailto');
        const waLink = resultEl.querySelector('#contact-wa');
        if (mailLink) {
          mailLink.href = `mailto:info@iddasia.co.in?subject=${encodeURIComponent(
            subject
          )}&body=${encodeURIComponent(body)}`;
        }
        if (waLink) {
          waLink.href = `https://wa.me/919428377550?text=${encodeURIComponent(
            `Hello ISSAC-B / IDDASIA,\n\n${body}`
          )}`;
        }
      }
    });
  }

  // 7. Dynamic Copyright Year
  document.querySelectorAll('.current-year').forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
});

import { CommonModule, isPlatformBrowser } from '@angular/common';
import { AfterViewInit, Component, ElementRef, PLATFORM_ID, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms'; // <-- UPDATED
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements AfterViewInit {
  private elementRef = inject(ElementRef);
  private platformId = inject(PLATFORM_ID);
  private fb = inject(FormBuilder);

  guardian: HTMLElement | null = null;
  hasMoved = false; // Flag to show the guardian only after mouse movement

  contactForm: FormGroup = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    message: ['', Validators.required],
  });
  ngAfterViewInit(): void {
    gsap.registerPlugin(ScrollTrigger);
    this.initiateAnimations();
  }
  sendMessage() {
    // Stop if the form is invalid and highlight empty fields
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      alert('Please fill in all required fields correctly!');
      return;
    }

    // Extract values directly from the Reactive Form
    const { name, email, message } = this.contactForm.value;

    // Format the email
    const emailTo = 'njh.mohd@gmail.com'; // <-- ADD YOUR EMAIL
    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\n` + `Email: ${email}\n\n` + `Message:\n${message}`,
    );

    window.location.href = `mailto:${emailTo}?subject=${subject}&body=${body}`;

    this.contactForm.reset();
  }

  initiateAnimations() {
    this.animateHero();
    this.initGuardian();
    this.animateFloatingImage();
    this.animateAboutSection();
    this.animateSkillsSection();
    this.animateProjectsSection();
    this.animateExperienceSection(); 
    this.animateContactSection(); 
    this.animateFooter(); 
    this.animateSectionTransitions();
  }

  private animateHero() {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    const heroText = this.elementRef.nativeElement.querySelector('.hero-text');
    const heroSubtext = this.elementRef.nativeElement.querySelector('.hero-subtext');
    const heroBtn = this.elementRef.nativeElement.querySelector('.hero-btn');
    const heroImage = this.elementRef.nativeElement.querySelector('.hero-image');

    tl.to([heroText, heroSubtext], { y: 0, opacity: 1, duration: 1, stagger: 0.2 })
      .to(heroBtn, { opacity: 1, scale: 1, duration: 1, ease: 'elastic.out(1, 0.5)' }, '-=0.6')
      .to(heroImage, { opacity: 1, scale: 1, duration: 1.2, ease: 'power4.out' }, '-=1.2');
  }

  private animateFloatingImage() {
    const heroImage = this.elementRef.nativeElement.querySelector('.hero-image');
    gsap.to(heroImage, {
      y: -15,
      duration: 3,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
      delay: 1,
    });
  }

  private animateAboutSection() {
    const aboutSection = this.elementRef.nativeElement.querySelector('.about-section');
    const aboutCards = this.elementRef.nativeElement.querySelectorAll('.about-card');

    gsap.to(aboutCards, {
      scrollTrigger: {
        trigger: aboutSection,
        start: 'top 80%',
      },
      y: 0,
      opacity: 1,
      duration: 1,
      stagger: 0.2,
      ease: 'power3.out',
    });
  }

  private animateSkillsSection() {
    const skillsSection = this.elementRef.nativeElement.querySelector('.skills-section');
    const skillBadges = this.elementRef.nativeElement.querySelectorAll('.skill-badge');

    gsap.to(skillBadges, {
      scrollTrigger: {
        trigger: skillsSection,
        start: 'top 85%',
      },
      y: 0,
      opacity: 1,
      duration: 0.6,
      stagger: 0.1,
      ease: 'back.out(1.5)',
    });
  }

  private animateSectionTransitions() {
    const allSections = this.elementRef.nativeElement.querySelectorAll('header, section');

    allSections.forEach((section: HTMLElement) => {
      gsap.to(section, {
        opacity: 0,
        y: -50, // Reduced slightly so it doesn't overlap weirdly
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          //Start fading only when the BOTTOM of the section scrolls up into view
          start: 'bottom 80%',
          end: 'bottom top',
          scrub: 0.5,
        },
      });
    });
  }
  private animateProjectsSection() {
    const projectRows = this.elementRef.nativeElement.querySelectorAll('.project-row');

    projectRows.forEach((row: HTMLElement, index: number) => {
      const image = row.querySelector('.project-image');
      const text = row.querySelector('.project-text');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: row,
          start: 'top 75%',
        },
      });

      const isEven = index % 2 === 0;

      tl.from(image, {
        x: isEven ? -60 : 60,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
      }).from(
        text,
        {
          y: 40,
          opacity: 0,
          duration: 1,
          rotationZ: 0.01, // Forces sub-pixel anti-aliasing
          z: 0.1, // Forces 3D hardware acceleration layer
          force3D: true, // Keeps the GPU engaged
          ease: 'power3.out',
        },
        '-=0.8',
      );
    });
  }
  private animateExperienceSection() {
    const experienceSection = this.elementRef.nativeElement.querySelector('.experience-section');
    const experienceItems = this.elementRef.nativeElement.querySelectorAll('.experience-item');

    gsap.to(experienceItems, {
      scrollTrigger: {
        trigger: experienceSection,
        start: 'top 80%', // Starts when the section enters the bottom 20% of the screen
      },
      y: 0,
      opacity: 1,
      duration: 1.2,
      stagger: 0.3, // Adds a slight delay between the first and second job appearing
      ease: 'power2.out',
      force3D: true,
    });
  }
  private animateContactSection() {
    const contactSection = this.elementRef.nativeElement.querySelector('.contact-section');
    const info = this.elementRef.nativeElement.querySelector('.contact-info');
    const form = this.elementRef.nativeElement.querySelector('.contact-form');

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: contactSection,
        start: 'top 80%',
      },
    });

    tl.fromTo(
      info,
      { x: -50, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: 'power3.out', force3D: true },
    )
      .fromTo(
        form,
        { x: 50, opacity: 0 },
        { x: 0, opacity: 1, duration: 1, ease: 'power3.out', force3D: true },
        '-=0.8',
      );
  }
  private animateFooter() {
    const footerSection = this.elementRef.nativeElement.querySelector('.footer-section');
    const footerElements = this.elementRef.nativeElement.querySelectorAll('.footer-anim');

    gsap.fromTo(
      footerElements,
      { y: 20, opacity: 0 },
      {
        scrollTrigger: {
          trigger: footerSection,
          start: 'top 95%', // Triggers right as the footer enters the screen
        },
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.15,
        ease: 'power2.out',
        force3D: true,
      },
    );
  }
  private initGuardian() {
    this.guardian = document.getElementById('mouseGuardian');

    console.log('Did Angular find the cat?', this.guardian);

    if (this.guardian) {
      document.addEventListener('mousemove', (e) => {
        if (!this.hasMoved) {
          this.guardian?.classList.remove('hidden');
          this.guardian!.style.display = 'block';
          this.hasMoved = true;
        }
        this.updateGuardianPosition(e);
      });
    }
  }

  private updateGuardianPosition(e: MouseEvent) {
    const offsetX = 15;
    const offsetY = 15;

    if (this.guardian) {
      window.requestAnimationFrame(() => {
        this.guardian!.style.transform = `translate3d(${e.clientX + offsetX}px, ${e.clientY + offsetY}px, 0)`;
      });
    }
  }
  scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }
}

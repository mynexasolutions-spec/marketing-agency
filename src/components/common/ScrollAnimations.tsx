'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { SplitText } from 'gsap/SplitText';

export function ScrollAnimations() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, ScrollSmoother, ScrollToPlugin, SplitText);

    const cleanups: Array<() => void> = [];

    const ctx = gsap.context(() => {
      // 1. ScrollSmoother
      const smoothWrapper = document.getElementById('smooth-wrapper');
      const smoothContent = document.getElementById('smooth-content');
      if (smoothWrapper && smoothContent) {
        ScrollSmoother.create({
          smooth: 1.35,
          effects: true,
          smoothTouch: 0.15,
          ignoreMobileResize: true,
        });
      }

      // 2. Reveal Text (SplitText)
      const splitInstances: SplitText[] = [];
      document.querySelectorAll<HTMLElement>('.reveal-text').forEach((el) => {
        const useLines = el.classList.contains('indent');
        const split = new SplitText(el, {
          type: useLines ? 'lines,words,chars' : 'words,chars',
          linesClass: 'split-line',
          wordsClass: 'at-split-word',
          charsClass: 'at-split-char',
          tag: 'span',
        });
        splitInstances.push(split);

        if (split.chars && split.chars.length > 0) {
          const isHeroReveal = Boolean(el.closest('.sec-1-home-3'));
          gsap.set(split.chars, { opacity: 0.25, x: 0 });
          if (isHeroReveal) {
            gsap.to(split.chars, {
              opacity: 1,
              x: 0,
              duration: 0.6,
              stagger: 0.018,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 95%',
                toggleActions: 'play none none none',
              },
            });
          } else {
            gsap.to(split.chars, {
              scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                end: 'top 25%',
                scrub: 1,
              },
              x: 0,
              y: 0,
              opacity: 1,
              duration: 0.7,
              stagger: 0.2,
            });
          }
        }
      });

      cleanups.push(() => {
        splitInstances.forEach((s) => s.revert());
      });

      // 3. Fade animations (.at_fade_anim)
      gsap.utils.toArray<HTMLElement>('.at_fade_anim').forEach((item) => {
        const fadeOffset = parseFloat(item.getAttribute('data-fade-offset') ?? '') || 20;
        const durationVal = parseFloat(item.getAttribute('data-duration') ?? '') || 0.75;
        const fadeDir = item.getAttribute('data-fade-from') || 'bottom';
        const onScrollAttr = item.getAttribute('data-on-scroll');
        const onScrollVal = onScrollAttr === null ? 1 : parseInt(onScrollAttr, 10);
        const parsedDelay = parseFloat(item.getAttribute('data-delay') ?? '');
        const delayVal = Number.isNaN(parsedDelay) ? 0.15 : parsedDelay;
        const easeVal = item.getAttribute('data-ease') || 'power2.out';
        const startVal = item.getAttribute('data-start') || '85%';

        const fromVars: gsap.TweenVars = {
          opacity: 0,
          x: fadeDir === 'left' ? -fadeOffset : fadeDir === 'right' ? fadeOffset : 0,
          y: fadeDir === 'top' ? -fadeOffset : fadeDir === 'bottom' ? fadeOffset : 0,
        };
        const toVars: gsap.TweenVars = {
          opacity: 1,
          x: 0,
          y: 0,
          ease: easeVal,
          duration: durationVal,
          delay: delayVal,
        };
        if (onScrollVal === 1) {
          toVars.scrollTrigger = {
            trigger: item,
            start: `top ${startVal}`,
            toggleActions: 'play none none none',
          };
        }
        gsap.fromTo(item, fromVars, toVars);
      });

      // 4. Team image zoom-in (.anim-zoomin)
      document.querySelectorAll<HTMLElement>('.anim-zoomin').forEach((el) => {
        const triggerWrap = el.closest('.anim-zoomin-wrap') ?? el;
        gsap
          .timeline({
            scrollTrigger: {
              trigger: triggerWrap,
              start: 'top 100%',
            },
          })
          .from(el, {
            duration: 2,
            autoAlpha: 0,
            scale: 1.2,
            ease: 'power2.out',
            clearProps: 'all',
          });
      });

      // 5. Text scale hover animation (.text-scale-anim)
      document.querySelectorAll<HTMLElement>('.text-scale-anim').forEach((heading) => {
        const originalHtml = heading.innerHTML;
        const textNodes: Node[] = [];

        heading.childNodes.forEach((node) => {
          if (node.nodeType === Node.TEXT_NODE && node.textContent) {
            node.textContent.split(' ').forEach((word, index, array) => {
              const wordSpan = document.createElement('span');
              wordSpan.classList.add('at-word-span');
              word.split('').forEach((letter) => {
                const letterSpan = document.createElement('span');
                letterSpan.classList.add('at-letter-span');
                letterSpan.textContent = letter;
                wordSpan.appendChild(letterSpan);
              });
              textNodes.push(wordSpan);
              if (index < array.length - 1) {
                textNodes.push(document.createTextNode(' '));
              }
            });
          } else if (node.nodeType === Node.ELEMENT_NODE) {
            textNodes.push(node.cloneNode(true));
          }
        });

        heading.innerHTML = '';
        textNodes.forEach((n) => heading.appendChild(n));

        const letters = heading.querySelectorAll<HTMLElement>('.at-letter-span');
        const listeners: Array<() => void> = [];

        letters.forEach((letter, index) => {
          const onEnter = () => {
            gsap.to(letter, { scaleY: 1.6, y: '-24%', duration: 0.4, ease: 'sine' });
            const prev = letters[index - 1];
            if (prev) gsap.to(prev, { scaleY: 1.3, y: '-12%', duration: 0.4, ease: 'sine' });
            const next = letters[index + 1];
            if (next) gsap.to(next, { scaleY: 1.3, y: '-12%', duration: 0.4, ease: 'sine' });
          };
          const onLeave = () => {
            gsap.to(letter, { scaleY: 1, y: '0%', duration: 0.4, ease: 'sine' });
            [letters[index - 1], letters[index + 1]].forEach((adj) => {
              if (adj) gsap.to(adj, { scaleY: 1, y: '0%', duration: 0.4, ease: 'sine' });
            });
          };
          letter.addEventListener('mouseenter', onEnter);
          letter.addEventListener('mouseleave', onLeave);
          listeners.push(() => {
            letter.removeEventListener('mouseenter', onEnter);
            letter.removeEventListener('mouseleave', onLeave);
          });
        });

        cleanups.push(() => {
          listeners.forEach((fn) => fn());
          heading.innerHTML = originalHtml;
        });
      });

      // 6. Brand logo vertical ticker (.at-brand-scroll)
      document.querySelectorAll<HTMLElement>('.at-brand-scroll .at-brand-item .brand').forEach((brandEl) => {
        const originalHtml = brandEl.innerHTML;
        const slides = Array.from(brandEl.querySelectorAll<HTMLElement>('.brand-logo-slide'));
        if (!slides.length) return;

        const viewport = document.createElement('div');
        viewport.className = 'brand-logo-viewport';
        const track = document.createElement('div');
        track.className = 'brand-logo-track';
        brandEl.insertBefore(viewport, slides[0]);
        viewport.appendChild(track);

        const shuffled = slides.slice().sort(() => Math.random() - 0.5);
        shuffled.forEach((s) => track.appendChild(s));
        const clone = shuffled[0].cloneNode(true);
        track.appendChild(clone);

        gsap.set(track, { y: 0 });
        const getSlideHeight = () => {
          const firstSlide = track.querySelector<HTMLElement>('.brand-logo-slide');
          return (firstSlide && firstSlide.offsetHeight) || (window.matchMedia('(max-width: 991px)').matches ? 60 : 70);
        };

        const initialDelay = Math.random() * 1.5;
        const scrollDuration = 1;
        const pauseDuration = 1 + Math.random() * 0.8;
        const tl = gsap.timeline({ repeat: -1, invalidateOnRepeat: true });
        tl.to({}, { duration: initialDelay });
        for (let i = 0; i < shuffled.length; i++) {
          tl.to({}, { duration: pauseDuration });
          tl.to(track, {
            y: () => -(i + 1) * getSlideHeight(),
            duration: scrollDuration,
            ease: 'power2.inOut',
          });
        }
        tl.add(() => {
          gsap.set(track, { y: 0 });
        });

        cleanups.push(() => {
          tl.kill();
          brandEl.innerHTML = originalHtml;
        });
      });

      // 7. Isometric SVG wrap parallax (.at-about-svg-wrap)
      document.querySelectorAll<HTMLElement>('.at-about-svg-wrap').forEach((svgWrap) => {
        const svgLeft = svgWrap.querySelector('svg:nth-child(1)');
        const svgCenter = svgWrap.querySelector('svg:nth-child(2)');
        const svgRight = svgWrap.querySelector('svg:nth-child(3)');

        if (svgLeft) {
          gsap.from(svgLeft, {
            transformOrigin: 'left center',
            duration: 1,
            ease: 'power2.out',
            x: '-100px',
            scrollTrigger: {
              trigger: svgWrap,
              start: 'top 90%',
              end: 'bottom center',
              scrub: 1,
            },
          });
        }
        if (svgCenter) {
          gsap.from(svgCenter, {
            transformOrigin: 'center center',
            duration: 1,
            ease: 'power2.out',
            y: '-100px',
            scrollTrigger: {
              trigger: svgWrap,
              start: 'top 90%',
              end: 'bottom center',
              scrub: 1,
            },
          });
        }
        if (svgRight) {
          gsap.from(svgRight, {
            transformOrigin: 'right center',
            duration: 1,
            ease: 'power2.out',
            x: '100px',
            scrollTrigger: {
              trigger: svgWrap,
              start: 'top 90%',
              end: 'bottom center',
              scrub: 1,
            },
          });
        }
      });

      // 8. Pinned stacking card sections (.section-fix)
      const buildSectionFixStack = (sectionFix: HTMLElement) => {
        const sectionTitlePin = sectionFix.querySelector('.section-title-pin');
        const scrollSectionEl = sectionFix.querySelector('.scroll-section.vertical-section');
        if (!scrollSectionEl || !sectionTitlePin) return;
        const wrapper = scrollSectionEl.querySelector('.wrapper');
        if (!wrapper) return;
        const items = wrapper.querySelectorAll<HTMLElement>('.item');
        if (!items.length) return;

        items.forEach((item, index) => {
          gsap.set(item, { zIndex: index + 1 });
          if (index !== 0) gsap.set(item, { yPercent: 100 });
        });

        const scrollDistance = items.length * 50;
        const navList = sectionFix.querySelector('.navigation-active-item');
        const navItems = navList ? navList.querySelectorAll<HTMLElement>('li .item') : [];

        items.forEach((el, i) => el.classList.toggle('active', i === 0));
        navItems.forEach((el, i) => el.classList.toggle('active', i === 0));

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionFix,
            pin: true,
            start: 'top top',
            end: () => `+=${scrollDistance}%`,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const progress = Math.min(Math.max(self.progress, 0), 0.9999);
              const index = Math.min(Math.floor(progress * items.length), items.length - 1);
              items.forEach((el, i) => el.classList.toggle('active', i === index));
              navItems.forEach((el, i) => el.classList.toggle('active', i === index));
            },
          },
          defaults: { ease: 'none', duration: 1 },
        });

        items.forEach((item, index) => {
          tl.to(item, { scale: 0.9 });
          if (items[index + 1]) {
            tl.to(items[index + 1], { yPercent: 0 }, '<');
          }
        });

        const clickHandlers: Array<() => void> = [];
        navItems.forEach((navEl, idx) => {
          const onClick = (e: Event) => {
            e.preventDefault();
            if (!tl.scrollTrigger) return;
            const st = tl.scrollTrigger;
            const targetProgress = (idx + 0.1) / items.length;
            const targetScroll = st.start + (st.end - st.start) * targetProgress;
            const smoother = ScrollSmoother.get();
            if (smoother) {
              smoother.scrollTo(targetScroll, true);
            } else {
              window.scrollTo({ top: targetScroll, behavior: 'smooth' });
            }
          };
          navEl.addEventListener('click', onClick);
          clickHandlers.push(() => navEl.removeEventListener('click', onClick));
        });

        const updateActiveByProgress = () => {
          const isActive =
            tl.scrollTrigger &&
            (typeof tl.scrollTrigger.isActive === 'boolean' ? tl.scrollTrigger.isActive : false);
          if (isActive && tl.scrollTrigger) {
            const progress = Math.min(Math.max(tl.scrollTrigger.progress, 0), 0.9999);
            const index = Math.min(Math.floor(progress * items.length), items.length - 1);
            items.forEach((el, i) => el.classList.toggle('active', i === index));
            navItems.forEach((el, i) => el.classList.toggle('active', i === index));
          }
        };

        ScrollTrigger.addEventListener('scrollEnd', updateActiveByProgress);
        cleanups.push(() => {
          clickHandlers.forEach((fn) => fn());
          ScrollTrigger.removeEventListener('scrollEnd', updateActiveByProgress);
        });
      };

      const sectionFixList = document.querySelectorAll<HTMLElement>('.section-fix');
      if (sectionFixList.length) {
        const mm = gsap.matchMedia();
        mm.add('(min-width: 992px)', () => {
          const innerCtx = gsap.context(() => {
            sectionFixList.forEach((sf) => buildSectionFixStack(sf));
          });
          return () => innerCtx.revert();
        });
        mm.add('(max-width: 991px)', () => {
          const innerCtx = gsap.context(() => {
            sectionFixList.forEach((sf) => {
              if (sf.classList.contains('sec-6-home-11__layout')) return;
              buildSectionFixStack(sf);
            });
          });
          return () => innerCtx.revert();
        });
      }

      // 9. Carousel Ticker (.carouselTicker-right / .carouselTicker-left)
      document.querySelectorAll<HTMLElement>('.carouselTicker-left, .carouselTicker-right').forEach((tickerEl) => {
        const listEl =
          tickerEl.querySelector<HTMLElement>('.carouselTicker__list') ||
          tickerEl.querySelector<HTMLElement>('ul');
        if (!listEl) return;

        const isRight = tickerEl.classList.contains('carouselTicker-right');
        const origItems = Array.from(listEl.children).filter(
          (el): el is HTMLElement => !el.classList.contains('carouselTicker__clone'),
        );
        if (!origItems.length) return;

        if (!listEl.parentElement?.classList.contains('carouselTicker__wrap')) {
          const wrap = document.createElement('div');
          wrap.className = 'carouselTicker__wrap';
          wrap.style.cssText = 'position:relative;overflow:hidden;width:100%;user-select:none;';
          listEl.parentNode?.insertBefore(wrap, listEl);
          wrap.appendChild(listEl);
        }

        listEl.classList.remove('justify-content-center');
        listEl.style.width = 'max-content';
        listEl.style.willChange = 'transform';

        let tickerTween: gsap.core.Tween | null = null;

        const buildTicker = () => {
          if (tickerTween) tickerTween.kill();
          listEl.querySelectorAll('.carouselTicker__clone').forEach((c) => c.remove());

          const styles = getComputedStyle(listEl);
          const gap = parseFloat(styles.columnGap || styles.gap || '0') || 0;
          const cycleWidth =
            origItems.reduce((sum, item) => sum + item.getBoundingClientRect().width, 0) +
            origItems.length * gap;
          if (!cycleWidth || !Number.isFinite(cycleWidth)) return;

          const viewWidth = tickerEl.clientWidth || window.innerWidth;
          const copiesNeeded = Math.max(2, Math.ceil((viewWidth + cycleWidth) / cycleWidth));
          for (let c = 0; c < copiesNeeded; c++) {
            origItems.forEach((item) => {
              const clone = item.cloneNode(true) as HTMLElement;
              clone.classList.add('carouselTicker__clone');
              clone.setAttribute('aria-hidden', 'true');
              listEl.appendChild(clone);
            });
          }

          tickerTween = gsap.fromTo(
            listEl,
            { x: isRight ? -cycleWidth : 0 },
            {
              x: isRight ? 0 : -cycleWidth,
              duration: Math.max(8, cycleWidth / 35),
              ease: 'none',
              repeat: -1,
            },
          );
        };

        const onEnter = () => tickerTween?.pause();
        const onLeave = () => tickerTween?.resume();
        tickerEl.addEventListener('mouseenter', onEnter);
        tickerEl.addEventListener('mouseleave', onLeave);
        window.addEventListener('resize', buildTicker);

        const raf1 = requestAnimationFrame(() => requestAnimationFrame(buildTicker));

        cleanups.push(() => {
          cancelAnimationFrame(raf1);
          tickerTween?.kill();
          tickerEl.removeEventListener('mouseenter', onEnter);
          tickerEl.removeEventListener('mouseleave', onLeave);
          window.removeEventListener('resize', buildTicker);
          listEl.querySelectorAll('.carouselTicker__clone').forEach((c) => c.remove());
        });
      });

      // 10. Scroll Rotate (.scroll-rotate) & Scroll Move Right (.scroll-move-right)
      document.querySelectorAll<HTMLElement>('.scroll-rotate').forEach((el) => {
        gsap.to(el, {
          scrollTrigger: { trigger: el, scrub: 2 },
          rotation: 720,
        });
      });

      document.querySelectorAll<HTMLElement>('.scroll-move-right').forEach((el) => {
        gsap.to(el, {
          x: 500,
          duration: 1.5,
          scrollTrigger: {
            trigger: el,
            start: 'top 30%',
            scrub: 2,
          },
        });
      });

      // Refresh ScrollTrigger after fonts finish loading
      if (document.fonts && document.fonts.ready) {
        void document.fonts.ready.then(() => {
          ScrollTrigger.refresh();
        });
      }
    });

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  return null;
}

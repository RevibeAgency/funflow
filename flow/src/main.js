import { projects } from "./project.js"
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";



gsap.registerPlugin(CustomEase, SplitText, ScrollTrigger);

CustomEase.create("hop", ".87, 0, .13, 1");

let lenis;

function initLenis() {
  lenis = new Lenis();
  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);
}

initLenis();

// Smooth scroll to anchor on page load
window.addEventListener('load', () => {
  const hash = window.location.hash;
  if (hash) {
    // Give Lenis a tiny moment to initialize
    setTimeout(() => {
      const target = document.querySelector(hash);
      if (target && lenis) {
        lenis.scrollTo(target, { offset: 0, duration: 0.5 });
      }
    }, 400);
  }
});



document.addEventListener('DOMContentLoaded', () => {
  const workContainer = document.querySelector(".work");


  const createWorkItem = (project) => {
    const workItem = document.createElement("div");
    workItem.className = "work-item"
    workItem.innerHTML = `
      <a href=""></a>
      <div class="work-item-img">
        <img src="${project.img}" alt="${project.name}" />
      </div>
      <div class="work-item-copy">
        <h3>${project.name}</h3>
        <p>${project.description}</p>
      </div>
      `;
    return workItem
  };

  for (let i = 0; i < projects.length * 2; i += 2) {
    const row = document.createElement("div");
    row.className = "row";
    const leftItemIndex = i % projects.length;
    const rightItemIndex = (i + 1) % projects.length;


    row.appendChild(createWorkItem(projects[leftItemIndex]));

    if (i + 1 < projects.length * 2) {
      row.appendChild(createWorkItem(projects[rightItemIndex]));
    }
    workContainer.appendChild(row);
  }

  gsap.set(".work-item", {
    y: 1000,
  });
  document.querySelectorAll(".row").forEach((row) => {
    const workItems = row.querySelectorAll(".work-item");

    workItems.forEach((item, itemIndex) => {
      const isLeftProjectItem = itemIndex === 0;

      gsap.set(item, {
        rotation: isLeftProjectItem ? -60 : 60,
        transformOrigin: "center center",
      });
    });

    ScrollTrigger.create({
      trigger: row,
      start: "top 60%",
      onEnter: () => {
        gsap.to(workItems, {
          y: 0,
          rotation: 0,
          duration: 1,
          ease: "power4.out",
          stagger: 0.25,
        });
      },
    });
  });
});



window.addEventListener("load", async () => {
  await document.fonts.ready;

  const easeCurve = "cubic-bezier(0.77, 0, 0.175, 1)"; // smooth in-out curve
  const timeline = gsap.timeline();

  timeline.fromTo(
    ".hero-gradient-wrap",
    { scale: 0.9, opacity: 0, visibility: "visible" },
    { scale: 1, opacity: 1, duration: 1.3, ease: easeCurve },
    0
  );

  timeline.fromTo(
    ".logosvg-container",
    { rotate: 90, opacity: 0 },
    { rotate: 0, opacity: 1, duration: 1.4, ease: easeCurve },
    0
  );

  const paragraphs = document.querySelectorAll(".anim-para");
  paragraphs.forEach((el) => {
    if (el.split) el.split.revert();
    el.style.visibility = "visible";
    el.style.opacity = 1;

    el.split = new SplitText(el, { type: "lines", linesClass: "single-line" });

    el.split.lines.forEach((line) => {
      const wrapper = document.createElement("div");
      wrapper.classList.add("single-line-wrap");
      line.parentNode.insertBefore(wrapper, line);
      wrapper.appendChild(line);
    });

    timeline.from(el.querySelectorAll(".single-line"), {
      y: 80,
      opacity: 0,
      duration: 0.9,
      ease: easeCurve,
      stagger: 0.12
    }, 0.1);
  });

  const quotes = document.querySelectorAll(".smoothtext");
  quotes.forEach((el) => {
    if (el.split) el.split.revert();
    el.style.visibility = "visible";
    el.style.opacity = 1;

    el.split = new SplitText(el, { type: "lines", linesClass: "single-line" });

    el.split.lines.forEach((line) => {
      const wrapper = document.createElement("div");
      wrapper.classList.add("single-line-wrap");
      line.parentNode.insertBefore(wrapper, line);
      wrapper.appendChild(line);
    });

    timeline.fromTo(el.split.lines,
      { y: 80, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, ease: easeCurve, stagger: 0.12 },
      0.1
    );
  });
});





document.addEventListener("DOMContentLoaded", () => {
  function Lines() {
    const herot = document.querySelectorAll(".lines");

    herot.forEach((el) => {
      // Initially hidden (override inline styles if needed)
      el.style.visibility = "hidden";

      // Revert any previous SplitText
      if (el.split) el.split.revert();

      // Split into lines using GSAP SplitText
      el.split = new SplitText(el, {
        type: "lines",
        linesClass: "single-line"
      });

      // Wrap each line in a .single-line-wrap
      el.split.lines.forEach((line) => {
        const wrapper = document.createElement("div");
        wrapper.classList.add("single-line-wrap");
        line.parentNode.insertBefore(wrapper, line);
        wrapper.appendChild(line);
      });

      // Animate each line on scroll
      gsap.from(el.querySelectorAll(".single-line"), {
        y: 100,
        duration: 0.8,
        ease: "circ.out",
        stagger: 0.1,
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          onEnter: () => {
            // ✅ Reveal only when animation starts
            el.style.visibility = "visible";
          },
          toggleActions: "play none none none"
        }
      });
    });

    ScrollTrigger.refresh();
  }

  Lines();
});



// ✅ Run only after DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  function animateRevealTypes() {
    const splitTypes = document.querySelectorAll('.reveal-type');

    splitTypes.forEach((element) => {
      const bg = element.dataset.bgColor;
      const fg = element.dataset.fgColor;

      // ✅ Split into words instead of characters
      const text = new SplitText(element, { type: 'words' });

      // ✅ Use text.words instead of text.chars
      gsap.fromTo(text.words,
        { color: bg },
        {
          color: fg,
          duration: 0.3,
          stagger: 0.1, // A bit slower for words
          scrollTrigger: {
            trigger: element,
            start: 'top 80%',
            end: 'top 20%',
            scrub: true,
            markers: false,
            toggleActions: 'play play reverse reverse'
          }
        }
      );
    });
  }

  animateRevealTypes();
});


document.addEventListener('DOMContentLoaded', () => {
  gsap.registerPlugin(ScrollTrigger, SplitText);

  // Smooth scroll with Lenis
  const lenis = new Lenis();

  lenis.on("scroll", ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });

  gsap.ticker.lagSmoothing(0);

  initSpotlightAnimations();
  window.addEventListener('resize', initSpotlightAnimations);

  function initSpotlightAnimations() {
    const images = document.querySelectorAll('.img');
    const coverImg = document.querySelector('.spotlight-cover-img');
    const introHeader = document.querySelector('.spotlight-intro-header h1');
    const outroHeader = document.querySelector('.spotlight-outro-header h1');

    let introHeaderSplit = null;
    let outroHeaderSplit = null;

    if (introHeader) {
      introHeaderSplit = new SplitText(introHeader, { type: "words" });
      gsap.set(introHeaderSplit.chars, { opacity: 1 });
    }

    if (outroHeader) {
      outroHeaderSplit = new SplitText(outroHeader, { type: "words" });
      gsap.set(outroHeaderSplit.chars, { opacity: 0 });
      gsap.set(outroHeader, { opacity: 1 });
    }

    const scatterDirections = [
      { x: 1.3, y: 0.7 }, { x: -1.5, y: 1.0 }, { x: 1.1, y: -1.3 },
      { x: -1.7, y: -0.8 }, { x: 0.8, y: 1.5 }, { x: -1.0, y: -1.4 },
      { x: 1.6, y: 0.3 }, { x: -0.7, y: 1.7 }, { x: 1.2, y: -1.6 },
      { x: -1.4, y: 0.9 }, { x: 1.8, y: -0.5 }, { x: 1.1, y: -1.8 },
      { x: 0.9, y: 1.8 }, { x: -1.9, y: 0.4 }, { x: 1.0, y: -1.9 },
      { x: -0.8, y: 1.9 }, { x: 1.7, y: -1.0 }, { x: -1.3, y: 1.2 },
      { x: 0.7, y: 2.0 }, { x: 1.25, y: -0.2 },
    ];

    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;
    const isMobile = screenWidth < 1000;
    const scatterMultiplier = isMobile ? 2.5 : 0.5;

    const startPositions = Array.from(images).map(() => ({
      x: 0,
      y: 0,
      z: -1000,
      scale: 0,
    }));

    const endPositions = scatterDirections.map((dir) => ({
      x: dir.x * screenWidth * scatterMultiplier,
      y: dir.y * screenHeight * scatterMultiplier,
      z: 2000,
      scale: 1,
    }));

    images.forEach((img, index) => {
      gsap.set(img, startPositions[index]);
    });

    if (coverImg) {
      gsap.set(coverImg, {
        z: -1000,
        scale: 0,
        x: 0,
        y: 0,
      });
    }

    ScrollTrigger.create({
      trigger: ".spotlight",
      start: "top top",
      end: `+=${window.innerHeight * 15}px`,
      pin: true,
      pinSpacing: true,
      scrub: 1,
      onUpdate: (self) => {
        const progress = self.progress;

        images.forEach((img, index) => {
          const staggerDelay = index * 0.03;
          const scaleMultiplier = isMobile ? 4 : 2;

          let imageProgress = Math.max(0, (progress - staggerDelay) * 4);

          const start = startPositions[index];
          const end = endPositions[index];

          const zValue = gsap.utils.interpolate(start.z, end.z, imageProgress);
          const scaleValue = gsap.utils.interpolate(
            start.scale,
            end.scale,
            imageProgress * scaleMultiplier
          );
          const xValue = gsap.utils.interpolate(start.x, end.x, imageProgress);
          const yValue = gsap.utils.interpolate(start.y, end.y, imageProgress);

          gsap.set(img, {
            z: zValue,
            scale: scaleValue,
            x: xValue,
            y: yValue,
          });
        });

        if (coverImg) {
          const coverProgress = Math.max(0, (progress - 0.7) * 4);
          const coverZValue = -1000 + 1000 * coverProgress;
          const coverScaleValue = Math.min(1, coverProgress);

          gsap.set(coverImg, {
            z: coverZValue,
            scale: coverScaleValue,
            x: 0,
            y: 0,
          });
        }

        if (introHeaderSplit && introHeaderSplit.words.length > 0) {
          if (progress >= 0.6 && progress <= 0.75) {
            const introFadeProgress = (progress - 0.6) / 0.15;
            const totalWords = introHeaderSplit.words.length;

            introHeaderSplit.words.forEach((word, index) => {
              const wordFadeProgress = index / totalWords;
              const fadeRange = 0.1;

              if (introFadeProgress >= wordFadeProgress + fadeRange) {
                gsap.set(word, { opacity: 0 });
              } else if (introFadeProgress <= wordFadeProgress) {
                gsap.set(word, { opacity: 1 });
              } else {
                const wordOpacity =
                  1 - (introFadeProgress - wordFadeProgress) / fadeRange;
                gsap.set(word, { opacity: wordOpacity });
              }
            });
          } else if (progress < 0.6) {
            gsap.set(introHeaderSplit.words, { opacity: 1 });
          } else if (progress > 0.75) {
            gsap.set(introHeaderSplit.words, { opacity: 0 });
          }
        }

        if (outroHeaderSplit && outroHeaderSplit.words.length > 0) {
          if (progress >= 0.8 && progress <= 0.95) {
            const outroRevealProgress = (progress - 0.8) / 0.15;
            const totalWords = outroHeaderSplit.words.length;

            outroHeaderSplit.words.forEach((word, index) => {
              const wordRevealProgress = index / totalWords;
              const fadeRange = 0.1;

              if (outroRevealProgress >= wordRevealProgress + fadeRange) {
                gsap.set(word, { opacity: 1 });
              } else if (outroRevealProgress <= wordRevealProgress) {
                gsap.set(word, { opacity: 0 });
              } else {
                const wordOpacity =
                  (outroRevealProgress - wordRevealProgress) / fadeRange;
                gsap.set(word, { opacity: wordOpacity });
              }
            });
          } else if (progress < 0.8) {
            gsap.set(outroHeaderSplit.words, { opacity: 0 });
          } else if (progress > 0.95) {
            gsap.set(outroHeaderSplit.words, { opacity: 1 });
          }
        }
      },
    });
  }
});

document.addEventListener('DOMContentLoaded', () => {

  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.create({
    trigger: ".tagger-wrap",
    start: "top bottom",
    end: "top 20%",
    scrub: 1,
    onUpdate: (self) => {
      const headers = document.querySelectorAll(".tag-header");
      gsap.set(headers[0], { x: `${100 - self.progress * 100}%` });
      gsap.set(headers[1], { x: `${-100 + self.progress * 100}%` });
      gsap.set(headers[2], { x: `${100 - self.progress * 100}%` });
    },
  });

  // ScrollTrigger.create({
  //   trigger: ".tagger-wrap",
  //   start: "top top",
  //   end: `+=${window.innerHeight * 2}`,
  //   pin: true,
  //   scrub: 1,
  //   // pinSpacing: false, 
  //   onUpdate: (self) => {
  //     const headers = document.querySelectorAll(".tag-header");

  //     if(self.progress <=0.5){
  //       const yProgress = self.progress / 0.5;
  //       gsap.set(headers[0], { y: `${yProgress * 100}%`});
  //       gsap.set(headers[2], { y: `${yProgress * -100}%`});
  //     } else{
  //       gsap.set(headers[0], { y: "100%" });
  //       gsap.set(headers[2], { y: "-100%" });

  //       const scaleProgress = (self.progress - 0.5) / 0.5;
  //       const minScale = window.innerWidth <=1000 ? 0.3 : 0.1;
  //       const scale = 1 - scaleProgress * (1 - minScale);

  //       headers.forEach((header) => gsap.set(header, { scale }));
  //     }
  //   },
  // });
});


gsap.registerPlugin(SplitText, ScrollTrigger);

document.fonts.ready.then(() => {
  const quote = document.querySelector("#quote");
  if (!quote) return;

  // Split text into lines
  const splitText = new SplitText(quote, {
    type: "lines",
    linesClass: "split-line"
  });

  gsap.set(quote, { perspective: 400 });

  // Animate when fully in view
  gsap.from(splitText.lines, {
    scrollTrigger: {
      trigger: quote,
      start: "top 100%",   // element enters bottom of viewport
      end: "bottom 0%",    // fully in view
      toggleActions: "play none none none",
      once: true,          // play only once
      markers: false       // turn to true for debugging
    },
    duration: 1.5,
    opacity: 0,
    x: -100,
    stagger: 0.1,
    ease: "expo.out"
  });
});

const balans = document.querySelector(".balans_span");

if (balans) {
  let wiggleInterval = null;
  let angle = -4;
  let direction = 1;

  // Function to start wiggling
  const startWiggle = () => {
    if (wiggleInterval) return; // avoid duplicates

    wiggleInterval = setInterval(() => {
      // toggle direction each interval
      direction *= -1;
      angle = direction * 4;

      balans.style.transition = "transform 1s ease-in-out";
      balans.style.transform = `translateY(-20px) rotate(${angle}deg)`;
    }, 2000); // change direction every 2s
  };

  // Function to stop wiggling
  const stopWiggle = () => {
    clearInterval(wiggleInterval);
    wiggleInterval = null;
    balans.style.transition = "transform 0.5s ease-in-out";
    balans.style.transform = "translateY(-20px) rotate(-4deg)";
  };

  // Observe visibility
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          startWiggle();
        } else {
          stopWiggle();
        }
      });
    },
    { threshold: 0.5 } // visible at least 50%
  );

  observer.observe(balans);
}


document.addEventListener("DOMContentLoaded", () => {
  const listItems = document.querySelectorAll(".layout-Listitem");

  let targetX = 0, targetY = 0;     // target position from cursor
  let currentX = 0, currentY = 0;   // actual rendered position
  const gap = 12;                   // pixels above cursor
  const ease = 0.12;                // smaller = smoother glide

  let activeFloatingImage = null;

  function lerp(a, b, n) {
    return a + (b - a) * n;
  }

  // Track cursor globally
  window.addEventListener("mousemove", (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
  });

  // Move each floating image to body & bind hover events
  listItems.forEach(item => {
    const innerFloating = item.querySelector(".porject-floatingImage");

    if (innerFloating) {
      document.body.appendChild(innerFloating);
    }

    item.addEventListener("mouseenter", () => {
      activeFloatingImage = innerFloating;
      activeFloatingImage.style.display = "block";
    });

    item.addEventListener("mouseleave", () => {
      if (activeFloatingImage) {
        activeFloatingImage.style.display = "none";
        activeFloatingImage = null;
      }
    });
  });

  // Animation loop with lerp
  function animate() {
    // Smooth follow effect
    currentX = lerp(currentX, targetX, ease);
    currentY = lerp(currentY, targetY, ease);

    if (activeFloatingImage) {
      activeFloatingImage.style.transform =
        `translate(${currentX}px, ${currentY - gap}px) translate(-50%, -100%)`;
    }

    requestAnimationFrame(animate);
  }
  animate();
});

const menuBtn = document.querySelector('.secondary-menu');
const mobileMenu = document.querySelector('.mobile-floating-menu');

menuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('active');
});

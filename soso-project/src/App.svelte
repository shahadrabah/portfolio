<script>
  import { currentPage, navigate } from "./router";
  import gsap from "gsap";
  import { ScrollTrigger } from "gsap/ScrollTrigger";
  import { onMount , afterUpdate } from "svelte";
import './app.css';


  

  gsap.registerPlugin(ScrollTrigger);

  const goAbout = () => navigate("about");
  const goExperience = () => navigate("experience");
  // هذا يشتغل أول مرة ينرندر الملف
  onMount(() => {
    console.log("App mounted");
  });



  let showAlbum = false; // ضروري للصور
 if ($currentPage === "gallery") {
      setTimeout(() => {
        gsap.killTweensOf(".gallery-img");
        gsap.set(".gallery-img", { opacity: 0, y: 80, rotateY: -180 });
        gsap.to(".gallery-img", { y: 0, opacity: 1, rotateY: 0, duration: 1.2, stagger: 0.2, ease: "back.out(1.7)" });
        gsap.to(".gallery-img", { scale: 1.05, rotation: 5, yoyo: true, repeat: -1, duration: 2, ease: "power1.inOut", stagger: { each: 0.3, repeat: -1 } });
      }, 0);
    }



    
    // ---------- Hero Page ----------
   afterUpdate(() => {
    // حركة الصورة مع ScrollTrigger
    gsap.from(".hero-image", {
      scrollTrigger: { trigger: ".hero-image", start: "top 80%" },
      x: -120,
      opacity: 0,
      duration: 1.4,
      ease: "power3.out"
    });

    // حركة الكتابة (typing effect)
    const text = document.querySelector(".hero-title");
    if (text) {
      const full = text.innerText;
      text.innerText = "";
      let i = 0;
      const typing = setInterval(() => {
        text.innerText += full[i];
        i++;
        if (i === full.length) clearInterval(typing);
      }, 60);
    }

    // حركة الزر (pulse)
    gsap.to(".hero-btn", {
      scale: 1.06,
      repeat: -1,
      yoyo: true,
      duration: 1.2,
      ease: "power1.inOut"
    });
  });
    // ---------- About Page ----------
    gsap.from(".about-title", { y: -50, opacity: 0, duration: 1.2, ease: "bounce.out" });
    gsap.from(".about-text", { y: 40, opacity: 0, duration: 1.0, stagger: 0.2, ease: "power3.out" });
    gsap.from(".about-img", {
      scrollTrigger: { trigger: ".about-img", start: "top 85%" },
      scale: 0.85,
      opacity: 0,
      duration: 1.2,
      ease: "power2.out",
      stagger: 0.25
    });

  afterUpdate(() => {
      if ($currentPage === "about") {
        // تشغيل الحركات عند الدخول للصفحة
        gsap.to(".floating-cpp", { x: "100vw", duration: 25, repeat: -1, ease: "linear" });
        gsap.to(".floating-js",  { x: "100vw", duration: 30, repeat: -1, ease: "linear" });
        gsap.to(".floating-css", { x: "100vw", duration: 35, repeat: -1, ease: "linear" });
        gsap.to(".floating-html",{ x: "100vw", duration: 40, repeat: -1, ease: "linear" });
      } else {
        // إيقاف الحركات عند الخروج من الصفحة
        gsap.killTweensOf(".floating-cpp");
        gsap.killTweensOf(".floating-js");
        gsap.killTweensOf(".floating-css");
        gsap.killTweensOf(".floating-html");
      }
    });


   
    // ---------- Experience Page ----------
  afterUpdate(() => {
    if ($currentPage === "experience") {
      // انتظر اكتمال DOM قبل تشغيل GSAP
      setTimeout(() => {
        const texts = document.querySelectorAll(".exp-text");
        const imgs  = document.querySelectorAll(".exp-img");

        // إذا ماكو عناصر، لا تشغل شيء
        if (!texts.length && !imgs.length) return;

        // أوقف أي حركة قديمة
        gsap.killTweensOf(texts);
        gsap.killTweensOf(imgs);

        // إعادة تعيين النصوص
        gsap.set(texts, { opacity: 0, y: 60, rotateX: -45, transformPerspective: 800 });

        // دخول النصوص
        gsap.to(texts, {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 1.1,
          stagger: 0.2,
          ease: "back.out(1.7)"
        });

        // إعادة تعيين الصور
        gsap.set(imgs, { opacity: 0, y: 80, rotateY: -180, transformPerspective: 800 });

        // دخول الصور مع دوران حول نفسها
        gsap.to(imgs, {
          y: 0,
          opacity: 1,
          rotateY: 0,
          duration: 1.3,
          stagger: 0.25,
          ease: "back.out(1.7)"
        });

        // حركة مستمرة للصور (نبض + دوران خفيف)
        gsap.to(imgs, {
          scale: 1.05,
          rotation: 3,
          yoyo: true,
          repeat: -1,
          duration: 2.2,
          ease: "power1.inOut",
          stagger: { each: 0.35, repeat: -1 }
        });
      }, 0);
    }
  });
// graphic design
 afterUpdate(() => {
    if ($currentPage === "gallery") {
      setTimeout(() => {
        // أوقف أي حركة قديمة قبل تشغيل الجديدة
        gsap.killTweensOf(".gallery-img");

        // إعادة تعيين الصور
        gsap.set(".gallery-img", { opacity: 0, y: 80, rotateY: -180 });

        // حركة دخول مع دوران حول نفسها
        gsap.to(".gallery-img", {
          y: 0,
          opacity: 1,
          rotateY: 0,
          duration: 1.2,
          stagger: 0.2,
          ease: "back.out(1.7)"
        });

        // حركة مستمرة (تكبير/تصغير + دوران خفيف)
        gsap.to(".gallery-img", {
          scale: 1.05,
          rotation: 5,
          yoyo: true,
          repeat: -1,
          duration: 2,
          ease: "power1.inOut",
          stagger: { each: 0.3, repeat: -1 }
        });
      }, 0);
    }
  });


//after graduation 
 afterUpdate(() => {
    if ($currentPage === "postgraduate") {
      setTimeout(() => {
        // أوقف أي حركة قديمة قبل تشغيل الجديدة
        gsap.killTweensOf(".postgrad-text");
        gsap.killTweensOf(".postgrad-card");
        gsap.killTweensOf(".grad-img");
        gsap.killTweensOf(".postgrad-btn");

        // إعادة تعيين العناصر
        gsap.set(".postgrad-text", { opacity: 0, y: 50 });
        gsap.set(".postgrad-card", { opacity: 0, scale: 0.8 });
        gsap.set(".grad-img", { opacity: 0, y: 100, rotate: -5 });
        gsap.set(".postgrad-btn", { opacity: 0, y: 40 });

        // حركة النصوص
        gsap.to(".postgrad-text", {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          stagger: 0.2,
        });

        // حركة البطاقة
        gsap.to(".postgrad-card", {
          scale: 1,
          opacity: 1,
          duration: 1,
          ease: "back.out(1.7)",
          delay: 0.5,
        });

        // حركة الصورة (قفزة playful)
        gsap.to(".grad-img", {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: "bounce.out",
          delay: 1,
        });

        // حركة مستمرة للصورة (تكبير/تصغير + دوران خفيف)
        gsap.to(".grad-img", {
          scale: 1.05,
          rotation: 3,
          yoyo: true,
          repeat: -1,
          duration: 2,
          ease: "power1.inOut",
        });

        // حركة الزر
        gsap.to(".postgrad-btn", {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "back.out(1.7)",
          delay: 1.2,
        });
      }, 0);
    }
  });



 const languages = ["HTML", "CSS", "JavaScript", "Python", "C++", "Svelte", "Tailwind", "GSAP"];
 

  afterUpdate(() => {
    if ($currentPage === "contact") {
      setTimeout(() => {
        const langElements = gsap.utils.toArray(".lang");

        gsap.killTweensOf(langElements);

        langElements.forEach((el) => {
          const parentW = el.parentElement.offsetWidth;
          const parentH = el.parentElement.offsetHeight;

          // إعادة تعيين داخل حدود الـ div
          gsap.set(el, {
            x: () => Math.random() * parentW - parentW / 2,
            y: () => Math.random() * parentH - parentH / 2,
            opacity: 0,
            scale: 0.8,
            rotation: () => Math.random() * 360
          });

          // حركة دخول
          gsap.to(el, {
            opacity: 1,
            scale: 1,
            duration: 1,
            ease: "back.out(1.7)"
          });

          // حركة عشوائية مستمرة داخل حدود الـ div
          gsap.to(el, {
            x: () => Math.random() * parentW - parentW / 2,
            y: () => Math.random() * parentH - parentH / 2,
            rotation: () => Math.random() * 360,
            duration: 1.5, // أبطأ شوي حتى تبين الحركة
            ease: "power1.inOut",
            repeat: -1,
            yoyo: true
          });
        });
      }, 0);
    }
  });



if ($currentPage === "contact") {
      setTimeout(() => {
        const langElements = gsap.utils.toArray(".lang");
        langElements.forEach((el) => {
          const parentW = el.parentElement.offsetWidth;
          const parentH = el.parentElement.offsetHeight;
          gsap.set(el, {
            x: Math.random() * parentW - parentW / 2,
            y: Math.random() * parentH - parentH / 2,
            opacity: 0,
            scale: 0.8,
            rotation: Math.random() * 360
          });
          gsap.to(el, { opacity: 1, scale: 1, duration: 1, ease: "back.out(1.7)" });
          gsap.to(el, { x: Math.random() * parentW - parentW / 2, y: Math.random() * parentH - parentH / 2, rotation: Math.random() * 360, duration: 1.5, ease: "power1.inOut", repeat: -1, yoyo: true });
        });
      }, 0);
    }
  let photoImages = [
  "/src/assets/gal1.jpg",
  "/src/assets/gal2.jpg",
  "/src/assets/gal3.jpg",
  "/src/assets/gal4.jpg",
  "/src/assets/gal5.jpg",
  "/src/assets/gal6.jpg"
];



  let images = [
    "/src/assets/img/1.jpg",
        "/src/assets/img/2.jpg",
    "/src/assets/img/3.jpg",
        "/src/assets/img/4.jpg",
            "/src/assets/img/5.jpg",
        "/src/assets/img/6.jpg",

            "/src/assets/img/7.jpg",

                "/src/assets/img/8.jpg",

                    "/src/assets/img/9.jpg",

                        "/src/assets/img/10.jpg",
    "/src/assets/img/11.jpg",

        "/src/assets/img/12.jpg",

            "/src/assets/img/13.jpg",

                "/src/assets/img/14.jpg",

                    "/src/assets/img/15.jpg",

                        "/src/assets/img/16.jpg",

                            "/src/assets/img/17.jpg",

                                "/src/assets/img/18.jpg",

                                    "/src/assets/img/19.jpg",

                                        "/src/assets/img/20.jpg",

   "/src/assets/img/21.jpg",
      "/src/assets/img/22.jpg",
         "/src/assets/img/23.jpg",


    

  ];

 let current = 0;

  function next() {
    current = (current + 1) % images.length;
  }

  function prev() {
    current = (current - 1 + images.length) % images.length;
  }

  onMount(() => {
    gsap.from(".gallery img", {
      y: 50,
      opacity: 0,
      stagger: 0.2,
      duration: 0.8,
      ease: "power3.out"
    });
  });

</script>




<main class="h-screen w-full bg-gray-900 text-white overflow-hidden">

  <!-- HOME PAGE -->
  {#if $currentPage === "home"}
    <section class="min-h-screen grid md:grid-cols-2 gap-10 px-10 md:px-20 items-center">
      <div class="flex justify-center">
    <img
  src="/src/assets/profile.jpg"
  alt="Me"
  class="hero-image w-72 md:w-96 rounded-2xl shadow-xl grayscale hover:grayscale-0 transition duration-500 border-4 border-pink-500"
/>

      </div>

      <div class="space-y-6 flex flex-col justify-center">
        <h1 class="hero-title text-5xl md:text-6xl font-extrabold leading-tight text-pink-400">
          My Portfolio
        </h1>

        <p class="hero-text text-gray-600 md:w-3/4">
          Welcome to my creative space. Explore my work, skills and personal journey.
        </p>

        <button
          class="hero-btn bg-white text-gray-900 px-6 py-3 rounded-xl font-semibold shadow-lg transition
                 hover:bg-pink-500 hover:text-white hover:shadow-pink-400/70 hover:shadow-xl hover:blur-[1px]"
          on:click={goAbout}
        >
          My Information
        </button>
      </div>
    </section>
  {/if}

  <!-- ABOUT PAGE -->
  {#if $currentPage === "about"}
    <section class="relative min-h-screen flex flex-col items-center justify-center space-y-8 px-10 md:px-20 overflow-hidden">
      <h1 class="about-title text-5xl md:text-6xl font-extrabold text-pink-400">Shuhad Rabah Awad</h1>
      <p class="about-text text-2xl text-gray-900">was born 10-01-1991</p>
      <p class="about-text text-2xl text-gray-900">Bachelor in Computer Engineering Technology, Central University</p>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-10 mt-10">
        <img
          src="/src/assets/photo1.jpg"
          alt="صورة 1"
          class="about-img w-80 h-80 object-cover rounded-2xl border-4 border-pink-400 shadow-lg transition duration-500 hover:scale-105 hover:rotate-1"
        />
        <img
          src="/src/assets/photo2.jpg"
          alt="صورة 2"
          class="about-img w-80 h-80 object-cover rounded-2xl border-4 border-pink-400 shadow-lg transition duration-500 hover:scale-105 hover:-rotate-1"
        />
      </div>

      <div class="flex justify-center mt-10">
       <button
  class="bg-pink-500 hover:bg-pink-600 text-black px-8 py-4 rounded-xl font-semibold shadow-lg transition
         hover:text-white hover:shadow-pink-400/70 hover:shadow-xl hover:blur-[1px]"
  on:click={goExperience}
>
  Experience
</button>
      </div>

      <div class="floating-cpp absolute top-1/4 left-0 text-5xl font-extrabold text-pink-500 opacity-20 pointer-events-none">C++</div>
      <div class="floating-js absolute top-1/2 left-0 text-5xl font-extrabold text-blue-400 opacity-20 pointer-events-none">JavaScript</div>
      <div class="floating-css absolute top-2/3 left-0 text-5xl font-extrabold text-yellow-400 opacity-20 pointer-events-none">CSS</div>
      <div class="floating-html absolute top-3/4 left-0 text-5xl font-extrabold text-green-400 opacity-20 pointer-events-none">HTML</div>
    </section>
  {/if}

  <!-- EXPERIENCE PAGE -->
  {#if $currentPage === "experience"}
    <section class="min-h-screen flex flex-col items-center justify-center space-y-8 px-10 md:px-20">
      <h1 class="page-title text-5xl font-extrabold text-pink-400">My previous experience and certifications</h1>

      <div class="space-y-4 mt-6">
        <p class="exp-text text-lg text-gray-900">
          I worked at Aziz Engineering Library in typesetting and teaching Microsoft Office programs.
        </p>
        <p class="exp-text text-lg text-gray-900">
          I worked at Al-Ritaj Institute teaching English and computer skills.
        </p>
        <p class="exp-text text-lg text-gray-900">
          I worked at Al-Mutanabbi Street Printing Press in book cover design and other printed materials.
        </p>
        <p class="exp-text text-lg text-gray-900">
          I also have a certificate in C# programming with SQL Server and in graphic design using Photoshop and Illustrator.
        </p>
      </div>

      <div class="flex flex-col md:flex-row gap-6 mt-10 ">
        <img src="/src/assets/exp1.jpg" class="exp-img w-80 h-80 object-cover rounded-2xl border-4 border-pink-400 shadow-lg cursor-pointer" />
        <img src="/src/assets/exp2.jpg" class="exp-img w-80 h-80 object-cover rounded-2xl border-4 border-pink-400 shadow-lg cursor-pointer" />
        <img src="/src/assets/exp3.jpg" class="exp-img w-80 h-80 object-cover rounded-2xl border-4 border-pink-400 shadow-lg cursor-pointer" />
      </div> 

      <!-- زر يوديك للصور -->
      <button
        class="bg-pink-500 hover:bg-pink-600 text-white px-8 py-4 rounded-xl font-semibold shadow-lg transition
               hover:shadow-pink-400/70 hover:shadow-xl hover:blur-[1px]"
        on:click={() => navigate("gallery")}
      >
       Examples of my work
      </button>

     
    </section>
  {/if}

  <!-- GALLERY PAGE -->
  {#if $currentPage === "gallery"}
<section class="min-h-screen flex flex-col items-center px-6 py-10 bg-gradient-to-br from-[#F5EBDD] via-[#D2B48C] to-[#C0A080] text-[#3E2F2F]">
 

  <!-- شبكة الصور -->
 {#if $currentPage === "gallery"}
    <section class="min-h-screen flex flex-col items-center px-6 py-10 bg-gradient-to-br from-[#F5EBDD] via-[#D2B48C] to-[#C0A080] text-[#3E2F2F]">
      <h1 class="text-5xl font-extrabold text-pink-400 mb-6">Examples of graphic design</h1>
      <div class="gallery-grid grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mb-10 p-8 rounded-xl bg-gradient-to-br from-[#F5EBDD] via-[#D2B48C] to-[#C0A080]">
        <a href="/src/assets/g1.jpg" target="_blank"><img src="/src/assets/g1.jpg" alt="g1" class="w-64 h-64 rounded-xl object-cover shadow-lg border border-pink-400 gallery-img" /></a>
        <a href="/src/assets/g2.jpg" target="_blank"><img src="/src/assets/g2.jpg" alt="g2" class="w-64 h-64 rounded-xl object-cover shadow-lg border border-pink-400 gallery-img" /></a>
        <a href="/src/assets/g3.jpg" target="_blank"><img src="/src/assets/g3.jpg" alt="g3" class="w-64 h-64 rounded-xl object-cover shadow-lg border border-pink-400 gallery-img" /></a>
        <a href="/src/assets/g4.jpg" target="_blank"><img src="/src/assets/g4.jpg" alt="g4" class="w-64 h-64 rounded-xl object-cover shadow-lg border border-pink-400 gallery-img" /></a>
        <a href="/src/assets/g5.jpg" target="_blank"><img src="/src/assets/g5.jpg" alt="g5" class="w-64 h-64 rounded-xl object-cover shadow-lg border border-pink-400 gallery-img" /></a>
        <a href="/src/assets/g6.jpg" target="_blank"><img src="/src/assets/g6.jpg" alt="g6" class="w-64 h-64 rounded-xl object-cover shadow-lg border border-pink-400 gallery-img" /></a>
        <a href="/src/assets/g7.jpg" target="_blank"><img src="/src/assets/g7.jpg" alt="g7" class="w-64 h-64 rounded-xl object-cover shadow-lg border border-pink-400 gallery-img" /></a>
        <a href="/src/assets/g8.jpg" target="_blank"><img src="/src/assets/g8.jpg" alt="g8" class="w-64 h-64 rounded-xl object-cover shadow-lg border border-pink-400 gallery-img" /></a>
      </div>
      <button class="bg-pink-500 hover:bg-pink-600 text-black px-8 py-4 rounded-xl font-semibold shadow-lg transition hover:shadow-pink-400/70 hover:shadow-xl hover:blur-[1px]" on:click={() => navigate("postgraduate")}>Postgraduate</button>
    </section>
  {/if}

  <!-- زر رجوع صار جوه الصور -->
  <button
    class="bg-pink-500 hover:bg-pink-600 text-black px-8 py-4 rounded-xl font-semibold shadow-lg transition
           hover:shadow-pink-400/70 hover:shadow-xl hover:blur-[1px]"
    on:click={() => navigate("postgraduate")}
  >
   postgraduate
  </button>
</section>

  {/if}

{#if $currentPage === "postgraduate"}
  <section class="min-h-screen flex flex-col items-center justify-center space-y-12 px-10 md:px-20">
    
    <h1 class="postgrad-text text-6xl font-extrabold text-pink-400">
      Postgraduate Studies
    </h1>
    
    <!-- البطاقة أكبر -->
    <div class="postgrad-card bg-gray-800 p-10 md:p-14 rounded-2xl shadow-2xl border-t-4 border-pink-500 max-w-2xl w-full text-center mb-0">
      <h2 class="postgrad-text text-3xl md:text-4xl font-bold mb-6 text-white">
        Master's in Computer Engineering
      </h2>
      <p class="postgrad-text text-lg md:text-xl text-gray-300">
        From <strong>Altinbas International University</strong>, Istanbul, Turkey
      </p>
      <p class="postgrad-text text-xl md:text-2xl font-semibold text-pink-300 mt-4">
        With an <strong>Excellent</strong> grade.
      </p>
    </div>

    <!-- صورة التخرج -->
    <div class="mt-10 ">
      <img 
        src="/src/assets/graduation.jpg"
        alt="Graduation Photo" 
        class="rounded-xl border-4 border-pink-300 shadow-lg transform rotate-3 hover:rotate-0 transition duration-500 ease-in-out"
      />
    </div>
    
    <!-- الزر صاعد شوية -->
    <div class="flex justify-center mb-6">
   <button
  class="bg-pink-500 hover:bg-pink-600 text-black ..."
  on:click={() => navigate("contact")}
>
  contact
</button>
    </div>
  </section>
{/if}
{#if $currentPage === "contact"}
  <section class="min-h-screen flex flex-col items-center justify-center px-10 md:px-20  border-2 border-red-500">
   
<h1 class="text-7xl font-extrabold text-pink-500 mb-10 drop-shadow-[0_0_14px_rgba(255,105,180,0.6)]">
  Contact 
</h1>


<div class="w-full flex items-center justify-center mt-10 mb-10">
  <div class="bg-pink-200/60 border border-pink-500 rounded-[40px] p-8 shadow-xl
              backdrop-blur-sm w-[90%] md:w-[70%] lg:w-[50%]">

    <p class="text-3xl text-gray-900 font-semibold mb-3">
      Email: <span class="text-pink-600 font-bold">shahad@example.com</span>
    </p>

    <p class="text-3xl text-gray-900 font-semibold mb-3">
      Phone: <span class="text-pink-600 font-bold">+964 770 000 0000</span>
    </p>

    <p class="text-3xl text-gray-900 font-semibold">
      Location: <span class="text-pink-600 font-bold">Baghdad, Iraq</span>
    </p>

  </div>
</div>

      <div class="languages mt-10 grid grid-cols-2 md:grid-cols-4 gap-6 w-full">
        {#each languages as lang}
          <div class="lang bg-white text-pink-500 font-bold text-xl py-4 rounded-xl shadow-lg text-center cursor-pointer w-50 hover:shadow-[0_0_20px_5px_rgba(255,105,180,0.8)]
         hover:backdrop-blur-sm hover:scale-105 border - pink-500">{lang}</div>
        {/each}
      </div>
      <button 
  on:click={() => navigate("photo")}
  class="mt-6 px-8 py-4 bg-pink-500 text-white font-bold text-2xl rounded-2xl 
         hover:scale-110 transition-all duration-300 
         hover:shadow-[0_0_20px_5px_rgba(255,105,180,0.8)]">
  Go to Photo
</button>

  </section>
{/if}

{#if $currentPage === "photo"}
  <section class="min-h-screen flex flex-col items-center justify-center px-10 md:px-20">

    <h1 class="text-6xl font-extrabold text-pink-500 mb-10 drop-shadow-[0_0_14px_rgba(255,105,180,0.6)]">
      Photo Gallery
    </h1>

    <!-- زر للانتقال للقسم الجديد -->
    <button 
      class="mb-10 px-6 py-3 bg-pink-500 text-white font-bold rounded-2xl shadow-lg hover:bg-pink-600 transition-all duration-300"
      on:click={() => navigate("smallGallery")}
    >
      عرض صور إضافية
    </button>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-10 w-full">
      {#each photoImages as img}
        <div class="overflow-hidden rounded-3xl shadow-xl cursor-pointer h-64 relative">
          <img src={img} 
               class="w-full h-full object-contain scale-95 hover:scale-115 transition-transform duration-500" />
        </div>
      {/each}
    </div>
    

  </section>
{/if}




{#if $currentPage === "smallGallery"}


<div class="min-h-screen bg-gradient-to-b from-pink-100 to-beige-100 flex flex-col items-center justify-center p-6">
  <!-- الصور -->
  <div class="relative w-[500px] h-[400px] mb-10">
    {#each images as src, i}
      <img
        src={src}
        alt="photo"
        class={`absolute top-0 left-0 w-full h-full object-cover rounded-2xl shadow-lg transition-all duration-500 ${
          i === current ? "active z-10" : "inactive z-0 opacity-60"
        }`}
        style={`transform: translateY(${(i - current) * 60}px);`}
      />
    {/each}
  </div>

  <!-- الأزرار -->
  <div class="relative z-20 flex gap-6 mt-4">
    <button
      on:click={prev}
      class="bg-pink-500 text-white px-6 py-2 rounded-full shadow hover:bg-pink-600 transition"
    >
     up
    </button>
    <button
      on:click={next}
      class="bg-pink-500 text-white px-6 py-2 rounded-full shadow hover:bg-pink-600 transition"
    >
     down
    </button>
  </div>
</div>
{/if}


</main>

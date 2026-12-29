// const PASSWORD = "5102007";

// const inputs = [...document.querySelectorAll(".password input")];

// const login = document.getElementById("login");
// const story = document.getElementById("story");
// const ending = document.getElementById("ending");

// const music = document.getElementById("music");

// const letterText = document.getElementById("letterText");
// const textWindow = document.querySelector(".text-window");
// const nextButton = document.getElementById("nextButton");

// const heartTransition = document.getElementById("heartTransition");

// const photoViewer = document.getElementById("photoViewer");
// const openPhoto = document.getElementById("openPhoto");
// const closePhoto = document.getElementById("closePhoto");

// const letter = `13 ديسمبر 2023 طبعا فاكره التاريخ ده وانا كمان فاكره من حوالي1,205 يوم بالظبط بدات اكلمك وكنت في فرحه متتوصفش حبيت اقلك ان سنه جديده جايه و واحده عديت وانا لسه و هفضل احبك وكل يوم بيعدي بيكون بحبك اكتر من اللي قبله صحيح بنزعل من بعض صحيح يمكن سبنا بعض فترات كتيره  بس حتي في الفترات دي مفرقتيش بالي كل مره كنا بنتكلم فيها بتتخزن جوايا وبتكون من احلي زكريات حياتي ولما بتقوليلي انك فرحانه قنبله دوبامين انفجرت فيا بفرح بشكل غير طبيعي فرحتك بنسبالي حاجه كبيره مش ناسي ولا مره قبلتك في الشارع مش ناسي عيونك اللي كنت بسرح فيهم مش ناسي اول مره قابلتك فيها مش ناسي اوله مره اتكلمت فيها معاكي في الواقع مش الشات كانت في يوم عيد الكشافه قربت منك خالص كنت مبسوط ساعتها سنه جديده داخله وانتي معايا و منوره حياتي وبامانه مش فرقلي حاجه غير وجودك و انبساطك وفرحتك لسه قدامنا مشوار و ذكريات مستنيانا كتير انا هفضل احبك صحيح بزعل منك وبيكون نفسي امسك اعجنك 😂😂 بس برضو يعني في الاول و الاخر مراتي مقدرش اتكلم علشان انتي بطتي البيضه اللي بحبها😂❤️يارب يقلبي نكمل سوا و تبقي مراتي قدام الناس علشان ابوسك براحتي اصل الموضوع ده معصبني شويه 😂ونخرج سوا ونتفسح وابص في عيونك والله عيونك عسل بتوه لما ابص فيهم متزعليش مني لو فمره زعلتك او دايقتك انا بحبك وبيكون غصب عني وفي الاول والاخر انتي ايه.....مراتي يعني براحتي 😂😂بهزر معاكي يقلبي هو ايوا مراتي وكل حاجه بس ميمنعش اني ازعلك شويه صغيرين صح؟😂😂😂 بحبك ينور عيني و روح قلبي من جوا احلي ساسو سمعتها منك واحلي اسم والله مكنتش اتوقع اني القا دلع لاسمي بس البركه فيكي يروحي😂❤️صحيح اول مره سمعته فيها كنتي عايزه تقومي تخبطيني باي حاجه جمبك بس ده ميمنعش اننا حبايب برضو صح ولا ايه😂😂هو صح صح من غير ما تقولي المهم انا كنت عايز اقلك انك انتي مراتي حبيبتي وبحبك يا احلي رشروشتي في الدنيا كلها وبرضو هسمي بنتي رشا 😂❤️ `;

// let unlocked = false;
// let counterTimer = null;

// let letterAnimationId = null;
// let autoTransitionTimer = null;
// let transitionTimer = null;

// let transitionRunning = false;

// /* PASSWORD */

// inputs.forEach((input, index) => {
//   input.addEventListener("input", () => {
//     input.value = input.value.replace(/\D/g, "").slice(0, 1);

//     if (input.value && index < inputs.length - 1) {
//       inputs[index + 1].focus();
//     }

//     if (inputs.every((item) => item.value !== "")) {
//       unlock();
//     }
//   });

//   input.addEventListener("keydown", (event) => {
//     if (event.key === "Backspace" && !input.value && index > 0) {
//       inputs[index - 1].focus();
//     }
//   });
// });

// if (inputs.length > 0) {
//   inputs[0].focus();
// }

// function unlock() {
//   if (unlocked) return;

//   const enteredPassword = inputs.map((input) => input.value).join("");

//   if (enteredPassword !== PASSWORD) {
//     document.getElementById("error").textContent =
//       "اسمله عليكي يمي مش عارفه الباسورد اكتب باسورد تلفوني 😂😂";

//     inputs.forEach((input) => (input.value = ""));
//     inputs[0].focus();
//     return;
//   }

//   unlocked = true;

//   document.getElementById("error").textContent = "";

//   login.classList.add("hidden");
//   story.classList.remove("hidden");

//   if (music) {
//     music.volume = 0.45;

//     music.play().catch(() => {
//       console.log("المتصفح يحتاج تفاعلًا للسماح بتشغيل الموسيقى.");
//     });
//   }

//   startLetter();
// }

// /* STOP LETTER ANIMATION */

// function stopLetter() {
//   if (letterAnimationId !== null) {
//     cancelAnimationFrame(letterAnimationId);
//     letterAnimationId = null;
//   }

//   if (autoTransitionTimer !== null) {
//     clearTimeout(autoTransitionTimer);
//     autoTransitionTimer = null;
//   }
// }

// /* LETTER ANIMATION */

// function startLetter() {
//   stopLetter();

//   if (!letterText || !textWindow) {
//     console.error("لم يتم العثور على عناصر الرسالة في HTML");
//     return;
//   }

//   transitionRunning = false;

//   document.getElementById("hint").textContent = "اقرأ الكلام براحتك ❤️";

//   nextButton.classList.add("hidden");

//   letterText.textContent = letter;

//   letterText.style.transition = "none";
//   letterText.style.opacity = "1";
//   letterText.style.transform = "translateY(0)";

//   // انتظار المتصفح حتى يحسب أبعاد النص
//   requestAnimationFrame(() => {
//     if (story.classList.contains("hidden")) return;

//     const windowHeight = textWindow.clientHeight;
//     const textHeight = letterText.scrollHeight;

//     console.log("Window height:", windowHeight);
//     console.log("Text height:", textHeight);

//     const startPosition = windowHeight;
//     const endPosition = -textHeight;

//     letterText.style.transform = `translateY(${startPosition}px)`;

//     const duration = 120000;
//     const startDelay = 1000;

//     const startTime = performance.now() + startDelay;

//     function animate(now) {
//       if (story.classList.contains("hidden")) {
//         letterAnimationId = null;
//         return;
//       }

//       if (now < startTime) {
//         letterAnimationId = requestAnimationFrame(animate);
//         return;
//       }

//       const progress = Math.min((now - startTime) / duration, 1);

//       const position = startPosition + (endPosition - startPosition) * progress;

//       letterText.style.transform = `translateY(${position}px)`;

//       if (progress < 1) {
//         letterAnimationId = requestAnimationFrame(animate);
//       } else {
//         letterAnimationId = null;

//         letterText.style.opacity = "0";

//         document.getElementById("hint").textContent = "انتهت الرسالة ❤️";

//         nextButton.classList.remove("hidden");

//         autoTransitionTimer = setTimeout(() => {
//           if (!transitionRunning && !story.classList.contains("hidden")) {
//             goToPhotoPage();
//           }
//         }, 800);
//       }
//     }

//     letterAnimationId = requestAnimationFrame(animate);
//   });
// }

// /* MANUAL NEXT BUTTON */

// nextButton.addEventListener("click", () => {
//   goToPhotoPage();
// });

// /* HEART TRANSITION */

// function goToPhotoPage() {
//   if (transitionRunning || story.classList.contains("hidden")) {
//     return;
//   }

//   transitionRunning = true;

//   stopLetter();

//   heartTransition.classList.remove("hidden");

//   transitionTimer = setTimeout(() => {
//     story.classList.add("hidden");
//     ending.classList.remove("hidden");

//     updateCounter();

//     if (!counterTimer) {
//       counterTimer = setInterval(updateCounter, 1000);
//     }

//     transitionTimer = setTimeout(() => {
//       heartTransition.classList.add("hidden");
//       transitionRunning = false;
//       transitionTimer = null;
//     }, 200);
//   }, 1500);
// }

// /* COUNTER */

// function updateCounter() {
//   const startDate = new Date(2023, 8, 13, 0, 0, 0);

//   let totalSeconds = Math.floor((Date.now() - startDate.getTime()) / 1000);

//   totalSeconds = Math.max(0, totalSeconds);

//   const days = Math.floor(totalSeconds / 86400);
//   totalSeconds %= 86400;

//   const hours = Math.floor(totalSeconds / 3600);
//   totalSeconds %= 3600;

//   const minutes = Math.floor(totalSeconds / 60);
//   const seconds = totalSeconds % 60;

//   document.getElementById("days").textContent = days.toLocaleString("en-US");

//   document.getElementById("hours").textContent = String(hours).padStart(2, "0");

//   document.getElementById("minutes").textContent = String(minutes).padStart(
//     2,
//     "0",
//   );

//   document.getElementById("seconds").textContent = String(seconds).padStart(
//     2,
//     "0",
//   );
// }

// /* BACK TO LOGIN */

// document.getElementById("backToLogin").addEventListener("click", () => {
//   stopLetter();

//   if (transitionTimer !== null) {
//     clearTimeout(transitionTimer);
//     transitionTimer = null;
//   }

//   story.classList.add("hidden");
//   login.classList.remove("hidden");

//   heartTransition.classList.add("hidden");
//   nextButton.classList.add("hidden");

//   transitionRunning = false;
//   unlocked = false;

//   inputs.forEach((input) => (input.value = ""));

//   if (inputs.length > 0) {
//     inputs[0].focus();
//   }
// });

// /* BACK TO STORY */

// document.getElementById("backToStory").addEventListener("click", () => {
//   ending.classList.add("hidden");
//   story.classList.remove("hidden");

//   heartTransition.classList.add("hidden");

//   if (transitionTimer !== null) {
//     clearTimeout(transitionTimer);
//     transitionTimer = null;
//   }

//   transitionRunning = false;

//   startLetter();
// });

// /* OPEN FULL SCREEN PHOTO */

// openPhoto.addEventListener("click", () => {
//   photoViewer.classList.remove("hidden");
// });

// /* CLOSE FULL SCREEN PHOTO */

// function closePhotoViewer() {
//   photoViewer.classList.add("hidden");
// }

// closePhoto.addEventListener("click", closePhotoViewer);

// photoViewer.addEventListener("click", (event) => {
//   if (event.target === photoViewer) {
//     closePhotoViewer();
//   }
// });

// document.addEventListener("keydown", (event) => {
//   if (event.key === "Escape") {
//     closePhotoViewer();
//   }
// });

// /* CREATE 3D PARTICLE HEART */

// function createParticleHeart() {
//   const heart = document.getElementById("particleHeart");

//   if (!heart || heart.children.length > 0) return;

//   const particleCount = 1200;
//   const fragment = document.createDocumentFragment();

//   for (let i = 0; i < particleCount; i++) {
//     let x, y;

//     do {
//       x = Math.random() * 2.4 - 1.2;
//       y = Math.random() * 2.4 - 1.2;
//     } while (Math.pow(x * x + y * y - 1, 3) - x * x * y * y * y > 0);

//     const particle = document.createElement("span");

//     particle.className = "heart-particle";

//     particle.style.setProperty("--x", `calc(50% + ${x * 65}px)`);
//     particle.style.setProperty("--y", `calc(50% - ${y * 58}px)`);
//     particle.style.setProperty("--z", `${(Math.random() - 0.5) * 45}px`);
//     particle.style.setProperty("--dot-size", `${Math.random() * 2 + 1.5}px`);
//     particle.style.setProperty("--opacity", `${Math.random() * 0.5 + 0.5}`);
//     particle.style.setProperty("--twinkle-speed", `${Math.random() * 2 + 1}s`);
//     particle.style.setProperty("--delay", `${Math.random() * 3}s`);

//     fragment.appendChild(particle);
//   }

//   heart.appendChild(fragment);
// }

// createParticleHeart();

const PASSWORD = "5102007";

const inputs = [...document.querySelectorAll(".password input")];

const login = document.getElementById("login");
const story = document.getElementById("story");
const ending = document.getElementById("ending");

const music = document.getElementById("music");

const letterText = document.getElementById("letterText");
const textWindow = document.querySelector(".text-window");
const nextButton = document.getElementById("nextButton");

const heartTransition = document.getElementById("heartTransition");

const photoViewer = document.getElementById("photoViewer");
const openPhoto = document.getElementById("openPhoto");
const closePhoto = document.getElementById("closePhoto");

const letter = `13 ديسمبر 2023 طبعا فاكره التاريخ ده وانا كمان فاكره من حوالي1,205 يوم بالظبط بدات اكلمك وكنت في فرحه متتوصفش حبيت اقلك ان سنه جديده جايه و واحده عديت وانا لسه و هفضل احبك وكل يوم بيعدي بيكون بحبك اكتر من اللي قبله صحيح بنزعل من بعض صحيح يمكن سبنا بعض فترات كتيره  بس حتي في الفترات دي مفرقتيش بالي كل مره كنا بنتكلم فيها بتتخزن جوايا وبتكون من احلي زكريات حياتي ولما بتقوليلي انك فرحانه قنبله دوبامين انفجرت فيا بفرح بشكل غير طبيعي فرحتك بنسبالي حاجه كبيره مش ناسي ولا مره قبلتك في الشارع مش ناسي عيونك اللي كنت بسرح فيهم مش ناسي اول مره قابلتك فيها مش ناسي اوله مره اتكلمت فيها معاكي في الواقع مش الشات كانت في يوم عيد الكشافه قربت منك خالص كنت مبسوط ساعتها سنه جديده داخله وانتي معايا و منوره حياتي وبامانه مش فرقلي حاجه غير وجودك و انبساطك وفرحتك لسه قدامنا مشوار و ذكريات مستنيانا كتير انا هفضل احبك صحيح بزعل منك وبيكون نفسي امسك اعجنك 😂😂 بس برضو يعني في الاول و الاخر مراتي مقدرش اتكلم علشان انتي بطتي البيضه اللي بحبها😂❤️يارب يقلبي نكمل سوا و تبقي مراتي قدام الناس علشان ابوسك براحتي اصل الموضوع ده معصبني شويه 😂ونخرج سوا ونتفسح وابص في عيونك والله عيونك عسل بتوه لما ابص فيهم متزعليش مني لو فمره زعلتك او دايقتك انا بحبك وبيكون غصب عني وفي الاول والاخر انتي ايه.....مراتي يعني براحتي 😂😂بهزر معاكي يقلبي هو ايوا مراتي وكل حاجه بس ميمنعش اني ازعلك شويه صغيرين صح؟😂😂😂 بحبك ينور عيني و روح قلبي من جوا احلي ساسو سمعتها منك واحلي اسم والله مكنتش اتوقع اني القا دلع لاسمي بس البركه فيكي يروحي😂❤️صحيح اول مره سمعته فيها كنتي عايزه تقومي تخبطيني باي حاجه جمبك بس ده ميمنعش اننا حبايب برضو صح ولا ايه😂😂هو صح صح من غير ما تقولي المهم انا كنت عايز اقلك انك انتي مراتي حبيبتي وبحبك يا احلي رشروشتي في الدنيا كلها وبرضو هسمي بنتي رشا 😂❤️ `;

let unlocked = false;
let counterTimer = null;

let letterAnimationId = null;
let autoTransitionTimer = null;
let transitionTimer = null;

let transitionRunning = false;

/* PASSWORD */

inputs.forEach((input, index) => {
  input.addEventListener("input", () => {
    input.value = input.value.replace(/\D/g, "").slice(0, 1);

    if (input.value && index < inputs.length - 1) {
      inputs[index + 1].focus();
    }

    if (inputs.every((item) => item.value !== "")) {
      unlock();
    }
  });

  input.addEventListener("keydown", (event) => {
    if (event.key === "Backspace" && !input.value && index > 0) {
      inputs[index - 1].focus();
    }
  });
});

if (inputs.length > 0) {
  inputs[0].focus();
}

function unlock() {
  if (unlocked) return;

  const enteredPassword = inputs.map((input) => input.value).join("");

  if (enteredPassword !== PASSWORD) {
    document.getElementById("error").textContent =
      "اسمله عليكي يمي مش عارفه الباسورد اكتب باسورد تلفوني 😂😂";

    inputs.forEach((input) => (input.value = ""));
    inputs[0].focus();
    return;
  }

  unlocked = true;

  document.getElementById("error").textContent = "";

  login.classList.add("hidden");
  story.classList.remove("hidden");

  if (music) {
    music.volume = 0.45;

    music.play().catch(() => {
      console.log("المتصفح يحتاج تفاعلًا للسماح بتشغيل الموسيقى.");
    });
  }

  startLetter();
}

/* STOP LETTER ANIMATION */

function stopLetter() {
  if (letterAnimationId !== null) {
    cancelAnimationFrame(letterAnimationId);
    letterAnimationId = null;
  }

  if (autoTransitionTimer !== null) {
    clearTimeout(autoTransitionTimer);
    autoTransitionTimer = null;
  }
}

/* LETTER ANIMATION */

function startLetter() {
  stopLetter();

  if (!letterText || !textWindow) {
    console.error("لم يتم العثور على عناصر الرسالة في HTML");
    return;
  }

  transitionRunning = false;

  document.getElementById("hint").textContent = "اقرأ الكلام براحتك ❤️";

  nextButton.classList.add("hidden");

  letterText.textContent = letter;

  letterText.style.transition = "none";
  letterText.style.opacity = "1";
  letterText.style.transform = "translateY(0)";

  // انتظار المتصفح حتى يحسب أبعاد النص
  requestAnimationFrame(() => {
    if (story.classList.contains("hidden")) return;

    const windowHeight = textWindow.clientHeight;
    const textHeight = letterText.scrollHeight;

    console.log("Window height:", windowHeight);
    console.log("Text height:", textHeight);

    const startPosition = windowHeight;
    const endPosition = -textHeight;

    letterText.style.transform = `translateY(${startPosition}px)`;

    const duration = 120000;
    const startDelay = 1000;

    const startTime = performance.now() + startDelay;

    function animate(now) {
      if (story.classList.contains("hidden")) {
        letterAnimationId = null;
        return;
      }

      if (now < startTime) {
        letterAnimationId = requestAnimationFrame(animate);
        return;
      }

      const progress = Math.min((now - startTime) / duration, 1);

      const position = startPosition + (endPosition - startPosition) * progress;

      letterText.style.transform = `translateY(${position}px)`;

      if (progress < 1) {
        letterAnimationId = requestAnimationFrame(animate);
      } else {
        letterAnimationId = null;

        letterText.style.opacity = "0";

        document.getElementById("hint").textContent = "انتهت الرسالة ❤️";

        nextButton.classList.remove("hidden");

        autoTransitionTimer = setTimeout(() => {
          if (!transitionRunning && !story.classList.contains("hidden")) {
            goToPhotoPage();
          }
        }, 800);
      }
    }

    letterAnimationId = requestAnimationFrame(animate);
  });
}

/* MANUAL NEXT BUTTON */

nextButton.addEventListener("click", () => {
  goToPhotoPage();
});

/* HEART TRANSITION */

function goToPhotoPage() {
  if (transitionRunning || story.classList.contains("hidden")) {
    return;
  }

  transitionRunning = true;

  stopLetter();

  heartTransition.classList.remove("hidden");

  transitionTimer = setTimeout(() => {
    story.classList.add("hidden");
    ending.classList.remove("hidden");

    updateCounter();

    if (!counterTimer) {
      counterTimer = setInterval(updateCounter, 1000);
    }

    transitionTimer = setTimeout(() => {
      heartTransition.classList.add("hidden");
      transitionRunning = false;
      transitionTimer = null;
    }, 200);
  }, 1500);
}

/* COUNTER */

function updateCounter() {
  const startDate = new Date(2023, 8, 13, 0, 0, 0);

  let totalSeconds = Math.floor((Date.now() - startDate.getTime()) / 1000);

  totalSeconds = Math.max(0, totalSeconds);

  const days = Math.floor(totalSeconds / 86400);
  totalSeconds %= 86400;

  const hours = Math.floor(totalSeconds / 3600);
  totalSeconds %= 3600;

  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  document.getElementById("days").textContent = days.toLocaleString("en-US");

  document.getElementById("hours").textContent = String(hours).padStart(2, "0");

  document.getElementById("minutes").textContent = String(minutes).padStart(
    2,
    "0",
  );

  document.getElementById("seconds").textContent = String(seconds).padStart(
    2,
    "0",
  );
}

/* BACK TO LOGIN */

document.getElementById("backToLogin").addEventListener("click", () => {
  stopLetter();

  if (transitionTimer !== null) {
    clearTimeout(transitionTimer);
    transitionTimer = null;
  }

  story.classList.add("hidden");
  login.classList.remove("hidden");

  heartTransition.classList.add("hidden");
  nextButton.classList.add("hidden");

  transitionRunning = false;
  unlocked = false;

  inputs.forEach((input) => (input.value = ""));

  if (inputs.length > 0) {
    inputs[0].focus();
  }
});

/* BACK TO STORY */

document.getElementById("backToStory").addEventListener("click", () => {
  ending.classList.add("hidden");
  story.classList.remove("hidden");

  heartTransition.classList.add("hidden");

  if (transitionTimer !== null) {
    clearTimeout(transitionTimer);
    transitionTimer = null;
  }

  transitionRunning = false;

  startLetter();
});

/* MEMORIES GALLERY */

const memoryImage = document.getElementById("memoryImage");
const memoryCounter = document.getElementById("memoryCounter");
const memoryTitle = document.getElementById("memoryTitle");
const memoryDescription = document.getElementById("memoryDescription");

const prevMemory = document.getElementById("prevMemory");
const nextMemory = document.getElementById("nextMemory");

/* الصور */

const memories = [
  {
    image: "memories/R1.jpg",
    title: "معلسس😂❤️",
    description:
      "فاكره اليوم ده زعلنا وانتي يبطتي تعبتي جامد كنتي حته بسبوسه معلش يقلبي اسف زعلتك😂😂❤️",
  },
  {
    image: "memories/R2.jpg",
    title: "مش هتكلم عن حبي ليها😂❤️",
    description:
      "البجامه اللي بحبها لزم تجبيها معاكي وانتي جايه بيتنا علشان بحبها😂",
  },
  {
    image: "memories/R3.jpg",
    title: "رشروشتي  ❤️",
    description:
      "الناس العسل يعم و الصور اللي بعد الكنيسه كنتي موزه جامده اليوم ده انا فاكر😂❤️",
  },
  {
    image: "memories/R4.jpg",
    title: "مش هنساها برضو😂❤️",
    description:
      "البلوزه اللي مفتوحه من ورا😮‍💨😂 انا سايبك بمزاجي مع انك حتة عسل وانتي لابسها بس برضو انا مركزتش وانتي معديه بيها من قدامي علشان كنتي مع اخواتك😂😂",
  },
  {
    image: "memories/R5.jpg",
    title: "مش هنساه!😂 ❤️",
    description:
      "التيشرت اللي مستحيل تنسيه طول ما انا معاكي فاكره الوقعه يمي كنتي هتروحي فيها بس ربنا ستر ابقا بصي قدامك بعد كدا 😂😂",
  },
  {
    image: "memories/R6.jpg",
    title: "غزال يناس ❤️",
    description: "العيون اللي شبه بندقيه القنص دي بموت فيها يعمري ❤️💯",
  },
  {
    image: "memories/R7.jpg",
    title: "حبيبتي ❤️",
    description:
      "و دي كمان بجامه حلوه ابقا هاتيها علشان دخلت دماغي قوييي بصراحه😂😂",
  },
  {
    image: "memories/call1.jpg",
    title: "كلامنا سوا 😂📞",
    description:"المكامله دي كانت بالليل بس قبل ما ننام بكتير كدا كدا بحب اسمع صوتك العسل ده😂❤️"
  },
  {
    image: "memories/call2.jpg",
    title: " كلامنا  سوا برضوو😂📞",
    description:
      "كل شويه كلام مع بعض ونقول اتكلم انت لا انت ونص المكامله اممم اممم بس حتا لو كدا بتبقا عسل منك يروحي والله 😂😂❤️",
  },
  {
    image: "memories/call3.jpg",
    title: "كلامنا سوا ما احنا مورناش غيرك😂📞",
    description:
      " دي من المكالمات اللي كنت بعشقها علشان بيبان فيها الوقت وبتبقا شكلها حلو وتقريبا دي المره اللي كلمتك فيها بالليل فاكره يقلبي ؟😂😂❤️",
  },
  {
    image: "memories/Eat.jpg",
    title: " بيتزااااا❤️",
    description: "الاكله الاحب الي قلبي منك ينور عيني .هتطبيخيها بعد لما نتجوز ماثي 😂😂",
  },
  {
    image: "memories/togther1.jpg",
    title: "الحديقه😂❤️",
    description: "ايدك انعم من حياتي والله و اصفا منها انا بحب امسكها خالص يقلبي ❤️❤️",
  },
  {
    image: "memories/togther2.jpg",
    title: "الحديقه تاني 😂❤️",
    description: "بصراحه صوره عجباني خالص والله 😂😂",
  },
  {
    image: "memories/togther3.jpg",
    title: "أحلى وقت ❤️",
    description: "مش هسيبها ابداااااا❤️❤️",
  },
];

let currentMemoryIndex = 0;

/* عرض الصورة الحالية */

function showMemory(index) {
  if (!memories.length || !memoryImage) return;

  currentMemoryIndex = (index + memories.length) % memories.length;

  const memory = memories[currentMemoryIndex];

  memoryImage.src = memory.image;
  memoryImage.alt = memory.title;

  if (memoryTitle) {
    memoryTitle.textContent = memory.title;
  }

  if (memoryDescription) {
    memoryDescription.textContent = memory.description;
  }

  if (memoryCounter) {
    memoryCounter.textContent = `${currentMemoryIndex + 1} / ${memories.length}`;
  }
}

/* OPEN GALLERY */

openPhoto.addEventListener("click", () => {
  showMemory(0);
  photoViewer.classList.remove("hidden");
});

/* PREVIOUS BUTTON */

if (prevMemory) {
  prevMemory.addEventListener("click", () => {
    showMemory(currentMemoryIndex - 1);
  });
}

/* NEXT BUTTON */

if (nextMemory) {
  nextMemory.addEventListener("click", () => {
    showMemory(currentMemoryIndex + 1);
  });
}

/* CLOSE GALLERY */

function closePhotoViewer() {
  photoViewer.classList.add("hidden");
}

closePhoto.addEventListener("click", closePhotoViewer);

photoViewer.addEventListener("click", (event) => {
  if (event.target === photoViewer) {
    closePhotoViewer();
  }
});

/* KEYBOARD CONTROLS */

document.addEventListener("keydown", (event) => {
  if (photoViewer && !photoViewer.classList.contains("hidden")) {
    if (event.key === "Escape") {
      closePhotoViewer();
    } else if (event.key === "ArrowRight") {
      showMemory(currentMemoryIndex + 1);
    } else if (event.key === "ArrowLeft") {
      showMemory(currentMemoryIndex - 1);
    }
  }
});

/* CREATE 3D PARTICLE HEART */

function createParticleHeart() {
  const heart = document.getElementById("particleHeart");

  if (!heart || heart.children.length > 0) return;

  const particleCount = 1200;
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < particleCount; i++) {
    let x, y;

    do {
      x = Math.random() * 2.4 - 1.2;
      y = Math.random() * 2.4 - 1.2;
    } while (Math.pow(x * x + y * y - 1, 3) - x * x * y * y * y > 0);

    const particle = document.createElement("span");

    particle.className = "heart-particle";

    particle.style.setProperty("--x", `calc(50% + ${x * 65}px)`);
    particle.style.setProperty("--y", `calc(50% - ${y * 58}px)`);
    particle.style.setProperty("--z", `${(Math.random() - 0.5) * 45}px`);
    particle.style.setProperty("--dot-size", `${Math.random() * 2 + 1.5}px`);
    particle.style.setProperty("--opacity", `${Math.random() * 0.5 + 0.5}`);
    particle.style.setProperty("--twinkle-speed", `${Math.random() * 2 + 1}s`);
    particle.style.setProperty("--delay", `${Math.random() * 3}s`);

    fragment.appendChild(particle);
  }

  heart.appendChild(fragment);
}

createParticleHeart();

const memories = [
  {
    file: "she-at-our-first-date-the-moment-i-fell-in-love-with-her.jpg",
    category: "firsts",
    when: "OUR FIRST DATE",
    place: "The moment I fell for you",
    caption: "Our first date: the moment I fell in love with you. A beginning I never want to forget.",
    alt: "You at our first date, the moment I fell in love with you",
  },
  {
    file: "my-angel.jpg",
    category: "little",
    when: "JAN 10, 2025",
    place: "My favorite person",
    caption: "My angel, being wonderfully and completely herself.",
    alt: "A portrait of you among the flowers",
  },
  {
    file: "she-with-her-happiest-smile-and-grace.jpg",
    category: "little",
    when: "JAN 10, 2025",
    place: "A favorite portrait",
    caption: "Grace, color, and that smile I could never get tired of.",
    alt: "A portrait of you in a bright, beautiful outfit",
  },
  {
    file: "our-first-morning-ride-to-the-beach-where-i-confessed-my-love-for-her.jpg",
    category: "firsts",
    when: "JAN 11, 2025",
    place: "The beach",
    caption: "That beach, that morning ride, and the words I'd been carrying in my heart.",
    alt: "The two of you smiling together after a morning by the beach",
  },
  {
    file: "us-fter-my-confession.jpg",
    category: "firsts",
    when: "JAN 11, 2025",
    place: "The beginning",
    caption: "A little after the confession. Still one of my favorite smiles.",
    alt: "A happy selfie together after the confession",
  },
  {
    file: "us-under-the-sunset-at-the-beach.jpg",
    category: "coast",
    when: "",
    place: "A beach at sunset",
    caption: "A sunset, your face beside mine, and nowhere else I needed to be.",
    alt: "The two of you together under a beach sunset",
  },
  {
    file: "us-at-writer-s-cafe-after-work.jpg",
    category: "little",
    when: "JAN 13, 2025",
    place: "Writer's Cafe",
    caption: "Writer's Cafe after work. The day gets better when it ends with you.",
    alt: "The two of you together at Writer's Cafe after work",
  },
  {
    file: "our-first-mall-outing-in-jan-2025.jpg",
    category: "firsts",
    when: "JAN 14, 2025",
    place: "Our first mall date",
    caption: "Our first mall outing in January 2025, and the start of so many little dates.",
    alt: "A photo from the first mall outing together",
  },
  {
    file: "our-first-dinner-at-andhra-annam-near-wtc.jpg",
    category: "firsts",
    when: "JAN 15, 2025",
    place: "Andhra Annam · near WTC",
    caption: "Our first dinner at Andhra Annam near WTC. I remember how happy I was just being there with you.",
    alt: "A selfie together at the first dinner at Andhra Annam",
  },
  {
    file: "us-at-write-s-cafe-after-work-2.jpg",
    category: "little",
    when: "JAN 28, 2025",
    place: "Writer's Cafe",
    caption: "One more Writer's Cafe evening I'd happily have again and again.",
    alt: "Another after-work cafe date together",
  },
  {
    file: "the-giggling-her-at-vgp.jpg",
    category: "little",
    when: "FEB 01, 2025",
    place: "VGP",
    caption: "That giggle is still one of my favorite sounds.",
    alt: "You smiling during a day at VGP",
  },
  {
    file: "us-after-comic-con-1.jpg",
    category: "little",
    when: "FEB 09, 2025",
    place: "After Comic-Con",
    caption: "Comic-Con, tired feet, happy hearts.",
    alt: "The two of you after Comic-Con",
  },
  {
    file: "she-on-our-first-valentine-s-day.jpg",
    category: "firsts",
    when: "FEB 14, 2025",
    place: "Our first Valentine's Day",
    caption: "Our very first Valentine's Day, with my very favorite girl.",
    alt: "A candlelit Valentine's Day moment",
  },
  {
    file: "us-at-bangalore-me-exactly-where-i-wanna-be-holding-her.jpg",
    category: "bangalore",
    when: "MAR 30, 2025",
    place: "Bangalore",
    caption: "Exactly where I want to be: right there, holding you.",
    alt: "The two of you together in Bangalore",
  },
  {
    file: "happy-ammu-at-the-bangalore-park-2.jpg",
    category: "bangalore",
    when: "MAR 30, 2025",
    place: "Bangalore park",
    caption: "A park walk and that smile. My Bangalore favorite.",
    alt: "You smiling in a Bangalore park",
  },
  {
    file: "rose-loving-princess-at-the-posh-bangalore-mall.jpg",
    category: "bangalore",
    when: "MAR 30, 2025",
    place: "Bangalore mall",
    caption: "My rose-loving princess on a very lovely Bangalore day.",
    alt: "You at the Bangalore mall",
  },
  {
    file: "after-the-bangalore-trip-waiting-for-the-chennai-bus.jpg",
    category: "bangalore",
    when: "MAR 31, 2025",
    place: "The ride back",
    caption: "Waiting for the Chennai bus after Bangalore. Even the in-between parts are ours.",
    alt: "A selfie while waiting for the bus back from Bangalore",
  },
  {
    file: "happy-ammu-at-the-bangalore-park.jpg",
    category: "bangalore",
    when: "MAR 31, 2025",
    place: "Bangalore park",
    caption: "Happy Ammu at the Bangalore park. I could happily follow that smile anywhere.",
    alt: "You smiling in another Bangalore park moment",
  },
  {
    file: "first-selfie-after-me-buying-iphone.jpg",
    category: "firsts",
    when: "APR 05, 2025",
    place: "Chennai",
    caption: "A new phone, and exactly the face I wanted filling its camera roll.",
    alt: "The first selfie after I got a new phone",
  },
  {
    file: "how-i-wish-to-live-the-rest-of-our-lives.jpg",
    category: "little",
    when: "APR 05, 2025",
    place: "A quiet moment",
    caption: "A photo that says it all: this is how I want the rest of our life to feel.",
    alt: "A quiet, close moment together",
  },
  {
    file: "i-took-the-sleepy-her-on-a-motorcycle-ride-to-mahabs-on-a-very-sunny-day.jpg",
    category: "coast",
    when: "APR 06, 2025",
    place: "Mahabs",
    caption: "A very sunny motorcycle ride to Mahabs with my sleepy favorite passenger.",
    alt: "The two of you on a motorcycle ride to Mahabs",
  },
  {
    file: "i-forgot-where-this-is.jpg",
    category: "little",
    when: "APR 30, 2025",
    place: "Chennai",
    caption: "One of those little outings that becomes a favorite just because I got to share it with you.",
    alt: "The two of you out together on a favorite day",
  },
  {
    file: "my-slayer-gf-at-yelagiri-park.jpg",
    category: "yelagiri",
    when: "MAY 02, 2025",
    place: "Yelagiri park",
    caption: "My Yelagiri park slayer, looking like she owns the whole place.",
    alt: "You posing among the greenery at Yelagiri park",
  },
  {
    file: "gassed-out-me-and-hyper-d-her-at-the-yelagiri-trek.jpg",
    category: "yelagiri",
    when: "MAY 03, 2025",
    place: "Yelagiri trek",
    caption: "Me, completely gassed out. You, somehow still full of energy. The perfect trekking team.",
    alt: "The two of you together on the Yelagiri trek",
  },
  {
    file: "our-lunch-date-to-hamsa.jpg",
    category: "little",
    when: "JUN 21, 2025",
    place: "Chennai · Hamsa",
    caption: "Lunch at Hamsa. Good food, better company.",
    alt: "A lunch date selfie",
  },
  {
    file: "us-at-the-chennai-museum.jpg",
    category: "little",
    when: "OCT 04, 2025",
    place: "Chennai museum",
    caption: "A museum day together, and somehow we became the thing I wanted to remember most.",
    alt: "The two of you at the Chennai museum",
  },
  {
    file: "us-at-munnar-gap-road.jpg",
    category: "munnar",
    when: "JAN 02, 2026",
    place: "Munnar Gap Road",
    caption: "Munnar Gap Road, cool air, big views, and my favorite person right there.",
    alt: "The two of you together at Munnar Gap Road",
  },
  {
    file: "my-dazzling-damsel-infront-of-a-field-at-munnar.jpg",
    category: "munnar",
    when: "JAN 03, 2026",
    place: "Munnar",
    caption: "All that green at Munnar, and still you were the view I kept looking at.",
    alt: "You standing in a green field in Munnar",
  },
  {
    file: "my-queen-horseback.jpg",
    category: "little",
    when: "JAN 24, 2026",
    place: "Chennai",
    caption: "You on horseback, looking like the fearless heroine of this story.",
    alt: "You riding a horse",
  },
  {
    file: "at-the-pets-expo-holding-a-kitten.jpg",
    category: "little",
    when: "JAN 24, 2026",
    place: "Chennai · Pets Expo",
    caption: "A kitten, the pets expo, and the softest look on your face.",
    alt: "You holding a kitten at the pets expo",
  },
  {
    file: "valentine-s-day-2026.jpg",
    category: "little",
    when: "FEB 13, 2026",
    place: "Valentine's Day",
    caption: "Another Valentine's Day together. Somehow, I love you more in every new photo.",
    alt: "A Valentine's Day 2026 celebration",
  },
  {
    file: "took-her-to-the-library-she-crazed-in-her-childhood.jpg",
    category: "little",
    when: "FEB 28, 2026",
    place: "Chennai · your childhood library",
    caption: "Taking you to the library you loved as a child was a little glimpse into your world.",
    alt: "You outside the library you loved as a child",
  },
  {
    file: "us-exploring-chikmaglur-baba-budangiri-hills-1.jpg",
    category: "chikmagalur",
    when: "APR 12, 2026",
    place: "Baba Budangiri",
    caption: "Baba Budangiri, wide-open skies, and another hill I got to see with you.",
    alt: "The two of you exploring the Baba Budangiri hills",
  },
  {
    file: "us-exploring-chikmaglur-baba-budangiri-hills-2.jpg",
    category: "chikmagalur",
    when: "APR 12, 2026",
    place: "Baba Budangiri",
    caption: "A closer little memory from our Baba Budangiri hills day.",
    alt: "A close selfie together on the Baba Budangiri hills",
  },
  {
    file: "my-love-standing-atop-of-mullayanagiri.jpg",
    category: "chikmagalur",
    when: "APR 12, 2026",
    place: "Mullayanagiri",
    caption: "My love standing on top of Mullayanagiri, making the whole mountain look brighter.",
    alt: "You standing on top of Mullayanagiri",
  },
  {
    file: "us-in-front-of-hebbe-falls.jpg",
    category: "chikmagalur",
    when: "APR 13, 2026",
    place: "Hebbe Falls",
    caption: "The falls were lovely. Getting to share the moment with you was better.",
    alt: "The two of you together in front of Hebbe Falls",
  },
  {
    file: "us-at-vintage-chikmagalur.jpg",
    category: "chikmagalur",
    when: "APR 13, 2026",
    place: "Chikmagalur",
    caption: "A little Chikmagalur stop, and the two people I want in every frame.",
    alt: "The two of you together at a Chikmagalur stop",
  },
  {
    file: "only-she-can-win-the-mall-game-machine-and-get-a-gift.jpg",
    category: "little",
    when: "MAY 16, 2026",
    place: "Chennai",
    caption: "Only you could win the mall game and come away with a gift. I was cheering the whole time.",
    alt: "The prize you won at the mall game machine",
  },
  {
    file: "us-in-front-of-that-famous-temple-at-hyderabad.jpg",
    category: "hyderabad",
    when: "OCT 02, 2026",
    place: "Hyderabad",
    caption: "A beautiful Hyderabad stop, made even better because we were there together.",
    alt: "The two of you outside a famous temple in Hyderabad",
  },
  {
    file: "us-at-ramoji-film-city-bus.jpg",
    category: "hyderabad",
    when: "OCT 03, 2026",
    place: "Ramoji Film City",
    caption: "A bus ride through the film city, with my favorite co-star.",
    alt: "The two of you on a bus at Ramoji Film City",
  },
  {
    file: "milady-posing-near-the-bahubali-film-set.jpg",
    category: "hyderabad",
    when: "OCT 03, 2026",
    place: "Ramoji Film City",
    caption: "A film-set queen taking a little break from starring in my life.",
    alt: "You posing near a film set in Hyderabad",
  },
  {
    file: "my-queen-wielding-the-greatbow.jpg",
    category: "hyderabad",
    when: "OCT 03, 2026",
    place: "Ramoji Film City",
    caption: "Armed with a bow and a smile. I would not dare challenge this queen.",
    alt: "You holding a bow at a film set",
  },
  {
    file: "she-and-her-ever-beautiful-smile.jpg",
    category: "hyderabad",
    when: "OCT 03, 2026",
    place: "Ramoji Film City",
    caption: "The smile that can make even a photo feel like a warm afternoon.",
    alt: "You smiling at Ramoji Film City",
  },
  {
    file: "my-queen-gracing-the-throne-at-ramoji-film-city.jpg",
    category: "hyderabad",
    when: "OCT 03, 2026",
    place: "Ramoji Film City",
    caption: "The throne was only right. My queen had arrived.",
    alt: "You sitting on a decorated throne at Ramoji Film City",
  },
  {
    file: "us-on-our-kudremukh-trip-van.jpg",
    category: "kudremukh",
    when: "NOV 14, 2026",
    place: "Bengaluru · setting out for Kudremukh",
    caption: "The Kudremukh chapter starts right here: all of us squeezed into the van, already making a memory.",
    alt: "The two of you riding in a van on the Kudremukh trip",
  },
  {
    file: "my-queen-forver-and-ever-in-her-facourite-saree.jpg",
    category: "little",
    when: "DEC 04, 2026",
    place: "Chennai",
    caption: "Your favorite saree, and my favorite person wearing it.",
    alt: "You in your favorite saree",
  },
];

const memoryGrid = document.querySelector("#memory-grid");
const filterStatus = document.querySelector("#filter-status");
const filterButtons = [...document.querySelectorAll(".filter-button")];
const photoDialog = document.querySelector("#photo-dialog");
const dialogImage = document.querySelector("#dialog-image");
const dialogMeta = document.querySelector("#dialog-meta");
const dialogText = document.querySelector("#dialog-text");
const dialogClose = document.querySelector("#dialog-close");

function openMemory(memory) {
  dialogImage.src = `assets/story-photos/${memory.file}`;
  dialogImage.alt = memory.alt;
  dialogMeta.textContent = [memory.when, memory.place].filter(Boolean).join(" · ");
  dialogText.textContent = memory.caption;
  photoDialog.showModal();
}

function addMemoryCard(memory, index) {
  const card = document.createElement("figure");
  card.className = "memory-card";
  card.dataset.category = memory.category;

  const button = document.createElement("button");
  button.className = "memory-photo-button";
  button.type = "button";
  button.setAttribute("aria-label", `View memory: ${memory.caption}`);

  const image = document.createElement("img");
  image.src = `assets/story-photos/${memory.file}`;
  image.alt = memory.alt;
  image.loading = index < 8 ? "eager" : "lazy";
  image.decoding = "async";
  button.append(image);
  button.addEventListener("click", () => openMemory(memory));

  const caption = document.createElement("figcaption");
  caption.className = "memory-caption";

  const meta = document.createElement("span");
  meta.className = "memory-meta";
  meta.textContent = [memory.when, memory.place].filter(Boolean).join(" · ");

  const text = document.createElement("p");
  text.textContent = memory.caption;
  caption.append(meta, text);
  card.append(button, caption);
  memoryGrid.append(card);
}

function filterMemories(category) {
  const cards = [...memoryGrid.children];
  let visibleCount = 0;

  cards.forEach((card) => {
    const show = category === "all" || card.dataset.category === category;
    card.hidden = !show;
    if (show) visibleCount += 1;
  });

  filterButtons.forEach((button) => {
    const active = button.dataset.filter === category;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  const label = filterButtons.find((button) => button.dataset.filter === category)?.textContent;
  filterStatus.textContent = `Showing ${visibleCount} ${label === "All our moments" ? "memories" : `memories from ${label}`}.`;
}

memories.forEach(addMemoryCard);

filterButtons.forEach((button) => {
  button.addEventListener("click", () => filterMemories(button.dataset.filter));
});

document.querySelectorAll("[data-filter-target]").forEach((button) => {
  button.addEventListener("click", () => {
    filterMemories(button.dataset.filterTarget);
    document.querySelector("#memories").scrollIntoView({ behavior: "smooth" });
  });
});

dialogClose.addEventListener("click", () => photoDialog.close());
photoDialog.addEventListener("click", (event) => {
  if (event.target === photoDialog) photoDialog.close();
});

const musicButton = document.querySelector("#music-toggle");
const musicLabel = document.querySelector("#music-label");
const musicStatus = document.querySelector("#music-status");

const chords = [
  [261.63, 329.63, 392, 493.88],
  [220, 261.63, 329.63, 392],
  [174.61, 220, 261.63, 349.23],
  [196, 246.94, 293.66, 392],
];

let audioContext;
let masterGain;
let musicTimer;
let chordIndex = 0;

function playNote(frequency, startTime, duration) {
  const oscillator = audioContext.createOscillator();
  const noteGain = audioContext.createGain();

  oscillator.type = "sine";
  oscillator.frequency.value = frequency;
  noteGain.gain.setValueAtTime(0.0001, startTime);
  noteGain.gain.exponentialRampToValueAtTime(0.12, startTime + 0.08);
  noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
  oscillator.connect(noteGain);
  noteGain.connect(masterGain);
  oscillator.start(startTime);
  oscillator.stop(startTime + duration + 0.05);
}

function playChord() {
  const now = audioContext.currentTime;
  const chord = chords[chordIndex];

  chord.forEach((frequency, index) => {
    playNote(frequency, now + index * 0.34, 2.2);
  });
  playNote(chord[0] / 2, now, 3.1);
  chordIndex = (chordIndex + 1) % chords.length;
}

async function startMusic() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;

  if (!AudioContextClass) {
    musicStatus.textContent = "This browser does not support audio playback.";
    return;
  }

  if (!audioContext) {
    audioContext = new AudioContextClass();
    masterGain = audioContext.createGain();
    masterGain.gain.value = 0.1;
    masterGain.connect(audioContext.destination);
  }

  await audioContext.resume();
  playChord();
  musicTimer = window.setInterval(playChord, 3600);
  musicButton.setAttribute("aria-pressed", "true");
  musicButton.setAttribute("aria-label", "Pause our little soundtrack");
  musicLabel.textContent = "Pause our little music";
  musicStatus.textContent = "A soft original instrumental is playing.";
}

async function stopMusic() {
  window.clearInterval(musicTimer);
  musicTimer = undefined;

  if (audioContext) {
    await audioContext.suspend();
  }

  musicButton.setAttribute("aria-pressed", "false");
  musicButton.setAttribute("aria-label", "Play our little soundtrack");
  musicLabel.textContent = "A little music";
  musicStatus.textContent = "Music paused.";
}

musicButton.addEventListener("click", async () => {
  musicButton.disabled = true;

  try {
    if (musicButton.getAttribute("aria-pressed") === "true") {
      await stopMusic();
    } else {
      await startMusic();
    }
  } catch (error) {
    musicStatus.textContent = "Music could not start. Please try again.";
    console.error("Could not control the anniversary soundtrack.", error);
  } finally {
    musicButton.disabled = false;
  }
});

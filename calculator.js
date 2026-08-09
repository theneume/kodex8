/**
 * KODE-X Calculator — Affinity Zone to Character Name Mapping
 * Based on Leo Kendrick's 108-month cycle logic
 */

// --- LOOKUP TABLES ---
const MALE_LOOKUP = {
  1: {"1":"G","2":"A","3":"D","4":"A","5":"A","6":"D","7":"A","8":"G","9":"B"},
  2: {"1":"G","2":"B","3":"G","4":"A","5":"B","6":"G","7":"A","8":"D","9":"A"},
  3: {"1":"D","2":"A","3":"D","4":"B","5":"A","6":"D","7":"B","8":"G","9":"B"},
  4: {"1":"G","2":"B","3":"G","4":"A","5":"B","6":"G","7":"A","8":"D","9":"A"},
  5: {"1":"D","2":"A","3":"G","4":"B","5":"A","6":"G","7":"B","8":"G","9":"A"},
  6: {"1":"G","2":"B","3":"D","4":"A","5":"B","6":"D","7":"A","8":"D","9":"B"},
  7: {"1":"D","2":"A","3":"G","4":"B","5":"A","6":"G","7":"B","8":"G","9":"A"},
  8: {"1":"G","2":"A","3":"D","4":"A","5":"A","6":"D","7":"A","8":"G","9":"B"},
  9: {"1":"D","2":"B","3":"G","4":"B","5":"B","6":"G","7":"B","8":"D","9":"A"},
  10: {"1":"G","2":"A","3":"D","4":"A","5":"A","6":"D","7":"A","8":"G","9":"B"},
  11: {"1":"G","2":"B","3":"G","4":"A","5":"B","6":"G","7":"A","8":"D","9":"A"},
  12: {"1":"D","2":"A","3":"D","4":"B","5":"A","6":"D","7":"B","8":"G","9":"B"}
};

const FEMALE_LOOKUP = {
  1: {"1":"G","2":"A","3":"D","4":"A","5":"G","6":"D","7":"A","8":"G","9":"B"},
  2: {"1":"D","2":"B","3":"G","4":"B","5":"D","6":"G","7":"B","8":"D","9":"A"},
  3: {"1":"D","2":"A","3":"D","4":"B","5":"G","6":"D","7":"B","8":"G","9":"B"},
  4: {"1":"G","2":"B","3":"G","4":"A","5":"D","6":"G","7":"A","8":"D","9":"A"},
  5: {"1":"D","2":"A","3":"D","4":"B","5":"G","6":"D","7":"B","8":"G","9":"B"},
  6: {"1":"G","2":"B","3":"D","4":"A","5":"D","6":"D","7":"A","8":"D","9":"B"},
  7: {"1":"D","2":"A","3":"G","4":"B","5":"G","6":"G","7":"B","8":"G","9":"A"},
  8: {"1":"G","2":"B","3":"D","4":"A","5":"D","6":"D","7":"A","8":"D","9":"B"},
  9: {"1":"D","2":"B","3":"G","4":"B","5":"D","6":"G","7":"B","8":"D","9":"A"},
  10: {"1":"G","2":"A","3":"D","4":"A","5":"G","6":"D","7":"A","8":"G","9":"B"},
  11: {"1":"D","2":"B","3":"G","4":"B","5":"D","6":"G","7":"B","8":"D","9":"A"},
  12: {"1":"D","2":"A","3":"D","4":"B","5":"G","6":"D","7":"B","8":"G","9":"B"}
};

const AFFINITY_MAP = { "D":"SS", "B":"DS", "A":"DD", "G":"SD" };

const TABLE_RANGES = [
  {"row":0,"from":[1,1],"to":[1,5]},
  {"row":1,"from":[1,6],"to":[2,3]},
  {"row":2,"from":[2,4],"to":[3,5]},
  {"row":3,"from":[3,6],"to":[4,4]},
  {"row":4,"from":[4,5],"to":[5,5]},
  {"row":5,"from":[5,6],"to":[6,5]},
  {"row":6,"from":[6,6],"to":[7,7]},
  {"row":7,"from":[7,8],"to":[8,7]},
  {"row":8,"from":[8,8],"to":[9,7]},
  {"row":9,"from":[9,8],"to":[10,8]},
  {"row":10,"from":[10,9],"to":[11,7]},
  {"row":11,"from":[11,8],"to":[12,7]},
  {"row":12,"from":[12,8],"to":[12,31]}
];

// --- CHARACTER MAP (Zone → Character Data) ---
// AUTHORITATIVE MAPPING (per Leo Kendrick):
// SS male = YUJI (The Knight)   → 03_the_knight.docx
// SS female = SHIN (The Mystic) → 02_the_mystic.docx
// SD male = RAI (The King)      → 07_the_king.docx
// SD female = MIAO (The Huntress) → 08_the_huntress.docx
// DS male = KENJI (The Warrior) → 05_the_warrior.docx
// DS female = VEX (The Maiden)  → 04_the_maiden.docx
// DD male = KAITO (The Alchemist) → 01_the_alchemist.docx
// DD female = JINX (The Queen)  → 06_the_queen.docx

const CHARACTER_DATA = {
  // AUTHORITATIVE ZONE → CHARACTER MAPPING (Leo Kendrick, confirmed):
  // SS male   = KAITO  (The Alchemist)  → 01_the_alchemist.docx
  // SS female = SHIN   (The Mystic)     → 02_the_mystic.docx
  // SD male   = YUJI   (The Knight)     → 03_the_knight.docx
  // SD female = VEX    (The Maiden)     → 04_the_maiden.docx
  // DS male   = KENJI  (The Warrior)    → 05_the_warrior.docx
  // DS female = JINX   (The Queen)      → 06_the_queen.docx
  // DD male   = RAI    (The King)       → 07_the_king.docx
  // DD female = MIAO   (The Huntress)   → 08_the_huntress.docx

  "SS_male": {
    name: "KAITO",
    archetype: "THE ALCHEMIST",
    power: "✦ Compass of Storms",
    color: "#4a9eff",
    image: "images/kaito.png",
    icon: "🧭",
    desc: "The Subterranean Fortress. While others exhaust themselves burning through stimulation, you conserve — and that conservation is not weakness, it is strategy. Kaito's vault runs deep. When the lights go out and the grid collapses, everyone turns to the one who stored what mattered. The Alchemist does not announce his reserves. He simply still has them when no one else does.",
    bookFile: "mini_books/01_the_alchemist.pdf"
  },
  "SS_female": {
    name: "SHIN",
    archetype: "THE MYSTIC",
    power: "✦ Eye of the Void",
    color: "#9a7fff",
    image: "images/shin.png",
    icon: "👁️",
    desc: "You don't seek completion from the outside because you already carry a fullness that others have spent their whole lives chasing. Your clarity isn't performance — it's architecture. The Mystic reads the room not through intuition borrowed from fear, but through a stillness so deep it becomes its own kind of sight. You see what assembles beneath the surface of every silence, every shift.",
    bookFile: "mini_books/02_the_mystic.pdf"
  },
  "SD_male": {
    name: "YUJI",
    archetype: "THE KNIGHT",
    power: "✦ Shield of Life",
    color: "#ff8c00",
    image: "images/yuji.png",
    icon: "🛡️",
    desc: "You are the one still standing when the chaos has cleared. Your baseline is unshakeable — not because the storm doesn't reach you, but because your system processes it and returns to zero before others have even finished reacting. The Knight doesn't need the roar of the crowd. His power is structural, his stability geological. You anchor the people who matter without asking for recognition.",
    bookFile: "mini_books/03_the_knight.pdf"
  },
  "SD_female": {
    name: "VEX",
    archetype: "THE MAIDEN",
    power: "✦ Spark of Genesis",
    color: "#c84bff",
    image: "images/vex.png",
    icon: "✨",
    desc: "She moves like lightning across domains — restless, electric, impossible to hold in place once the spark has jumped. Vex carries the fire in a form that looks deceptively soft until you watch what she leaves behind. Her pursuit is relentless, her instincts alive to every shift in the environment. The Maiden doesn't wait to be shaped by the world. She shapes it first.",
    bookFile: "mini_books/04_the_maiden.pdf"
  },
  "DS_male": {
    name: "KENJI",
    archetype: "THE WARRIOR",
    power: "✦ Fang of Steel",
    color: "#ff3a3a",
    image: "images/kenji.png",
    icon: "⚔️",
    desc: "The Combustion Engine. You launch with an intensity that other types observe in stunned silence — because when your system ignites, it burns everything in its path. Kenji doesn't wait for the signal. He is the signal. Low baseline means the vacuum is real, and it drives you toward targets with a hunger that looks like aggression to those who don't understand the architecture. That hunger is your weapon.",
    bookFile: "mini_books/05_the_warrior.pdf"
  },
  "DS_female": {
    name: "JINX",
    archetype: "THE QUEEN",
    power: "✦ Blade of Flux",
    color: "#00ff88",
    image: "images/jinx.png",
    icon: "⚡",
    desc: "She doesn't occupy the room. She owns it from stillness. The Queen's authority is not performed — it is radiated. Jinx carries the DS architecture at its most sovereign: explosive when she moves, impossible to track, rewrites rules mid-play. When she does strike, the signal persists long after the action. She doesn't beg entry into any game. She decides if the game is worth playing.",
    bookFile: "mini_books/06_the_queen.pdf"
  },
  "DD_male": {
    name: "RAI",
    archetype: "THE KING",
    power: "✦ Crown of Command",
    color: "#ffd700",
    image: "images/rai.png",
    icon: "👑",
    desc: "You don't take power. Power organises itself around you. Your neurochemical architecture runs deep — signals that enter your system don't vanish, they accumulate into a force that bends the field around you. The King holds vision beyond what the moment demands. He remembers what others have already forgotten. That depth of memory, that refusal to release what matters — this is not stubbornness. It is command.",
    bookFile: "mini_books/07_the_king.pdf"
  },
  "DD_female": {
    name: "MIAO",
    archetype: "THE HUNTRESS",
    power: "✦ Veil of Allure",
    color: "#00f5ff",
    image: "images/miao.png",
    icon: "🌊",
    desc: "She does not chase. She selects. Miao's strength is not speed — it is precision born from depth. Her system carries what others release, giving her an intelligence of emotional terrain that cannot be faked or taught. She moves through the world with the authority of a woman who has never needed permission. Independent, strong, and deliberate — the Huntress does not beg entry. She decides who is worth her presence.",
    bookFile: "mini_books/08_the_huntress.pdf"
  }
};
let selectedGender = 'male';

function selectGender(gender) {
  selectedGender = gender;
  document.getElementById('btn-male').classList.toggle('active', gender === 'male');
  document.getElementById('btn-female').classList.toggle('active', gender === 'female');
}

function getYearOrder(year) {
  const yearsMap = {};
  let counter = 1;
  for (let y = 1919; y < 2031; y++) {
    yearsMap[y] = counter;
    if (counter === 9) counter = 0;
    counter++;
  }
  return yearsMap[year] !== undefined ? yearsMap[year] : -1;
}

function getMonthRow(day, month, year) {
  const userDate = new Date(year, month - 1, day);
  for (const item of TABLE_RANGES) {
    const [fromMonth, fromDay] = item.from;
    const [toMonth, toDay] = item.to;
    const dateFrom = new Date(year, fromMonth - 1, fromDay);
    const dateTo = new Date(year, toMonth - 1, toDay);
    dateFrom.setHours(0,0,0,0);
    dateTo.setHours(23,59,59,999);
    userDate.setHours(12,0,0,0);
    if (item.row === 0) {
      if (userDate >= dateFrom && userDate <= dateTo) return 12;
    } else {
      if (userDate >= dateFrom && userDate <= dateTo) return item.row;
    }
  }
  return -1;
}

function calculateAffinityZone(day, month, year, gender) {
  let currentYear = year;
  const monthRowIndex = getMonthRow(day, month, currentYear);
  if (monthRowIndex === -1) throw new Error("Date mapping failed.");
  if (monthRowIndex === 12 && month === 1 && day <= 5) currentYear -= 1;
  const yearOrder = getYearOrder(currentYear);
  if (yearOrder === -1) throw new Error("Year out of range.");
  const yearOrderStr = String(yearOrder);
  const lookup = gender === 'male' ? MALE_LOOKUP : FEMALE_LOOKUP;
  const letterCode = lookup[monthRowIndex][yearOrderStr];
  return AFFINITY_MAP[letterCode] || "UNKNOWN";
}

function runCalculator() {
  const dobInput = document.getElementById('calc-dob').value;
  if (!dobInput) {
    alert('Please enter your date of birth to decode your nature.');
    return;
  }
  const [year, month, day] = dobInput.split('-').map(Number);
  if (year < 1919 || year > 2030) {
    alert('Please enter a birth year between 1919 and 2030.');
    return;
  }
  try {
    const zone = calculateAffinityZone(day, month, year, selectedGender);
    const key = zone + '_' + selectedGender;
    const charData = CHARACTER_DATA[key];
    if (!charData) {
      alert('Could not determine your type. Please try again.');
      return;
    }
    displayResult(charData);
  } catch (e) {
    alert('Something went wrong. Please check your birth date and try again.');
  }
}

function displayResult(data) {
  const resultEl = document.getElementById('calc-result');
  document.getElementById('result-icon').textContent = data.icon;
  document.getElementById('result-name').textContent = data.name;
  document.getElementById('result-name').style.color = data.color;
  document.getElementById('result-name').style.textShadow = `0 0 40px ${data.color}`;
  document.getElementById('result-archetype').textContent = data.archetype;
  document.getElementById('result-power').textContent = data.power;
  document.getElementById('result-desc').textContent = data.desc;
  const imgEl = document.getElementById('result-img');
  imgEl.src = data.image;
  imgEl.alt = data.name;
  document.querySelector('.result-img-wrap').style.borderColor = data.color;
  document.querySelector('.result-img-wrap').style.boxShadow = `0 0 30px ${data.color}44`;
  const bookBtn = document.getElementById('result-book-btn');
  if (data.bookFile) {
    bookBtn.href = data.bookFile;
    bookBtn.setAttribute('download', '');
    bookBtn.target = '_self';
  } else {
    bookBtn.href = '#books';
    bookBtn.removeAttribute('download');
    bookBtn.target = '_self';
  }
  bookBtn.textContent = `📖 Get The ${data.name} Scroll`;
  resultEl.classList.remove('hidden');
  resultEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  // Firework effect
  triggerResultFireworks(data.color);
}

function triggerResultFireworks(color) {
  // Simple CSS animation trigger
  const flash = document.querySelector('.result-flash');
  if (flash) {
    flash.style.animation = 'none';
    flash.offsetHeight; // reflow
    flash.style.animation = 'flash-in 0.5s ease-out';
  }
}

function shareResult() {
  const name = document.getElementById('result-name').textContent;
  const archetype = document.getElementById('result-archetype').textContent;
  if (navigator.share) {
    navigator.share({
      title: 'My KODE-X Type',
      text: `I just decoded my nature using KODE-X. I am ${name} — ${archetype}. Decode yours at KODE-X.`,
      url: window.location.href
    });
  } else {
    navigator.clipboard.writeText(`I am ${name} — ${archetype} | KODE-X | ${window.location.href}`);
    alert('Copied to clipboard! Share your code.');
  }
}

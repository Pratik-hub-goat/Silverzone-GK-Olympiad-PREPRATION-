// Format: [question, correct answer, [3 wrong answers], explanation]
// Options are shuffled automatically, so just keep the correct one in position 2.
const SECTIONS = [
{ name: "Indian History & Freedom Struggle", desc: "Leaders, movements, empires", qs: [
["Who was the first Prime Minister of India?","Jawaharlal Nehru",["Sardar Patel","Mahatma Gandhi","Dr. Rajendra Prasad"],"Nehru became PM on 15 August 1947."],
["In which year did the Jallianwala Bagh massacre take place?","1919",["1857","1930","1942"],"It happened on 13 April 1919 in Amritsar under General Dyer."],
["Who gave the slogan 'Do or Die' during the Quit India Movement?","Mahatma Gandhi",["Subhas Chandra Bose","Bhagat Singh","Lala Lajpat Rai"],"Gandhi gave it in 1942 at Gowalia Tank, Bombay."],
["Who founded the Mauryan Empire?","Chandragupta Maurya",["Ashoka","Bindusara","Harshavardhana"],"Chandragupta founded it around 321 BCE with Chanakya's help."],
["The Battle of Plassey was fought in which year?","1757",["1526","1764","1857"],"Robert Clive defeated Siraj-ud-Daulah in 1757."],
["Who is known as the 'Iron Man of India'?","Sardar Vallabhbhai Patel",["Jawaharlal Nehru","Subhas Chandra Bose","Bal Gangadhar Tilak"],"Patel united 560+ princely states into India."],
["The Dandi March of 1930 was against which law?","Salt Law",["Tax on land","Rowlatt Act","Arms Act"],"Gandhi made salt at Dandi to defy the British salt monopoly."],
["Who built the Taj Mahal?","Shah Jahan",["Akbar","Babur","Aurangzeb"],"Built in Agra in memory of Mumtaz Mahal."],
["Ashoka embraced Buddhism after which war?","Kalinga War",["Battle of Panipat","Battle of Plassey","Battle of Haldighati"],"The violence of the Kalinga War (261 BCE) changed Ashoka."],
["Who was the last Viceroy and first Governor-General of independent India?","Lord Mountbatten",["Lord Curzon","Lord Dalhousie","Lord Canning"],"Mountbatten oversaw the transfer of power in 1947."],
["Who founded the Indian National Congress in 1885?","A. O. Hume",["Dadabhai Naoroji","W. C. Bonnerjee","Gopal Krishna Gokhale"],"Allan Octavian Hume helped found it; W. C. Bonnerjee was first president."],
["Who gave the slogan 'Give me blood, and I will give you freedom'?","Subhas Chandra Bose",["Bhagat Singh","Chandrashekhar Azad","Bal Gangadhar Tilak"],"Netaji led the Indian National Army (Azad Hind Fauj)."],
["Who was the first President of India?","Dr. Rajendra Prasad",["Dr. S. Radhakrishnan","Jawaharlal Nehru","Dr. Zakir Husain"],"He served from 1950 to 1962."],
["Who wrote the ancient book 'Arthashastra'?","Kautilya (Chanakya)",["Kalidasa","Valmiki","Aryabhata"],"It is a treatise on statecraft and economics."],
["Who founded the Mughal Empire in India?","Babur",["Akbar","Humayun","Shah Jahan"],"Babur won the First Battle of Panipat in 1526."],
["The Revolt of 1857 began at which place?","Meerut",["Delhi","Jhansi","Lucknow"],"It started on 10 May 1857 at Meerut."],
["In which year was the Non-Cooperation Movement launched?","1920",["1905","1930","1942"],"Gandhi launched it after the Jallianwala Bagh tragedy."],
["Who said 'Swaraj is my birthright and I shall have it'?","Bal Gangadhar Tilak",["Mahatma Gandhi","Gopal Krishna Gokhale","Subhas Chandra Bose"],"Tilak was known as Lokmanya."],
["Who was the brave queen of Jhansi in the Revolt of 1857?","Rani Lakshmibai",["Rani Padmini","Razia Sultana","Chand Bibi"],"She died fighting the British in 1858."],
["On which date did India gain independence?","15 August 1947",["26 January 1950","2 October 1947","14 August 1947"],"Celebrated each year as Independence Day."]
]},
{ name: "Geography & Environment", desc: "Continents, rivers, India's land", qs: [
["Which is the highest mountain peak located fully in India?","Kangchenjunga",["Mount Everest","K2","Nanda Devi"],"Everest is in Nepal/Tibet; Kangchenjunga (Sikkim) is India's highest."],
["What is the capital of Australia?","Canberra",["Sydney","Melbourne","Perth"],"Canberra, not Sydney, is Australia's capital."],
["Which is the largest continent by area?","Asia",["Africa","Europe","North America"],"Asia covers about 30% of Earth's land area."],
["Which is the largest hot desert in the world?","Sahara",["Thar","Gobi","Kalahari"],"The Sahara is in North Africa."],
["Which is the longest river in the world (commonly accepted)?","Nile",["Amazon","Ganga","Yangtze"],"The Nile flows through north-east Africa into the Mediterranean."],
["Which is the largest ocean on Earth?","Pacific Ocean",["Atlantic Ocean","Indian Ocean","Arctic Ocean"],"The Pacific covers about one-third of Earth's surface."],
["Through how many Indian states does the Tropic of Cancer pass?","8",["5","10","12"],"Gujarat, Rajasthan, MP, Chhattisgarh, Jharkhand, West Bengal, Tripura, Mizoram."],
["Which is the largest Indian state by area?","Rajasthan",["Madhya Pradesh","Maharashtra","Uttar Pradesh"],"Rajasthan covers about 3.42 lakh sq km."],
["World Environment Day is celebrated on which date?","5 June",["22 April","16 September","21 March"],"Celebrated every year since 1974."],
["Which is the smallest country in the world by area?","Vatican City",["Monaco","Malta","San Marino"],"Vatican City is under 1 sq km."],
["Which Indian state has the longest coastline?","Gujarat",["Tamil Nadu","Maharashtra","Andhra Pradesh"],"Gujarat's coastline is about 1,600 km."],
["Which layer of the atmosphere contains the ozone layer?","Stratosphere",["Troposphere","Mesosphere","Thermosphere"],"The ozone layer absorbs harmful UV rays from the Sun."],
["Which is the most populous state of India?","Uttar Pradesh",["Maharashtra","Bihar","West Bengal"],"UP has the largest population among Indian states."],
["What is the capital of Japan?","Tokyo",["Kyoto","Osaka","Seoul"],"Tokyo is one of the most populous cities in the world."],
["Which is the longest river flowing within India?","Ganga",["Yamuna","Godavari","Brahmaputra"],"The Ganga is about 2,525 km long."],
["Which river is called the 'Sorrow of Bihar'?","Kosi",["Ganga","Son","Gandak"],"It floods often and changes its course."],
["What is the capital of the United States of America?","Washington, D.C.",["New York","Los Angeles","Chicago"],"New York is the largest city, not the capital."],
["Which is the smallest continent by area?","Australia (Oceania)",["Europe","Antarctica","South America"],"Australia is the smallest continent."],
["Which is the deepest known part of the world's oceans?","Mariana Trench",["Java Trench","Puerto Rico Trench","Tonga Trench"],"It lies in the Pacific Ocean near Guam."],
["Which Indian city is known as the 'Pink City'?","Jaipur",["Jodhpur","Udaipur","Agra"],"Its old city buildings are painted pink."]
]},
{ name: "Polity, Civics & Economy", desc: "Constitution, government, money", qs: [
["Who is the constitutional head of state of India?","The President",["The Prime Minister","The Chief Justice","The Speaker"],"The President is the head of state; the PM heads the government."],
["On which date did the Indian Constitution come into effect?","26 January 1950",["15 August 1947","26 November 1949","2 October 1950"],"Celebrated as Republic Day."],
["Who is known as the Father of the Indian Constitution?","Dr. B. R. Ambedkar",["Jawaharlal Nehru","Mahatma Gandhi","Dr. Rajendra Prasad"],"Ambedkar chaired the Drafting Committee."],
["What is the minimum voting age in India?","18 years",["21 years","25 years","16 years"],"Lowered from 21 to 18 by the 61st Amendment (1988)."],
["How many elected seats are there in the Lok Sabha?","543",["545","250","552"],"The Lok Sabha has 543 elected members."],
["Who presides over the Rajya Sabha?","The Vice President",["The Prime Minister","The Speaker","The President"],"The Vice President is its ex-officio Chairman."],
["How many Fundamental Rights does the Indian Constitution guarantee?","6",["5","7","8"],"Equality, Freedom, Against Exploitation, Religion, Cultural & Educational, Constitutional Remedies."],
["What is the term of the Lok Sabha?","5 years",["4 years","6 years","7 years"],"Unless dissolved earlier."],
["Where is the headquarters of the Reserve Bank of India?","Mumbai",["New Delhi","Kolkata","Chennai"],"RBI was set up in 1935 and is India's central bank."],
["In which year was GST introduced in India?","2017",["2014","2019","2005"],"GST came into effect on 1 July 2017."],
["What is the currency of Japan?","Yen",["Yuan","Won","Ringgit"],"Yuan is China's; Won is Korea's."],
["Who appoints the Chief Justice of India?","The President",["The Prime Minister","The Parliament","The Law Minister"],"Appointed by the President of India."],
["Who is the head of the government in India?","The Prime Minister",["The President","The Speaker","The Chief Justice"],"The PM leads the Council of Ministers."],
["Who presides over the Lok Sabha?","The Speaker",["The Vice President","The Prime Minister","The President"],"The Speaker is elected by Lok Sabha members."],
["Who is the Supreme Commander of the Indian Armed Forces?","The President",["The Prime Minister","The Defence Minister","The Army Chief"],"Under the Constitution, the President holds this role."],
["What is the minimum age to become the President of India?","35 years",["25 years","30 years","40 years"],"A candidate must also be an Indian citizen."],
["How many states does India have?","28",["25","29","30"],"India has 28 states and 8 Union Territories."],
["What does GDP stand for?","Gross Domestic Product",["General Domestic Profit","Gross Dollar Price","Grand Development Plan"],"It measures the total value of goods and services produced."],
["Which body replaced the Planning Commission in 2015?","NITI Aayog",["Finance Commission","Election Commission","Law Commission"],"NITI stands for National Institution for Transforming India."],
["The Preamble of the Indian Constitution begins with which words?","We, the People of India",["In the name of God","India, that is Bharat","The Republic of India"],"It states the aims and values of the Constitution."]
]},
{ name: "Science & Technology", desc: "Basics of science and space", qs: [
["Which is the largest planet in our solar system?","Jupiter",["Saturn","Neptune","Earth"],"Jupiter is more than 11 times wider than Earth."],
["What is the chemical symbol of gold?","Au",["Ag","Gd","Go"],"Au comes from the Latin 'aurum'."],
["Which gas do plants absorb for photosynthesis?","Carbon dioxide",["Oxygen","Nitrogen","Hydrogen"],"Plants use CO2, water and sunlight to make food."],
["Which is the hardest natural substance?","Diamond",["Gold","Iron","Quartz"],"A form of carbon with a rigid crystal structure."],
["Who is credited with discovering the law of gravity?","Isaac Newton",["Albert Einstein","Galileo","Aryabhata"],"Newton formulated universal gravitation."],
["Deficiency of which vitamin causes scurvy?","Vitamin C",["Vitamin A","Vitamin D","Vitamin K"],"Citrus fruits are rich in Vitamin C."],
["Which part of the cell is called its 'powerhouse'?","Mitochondria",["Nucleus","Ribosome","Chloroplast"],"Mitochondria release energy through respiration."],
["At what temperature does pure water boil at sea level?","100°C",["90°C","110°C","212°C"],"212 is the value in Fahrenheit, not Celsius."],
["Which planet is known as the Red Planet?","Mars",["Venus","Mercury","Jupiter"],"Its surface has iron oxide (rust)."],
["Chandrayaan-3 made a soft landing near which part of the Moon?","South Pole region",["North Pole","Equator","Far side centre"],"Landed on 23 August 2023, a first for India."],
["Who invented the telephone?","Alexander Graham Bell",["Thomas Edison","Marconi","Nikola Tesla"],"Patented in 1876."],
["How many bones are there in an adult human body?","206",["201","212","300"],"Babies are born with around 300 that fuse over time."],
["What is the chemical formula of water?","H2O",["CO2","O2","H2O2"],"Two hydrogen atoms and one oxygen atom."],
["Which gas makes up the largest part of Earth's atmosphere?","Nitrogen",["Oxygen","Carbon dioxide","Argon"],"Nitrogen is about 78% of air."],
["Which planet is closest to the Sun?","Mercury",["Venus","Mars","Earth"],"Mercury is the smallest planet in our solar system."],
["Who proposed the Theory of Relativity?","Albert Einstein",["Isaac Newton","Niels Bohr","Stephen Hawking"],"Einstein published it in the early 1900s."],
["What is the SI unit of force?","Newton",["Joule","Watt","Pascal"],"Named after Isaac Newton."],
["Which vitamin does our body make with the help of sunlight?","Vitamin D",["Vitamin A","Vitamin B12","Vitamin C"],"It helps build strong bones."],
["Which blood group is called the universal donor?","O negative",["AB positive","A positive","B negative"],"O negative blood can be given to almost anyone."],
["Where is the headquarters of ISRO located?","Bengaluru",["Hyderabad","Thiruvananthapuram","Sriharikota"],"Sriharikota is the launch site."]
]},
{ name: "Awards, Sports, Books & World GK", desc: "Honours, games, important facts", qs: [
["What is the highest civilian award of India?","Bharat Ratna",["Padma Vibhushan","Padma Shri","Arjuna Award"],"Instituted in 1954."],
["Who captained India to its first Cricket World Cup win in 1983?","Kapil Dev",["Sunil Gavaskar","M. S. Dhoni","Sachin Tendulkar"],"India beat the West Indies at Lord's."],
["After how many years are the Olympic Games held?","4 years",["2 years","3 years","5 years"],"Winter and Summer Games alternate every two years."],
["Who won the javelin gold medal for India at the Tokyo Olympics?","Neeraj Chopra",["Abhinav Bindra","Mirabai Chanu","P. V. Sindhu"],"Held in 2021; first Olympic gold for India in athletics."],
["What is the national animal of India?","Tiger",["Lion","Elephant","Leopard"],"The Bengal tiger."],
["Who wrote the Indian national anthem 'Jana Gana Mana'?","Rabindranath Tagore",["Bankim Chandra Chatterjee","Sarojini Naidu","Muhammad Iqbal"],"Bankim Chandra wrote Vande Mataram."],
["Who wrote the autobiography 'Wings of Fire'?","A. P. J. Abdul Kalam",["Jawaharlal Nehru","Mahatma Gandhi","Dr. Rajendra Prasad"],"Kalam was India's 11th President and 'Missile Man'."],
["Where is the headquarters of the United Nations located?","New York",["Geneva","Paris","London"],"The UN was founded in 1945."],
["Which country won the FIFA World Cup in 2022?","Argentina",["France","Brazil","Germany"],"Argentina beat France in the final in Qatar."],
["What is the national flower of India?","Lotus",["Rose","Marigold","Jasmine"],"Symbol of purity and heritage."],
["On which date is Gandhi Jayanti celebrated?","2 October",["15 August","26 January","14 November"],"Gandhi was born in 1869 at Porbandar."],
["Who was the first woman Prime Minister of India?","Indira Gandhi",["Pratibha Patil","Sarojini Naidu","Sonia Gandhi"],"She became PM in 1966."],
["Who shared the 2014 Nobel Peace Prize from India?","Kailash Satyarthi",["Amartya Sen","Mother Teresa","C. V. Raman"],"He was honoured for his work for children's rights."],
["What is the national bird of India?","Peacock",["Sparrow","Parrot","Eagle"],"The Indian peafowl."],
["Who was the first Indian to travel to space?","Rakesh Sharma",["Kalpana Chawla","Sunita Williams","Shubhanshu Shukla"],"He flew aboard a Soviet mission in 1984."],
["In which city were the first modern Olympic Games held in 1896?","Athens",["Paris","London","Rome"],"Athens, Greece, hosted the first modern Games."],
["Which is the largest country in the world by area?","Russia",["Canada","China","USA"],"Russia spans Europe and Asia."],
["What is the national tree of India?","Banyan",["Peepal","Neem","Mango"],"The banyan symbolises long life and unity."],
["Major Dhyan Chand is associated with which sport?","Hockey",["Cricket","Football","Wrestling"],"His birthday, 29 August, is National Sports Day."],
["How many players are there in a cricket team on the field?","11",["9","10","12"],"Each team plays with 11 players."]
]}
];

const $ = id => document.getElementById(id);
let sec, list, idx, score, picked, confirmed;
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const show = id => { document.querySelectorAll(".screen").forEach(s => s.classList.remove("active")); $(id).classList.add("active"); };

function buildMenu() {
  $("sectionList").innerHTML = "";
  SECTIONS.forEach((s, i) => {
    const b = document.createElement("button");
    b.className = "sec";
    b.innerHTML = `<b>Section ${i + 1}: ${s.name}</b><small>${s.desc} • ${s.qs.length} questions</small>`;
    b.onclick = () => start(i);
    $("sectionList").appendChild(b);
  });
}

function start(i) {
  sec = i; list = shuffle(SECTIONS[i].qs); idx = 0; score = 0;
  $("secName").textContent = "Section " + (i + 1);
  $("score").textContent = "Score: 0";
  show("quiz"); render(true);
}

function render(first) {
  const [q, right, wrongs, exp] = list[idx];
  picked = null; confirmed = false;
  $("question").textContent = q;
  $("counter").textContent = `Question ${idx + 1} of ${list.length}`;
  $("barFill").style.width = (idx / list.length * 100) + "%";
  $("feedback").className = "feedback hidden";
  $("confirmBtn").disabled = true; $("nextBtn").disabled = true;
  $("nextBtn").textContent = idx === list.length - 1 ? "Finish ✔" : "Next →";
  const box = $("options"); box.innerHTML = "";
  shuffle([right, ...wrongs]).forEach(t => {
    const b = document.createElement("button");
    b.className = "opt"; b.textContent = t;
    b.onclick = () => { if (confirmed) return; picked = t; box.querySelectorAll(".opt").forEach(o => o.classList.remove("sel")); b.classList.add("sel"); $("confirmBtn").disabled = false; };
    box.appendChild(b);
  });
  $("card").classList.remove("out"); $("card").classList.add("in");
  setTimeout(() => $("card").classList.remove("in"), 450);
}

$("confirmBtn").onclick = () => {
  if (picked === null || confirmed) return;
  confirmed = true;
  const [q, right, , exp] = list[idx];
  const ok = picked === right;
  if (ok) { score++; $("score").textContent = "Score: " + score; }
  document.querySelectorAll(".opt").forEach(o => {
    o.disabled = true;
    if (o.textContent === right) o.classList.add("right");
    else if (o.textContent === picked) o.classList.add("wrong");
  });
  const f = $("feedback");
  f.className = "feedback " + (ok ? "good" : "bad");
  f.innerHTML = ok ? `✅ <b>Correct!</b> ${exp}` : `❌ <b>Wrong.</b> Correct answer: <b>${right}</b>. ${exp}`;
  $("confirmBtn").disabled = true; $("nextBtn").disabled = false;
};

$("nextBtn").onclick = () => {
  if (!confirmed) return;
  if (idx === list.length - 1) return finish();
  $("card").classList.add("out");
  setTimeout(() => { idx++; render(); }, 300);
};

function finish() {
  $("barFill").style.width = "100%";
  const n = list.length, pct = Math.round(score / n * 100);
  $("resTitle").textContent = "Section " + (sec + 1) + " complete!";
  $("resScore").textContent = `${score} / ${n}`;
  $("resMsg").textContent = pct >= 90 ? "Outstanding! You're on track for 45+." : pct >= 70 ? "Good job! Restart and aim for a perfect run." : "Keep practising. Restart and try again!";
  show("result");
}

$("restartBtn").onclick = () => start(sec);
$("menuBtn").onclick = () => show("menu");
$("homeBtn").onclick = () => show("menu");
buildMenu();

export interface Poll { 
  question: string;
  options: string[];
}

export const polls: Record<string, Poll> = {

   // ---------- January ----------
"01-01": { question: "What’s your main goal for this semester?", options: ["Get good grades", "Improve skills", "Meet new people", "Just survive"] },
"01-02": { question: "How are you feeling about the new year so far?", options: ["Motivated", "Neutral", "Already tired"] },
"01-03": { question: "How do you prefer to plan your week?", options: ["Digital calendar", "Paper planner", "I don’t plan"] },
"01-04": { question: "Where do you unpack first when you return to dorm?", options: ["Clothes", "Tech setup", "Snacks", "I don’t unpack"] },
"01-05": { question: "What’s your favorite way to relax before classes start?", options: ["Gaming", "Binge‑watching", "Reading", "Hanging out with friends"] },
"01-06": { question: "How early do you check your course portal before semester starts?", options: ["Weeks before", "A few days before", "Night before", "During first class"] },
"01-07": { question: "How clean is your room right now?", options: ["Spotless", "Normal mess", "Disaster zone"] },
"01-08": { question: "How do you feel about meeting new roommates?", options: ["Excited", "Nervous", "Depends on the person"] },
"01-09": { question: "What’s your favorite type of campus event?", options: ["Food events", "Sports", "Workshops", "Cultural shows"] },
"01-10": { question: "How seriously do you take ‘syllabus week’?", options: ["Very seriously", "Half serious", "It’s still vacation"] },
"01-11": { question: "Do you color‑code your notes?", options: ["Yes, of course", "Sometimes", "No, too much effort"] },
"01-12": { question: "Ideal late‑night snack?", options: ["Instant noodles", "Chips", "Chocolate", "Fruit (rare species)"] },
"01-13": { question: "How many academic WhatsApp/Discord groups are you in?", options: ["1–3", "4–7", "8+ and counting"] },
"01-14": { question: "What do you use most while studying?", options: ["Lofi music", "White noise", "Silence", "Random YouTube in the background"] },
"01-15": { question: "When do you usually start assignments?", options: ["Same day", "A few days before", "Night before deadline"] },
"01-16": { question: "How many alarms do you set for morning classes?", options: ["1", "2–3", "4+", "I rely on luck"] },
"01-17": { question: "How do you access textbooks mostly?", options: ["Buy physical copies", "E‑books", "Shared PDFs", "Friends’ notes"] },
"01-18": { question: "What helps you stay awake during late‑night study?", options: ["Coffee", "Energy drinks", "Snacks", "Pure stress"] },
"01-19": { question: "How do you get to classes?", options: ["Walk", "Shuttle/bus", "Car", "I attend online"] },
"01-20": { question: "What type of first quiz do you prefer?", options: ["Very easy warm‑up", "Medium level", "Challenging"] },
"01-21": { question: "How does this semester feel so far?", options: ["Chill", "Manageable", "Already overwhelming"] },
"01-22": { question: "Group projects are…", options: ["Fun", "Stressful", "Depends on the group"] },
"01-23": { question: "What’s your go‑to caffeine source?", options: ["Coffee", "Tea", "Energy drink", "No caffeine"] },
"01-24": { question: "How do you track your tasks?", options: ["Todo app", "Notebook", "Sticky notes", "I don’t"] },
"01-25": { question: "Favorite type of professor?", options: ["Funny and chill", "Strict but fair", "Quiet but smart"] },
"01-26": { question: "Do you check your grades immediately when they’re released?", options: ["Yes, instantly", "After a while", "I delay it out of fear"] },
"01-27": { question: "How often do you do laundry?", options: ["Once a week", "Every 2 weeks", "When I run out of clothes"] },
"01-28": { question: "Where do you usually study?", options: ["Room desk", "Library", "Common room", "Café"] },
"01-29": { question: "Would you join more student clubs this year?", options: ["Yes", "Maybe", "No, too busy"] },
"01-30": { question: "Biggest motivation to study?", options: ["Good grades", "Future career", "Scholarship", "Avoiding backlog"] },
"01-31": { question: "How has January been for you?", options: ["Productive", "Average", "Chaotic"] },
// ---------- February ----------
"02-01": { 
  question: "How do you feel about February overall?", 
  options: ["Love it", "It’s okay", "Just waiting for it to end"] 
},
"02-02": { 
  question: "What’s your go-to comfort food during busy weeks?", 
  options: ["Pizza", "Burger", "Biryani", "Anything sweet"] 
},
"02-03": { 
  question: "What do you do when a lecture gets boring?", 
  options: ["Take notes anyway", "Scroll socials", "Zone out", "Work on other course stuff"] 
},
"02-04": { 
  question: "Best way to spend a free Sunday?", 
  options: ["Sleep", "Netflix/YouTube", "Go out", "Catch up on work"] 
},
"02-05": { 
  question: "What’s your current study vibe?", 
  options: ["Grinding hard", "Balanced", "Bare minimum", "Haven’t started"] 
},
"02-06": { 
  question: "How do you usually watch movies/series?", 
  options: ["Alone", "With friends/roommates", "In the background while doing work"] 
},
"02-07": { 
  question: "What’s your favorite type of music while studying?", 
  options: ["Lofi", "EDM/house", "Rap", "Movie/Anime OSTs"] 
},
"02-08": { 
  question: "What’s your favorite way to socialize on campus?", 
  options: ["Clubs/events", "Sports", "Chilling in common areas", "Online only"] 
},
"02-09": { 
  question: "How many streaming platforms do you actively use?", 
  options: ["1", "2", "3+", "I pirate 👀"] 
},
"02-10": { 
  question: "What’s your ideal Saturday night?", 
  options: ["Party", "Gaming", "Movie marathon", "Catching up on sleep"] 
},
"02-11": { 
  question: "What do you do when Wi‑Fi dies during an assignment?", 
  options: ["Panic", "Hotspot", "Take a break", "Blame the universe"] 
},
"02-12": { 
  question: "How do you usually prepare for midterms?", 
  options: ["Daily revision", "One week plan", "Last 2 days sprint", "Night‑before panic"] 
},
"02-13": { 
  question: "What’s your relationship status this semester?", 
  options: ["Single and chilling", "In a relationship", "It’s complicated", "Focused on career"] 
},
"02-14": { 
  question: "How are you spending Valentine’s Day?", 
  options: ["With partner", "With friends", "Solo with food & Netflix", "It’s just another day"] 
},
"02-15": { 
  question: "What do you care most about in a course?", 
  options: ["Interesting content", "Good grading", "Light workload", "Recorded lectures"] 
},
"02-16": { 
  question: "What’s your main procrastination habit?", 
  options: ["Scrolling socials", "YouTube rabbit holes", "Gaming", "Cleaning/organizing instead"] 
},
"02-17": { 
  question: "How do you handle group project freeloaders?", 
  options: ["Confront them", "Do the work anyway", "Tell the prof", "Lower effort from my side too"] 
},
"02-18": { 
  question: "Preferred way to consume news/pop culture?", 
  options: ["Instagram/TikTok", "Twitter/X", "YouTube", "I don’t keep up"] 
},
"02-19": { 
  question: "What time do you usually sleep on weekdays?", 
  options: ["Before 11 pm", "11 pm–1 am", "1 am–3 am", "What is sleep?"] 
},
"02-20": { 
  question: "What’s your favorite game genre?", 
  options: ["FPS", "Sports", "Story/RPG", "I don’t game much"] 
},
"02-21": { 
  question: "Where do you prefer to work on big projects?", 
  options: ["My room", "Library", "Café", "Coworking / lab space"] 
},
"02-22": { 
  question: "How do you feel about surprise quizzes?", 
  options: ["Hate them", "Don’t mind", "Depends on difficulty"] 
},
"02-23": { 
  question: "What’s your favorite kind of campus event?", 
  options: ["Tech / hackathons", "Cultural nights", "Career fairs", "Food festivals"] 
},
"02-24": { 
  question: "What’s your ideal break length during study sessions?", 
  options: ["No breaks, full focus", "5–10 mins", "15–20 mins", "I live in the break"] 
},
"02-25": { 
  question: "How do you usually decide what to watch next?", 
  options: ["Trending shows", "Friend recommendations", "Random scrolling", "Rewatch favorites"] 
},
"02-26": { 
  question: "What do you spend the most money on during the semester?", 
  options: ["Food", "Transport", "Tech/gadgets", "Entertainment"] 
},
"02-27": { 
  question: "What’s your preferred exam format?", 
  options: ["MCQ", "Short answers", "Open book", "Projects instead of exams"] 
},
"02-28": { 
  question: "How did February feel for you?", 
  options: ["Very productive", "Decent", "Unproductive", "Total blur"] 
},
"02-29": { 
  question: "It’s a leap day! What would you do with an extra free day?", 
  options: ["Travel/explore", "Binge shows", "Grind on projects", "Sleep all day"] 
},

    // ---------- October ----------

  "10-01": { question: "Would you rather have no homework ever again OR no exams ever again?", options: ["No homework", "No exams"] },
  "10-02": { question: "Do you prefer group projects or individual assignments?", options: ["Group projects", "Individual assignments"] },
  "10-03": { question: "Should attendance be mandatory in university lectures?", options: ["Yes", "No"] },
  "10-04": { question: "Would you rather get extra sleep or extra time to hang out with friends?", options: ["Extra sleep", "Extra time with friends"] },
  "10-05": { question: "Coffee vs Tea – which fuels your study sessions better?", options: ["Coffee", "Tea"] },
  "10-06": { question: "Do you prefer studying at night or studying in the morning?", options: ["Night", "Morning"] },
  "10-07": { question: "Would you rather have free WiFi everywhere or free food in the cafeteria?", options: ["Free WiFi", "Free food"] },
  "10-08": { question: "Do you usually study with music or in silence?", options: ["Music", "Silence"] },
  "10-09": { question: "Do you prefer digital notes (laptop/tablet) or handwritten notes?", options: ["Digital notes", "Handwritten notes"] },
  "10-10": { question: "Would you rather have shorter semesters with intense classes or longer semesters with lighter workload?", options: ["Shorter & intense", "Longer & lighter"] },
  "10-11": { question: "Do you prefer to present in front of class or submit written reports?", options: ["Present", "Written reports"] },
  "10-12": { question: "Would you rather have a 4-day school week or longer summer break?", options: ["4-day week", "Longer summer break"] },
  "10-13": { question: "Would you rather live on campus dorms or off-campus apartments?", options: ["Campus dorms", "Off-campus apartments"] },
  "10-14": { question: "Would you rather have unlimited travel vouchers or unlimited free food vouchers?", options: ["Travel vouchers", "Food vouchers"] },
  "10-15": { question: "Would you rather have early morning classes or late evening classes?", options: ["Morning", "Evening"] },
  "10-16": { question: "Do you prefer studying at home or at the library/café?", options: ["Home", "Library/Café"] },
  "10-17": { question: "Would you rather have a surprise quiz or a surprise presentation?", options: ["Quiz", "Presentation"] },
  "10-18": { question: "Would you rather take an online exam or a written paper exam?", options: ["Online exam", "Paper exam"] },
  "10-19": { question: "Do you prefer short-answer tests or multiple-choice tests?", options: ["Short-answer", "Multiple-choice"] },
  "10-20": { question: "Would you rather have no deadlines or no lectures?", options: ["No deadlines", "No lectures"] },
  "10-21": { question: "Would you rather have a 10-minute break every hour or a 1-hour break in the middle of the school day?", options: ["10-min breaks", "1-hour break"] },
  "10-22": { question: "Would you rather have free textbooks or free transport?", options: ["Free textbooks", "Free transport"] },
  "10-23": { question: "Do you prefer open-book exams or closed-book exams?", options: ["Open-book", "Closed-book"] },
  "10-24": { question: "Would you rather pull an all-nighter or wake up super early to finish work?", options: ["All-nighter", "Wake up early"] },
  "10-25": { question: "Would you rather have more holidays during the semester or a longer winter break?", options: ["More holidays", "Longer winter break"] },
  "10-26": { question: "Would you rather take a course that’s easy but boring or hard but interesting?", options: ["Easy but boring", "Hard but interesting"] },
  "10-27": { question: "Would you rather have longer class breaks or shorter overall school hours?", options: ["Longer breaks", "Shorter hours"] },
  "10-28": { question: "Would you rather have more practical labs or more theory lectures?", options: ["Practical labs", "Theory lectures"] },
  "10-29": { question: "Would you rather have a part-time campus job or extra free time?", options: ["Campus job", "Free time"] },
  "10-30": { question: "Do you prefer Halloween parties or quiet movie nights?", options: ["Halloween parties", "Movie nights"] },
  "10-31": { question: "Would you rather go trick-or-treating or hand out candy?", options: ["Trick-or-treating", "Hand out candy"] },

   "11-01": { question: "Would you rather study abroad for a year or do an internship at home?", options: ["Study abroad", "Internship at home"] },
  "11-02": { question: "Would you rather take all your exams online or in person?", options: ["Online exams", "In-person exams"] },
  "11-03": { question: "Would you rather have free coffee on campus or free printing?", options: ["Free coffee", "Free printing"] },
  "11-04": { question: "Would you rather attend every class but have no exams, or skip class but ace every exam?", options: ["Attend classes, no exams", "Skip class, ace exams"] },
  "11-05": { question: "Would you rather have unlimited data or unlimited snacks?", options: ["Unlimited data", "Unlimited snacks"] },
  "11-06": { question: "Would you rather teleport anywhere or read minds?", options: ["Teleport", "Read minds"] },
  "11-07": { question: "Would you rather spend a day with your favorite celebrity or your best friend?", options: ["Celebrity", "Best friend"] },
  "11-08": { question: "Would you rather have unlimited weekends or unlimited holidays during the semester?", options: ["Unlimited weekends", "Unlimited holidays"] },
  "11-09": { question: "Would you rather live in a city with great public transport or in nature?", options: ["City", "Nature"] },
  "11-10": { question: "Do you prefer group assignments or solo projects?", options: ["Group assignments", "Solo projects"] },
  "11-11": { question: "Would you rather get up early every day or stay up late every night?", options: ["Get up early", "Stay up late"] },
  "11-12": { question: "Would you rather travel to space or explore the deep ocean?", options: ["Travel to space", "Explore ocean"] },
  "11-13": { question: "Would you rather have unlimited music or unlimited movies?", options: ["Unlimited music", "Unlimited movies"] },
  "11-14": { question: "Would you rather have a personal tutor or a study group for every class?", options: ["Personal tutor", "Study group"] },
  "11-15": { question: "Would you rather have the ability to fly or be invisible?", options: ["Fly", "Invisible"] },
  "11-16": { question: "Would you rather read books or watch movies for learning?", options: ["Read books", "Watch movies"] },
  "11-17": { question: "Would you rather spend a week without your phone or a week without social media?", options: ["No phone", "No social media"] },
  "11-18": { question: "Would you rather have unlimited chocolate or unlimited pizza?", options: ["Chocolate", "Pizza"] },
  "11-19": { question: "Would you rather time travel to the past or the future?", options: ["Past", "Future"] },
  "11-20": { question: "Would you rather live without music or without movies?", options: ["Without music", "Without movies"] },
  "11-21": { question: "Would you rather have teleportation powers or the ability to speak every language?", options: ["Teleportation", "All languages"] },
  "11-22": { question: "Would you rather have a 10-minute break every hour or a 1-hour break in the middle of the day?", options: ["10-min breaks", "1-hour break"] },
  "11-23": { question: "Would you rather always be 10 minutes early or 10 minutes late?", options: ["10 minutes early", "10 minutes late"] },
  "11-24": { question: "Would you rather have unlimited energy for sports or unlimited energy for studying?", options: ["Energy for sports", "Energy for studying"] },
  "11-25": { question: "Would you rather spend a day in a library or in a park?", options: ["Library", "Park"] },
  "11-26": { question: "Would you rather always know the answer or always ask the right question?", options: ["Know the answer", "Ask the right question"] },
  "11-27": { question: "Would you rather learn 10 languages fluently or master 10 instruments?", options: ["10 languages", "10 instruments"] },
  "11-28": { question: "Would you rather be extremely famous or extremely rich?", options: ["Famous", "Rich"] },
  "11-29": { question: "Would you rather explore the deep ocean or outer space?", options: ["Deep ocean", "Outer space"] },
  "11-30": { question: "Would you rather plan every detail of your life or live spontaneously?", options: ["Plan everything", "Live spontaneously"] },

  "12-01": { question: "Do you prefer cozy winter nights or winter adventures?", options: ["Cozy nights", "Adventures"] },
  "12-02": { question: "How will you celebrate UAE National Day?", options: ["With family", "With friends"] },
  "12-03": { question: "Do you prefer hot chocolate or gingerbread cookies?", options: ["Hot chocolate", "Gingerbread"] },
  "12-04": { question: "Would you rather watch winter movies or read winter books?", options: ["Movies", "Books"] },
  "12-05": { question: "Do you like decorating your room for December?", options: ["Yes", "No"] },
  "12-06": { question: "Would you rather go ice skating or build a snowman?", options: ["Ice skating", "Snowman"] },
  "12-07": { question: "Do you prefer giving gifts or receiving gifts?", options: ["Giving", "Receiving"] },
  "12-08": { question: "Do you enjoy winter festivals or Christmas markets more?", options: ["Winter festivals", "Christmas markets"] },
  "12-09": { question: "Would you rather stay in and play board games or go out for hot drinks?", options: ["Board games", "Hot drinks"] },
  "12-10": { question: "Do you like watching holiday movies or winter sports?", options: ["Holiday movies", "Winter sports"] },
  "12-11": { question: "Would you rather have a snowy day or a sunny winter day?", options: ["Snowy", "Sunny"] },
  "12-12": { question: "Do you prefer giving handmade gifts or buying gifts?", options: ["Handmade", "Buying"] },
  "12-13": { question: "Would you rather cozy up with a blanket or go for a winter walk?", options: ["Blanket", "Walk"] },
  "12-14": { question: "Do you enjoy winter music playlists or festive movie marathons?", options: ["Music", "Movies"] },
  "12-15": { question: "Do you prefer festive lights or natural winter scenery?", options: ["Lights", "Nature"] },
  "12-16": { question: "Would you rather go on a winter trip or host a winter party?", options: ["Trip", "Party"] },
  "12-17": { question: "Do you like holiday baking or holiday shopping more?", options: ["Baking", "Shopping"] },
  "12-18": { question: "Would you rather spend a winter night with friends or family?", options: ["Friends", "Family"] },
  "12-19": { question: "Do you prefer sledding or snowball fights?", options: ["Sledding", "Snowball fights"] },
  "12-20": { question: "Would you rather give secret gifts or public gifts?", options: ["Secret", "Public"] },
  "12-21": { question: "Do you enjoy winter stargazing or cozy indoor games?", options: ["Stargazing", "Indoor games"] },
  "12-22": { question: "Would you rather have a warm fireplace or a snowy balcony?", options: ["Fireplace", "Balcony"] },
  "12-23": { question: "Do you prefer wrapping gifts yourself or buying pre-wrapped?", options: ["Wrap yourself", "Pre-wrapped"] },
  "12-24": { question: "Would you rather spend Christmas Eve reading or watching movies?", options: ["Reading", "Movies"] },
  "12-25": { question: "Christmas Day! Do you prefer celebrating at home or traveling?", options: ["Home", "Travel"] },
  "12-26": { question: "Do you enjoy winter sales shopping or relaxing at home?", options: ["Shopping", "Relaxing"] },
  "12-27": { question: "Would you rather write a December diary or make a photo album?", options: ["Diary", "Photo album"] },
  "12-28": { question: "Do you like winter mornings or winter evenings more?", options: ["Mornings", "Evenings"] },
  "12-29": { question: "Would you rather do winter crafts or winter games?", options: ["Crafts", "Games"] },
  "12-30": { question: "Do you prefer planning for the new year or reflecting on the past year?", options: ["Planning", "Reflecting"] },
  "12-31": { question: "New Year's Eve! Would you rather party all night or have a quiet countdown?", options: ["Party", "Quiet countdown"] }

};

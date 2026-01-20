// src/data/onThisDay.ts
export interface OnThisDayEvent {
  day: number;
  month: number; // 0–11 (Jan=0, Dec=11)
  year?: number; // optional
  fact: string;
}

export const onThisDayEvents: OnThisDayEvent[] = [
  // === January ===
  { day: 1, month: 0, fact: "🎉 New Year's Day is celebrated worldwide." },
  { day: 1, month: 0, year: 2002, fact: "The Euro became the official currency in 12 EU countries." },
  { day: 2, month: 0, year: 1971, fact: "A ban on cigarette advertisements on television went into effect in the United States." },
  { day: 3, month: 0, year: 1959, fact: "Alaska became the 49th state of the United States." },
  { day: 4, month: 0, year: 1643, fact: "Sir Isaac Newton, English physicist and mathematician, was born." },
  { day: 5, month: 0, year: 1933, fact: "Construction of the Golden Gate Bridge began in San Francisco." },
  { day: 6, month: 0, year: 1412, fact: "Joan of Arc, French heroine and saint, was traditionally believed to be born." },
  { day: 7, month: 0, year: 1927, fact: "The first transatlantic telephone service was established between New York and London." },
  { day: 8, month: 0, year: 1942, fact: "Stephen Hawking, theoretical physicist and cosmologist, was born in Oxford, England." },
  { day: 9, month: 0, year: 2007, fact: "Apple CEO Steve Jobs introduced the first iPhone." },
  { day: 10, month: 0, year: 1946, fact: "The first meeting of the United Nations General Assembly was held in London." },
  { day: 11, month: 0, year: 1922, fact: "Insulin was first used to treat diabetes in a human patient." },
  { day: 12, month: 0, year: 1969, fact: "Led Zeppelin released their debut studio album in the UK." },
  { day: 13, month: 0, year: 1898, fact: "French writer Émile Zola published 'J'accuse…!' defending Alfred Dreyfus." },
  { day: 14, month: 0, year: 1876, fact: "Alexander Graham Bell applied for a patent for the telephone." },
  { day: 15, month: 0, year: 2001, fact: "Wikipedia, the free online encyclopedia, went live on the internet." },
  { day: 16, month: 0, year: 1979, fact: "The Shah of Iran left the country during the Iranian Revolution." },
  { day: 17, month: 0, year: 1945, fact: "The Soviet army liberated Warsaw from German occupation in World War II." },
  { day: 18, month: 0, year: 1919, fact: "The Paris Peace Conference opened after World War I." },
  { day: 19, month: 0, year: 1966, fact: "Indira Gandhi became the Prime Minister of India." },
  { day: 20, month: 0, year: 2009, fact: "🇺🇸 Barack Obama was inaugurated as the 44th President of the United States." },
  { day: 21, month: 0, year: 1793, fact: "King Louis XVI of France was executed during the French Revolution." },
  { day: 22, month: 0, year: 1973, fact: "The U.S. Supreme Court issued its decision in Roe v. Wade." },
  { day: 23, month: 0, year: 1950, fact: "The Knesset declared Jerusalem the capital of Israel." },
  { day: 24, month: 0, year: 1984, fact: "Apple Computer launched the Macintosh personal computer." },
  { day: 25, month: 0, year: 1961, fact: "John F. Kennedy held the first live televised presidential press conference in the U.S." },
  { day: 26, month: 0, fact: "🇮🇳 Republic Day: India adopted its constitution." },
  { day: 27, month: 0, year: 1945, fact: "Soviet troops liberated the Auschwitz concentration camp in Poland." },
  { day: 28, month: 0, year: 1986, fact: "The U.S. Space Shuttle Challenger broke apart shortly after launch." },
  { day: 29, month: 0, year: 1886, fact: "Karl Benz patented the first gasoline-powered automobile." },
  { day: 30, month: 0, year: 1948, fact: "Mahatma Gandhi was assassinated in New Delhi, India." },
  { day: 31, month: 0, year: 1958, fact: "Explorer 1, the first successful U.S. satellite, was launched into orbit." },

  // === February ===
  // === February ===
  { day: 1, month: 1, year: 2003, fact: "🛰️ Space Shuttle Columbia disintegrated during re-entry, killing all seven crew members." },
  { day: 1, month: 1, year: 2004, fact: "📘 Facebook was launched by Mark Zuckerberg from his Harvard dorm room." },
  { day: 2, month: 1, year: 1887, fact: "🐹 The first Groundhog Day was celebrated in Punxsutawney, Pennsylvania." },
  { day: 2, month: 1, year: 1990, fact: "🇿🇦 South African President F.W. de Klerk announced the unbanning of the ANC and Nelson Mandela's release." },
  { day: 3, month: 1, year: 1959, fact: "🎵 'The Day the Music Died': Buddy Holly, Ritchie Valens, and The Big Bopper died in a plane crash." },
  { day: 4, month: 1, year: 1945, fact: "🪖 The Yalta Conference began, where Allied leaders discussed post–World War II Europe." },
  { day: 4, month: 1, year: 2004, fact: "📱 Facebook began expanding across U.S. college campuses, reshaping social media." },
  { day: 5, month: 1, year: 2008, fact: "📺 'Breaking Bad' premiered on AMC, becoming one of the most acclaimed TV dramas ever." },
  { day: 6, month: 1, year: 1952, fact: "👑 Elizabeth II became Queen of the United Kingdom after the death of King George VI." },
  { day: 7, month: 1, year: 1964, fact: "🎶 The Beatles arrived in the United States, sparking the 'British Invasion' in pop music." },
  { day: 8, month: 1, year: 1587, fact: "👑 Mary, Queen of Scots, was executed at Fotheringhay Castle in England." },
  { day: 9, month: 1, year: 1964, fact: "📺 The Beatles made their first appearance on 'The Ed Sullivan Show', drawing 73 million viewers." },
  { day: 10, month: 1, year: 1996, fact: "♟️ World chess champion Garry Kasparov lost to IBM's Deep Blue, the first such defeat by a computer." },
  { day: 11, month: 1, year: 1929, fact: "⛪ Vatican City was established as an independent sovereign state by the Lateran Treaty." },
  { day: 11, month: 1, year: 2012, fact: "🎤 Whitney Houston passed away in Beverly Hills, California." },
  { day: 12, month: 1, year: 1809, fact: "🇺🇸 Abraham Lincoln, 16th President of the United States, was born in Kentucky." },
  { day: 13, month: 1, year: 1945, fact: "💣 Allied forces began the bombing of Dresden, Germany, during World War II." },
  { day: 14, month: 1, fact: "💖 Valentine's Day is celebrated worldwide as a day of love and friendship." },
  { day: 14, month: 1, year: 1912, fact: "🇺🇸 Arizona was admitted as the 48th U.S. state." },
  { day: 15, month: 1, year: 1965, fact: "🇨🇦 The maple leaf design was officially adopted as the national flag of Canada." },
  { day: 16, month: 1, year: 1923, fact: "⛏️ Archaeologist Howard Carter opened the burial chamber of Tutankhamun in Egypt." },
  { day: 17, month: 1, year: 1963, fact: "🏀 Michael Jordan, considered the greatest basketball player of all time, was born." },
  { day: 18, month: 1, year: 1930, fact: "🔭 Clyde Tombaugh discovered the dwarf planet Pluto at Lowell Observatory." },
  { day: 19, month: 1, year: 1878, fact: "📞 Thomas Edison received a patent for the phonograph." },
  { day: 19, month: 1, year: 1992, fact: "📺 'The Simpsons' surpassed 'The Flintstones' as the longest-running animated series." },
  { day: 20, month: 1, year: 1962, fact: "🛰️ John Glenn became the first American to orbit Earth aboard Friendship 7." },
  { day: 20, month: 1, year: 1997, fact: "🎧 The Spice Girls' 'Wannabe' hit No. 1 in the U.S., solidifying their global pop dominance." },
  { day: 21, month: 1, year: 1965, fact: "🗣️ Malcolm X was assassinated while giving a speech in New York City." },
  { day: 22, month: 1, year: 1977, fact: "🎵 The Eagles released 'Hotel California', which became one of rock's most iconic albums." },
  { day: 23, month: 1, year: 1945, fact: "🇺🇸 U.S. Marines raised the flag on Iwo Jima, captured in a famous photograph." },
  { day: 23, month: 1, year: 2005, fact: "📺 'American Dad!' premiered on FOX, expanding Seth MacFarlane's animated universe." },
  { day: 24, month: 1, year: 2022, fact: "⚔️ Russia invaded Ukraine, beginning a major conflict in Europe." },
  { day: 25, month: 1, year: 1964, fact: "🥊 Cassius Clay (Muhammad Ali) defeated Sonny Liston to become world heavyweight champion." },
  { day: 26, month: 1, year: 1993, fact: "🏢 The World Trade Center bombing occurred in New York City." },
  { day: 27, month: 1, year: 1973, fact: "✍️ The Paris Peace Accords were signed, ending direct U.S. involvement in the Vietnam War." },
  { day: 28, month: 1, year: 1986, fact: "🚀 The Space Shuttle Challenger broke apart shortly after launch, killing seven crew members." },
  { day: 29, month: 1, year: 1940, fact: "🎬 'Gone with the Wind' won eight Academy Awards, including Best Picture." },


  // === March ===
  { day: 7, month: 2, fact: "🏥 World Health Day is observed globally, led by the WHO." },
  { day: 8, month: 2, fact: "♀️ International Women’s Day is celebrated worldwide." },
  { day: 20, month: 2, fact: "🕌 Start of Ramadan (date varies, based on lunar calendar)." },
  { day: 21, month: 2, fact: "🌸 Nowruz (Persian New Year) is celebrated across the Middle East and Central Asia." },
  { day: 21, month: 2, fact: "International Day for the Elimination of Racial Discrimination observed." },
  { day: 22, month: 2, fact: "💧 World Water Day raises awareness on freshwater resources." },

  // === April ===
  { day: 1, month: 3, fact: "🌍 Easter Sunday (date varies, spring celebration in Christianity)." },

  // === May ===
  { day: 1, month: 4, fact: "💼 International Workers' Day (Labour Day) celebrated worldwide." },
  { day: 8, month: 4, year: 1945, fact: "🇬🇧 Victory in Europe Day (VE Day) marked the end of WWII in Europe." },
  { day: 9, month: 4, fact: "🇷🇺 Victory Day is celebrated in Russia and Eastern Europe (WWII 1945)." },
  { day: 22, month: 4, fact: "🌱 Earth Day is celebrated globally to support environmental protection." },

  // === June ===
  { day: 4, month: 5, year: 1989, fact: "Pro-democracy protests in Tiananmen Square ended in Beijing." },
  { day: 6, month: 5, year: 1953, fact: "🇬🇧 Queen Elizabeth II was crowned in Westminster Abbey." },
  { day: 20, month: 5, year: 1969, fact: "Neil Armstrong and Buzz Aldrin walked on the Moon." },
  { day: 21, month: 5, fact: "🧘 International Yoga Day is celebrated worldwide." },

  // === July ===
  { day: 4, month: 6, year: 1776, fact: "🇺🇸 The United States Declaration of Independence was adopted." },
  { day: 16, month: 6, year: 1969, fact: "🚀 Apollo 11 launched from Kennedy Space Center, carrying astronauts to the Moon." },

  // === August ===
  { day: 6, month: 7, year: 1945, fact: "☢️ An atomic bomb was dropped on Hiroshima, Japan." },
  { day: 9, month: 7, year: 2011, fact: "South Sudan declared independence, becoming the newest country in the world." },
  { day: 15, month: 7, year: 1947, fact: "🇮🇳 India gained independence from British rule." },

  // === September ===
  { day: 2, month: 8, fact: "🇮🇳 Gandhi Jayanti celebrates Mahatma Gandhi’s birthday." },
  { day: 23, month: 8, year: 1889, fact: "🎮 Nintendo was founded in Kyoto, Japan." },
  { day: 27, month: 8, fact: "🌍 World Tourism Day is celebrated globally by the UN." },
  { day: 29, month: 8, fact: "☕ International Coffee Day is celebrated worldwide." },
  { day: 30, month: 8, fact: "📖 International Translation Day honors translators worldwide." },

 // === October ===
{ day: 1, month: 9, year: 1949, fact: "🇨🇳 The People’s Republic of China was founded." },
{ day: 2, month: 9, year: 1869, fact: "🇮🇳 Mahatma Gandhi was born in India." },
{ day: 3, month: 9, year: 1990, fact: "🇩🇪 Germany was officially reunified." },
{ day: 4, month: 9, year: 1957, fact: "🚀 Sputnik 1, the first artificial satellite, was launched by the USSR." },
{ day: 5, month: 9, fact: "🍎 World Teachers’ Day is celebrated today!" },
{ day: 6, month: 9, year: 1927, fact: "🎬 The first “talkie” film *The Jazz Singer* premiered in New York." },
{ day: 7, month: 9, year: 1959, fact: "🌑 Luna 3, a Soviet spacecraft, took the first photos of the far side of the Moon." },
{ day: 8, month: 9, year: 1871, fact: "🔥 The Great Chicago Fire started." },
{ day: 9, month: 9, year: 1876, fact: "📞 Alexander Graham Bell made the first two-way long-distance telephone call." },
{ day: 10, month: 9, year: 1964, fact: "🏅 Tokyo hosted the first Olympic Games held in Asia." },
{ day: 11, month: 9, year: 1968, fact: "🚀 NASA launched Apollo 7, the first crewed Apollo mission." },
{ day: 12, month: 9, year: 1492, fact: "⛵ Christopher Columbus reached the Americas." },
{ day: 13, month: 9, year: 2010, fact: "⛏️ 33 Chilean miners were rescued after being trapped underground for 69 days." },
{ day: 14, month: 9, year: 1947, fact: "✈️ Chuck Yeager became the first person to break the sound barrier." },
{ day: 15, month: 9, year: 1990, fact: "🏅 Mikhail Gorbachev was awarded the Nobel Peace Prize." },
{ day: 16, month: 9, year: 1846, fact: "💉 The first successful public demonstration of anesthesia took place." },
{ day: 17, month: 9, year: 1931, fact: "🔫 Al Capone was convicted of tax evasion." },
{ day: 18, month: 9, year: 1922, fact: "📻 The British Broadcasting Company (BBC) was founded." },
{ day: 19, month: 9, year: 1987, fact: "📉 Stock markets around the world crashed on “Black Monday.”" },
{ day: 20, month: 9, year: 1973, fact: "🎭 Sydney Opera House was officially opened." },
{ day: 21, month: 9, year: 1879, fact: "💡 Thomas Edison invented a workable electric light bulb." },
{ day: 22, month: 9, year: 1797, fact: "🪂 The first recorded parachute jump was made by André-Jacques Garnerin in Paris." },
{ day: 23, month: 9, year: 2001, fact: "🎧 Apple released the first iPod." },
{ day: 24, month: 9, year: 1945, fact: "🌍 The United Nations officially came into existence." },
{ day: 25, month: 9, year: 1881, fact: "🎨 Pablo Picasso, the Spanish painter, was born." },
{ day: 26, month: 9, year: 1955, fact: "⚽ The first European Cup (now UEFA Champions League) match was played." },
{ day: 27, month: 9, year: 1904, fact: "🚇 The first subway line opened in New York City." },
{ day: 28, month: 9, year: 1886, fact: "🗽 The Statue of Liberty was dedicated in New York Harbor." },
{ day: 29, month: 9, year: 1929, fact: "📉 The Wall Street Crash marked the beginning of the Great Depression." },
{ day: 30, month: 9, year: 1938, fact: "📻 Orson Welles’ radio broadcast of *War of the Worlds* caused panic in the US." },
{ day: 31, month: 9, fact: "🎃 Halloween is celebrated today!" },


  // === November ===
  { day: 1, month: 10, year: 1512, fact: "Michelangelo’s Sistine Chapel ceiling was unveiled in Vatican City." },
  { day: 2, month: 10, year: 1988, fact: "The world’s first computer virus (Morris Worm) began spreading online." },
  { day: 3, month: 10, year: 1957, fact: "The Soviet Union launched Laika, the first living creature (a dog) to orbit Earth." },
  { day: 4, month: 10, year: 2008, fact: "India launched its first lunar mission, Chandrayaan-1." },
  { day: 5, month: 10, year: 1605, fact: "The Gunpowder Plot to blow up the British Parliament was foiled (Guy Fawkes Day)." },
  { day: 6, month: 10, year: 1947, fact: "Edwin Land introduced the first instant camera: the Polaroid." },
  { day: 7, month: 10, year: 1867, fact: "Marie Curie was born in Poland; she later won two Nobel Prizes." },
  { day: 8, month: 10, year: 1895, fact: "Wilhelm Röntgen discovered X-rays in Germany." },
  { day: 9, month: 10, year: 1989, fact: "The Berlin Wall began to be demolished, reuniting East and West Germany." },
  { day: 10, month: 10, year: 1775, fact: "The United States Marine Corps was founded." },
  { day: 11, month: 10, year: 1918, fact: "World War I ended with the signing of the Armistice." },
  { day: 12, month: 10, year: 1969, fact: "NASA launched Apollo 12, the second manned mission to the Moon." },
  { day: 13, month: 10, year: 1940, fact: "Walt Disney’s animated film *Fantasia* premiered in New York." },
  { day: 14, month: 10, year: 1969, fact: "The first computer virus was created as a harmless experiment." },
  { day: 15, month: 10, year: 1889, fact: "Brazil became a republic, ending the monarchy." },
  { day: 16, month: 10, year: 1907, fact: "The first international rugby match was played between England and Australia." },
  { day: 17, month: 10, year: 1558, fact: "Elizabeth I became Queen of England, beginning the Elizabethan Era." },
  { day: 18, month: 10, year: 1978, fact: "The first successful test flight of the Concorde supersonic airliner took place." },
  { day: 19, month: 10, year: 1493, fact: "Christopher Columbus returned to Spain after his first voyage to the Americas." },
  { day: 20, month: 10, year: 1945, fact: "The Nuremberg Trials began in Germany, prosecuting Nazi war criminals." },
  { day: 21, month: 10, year: 1620, fact: "The Pilgrims aboard the Mayflower sighted land at Cape Cod." },
  { day: 22, month: 10, year: 1963, fact: "John F. Kennedy was assassinated in Dallas, Texas." },
  { day: 23, month: 10, year: 1966, fact: "Indira Gandhi became Prime Minister of India, the first woman to hold the position." },
  { day: 24, month: 10, year: 1859, fact: "Charles Darwin published *On the Origin of Species*." },
  { day: 25, month: 10, year: 1947, fact: "The first Tony Awards were presented in New York City." },
  { day: 26, month: 10, year: 1922, fact: "Tutankhamun’s tomb was discovered in Egypt by Howard Carter." },
  { day: 27, month: 10, year: 1978, fact: "The first Garfield comic strip was published." },
  { day: 28, month: 10, year: 1520, fact: "Ferdinand Magellan sailed through the Strait of Magellan." },
  { day: 29, month: 10, year: 1929, fact: "The first public demonstration of television took place in London." },
  { day: 30, month: 10, year: 1874, fact: "Josephine Cochrane invented the first practical dishwasher." },
  { day: 9, month: 10, year: 1989, fact: "The Berlin Wall fell, marking the end of the Cold War era." },
  { day: 24, month: 10, year: 1945, fact: "🌍 The United Nations officially came into existence." },


  // === December ===
 { day: 1, month: 11, year: 1955, fact: "🚍 Rosa Parks refused to give up her bus seat, sparking the Montgomery Bus Boycott." },

{ day: 2, month: 11, fact: "🇦🇪 UAE National Day celebrates the union of the Emirates in 1971." },

{ day: 3, month: 11, year: 1984, fact: "👨‍🔬 Bhopal gas tragedy occurred in India, one of the world's worst industrial disasters." },

{ day: 4, month: 11, year: 1991, fact: "🎶 Freddy Mercury's final public appearance took place at the Brit Awards." },

{ day: 5, month: 11, year: 1901, fact: "🎭 The first Nobel Prizes were awarded in Stockholm, Sweden." },

{ day: 6, month: 11, year: 1884, fact: "🗳️ The Washington Monument was completed in the United States." },

{ day: 7, month: 11, year: 1941, fact: "🏛️ Japan attacked Pearl Harbor, prompting the U.S. to enter World War II." },

{ day: 8, month: 11, year: 1980, fact: "🎮 John Lennon was killed in New York City." },

{ day: 9, month: 11, year: 1965, fact: "🔌 The Great Northeast Blackout affected over 30 million people in the U.S. & Canada." },

{ day: 10, month: 11, year: 1948, fact: "🌍 The Universal Declaration of Human Rights was adopted by the UN." },

{ day: 11, month: 11, year: 1972, fact: "🚗 Apollo 17 was launched — the last manned mission to the Moon." },

{ day: 12, month: 11, year: 1901, fact: "📡 Guglielmo Marconi received the first transatlantic radio signal." },

{ day: 13, month: 11, year: 2003, fact: "💻 The human genome project published its final results." },

{ day: 14, month: 11, year: 1911, fact: "🚢 Roald Amundsen became the first person to reach the South Pole." },

{ day: 15, month: 11, year: 2001, fact: "🌐 Wikipedia hit 20,000 articles as it rapidly expanded worldwide." },

{ day: 16, month: 11, year: 1773, fact: "🍵 The Boston Tea Party protest took place in Massachusetts." },

{ day: 17, month: 11, year: 1903, fact: "🔬 The Wright Brothers made their first powered flight test." },

{ day: 18, month: 11, year: 1892, fact: "🎼 Tchaikovsky's 'The Nutcracker' premiered in Saint Petersburg." },

{ day: 19, month: 11, year: 1998, fact: "🧪 The International Space Station received its first crew." },

{ day: 20, month: 11, year: 1994, fact: "🎤 The first-ever MTV Europe Music Awards were held." },

{ day: 21, month: 11, year: 1620, fact: "📜 The Mayflower Pilgrims anchored at Plymouth Rock." },

{ day: 22, month: 11, year: 1963, fact: "🇺🇸 John F. Kennedy was assassinated in Dallas, Texas." },

{ day: 23, month: 11, year: 1990, fact: "📺 The first episode of 'Mr. Bean' aired on British television." },

{ day: 24, month: 11, year: 1859, fact: "📖 Charles Darwin published 'On the Origin of Species'." },

{ day: 25, month: 11, fact: "🎄 Christmas is celebrated worldwide." },  // Christmas special

{ day: 26, month: 11, year: 1977, fact: "📡 The first solar-powered satellite was launched." },

{ day: 27, month: 11, year: 2005, fact: "🎬 The movie 'King Kong' premiered in New York City." },

{ day: 28, month: 11, year: 1520, fact: "🌊 Ferdinand Magellan crossed the Pacific Ocean." },

{ day: 29, month: 11, year: 1877, fact: "📞 Thomas Edison demonstrated the phonograph." },

{ day: 30, month: 11, year: 1995, fact: "🌐 The first full-scale public internet auction was launched by eBay." },

{ day: 31, month: 11, fact: "🎆 New Year's Eve celebrated worldwide with fireworks." } // NYE special

];
export function getTodayEvents(): OnThisDayEvent[] {
  const today = new Date();
  const day = today.getDate();
  const month = today.getMonth();
  return onThisDayEvents.filter(e => e.day === day && e.month === month);
}
/**
 * Mock Data — Topics & Articles
 *
 * This file provides sample data for the app during development.
 * In production, this will be replaced by Supabase queries.
 * Each topic and article has both English and Czech content.
 */

export interface Topic {
  id: string;
  slug: string;
  nameEn: string;
  nameCs: string;
  icon: string; // Ionicons icon name
  color: string; // Accent color for the topic
}

export interface Article {
  id: string;
  topicSlug: string;
  titleEn: string;
  titleCs: string;
  bodyEn: string;
  bodyCs: string;
  sourceUrl: string;
  sourceName: string;
  hashtags: string[];
  relatedTopicSlugs: string[];
  publishedAt: string;
}

/** All available topics for the onboarding picker and explore screen */
export const TOPICS: Topic[] = [
  { id: '1', slug: 'ai', nameEn: 'AI', nameCs: 'Umělá inteligence', icon: 'bulb-outline', color: '#8B5CF6' },
  { id: '2', slug: 'iot', nameEn: 'IoT', nameCs: 'Internet věcí', icon: 'wifi-outline', color: '#06B6D4' },
  { id: '3', slug: 'mobile-phones', nameEn: 'Mobile Phones', nameCs: 'Mobilní telefony', icon: 'phone-portrait-outline', color: '#10B981' },
  { id: '4', slug: 'coding', nameEn: 'Coding', nameCs: 'Programování', icon: 'code-slash-outline', color: '#F59E0B' },
  { id: '5', slug: 'pc-hw', nameEn: 'PC Hardware', nameCs: 'PC Hardware', icon: 'desktop-outline', color: '#EF4444' },
  { id: '6', slug: 'pc-sw', nameEn: 'PC Software', nameCs: 'PC Software', icon: 'apps-outline', color: '#3B82F6' },
  { id: '7', slug: 'telecom', nameEn: 'Telecommunication', nameCs: 'Telekomunikace', icon: 'cellular-outline', color: '#EC4899' },
  { id: '8', slug: 'audio', nameEn: 'Audio', nameCs: 'Audio', icon: 'headset-outline', color: '#F97316' },
  { id: '9', slug: 'video', nameEn: 'Video Production', nameCs: 'Video produkce', icon: 'videocam-outline', color: '#14B8A6' },
  { id: '10', slug: 'machine-learning', nameEn: 'Machine Learning', nameCs: 'Strojové učení', icon: 'analytics-outline', color: '#A855F7' },
  { id: '11', slug: 'social-networks', nameEn: 'Social Networks', nameCs: 'Sociální sítě', icon: 'people-outline', color: '#6366F1' },
  { id: '12', slug: 'app-dev', nameEn: 'App Development', nameCs: 'Vývoj aplikací', icon: 'rocket-outline', color: '#0EA5E9' },
  { id: '13', slug: 'home-devices', nameEn: 'Home Devices', nameCs: 'Domácí zařízení', icon: 'home-outline', color: '#84CC16' },
  { id: '14', slug: 'cars', nameEn: 'Cars & Transport', nameCs: 'Auta a doprava', icon: 'car-outline', color: '#D946EF' },
  { id: '15', slug: 'peripherals', nameEn: 'PC Peripherals', nameCs: 'PC Periferie', icon: 'print-outline', color: '#78716C' },
];

/** Sample articles for development — mix of English and Czech content */
export const ARTICLES: Article[] = [
  {
    id: 'art-1',
    topicSlug: 'iot',
    titleEn: 'What is the Internet of Things?',
    titleCs: 'Co je Internet věcí?',
    bodyEn: 'The Internet of Things (IoT) refers to a network of physical devices — from smart thermostats to industrial sensors — that are embedded with sensors, software, and connectivity, allowing them to collect and exchange data over the internet. The concept dates back to the early 1980s, but the term was coined by Kevin Ashton in 1999 while working at Procter & Gamble. Today, IoT connects an estimated 15 billion devices worldwide, with projections reaching 30 billion by 2030. Key protocols include MQTT, CoAP, and Zigbee. IoT spans consumer applications (smart homes, wearables), industrial uses (predictive maintenance, supply chain), and smart city infrastructure (traffic management, waste systems). Security remains the biggest challenge — many IoT devices have minimal protection, making them targets for botnets like Mirai.',
    bodyCs: 'Internet věcí (IoT) označuje síť fyzických zařízení — od chytrých termostatů po průmyslové senzory — které jsou vybaveny senzory, softwarem a konektivitou umožňující sběr a výměnu dat přes internet. Koncept sahá do počátku 80. let, ale termín vytvořil Kevin Ashton v roce 1999 při práci v Procter & Gamble. Dnes IoT propojuje odhadem 15 miliard zařízení po celém světě, s předpokladem 30 miliard do roku 2030. Mezi klíčové protokoly patří MQTT, CoAP a Zigbee. IoT pokrývá spotřebitelské aplikace (chytré domácnosti, wearables), průmyslové využití (prediktivní údržba, dodavatelský řetězec) a infrastrukturu chytrých měst (řízení dopravy, odpadové systémy). Bezpečnost zůstává největší výzvou.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Internet_of_things',
    sourceName: 'Wikipedia',
    hashtags: ['#IoT', '#SmartHome', '#Sensors', '#MQTT', '#ConnectedDevices'],
    relatedTopicSlugs: ['home-devices', 'telecom', 'ai'],
    publishedAt: '2026-03-20',
  },
  {
    id: 'art-2',
    topicSlug: 'telecom',
    titleEn: 'LTE — Long Term Evolution',
    titleCs: 'LTE — Long Term Evolution',
    bodyEn: 'LTE (Long Term Evolution) is a standard for high-speed wireless communication for mobile devices, based on the earlier GSM/EDGE (2G) and UMTS/HSPA (3G) technologies. Despite common perception, LTE is technically not the same as 4G — true 4G (LTE-Advanced) offers peak speeds up to 1 Gbps, while standard LTE reaches up to 100 Mbps downstream. In real-world conditions, users typically experience 5–12 Mbps for downloads and 2–5 Mbps for uploads. LTE uses OFDMA for the downlink and SC-FDMA for the uplink, operating across various frequency bands (700 MHz to 2.6 GHz). It was first deployed commercially in Stockholm and Oslo in 2009. LTE plays a crucial role in IoT connectivity, supporting technologies like Cat-M1 and NB-IoT for low-power, wide-area device communication.',
    bodyCs: 'LTE (Long Term Evolution) je standard pro vysokorychlostní bezdrátovou komunikaci mobilních zařízení, založený na předchozích standardech GSM/EDGE (2G) a UMTS/HSPA (3G). Navzdory běžnému vnímání se nejedná o stejný pojem jako 4G — skutečné 4G (LTE-Advanced) nabízí špičkové rychlosti až 1 Gbps, zatímco standardní LTE dosahuje až 100 Mbps. V reálných podmínkách uživatelé typicky dosahují 5–12 Mbit/s při stahování a 2–5 Mbit/s při nahrávání. LTE používá OFDMA pro downlink a SC-FDMA pro uplink, pracuje v různých frekvenčních pásmech (700 MHz až 2,6 GHz). Poprvé bylo komerčně nasazeno ve Stockholmu a Oslo v roce 2009.',
    sourceUrl: 'https://en.wikipedia.org/wiki/LTE_(telecommunication)',
    sourceName: 'Wikipedia',
    hashtags: ['#LTE', '#4G', '#Wireless', '#MobileNetwork', '#OFDMA'],
    relatedTopicSlugs: ['iot', 'mobile-phones'],
    publishedAt: '2026-03-19',
  },
  {
    id: 'art-3',
    topicSlug: 'ai',
    titleEn: 'How Neural Networks Think',
    titleCs: 'Jak přemýšlí neuronové sítě',
    bodyEn: 'Artificial neural networks are computing systems inspired by biological neural networks in the human brain. They consist of layers of interconnected nodes (neurons): an input layer receives data, hidden layers process it through weighted connections, and an output layer produces results. During training, the network adjusts its weights using backpropagation — an algorithm that calculates how much each weight contributed to the error and nudges it in the right direction. Deep learning uses networks with many hidden layers, enabling complex pattern recognition in images, language, and more. Key architectures include CNNs (for images), RNNs (for sequences), and Transformers (the backbone of modern AI like GPT and BERT). Training requires massive datasets and computational power, typically using GPUs.',
    bodyCs: 'Umělé neuronové sítě jsou výpočetní systémy inspirované biologickými neuronovými sítěmi v lidském mozku. Skládají se z vrstev propojených uzlů (neuronů): vstupní vrstva přijímá data, skryté vrstvy je zpracovávají pomocí vážených spojení a výstupní vrstva produkuje výsledky. Během trénování síť upravuje své váhy pomocí zpětné propagace — algoritmu, který vypočítá, jak moc každá váha přispěla k chybě. Hluboké učení využívá sítě s mnoha skrytými vrstvami, což umožňuje rozpoznávání složitých vzorů v obrazech, jazyce a dalších oblastech. Klíčové architektury zahrnují CNN (pro obrazy), RNN (pro sekvence) a Transformery (základ moderní AI jako GPT a BERT).',
    sourceUrl: 'https://en.wikipedia.org/wiki/Neural_network_(machine_learning)',
    sourceName: 'Wikipedia',
    hashtags: ['#NeuralNetworks', '#DeepLearning', '#AI', '#Backpropagation', '#GPU'],
    relatedTopicSlugs: ['machine-learning', 'coding'],
    publishedAt: '2026-03-18',
  },
  {
    id: 'art-4',
    topicSlug: 'mobile-phones',
    titleEn: 'How Does 5G Actually Work?',
    titleCs: 'Jak vlastně funguje 5G?',
    bodyEn: '5G is the fifth generation of cellular network technology, designed to deliver faster speeds (up to 20 Gbps theoretical), lower latency (1ms vs 30-50ms on 4G), and support for millions of connected devices per square kilometer. It operates across three spectrum bands: low-band (600-900 MHz, wide coverage, modest speed boost), mid-band (2.5-4.2 GHz, balance of speed and range), and mmWave (24-47 GHz, ultra-fast but very short range). 5G uses technologies like Massive MIMO (Multiple Input Multiple Output) with up to 128 antennas per tower, beamforming to direct signals precisely, and network slicing to create virtual dedicated networks for different use cases. Real-world speeds typically range from 50-300 Mbps on mid-band, making it 5-10x faster than LTE in practice.',
    bodyCs: '5G je pátá generace technologie mobilních sítí, navržená pro rychlejší přenosy (až 20 Gbps teoreticky), nižší latenci (1ms vs 30-50ms u 4G) a podporu milionů připojených zařízení na čtvereční kilometr. Pracuje ve třech spektrálních pásmech: nízkopásmové (600-900 MHz), středopásmové (2,5-4,2 GHz) a mmWave (24-47 GHz, ultrarychlé, ale s velmi krátkým dosahem). 5G využívá technologie jako Massive MIMO s až 128 anténami na věž, beamforming pro přesné směrování signálu a síťové slicování pro vytváření virtuálních dedikovaných sítí. Reálné rychlosti se typicky pohybují od 50-300 Mbps na středním pásmu.',
    sourceUrl: 'https://en.wikipedia.org/wiki/5G',
    sourceName: 'Wikipedia',
    hashtags: ['#5G', '#mmWave', '#MIMO', '#Beamforming', '#MobileNetwork'],
    relatedTopicSlugs: ['telecom', 'iot'],
    publishedAt: '2026-03-17',
  },
  {
    id: 'art-5',
    topicSlug: 'coding',
    titleEn: 'What is TypeScript and Why Use It?',
    titleCs: 'Co je TypeScript a proč ho používat?',
    bodyEn: 'TypeScript is a strongly-typed superset of JavaScript developed by Microsoft and first released in 2012. It adds optional static typing, interfaces, enums, and generics on top of standard JavaScript. The key benefit is catching bugs at compile time rather than runtime — if you pass a number where a string is expected, TypeScript flags it before your code ever runs. TypeScript compiles (transpiles) to plain JavaScript, so it works anywhere JS runs: browsers, Node.js, React Native, etc. Today, it is used by 78% of large-scale JavaScript projects (2025 State of JS survey). Major frameworks like Angular are built entirely in TypeScript, and React, Vue, and Next.js offer first-class TS support. The learning curve is gentle for JavaScript developers.',
    bodyCs: 'TypeScript je silně typovaná nadmnožina JavaScriptu vyvinutá Microsoftem, poprvé vydaná v roce 2012. Přidává volitelné statické typování, rozhraní, výčtové typy a generiky nad standardní JavaScript. Klíčovou výhodou je zachycení chyb při kompilaci místo za běhu — pokud předáte číslo tam, kde se očekává řetězec, TypeScript to označí ještě před spuštěním kódu. TypeScript se kompiluje do čistého JavaScriptu, takže funguje všude kde JS: prohlížeče, Node.js, React Native atd. Dnes ho používá 78 % velkých JavaScript projektů. Hlavní frameworky jako Angular jsou postaveny celé v TypeScriptu.',
    sourceUrl: 'https://en.wikipedia.org/wiki/TypeScript',
    sourceName: 'Wikipedia',
    hashtags: ['#TypeScript', '#JavaScript', '#Microsoft', '#StaticTyping', '#WebDev'],
    relatedTopicSlugs: ['app-dev', 'pc-sw'],
    publishedAt: '2026-03-16',
  },
  {
    id: 'art-6',
    topicSlug: 'home-devices',
    titleEn: 'Smart Home Protocols Explained',
    titleCs: 'Protokoly chytré domácnosti vysvětleny',
    bodyEn: 'Smart home devices communicate using various wireless protocols, each with trade-offs between range, speed, and power consumption. Wi-Fi (2.4/5 GHz) offers high bandwidth but drains batteries quickly — ideal for cameras and speakers. Zigbee (2.4 GHz) is low-power and creates mesh networks where devices relay signals to each other, supporting hundreds of devices. Z-Wave (908 MHz in US) is similar but operates on a less congested frequency. Bluetooth Low Energy (BLE) is excellent for short-range, battery-powered sensors. Thread, backed by Google and Apple, is the newest protocol — it creates IP-based mesh networks, making devices directly internet-addressable. Matter, built on Thread and Wi-Fi, is an industry standard aiming to unify all smart home ecosystems. Launched in 2022, it is now supported by Amazon, Apple, Google, and Samsung.',
    bodyCs: 'Zařízení chytré domácnosti komunikují pomocí různých bezdrátových protokolů, každý s kompromisy mezi dosahem, rychlostí a spotřebou energie. Wi-Fi nabízí vysokou šířku pásma, ale rychle vybíjí baterie. Zigbee je nízkoenergetický a vytváří mesh sítě, kde si zařízení navzájem předávají signály. Z-Wave je podobný, ale pracuje na méně zahlcené frekvenci. Bluetooth Low Energy je vynikající pro senzory s krátkým dosahem. Thread, podporovaný Googlem a Apple, je nejnovější protokol — vytváří IP mesh sítě. Matter, postavený na Thread a Wi-Fi, je průmyslový standard, který má sjednotit všechny ekosystémy chytré domácnosti.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Home_automation',
    sourceName: 'Wikipedia',
    hashtags: ['#SmartHome', '#Zigbee', '#Thread', '#Matter', '#WiFi'],
    relatedTopicSlugs: ['iot', 'telecom'],
    publishedAt: '2026-03-15',
  },
];

/**
 * Helper: Get articles for a set of topic slugs.
 * In production, this would be a Supabase query.
 */
export function getArticlesForTopics(topicSlugs: string[]): Article[] {
  return ARTICLES.filter((a) => topicSlugs.includes(a.topicSlug))
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
}

/**
 * Helper: Get a single random article.
 */
export function getRandomArticle(): Article {
  return ARTICLES[Math.floor(Math.random() * ARTICLES.length)];
}

/**
 * Helper: Find a topic by its slug.
 */
export function getTopicBySlug(slug: string): Topic | undefined {
  return TOPICS.find((t) => t.slug === slug);
}

// All the words and photo choices on the site. Edit this file to change text; the pages update themselves.

// Main photo on the home page: place, country, line, photo, journey id
export const HERO=[['Kyoto','Japan','Temples, technology and bonsai: a living classroom.','kiyomizu','japan'],['Alps','Switzerland','Engineering you can ride, and physics at CERN.','europe','europe'],['Paro','Bhutan','Traditional arts, forests and a different pace.','paro','bhutan']];

// Journeys
export const JOURNEYS=[
{id:'japan',n:'Japan',len:'5 nights, 6 days',img:'japan',tags:['Technology','Culture'],line:'Innovation, craft and school life.',learn:['Explore science and technology at Miraikan','Try the art of bonsai making','Visit a university or school']},
{id:'europe',n:'Germany, France and Switzerland',len:'8 nights, 9 days',img:'europe',tags:['Science','History'],line:'The land of towers, technology and thinkers.',learn:['Visit CERN and see how physics research works','Tour the FC Bayern museum and arena','Study European art and architecture']},
{id:'bhutan',n:'Bhutan',len:'5 nights, 6 days',img:'bhutan',tags:['Culture','Nature'],line:'The land of the thunder dragon.',learn:["See Bhutan's thirteen traditional arts at Zorig Chusum",'Visit Buddha Dordenma and the National Library','Learn about conservation at Chele La Pass']},
{id:'aus',n:'Australia',len:'9 or 10 nights',img:'australia',tags:['Nature','Culture'],line:'Melbourne, Sydney and Gold Coast.',learn:['Natural history, wildlife and conservation','Indigenous cultures and the arts','Teamwork and sport at the Melbourne Cricket Ground']},
{id:'indo',n:'Indonesia',len:'5 nights, 6 days',img:'indonesia',tags:['Nature','Culture'],line:'Temples, villages and living ecosystems.',learn:['Explore a mangrove ecosystem','Visit Green School and Penglipuram village','Discover temples and UNESCO heritage sites']},
{id:'usa',n:'USA Eastern Immersion',len:'9 nights, 10 days',img:'usa',tags:['History','Technology'],line:'A journey across the eastern United States.',learn:['Ask our team for the current itinerary']},
{id:'dubai',n:'Dubai',len:'4 nights, 5 days',img:'dubai',tags:['Technology'],line:'A city built on big engineering ideas.',learn:['Ask our team for the current itinerary']},
{id:'sing',n:'Singapore',len:'Ask us',img:'singapore',tags:['Science','Technology'],line:'A compact city full of science and design.',learn:['Ask our team for the current itinerary']},
{id:'space',n:'Euro Space Camp',len:'Ask us',img:'space',tags:['Science','Technology'],line:'Rocket physics, hands on.',learn:['Work through space science activities in teams']},
{id:'bali',n:'Bali',len:'Ask us',img:'bali',tags:['Nature','Culture'],line:'Rice terraces, temples and island life.',learn:['Ask our team for the current itinerary']},
{id:'london',n:'London and Scotland',len:'Ask us',img:'london',tags:['History','Culture'],line:'Great cities, castles and centuries of stories.',learn:['Ask our team for the current itinerary']},
{id:'srilanka',n:'Sri Lanka',len:'Ask us',img:'srilanka',tags:['History','Nature'],line:'Ancient rock fortresses and rich wildlife.',learn:['Ask our team for the current itinerary']},
{id:'hongkong',n:'Hong Kong',len:'Ask us',img:'hongkong',tags:['Technology','Culture'],line:'A harbour city built upwards.',learn:['Ask our team for the current itinerary']},
{id:'vietnam',n:'Vietnam',len:'Ask us',img:'vietnam',tags:['Nature','History'],line:'Limestone bays and a long history.',learn:['Ask our team for the current itinerary']},
{id:'southkorea',n:'South Korea',len:'Ask us',img:'southkorea',tags:['Technology','Culture'],line:'Royal palaces beside modern technology.',learn:['Ask our team for the current itinerary']},
{id:'italy',n:'Italy, Switzerland and France',len:'Ask us',img:'italy',tags:['History','Science'],line:'Ancient Rome, the Alps and great art.',learn:['Ask our team for the current itinerary']}];

// Workshops: name, length, description, points, card colour
export const WORKSHOPS=[
['Mission Curiosity','3 days, ages 12 and above','Scientific research activities with NASA astronauts, rocket scientists and NASA personnel, using a conceptual engineering design method.',['Critical thinking through hands-on challenges','Teamwork on complex problems','Space and STEM learning'],'b'],
['Design Thinking: Innovengers','3 days','Empathise, prototype and pitch your own solution to a real problem.',['Day 1: creativity and design thinking','Day 2: collaborate and prototype','Day 3: pitch and present'],'p'],
['Financial Literacy','Three sets','Money management and real-life financial choices.',['Money, savings and budgeting','Smart spending, banking and investing','Long-term planning with a budget game'],'s'],
['Nutriquest','Three sets','The science, culture and choices behind food.',['Nutrition and balanced diets','Farm to plate, safety and sustainability','Meal planning and label reading'],'b']];

// Guess the place: photo, question, options, correct option (from 0), explanation
export const QUIZ=[['bhutan','Where would you find a dzong like this beside a river?',['Bhutan','Australia','Dubai'],0,'Dzongs are fortress monasteries found across Bhutan.'],['europe','A red train crosses a high mountain pass. Which country is this journey in?',['Japan','Switzerland','Indonesia'],1,'Swiss mountain railways are a lesson in engineering.'],['japan','This tiered tower is called a pagoda. Which journey shows you one in Kyoto?',['Singapore','USA','Japan'],2,'Pagodas are a classic study in balance and timber design.'],['indonesia','A split gateway like this is a landmark of which island?',['Bali','Great Britain','Sicily'],0,'Split gates are a well-known part of Balinese architecture.']];

// Which journey fits you
export const MATCH=[['What makes you curious?',[['How things work','Technology'],['How people lived','History'],['Plants and animals','Nature'],['Food, art and festivals','Culture']]],['Pick a weekend project',[['Build a model rocket','Science'],['Code a robot','Technology'],['Photograph a forest','Nature'],['Interview a grandparent','History']]],['What would you bring home?',[['A working prototype','Technology'],['A science notebook','Science'],['A sketch of a building','History'],['A new craft','Culture']]]];

// Travel challenges
export const CHALLENGES=['Find one object at home made in another country. Trace its route on a map.','Sketch a building on your street and label what holds it up.','Ask an elder about a journey they remember. Write three lines.','Cook or name a dish from Japan, Bhutan or Indonesia.','Watch the sky for ten minutes and record what moves.','Learn to say hello in two new languages.'];

export const SAFETY=[['Experienced, trained staff','Tour managers, guides and coordinators who put student safety first.'],['Risk assessment','Before each trip we assess risks and plan how to manage them.'],['Health and travel insurance','Access to medical care and first aid, and all our trips carry travel insurance.'],['Updates to parents','Regular updates on progress and any itinerary change that affects safety.'],['Emergency protocols','Shared with participants and staff before the trip.'],['Stay and transport','Arranged to meet safety standards and regulations.']];

export const QUOTES=[['It is my dream to learn about rocket physics.','Student, Euro Space Camp'],['There was a perfect balance of cultural exposure and educational activities.','Student, Europe programme'],['Team YED has done a tremendous job in providing an on hand learning experience.','Teacher, Europe programme']];

export const PLACES=[['japan','Kyoto and beyond','Innovation','Japan'],['europe','Europe','Engineering','Switzerland'],['bhutan','Himalayas','Culture','Bhutan'],['space','Rocket physics','Research','Space & STEM']];
export const STAMPS=['Open a journey','Guess a place','Find your match','Spin a challenge','Enter contest'];
export const SUBJECTS=['All','Science','Technology','History','Culture','Nature'];
export const CONTACT={address:'GD ITL Tower, Netaji Subhash Place, Pitampura, New Delhi 110034',phone:'+91 95997 53688',email:'contact@youngedsplorer.com'};
// Map pins: journey id, then position across and down the map in percent. Bali shares the Indonesia pin.
export const PINS=[["usa", 27.6, 28.3], ["europe", 51.0, 20.3], ["space", 48.9, 20.8], ["dubai", 62.2, 37.6], ["bhutan", 71.3, 36.1], ["sing", 76.0, 53.8], ["indo", 79.1, 60.5], ["japan", 82.9, 30.9], ["aus", 87.1, 77.7], ["london", 46.7, 16.7], ["srilanka", 69.6, 49.4], ["hongkong", 78.3, 39.6], ["vietnam", 76.6, 43.9], ["southkorea", 80.3, 29.2], ["italy", 50.6, 26.3]];

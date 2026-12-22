// ANNIE IELTS · Speaking question bank
// Original practice prompts based on the general topics in the supplied study guide.
// Edit this file to add/remove questions. Use "1", "2" or "3" for the speaking part.
// Part 2 entries contain a cue-card question, three points and a followUp.
// Each entry needs a unique id inside its part.
const ANNIE_SPEAKING_QUESTIONS = {
  "1": [
    {
      "topic": "Accommodation",
      "question": "How would you describe the place you call home?",
      "id": "p1-001"
    },
    {
      "topic": "Accommodation",
      "question": "Which part of your home do you spend the most time in?",
      "id": "p1-002"
    },
    {
      "topic": "Accommodation",
      "question": "What would you change if you could redesign your home?",
      "id": "p1-003"
    },
    {
      "topic": "Advertisements",
      "question": "Where do you notice advertising most often?",
      "id": "p1-004"
    },
    {
      "topic": "Advertisements",
      "question": "Can you remember an advertisement that caught your attention?",
      "id": "p1-005"
    },
    {
      "topic": "Advertisements",
      "question": "Do advertisements influence what you choose to buy?",
      "id": "p1-006"
    },
    {
      "topic": "Art",
      "question": "What forms of art appeal to you?",
      "id": "p1-007"
    },
    {
      "topic": "Art",
      "question": "Did you have opportunities to draw or paint at school?",
      "id": "p1-008"
    },
    {
      "topic": "Art",
      "question": "Is there an art gallery you would like to explore?",
      "id": "p1-009"
    },
    {
      "topic": "Books",
      "question": "What usually makes you pick up a book?",
      "id": "p1-010"
    },
    {
      "topic": "Books",
      "question": "How has your reading routine changed over time?",
      "id": "p1-011"
    },
    {
      "topic": "Books",
      "question": "When do you find it easiest to concentrate on reading?",
      "id": "p1-012"
    },
    {
      "topic": "Busy places",
      "question": "Which places in your city are especially crowded?",
      "id": "p1-013"
    },
    {
      "topic": "Busy places",
      "question": "How do you feel in a lively public space?",
      "id": "p1-014"
    },
    {
      "topic": "Busy places",
      "question": "Do you avoid busy areas at certain times of day?",
      "id": "p1-015"
    },
    {
      "topic": "Cars and driving",
      "question": "How important are cars in your daily life?",
      "id": "p1-016"
    },
    {
      "topic": "Cars and driving",
      "question": "What do you enjoy about travelling by car?",
      "id": "p1-017"
    },
    {
      "topic": "Cars and driving",
      "question": "Would improving public transport change how often you travel by car?",
      "id": "p1-018"
    },
    {
      "topic": "City life",
      "question": "What is distinctive about the city you know best?",
      "id": "p1-019"
    },
    {
      "topic": "City life",
      "question": "Which neighbourhood would you show to a visitor?",
      "id": "p1-020"
    },
    {
      "topic": "City life",
      "question": "Do you imagine yourself living in a bigger city in the future?",
      "id": "p1-021"
    },
    {
      "topic": "Clothes",
      "question": "What influences your choice of clothes for an ordinary day?",
      "id": "p1-022"
    },
    {
      "topic": "Clothes",
      "question": "Do you dress differently for special occasions?",
      "id": "p1-023"
    },
    {
      "topic": "Clothes",
      "question": "Has your style of clothing changed in recent years?",
      "id": "p1-024"
    },
    {
      "topic": "Collecting things",
      "question": "Is there anything you enjoy keeping as a collection?",
      "id": "p1-025"
    },
    {
      "topic": "Collecting things",
      "question": "What makes an old object worth holding on to?",
      "id": "p1-026"
    },
    {
      "topic": "Collecting things",
      "question": "How do you decide whether to keep or give away your possessions?",
      "id": "p1-027"
    },
    {
      "topic": "Comedy",
      "question": "What kind of humour makes you laugh?",
      "id": "p1-028"
    },
    {
      "topic": "Comedy",
      "question": "Do you enjoy making other people laugh?",
      "id": "p1-029"
    },
    {
      "topic": "Comedy",
      "question": "Have your tastes in comedy changed since you were younger?",
      "id": "p1-030"
    },
    {
      "topic": "Computers and tablets",
      "question": "Which everyday tasks are easier on a computer than on a phone?",
      "id": "p1-031"
    },
    {
      "topic": "Computers and tablets",
      "question": "How did you become comfortable with using computers?",
      "id": "p1-032"
    },
    {
      "topic": "Computers and tablets",
      "question": "When do you prefer to work without a digital device?",
      "id": "p1-033"
    },
    {
      "topic": "Cooking",
      "question": "Which dish do you feel most confident preparing?",
      "id": "p1-034"
    },
    {
      "topic": "Cooking",
      "question": "Who usually cooks at home?",
      "id": "p1-035"
    },
    {
      "topic": "Cooking",
      "question": "Is there a new cooking technique you would like to try?",
      "id": "p1-036"
    },
    {
      "topic": "Daily rest",
      "question": "At what point in the day do you usually need a break?",
      "id": "p1-037"
    },
    {
      "topic": "Daily rest",
      "question": "What helps you feel rested after a busy day?",
      "id": "p1-038"
    },
    {
      "topic": "Daily rest",
      "question": "How have your rest habits changed?",
      "id": "p1-039"
    },
    {
      "topic": "Dreams",
      "question": "How often can you recall your dreams after waking up?",
      "id": "p1-040"
    },
    {
      "topic": "Dreams",
      "question": "Have you ever shared a memorable dream with someone?",
      "id": "p1-041"
    },
    {
      "topic": "Dreams",
      "question": "Do you find dreams interesting to think about?",
      "id": "p1-042"
    },
    {
      "topic": "Evenings",
      "question": "How do you normally spend the hours after dinner?",
      "id": "p1-043"
    },
    {
      "topic": "Evenings",
      "question": "What makes an evening enjoyable for you?",
      "id": "p1-044"
    },
    {
      "topic": "Evenings",
      "question": "Are your weekend evenings different from weekday evenings?",
      "id": "p1-045"
    },
    {
      "topic": "Films",
      "question": "What makes a film worth watching for you?",
      "id": "p1-046"
    },
    {
      "topic": "Films",
      "question": "Who do you usually watch films with?",
      "id": "p1-047"
    },
    {
      "topic": "Films",
      "question": "Do you tend to choose familiar genres or try something different?",
      "id": "p1-048"
    },
    {
      "topic": "Flowers",
      "question": "Are flowers commonly used to decorate homes where you live?",
      "id": "p1-049"
    },
    {
      "topic": "Flowers",
      "question": "Have you ever chosen flowers for someone?",
      "id": "p1-050"
    },
    {
      "topic": "Flowers",
      "question": "Which flowers remind you of a particular place or occasion?",
      "id": "p1-051"
    },
    {
      "topic": "Food",
      "question": "What local dish would you recommend to a visitor?",
      "id": "p1-052"
    },
    {
      "topic": "Food",
      "question": "How adventurous are you when trying unfamiliar food?",
      "id": "p1-053"
    },
    {
      "topic": "Food",
      "question": "What has changed about your food preferences over time?",
      "id": "p1-054"
    },
    {
      "topic": "Free time",
      "question": "What do you look forward to doing when you have no plans?",
      "id": "p1-055"
    },
    {
      "topic": "Free time",
      "question": "Which pastimes help you relax most effectively?",
      "id": "p1-056"
    },
    {
      "topic": "Free time",
      "question": "Would you rather have a free afternoon or several shorter breaks?",
      "id": "p1-057"
    },
    {
      "topic": "Fruit and vegetables",
      "question": "Which fruits or vegetables are commonly grown near where you live?",
      "id": "p1-058"
    },
    {
      "topic": "Fruit and vegetables",
      "question": "Is there a fruit you tried and really enjoyed?",
      "id": "p1-059"
    },
    {
      "topic": "Fruit and vegetables",
      "question": "Do you like experimenting with new ingredients when cooking?",
      "id": "p1-060"
    },
    {
      "topic": "Gifts",
      "question": "How do you decide what to give someone?",
      "id": "p1-061"
    },
    {
      "topic": "Gifts",
      "question": "What is a memorable present you have received?",
      "id": "p1-062"
    },
    {
      "topic": "Gifts",
      "question": "Do you enjoy wrapping or preparing gifts?",
      "id": "p1-063"
    },
    {
      "topic": "Glasses and sunglasses",
      "question": "On what occasions are sunglasses useful to you?",
      "id": "p1-064"
    },
    {
      "topic": "Glasses and sunglasses",
      "question": "What would matter to you when choosing a pair of glasses?",
      "id": "p1-065"
    },
    {
      "topic": "Glasses and sunglasses",
      "question": "Have you ever had to replace a pair of glasses?",
      "id": "p1-066"
    },
    {
      "topic": "Handmade objects",
      "question": "Is there something you have enjoyed creating yourself?",
      "id": "p1-067"
    },
    {
      "topic": "Handmade objects",
      "question": "Would you choose a handmade gift rather than a factory-made one?",
      "id": "p1-068"
    },
    {
      "topic": "Handmade objects",
      "question": "Which craft would you find rewarding to practise?",
      "id": "p1-069"
    },
    {
      "topic": "Headphones",
      "question": "In which situations do you prefer using headphones?",
      "id": "p1-070"
    },
    {
      "topic": "Headphones",
      "question": "What features matter when you choose headphones?",
      "id": "p1-071"
    },
    {
      "topic": "Headphones",
      "question": "Do you sometimes prefer listening without headphones?",
      "id": "p1-072"
    },
    {
      "topic": "History",
      "question": "What kind of historical stories interest you?",
      "id": "p1-073"
    },
    {
      "topic": "History",
      "question": "Have you visited a place because of its history?",
      "id": "p1-074"
    },
    {
      "topic": "History",
      "question": "How do you usually learn about the past?",
      "id": "p1-075"
    },
    {
      "topic": "Hometown",
      "question": "What is the best-known feature of your hometown?",
      "id": "p1-076"
    },
    {
      "topic": "Hometown",
      "question": "Has your hometown changed since your childhood?",
      "id": "p1-077"
    },
    {
      "topic": "Hometown",
      "question": "What would you tell a newcomer about growing up there?",
      "id": "p1-078"
    },
    {
      "topic": "Keeping things tidy",
      "question": "How do you organise your study or work space?",
      "id": "p1-079"
    },
    {
      "topic": "Keeping things tidy",
      "question": "Are there times when it is difficult to keep your surroundings neat?",
      "id": "p1-080"
    },
    {
      "topic": "Keeping things tidy",
      "question": "What do you do with objects you no longer need?",
      "id": "p1-081"
    },
    {
      "topic": "Late nights",
      "question": "What do people around you typically do late in the evening?",
      "id": "p1-082"
    },
    {
      "topic": "Late nights",
      "question": "Do your bedtimes differ between weekdays and weekends?",
      "id": "p1-083"
    },
    {
      "topic": "Late nights",
      "question": "What do you enjoy about having a quiet evening at home?",
      "id": "p1-084"
    },
    {
      "topic": "Local neighbourhood",
      "question": "What facilities are available within walking distance of your home?",
      "id": "p1-085"
    },
    {
      "topic": "Local neighbourhood",
      "question": "What opportunities are there to meet people locally?",
      "id": "p1-086"
    },
    {
      "topic": "Local neighbourhood",
      "question": "Which improvement would benefit your neighbourhood?",
      "id": "p1-087"
    },
    {
      "topic": "Losing things",
      "question": "How do you keep track of items you use every day?",
      "id": "p1-088"
    },
    {
      "topic": "Losing things",
      "question": "Can you recall a time when you misplaced something?",
      "id": "p1-089"
    },
    {
      "topic": "Losing things",
      "question": "What would you do if you found an item that belonged to a stranger?",
      "id": "p1-090"
    },
    {
      "topic": "Machines",
      "question": "Which household device saves you the most effort?",
      "id": "p1-091"
    },
    {
      "topic": "Machines",
      "question": "What was the last new device you learned to operate?",
      "id": "p1-092"
    },
    {
      "topic": "Machines",
      "question": "Is there a task you still prefer to do by hand?",
      "id": "p1-093"
    },
    {
      "topic": "Mirrors",
      "question": "Where are mirrors usually placed in your home?",
      "id": "p1-094"
    },
    {
      "topic": "Mirrors",
      "question": "Do you think mirrors are useful for decorating a room?",
      "id": "p1-095"
    },
    {
      "topic": "Mirrors",
      "question": "Have you ever noticed a particularly unusual mirror?",
      "id": "p1-096"
    },
    {
      "topic": "Morning routine",
      "question": "What is the first thing you usually do after waking up?",
      "id": "p1-097"
    },
    {
      "topic": "Morning routine",
      "question": "How would your ideal morning begin?",
      "id": "p1-098"
    },
    {
      "topic": "Morning routine",
      "question": "Which morning habits help you get ready for the day?",
      "id": "p1-099"
    },
    {
      "topic": "Music",
      "question": "What do you tend to listen to when you are travelling?",
      "id": "p1-100"
    },
    {
      "topic": "Music",
      "question": "How did you discover your favourite style of music?",
      "id": "p1-101"
    },
    {
      "topic": "Music",
      "question": "Would you enjoy learning to play a musical instrument?",
      "id": "p1-102"
    },
    {
      "topic": "Old buildings",
      "question": "What older buildings have you noticed in your area?",
      "id": "p1-103"
    },
    {
      "topic": "Old buildings",
      "question": "Do you enjoy visiting buildings with a long history?",
      "id": "p1-104"
    },
    {
      "topic": "Old buildings",
      "question": "Which features make a historical building interesting?",
      "id": "p1-105"
    },
    {
      "topic": "Outer space",
      "question": "Have you ever watched a programme about the universe?",
      "id": "p1-106"
    },
    {
      "topic": "Outer space",
      "question": "Which aspect of space exploration interests you?",
      "id": "p1-107"
    },
    {
      "topic": "Outer space",
      "question": "Would you like to visit a planetarium?",
      "id": "p1-108"
    },
    {
      "topic": "Paper and handwriting",
      "question": "When do you still find paper useful?",
      "id": "p1-109"
    },
    {
      "topic": "Paper and handwriting",
      "question": "What is your handwriting like these days?",
      "id": "p1-110"
    },
    {
      "topic": "Paper and handwriting",
      "question": "Do handwritten notes feel different from digital messages?",
      "id": "p1-111"
    },
    {
      "topic": "Parks",
      "question": "What activities do you enjoy in a green public space?",
      "id": "p1-112"
    },
    {
      "topic": "Parks",
      "question": "How accessible are parks from where you live?",
      "id": "p1-113"
    },
    {
      "topic": "Parks",
      "question": "What would encourage you to visit a park more often?",
      "id": "p1-114"
    },
    {
      "topic": "Phones",
      "question": "Which phone feature do you depend on most?",
      "id": "p1-115"
    },
    {
      "topic": "Phones",
      "question": "When do you deliberately put your phone away?",
      "id": "p1-116"
    },
    {
      "topic": "Phones",
      "question": "What do you consider when replacing a phone?",
      "id": "p1-117"
    },
    {
      "topic": "Politeness",
      "question": "What everyday behaviour shows good manners in your culture?",
      "id": "p1-118"
    },
    {
      "topic": "Politeness",
      "question": "Are there situations where formal language is important?",
      "id": "p1-119"
    },
    {
      "topic": "Politeness",
      "question": "How do you usually respond when someone shows you courtesy?",
      "id": "p1-120"
    },
    {
      "topic": "Recycling",
      "question": "Which materials are easiest to reuse or recycle in your area?",
      "id": "p1-121"
    },
    {
      "topic": "Recycling",
      "question": "What makes sorting household waste convenient or inconvenient?",
      "id": "p1-122"
    },
    {
      "topic": "Recycling",
      "question": "Have your attitudes towards waste changed?",
      "id": "p1-123"
    },
    {
      "topic": "Remembering names",
      "question": "What helps you remember someone after a first meeting?",
      "id": "p1-124"
    },
    {
      "topic": "Remembering names",
      "question": "How do you react if you forget a person's name?",
      "id": "p1-125"
    },
    {
      "topic": "Remembering names",
      "question": "Do you find it easier to remember faces or names?",
      "id": "p1-126"
    },
    {
      "topic": "Science",
      "question": "Which area of science do you find particularly fascinating?",
      "id": "p1-127"
    },
    {
      "topic": "Science",
      "question": "How useful was science in your school education?",
      "id": "p1-128"
    },
    {
      "topic": "Science",
      "question": "Do you ever read or watch science-related content outside class?",
      "id": "p1-129"
    },
    {
      "topic": "Secondary school",
      "question": "What is a positive memory from your secondary school years?",
      "id": "p1-130"
    },
    {
      "topic": "Secondary school",
      "question": "Which school facilities did you use most?",
      "id": "p1-131"
    },
    {
      "topic": "Secondary school",
      "question": "If you could improve one aspect of your school, what would it be?",
      "id": "p1-132"
    },
    {
      "topic": "Shoes",
      "question": "What makes a pair of shoes comfortable for you?",
      "id": "p1-133"
    },
    {
      "topic": "Shoes",
      "question": "Do you choose different footwear for different activities?",
      "id": "p1-134"
    },
    {
      "topic": "Shoes",
      "question": "Where do you usually look for shoes when you need a new pair?",
      "id": "p1-135"
    },
    {
      "topic": "Shopping",
      "question": "Do you tend to plan purchases in advance?",
      "id": "p1-136"
    },
    {
      "topic": "Shopping",
      "question": "What kind of shop do you enjoy browsing?",
      "id": "p1-137"
    },
    {
      "topic": "Shopping",
      "question": "Is there anything you prefer buying in person rather than online?",
      "id": "p1-138"
    },
    {
      "topic": "Singing",
      "question": "In what situations do you enjoy hearing people sing?",
      "id": "p1-139"
    },
    {
      "topic": "Singing",
      "question": "Have you ever taken part in a singing activity?",
      "id": "p1-140"
    },
    {
      "topic": "Singing",
      "question": "Would you rather sing alone or with a group?",
      "id": "p1-141"
    },
    {
      "topic": "Social media",
      "question": "Which uses of social media do you find most valuable?",
      "id": "p1-142"
    },
    {
      "topic": "Social media",
      "question": "What kind of content do you usually choose to follow?",
      "id": "p1-143"
    },
    {
      "topic": "Social media",
      "question": "How have your social media habits changed?",
      "id": "p1-144"
    },
    {
      "topic": "Sports",
      "question": "Which physical activities do people enjoy in your community?",
      "id": "p1-145"
    },
    {
      "topic": "Sports",
      "question": "What makes a sport enjoyable to watch?",
      "id": "p1-146"
    },
    {
      "topic": "Sports",
      "question": "Is there an activity you would like to learn for fun?",
      "id": "p1-147"
    },
    {
      "topic": "Street markets",
      "question": "What can you normally find at a street market near you?",
      "id": "p1-148"
    },
    {
      "topic": "Street markets",
      "question": "How does shopping at a market differ from visiting a supermarket?",
      "id": "p1-149"
    },
    {
      "topic": "Street markets",
      "question": "Is there a market you would recommend to tourists?",
      "id": "p1-150"
    },
    {
      "topic": "Study and subjects",
      "question": "Which topic are you especially curious about at the moment?",
      "id": "p1-151"
    },
    {
      "topic": "Study and subjects",
      "question": "How do you normally approach a challenging subject?",
      "id": "p1-152"
    },
    {
      "topic": "Study and subjects",
      "question": "What would make studying more enjoyable for you?",
      "id": "p1-153"
    },
    {
      "topic": "Teachers",
      "question": "What qualities help a teacher explain something clearly?",
      "id": "p1-154"
    },
    {
      "topic": "Teachers",
      "question": "Is there a lesson you still remember from school?",
      "id": "p1-155"
    },
    {
      "topic": "Teachers",
      "question": "How do you prefer a teacher to give you feedback?",
      "id": "p1-156"
    },
    {
      "topic": "Thanking people",
      "question": "What do people usually do to express appreciation where you live?",
      "id": "p1-157"
    },
    {
      "topic": "Thanking people",
      "question": "How do you show gratitude for a small favour?",
      "id": "p1-158"
    },
    {
      "topic": "Thanking people",
      "question": "When might a written thank-you note be appropriate?",
      "id": "p1-159"
    },
    {
      "topic": "Travel",
      "question": "What sort of trip gives you the most enjoyment?",
      "id": "p1-160"
    },
    {
      "topic": "Travel",
      "question": "Which place would you like to explore beyond your own city?",
      "id": "p1-161"
    },
    {
      "topic": "Travel",
      "question": "How do you prepare for a journey to somewhere unfamiliar?",
      "id": "p1-162"
    },
    {
      "topic": "Watches",
      "question": "In which situations is wearing a watch convenient?",
      "id": "p1-163"
    },
    {
      "topic": "Watches",
      "question": "Do you prefer a traditional watch or a digital one?",
      "id": "p1-164"
    },
    {
      "topic": "Watches",
      "question": "What makes a watch an attractive accessory?",
      "id": "p1-165"
    },
    {
      "topic": "Websites",
      "question": "What sorts of websites do you use regularly?",
      "id": "p1-166"
    },
    {
      "topic": "Websites",
      "question": "What features make a website pleasant to use?",
      "id": "p1-167"
    },
    {
      "topic": "Websites",
      "question": "Has a website ever helped you discover a new interest?",
      "id": "p1-168"
    },
    {
      "topic": "Where you live now",
      "question": "How would you introduce your current area to a visitor?",
      "id": "p1-169"
    },
    {
      "topic": "Where you live now",
      "question": "What do you find convenient about your present location?",
      "id": "p1-170"
    },
    {
      "topic": "Where you live now",
      "question": "What might persuade you to move elsewhere?",
      "id": "p1-171"
    },
    {
      "topic": "Work or study",
      "question": "What occupies most of your time on a typical weekday?",
      "id": "p1-172"
    },
    {
      "topic": "Work or study",
      "question": "Which aspect of your current work or studies is most rewarding?",
      "id": "p1-173"
    },
    {
      "topic": "Work or study",
      "question": "What would you like to learn or improve next?",
      "id": "p1-174"
    }
  ],
  "2": [
    {
      "topic": "A celebration after an occasion",
      "question": "Talk about a gathering that took place following an important milestone.",
      "points": [
        "The milestone being celebrated",
        "Who came together",
        "What made the gathering enjoyable"
      ],
      "followUp": "Why marking the occasion mattered",
      "id": "p2-001"
    },
    {
      "topic": "A celebrity advertisement",
      "question": "Talk about a commercial featuring a recognisable public personality.",
      "points": [
        "Where you encountered it",
        "What was being promoted",
        "How the celebrity was involved"
      ],
      "followUp": "Whether the advertisement was persuasive",
      "id": "p2-002"
    },
    {
      "topic": "A changed perspective",
      "question": "Talk about a belief or view that you reconsidered after learning something new.",
      "points": [
        "What your original view was",
        "What information or experience challenged it",
        "How your thinking developed"
      ],
      "followUp": "Why the change is important to you",
      "id": "p2-003"
    },
    {
      "topic": "A childhood companion",
      "question": "Talk about a friend who was important to you during your childhood.",
      "points": [
        "Where you got to know each other",
        "Activities you shared",
        "A memory that stands out"
      ],
      "followUp": "What the friendship meant to you",
      "id": "p2-004"
    },
    {
      "topic": "A childhood skill",
      "question": "Talk about an ability you developed during your early years.",
      "points": [
        "What you learned to do",
        "Who or what helped you learn it",
        "A challenge you faced while practising"
      ],
      "followUp": "How useful the ability has been since then",
      "id": "p2-005"
    },
    {
      "topic": "A community news story",
      "question": "Talk about a local news story that prompted discussion in your area.",
      "points": [
        "What happened in broad terms",
        "Where you first heard about it",
        "Who was interested in the story"
      ],
      "followUp": "Why it mattered locally",
      "id": "p2-006"
    },
    {
      "topic": "A crowded outing",
      "question": "Talk about an occasion when you found yourself in a place full of people.",
      "points": [
        "The reason for your visit",
        "The people or activities around you",
        "How you managed the situation"
      ],
      "followUp": "What you remember most about the outing",
      "id": "p2-007"
    },
    {
      "topic": "A digital obstacle",
      "question": "Talk about a time when a technical problem interrupted something you were doing.",
      "points": [
        "Which device or service was involved",
        "What stopped working",
        "How you tried to resolve the issue"
      ],
      "followUp": "What you learned from the experience",
      "id": "p2-008"
    },
    {
      "topic": "A disappointing film",
      "question": "Talk about a film that did not meet your expectations.",
      "points": [
        "Why you chose it",
        "What sort of story it presented",
        "Which aspect disappointed you"
      ],
      "followUp": "What would have made the film more enjoyable",
      "id": "p2-009"
    },
    {
      "topic": "A friend's distinctive home",
      "question": "Talk about a friend's living space that appeals to you for visits but differs from your ideal home.",
      "points": [
        "Who your friend is",
        "An interesting feature of the space",
        "What you like doing there"
      ],
      "followUp": "Why the home would not suit your needs long term",
      "id": "p2-010"
    },
    {
      "topic": "A future aspiration",
      "question": "Talk about a long-range personal goal that genuinely motivates you.",
      "points": [
        "What you hope to achieve",
        "Where the ambition came from",
        "What progress would involve"
      ],
      "followUp": "Why it matters to your future",
      "id": "p2-011"
    },
    {
      "topic": "A helpful invention",
      "question": "Talk about an invention that makes an aspect of your daily life easier.",
      "points": [
        "What the invention does",
        "When you began using it",
        "How it changed an everyday activity"
      ],
      "followUp": "Why you appreciate its impact",
      "id": "p2-012"
    },
    {
      "topic": "A home gardener",
      "question": "Talk about a person who gains enjoyment from looking after plants.",
      "points": [
        "The space where they garden",
        "The kinds of plants they look after",
        "Their approach to gardening"
      ],
      "followUp": "Why the pastime seems meaningful to them",
      "id": "p2-013"
    },
    {
      "topic": "A home you enjoy visiting",
      "question": "Talk about a home that is enjoyable to visit but would not fit your everyday life.",
      "points": [
        "Who lives there",
        "Its layout or notable features",
        "What you like when you visit"
      ],
      "followUp": "Why you would prefer a different home for yourself",
      "id": "p2-014"
    },
    {
      "topic": "A leisure destination",
      "question": "Talk about somewhere you would choose to go when you have a free day.",
      "points": [
        "Where the place is",
        "What you would do there",
        "Whether you would go alone or with company"
      ],
      "followUp": "Why it suits your interests",
      "id": "p2-015"
    },
    {
      "topic": "A live sporting occasion",
      "question": "Talk about a sports competition you enjoyed watching as it happened.",
      "points": [
        "What sport or competition it was",
        "Where or how you watched it",
        "A moment that stood out"
      ],
      "followUp": "What made the atmosphere enjoyable",
      "id": "p2-016"
    },
    {
      "topic": "A local entrepreneur",
      "question": "Talk about someone whose business has earned your admiration.",
      "points": [
        "What their business offers",
        "How you heard about it",
        "A difficulty or achievement you know of"
      ],
      "followUp": "What makes their approach impressive",
      "id": "p2-017"
    },
    {
      "topic": "A meaningful conversation",
      "question": "Talk about a discussion that you still think about.",
      "points": [
        "Who took part",
        "What you discussed",
        "Something that made you reflect"
      ],
      "followUp": "Why you remember the conversation",
      "id": "p2-018"
    },
    {
      "topic": "A memorable cake",
      "question": "Talk about a specially prepared cake that someone gave you.",
      "points": [
        "The reason for receiving it",
        "Its appearance and flavour",
        "Who arranged or made it"
      ],
      "followUp": "Why it felt particularly meaningful",
      "id": "p2-019"
    },
    {
      "topic": "A memorable learning programme",
      "question": "Talk about a course or class that made a strong impression on you.",
      "points": [
        "Its main subject",
        "Why you took part",
        "An aspect of its teaching method"
      ],
      "followUp": "What you gained from it",
      "id": "p2-020"
    },
    {
      "topic": "A multilingual person",
      "question": "Talk about someone you admire for their ability to communicate in different languages.",
      "points": [
        "Which languages they use",
        "Where they practise their skills",
        "An example of their ability"
      ],
      "followUp": "What inspires you about their approach",
      "id": "p2-021"
    },
    {
      "topic": "A nature trip on your wish list",
      "question": "Talk about a natural landscape you hope to explore in the future.",
      "points": [
        "What type of landscape it is",
        "How you learned about it",
        "Activities you would enjoy there"
      ],
      "followUp": "Why you want to visit it",
      "id": "p2-022"
    },
    {
      "topic": "A new acquaintance",
      "question": "Talk about a recent acquaintance you would be interested in getting to know better.",
      "points": [
        "Where your paths crossed",
        "What you noticed about the person",
        "What you would like to discuss with them"
      ],
      "followUp": "Why the initial meeting stayed in your memory",
      "id": "p2-023"
    },
    {
      "topic": "A peaceful destination",
      "question": "Talk about a calm location where you would enjoy spending some time.",
      "points": [
        "Its setting",
        "How you discovered it",
        "What you imagine doing there"
      ],
      "followUp": "Why it would be a welcome break from your usual routine",
      "id": "p2-024"
    },
    {
      "topic": "A personal achievement",
      "question": "Talk about an experience that gave you a strong sense of accomplishment.",
      "points": [
        "The challenge or goal",
        "How you prepared",
        "What happened when you achieved it"
      ],
      "followUp": "Why the experience was meaningful",
      "id": "p2-025"
    },
    {
      "topic": "A positive personality",
      "question": "Talk about someone whose cheerful attitude has influenced you.",
      "points": [
        "How you came to know them",
        "How they behave around others",
        "An example of their optimism"
      ],
      "followUp": "The effect they have on you",
      "id": "p2-026"
    },
    {
      "topic": "A proposed new rule",
      "question": "Talk about a new public rule you believe would address a problem in your country.",
      "points": [
        "The issue it would address",
        "How the rule might operate",
        "Who could benefit"
      ],
      "followUp": "Why it would be worthwhile",
      "id": "p2-027"
    },
    {
      "topic": "A recent positive change",
      "question": "Talk about a noticeable change you have introduced into your everyday life.",
      "points": [
        "What your previous routine or situation was",
        "Why you wanted a change",
        "How you introduced it"
      ],
      "followUp": "What difference you have noticed",
      "id": "p2-028"
    },
    {
      "topic": "A satisfying decision",
      "question": "Talk about a consequential decision that turned out well for you.",
      "points": [
        "The circumstances that required a choice",
        "The options you considered",
        "How matters developed afterwards"
      ],
      "followUp": "Why you are pleased with the result",
      "id": "p2-029"
    },
    {
      "topic": "A significant body of water",
      "question": "Talk about a river or lake that is important in your country.",
      "points": [
        "Where it is located",
        "How people use or experience it",
        "Its environmental or cultural significance"
      ],
      "followUp": "Why it deserves attention or protection",
      "id": "p2-030"
    },
    {
      "topic": "A striking high-rise",
      "question": "Talk about a tall building that has made a strong impression on you.",
      "points": [
        "Where it stands",
        "What it looks like from outside",
        "How people use it"
      ],
      "followUp": "What you appreciate or dislike about its design",
      "id": "p2-031"
    },
    {
      "topic": "A talented craftsperson",
      "question": "Talk about someone who has an impressive practical or creative craft skill.",
      "points": [
        "What they create",
        "How they developed the skill",
        "An example of their work"
      ],
      "followUp": "Why you admire their craftsmanship",
      "id": "p2-032"
    },
    {
      "topic": "A tiring familiar journey",
      "question": "Talk about a lengthy journey you make repeatedly but find inconvenient.",
      "points": [
        "Where the journey takes you",
        "How you usually travel",
        "What makes it difficult or dull"
      ],
      "followUp": "How the journey could be improved",
      "id": "p2-033"
    },
    {
      "topic": "A useful wellness article",
      "question": "Talk about a general health or wellbeing article that you found informative.",
      "points": [
        "Where you read it",
        "Its main topic",
        "What made the explanation memorable"
      ],
      "followUp": "Why you found the information useful",
      "id": "p2-034"
    },
    {
      "topic": "A well-known local figure",
      "question": "Talk about someone who is widely recognised in your community.",
      "points": [
        "What they are known for",
        "How you first learned about them",
        "What contribution they have made"
      ],
      "followUp": "Why they attract people's attention",
      "id": "p2-035"
    },
    {
      "topic": "A well-liked individual",
      "question": "Talk about someone who connects easily with a wide range of people.",
      "points": [
        "How you know of the person",
        "How they behave in social situations",
        "An example of their positive influence"
      ],
      "followUp": "Why others seem comfortable around them",
      "id": "p2-036"
    },
    {
      "topic": "A worthwhile destination",
      "question": "Talk about a place you have visited that you would encourage others to explore.",
      "points": [
        "Where the destination is",
        "What you experienced there",
        "Which features make it special"
      ],
      "followUp": "Who you think would enjoy visiting it",
      "id": "p2-037"
    },
    {
      "topic": "An admired company employee",
      "question": "Talk about someone whose experience working in a thriving organisation interests you.",
      "points": [
        "What sort of organisation it is",
        "The person's responsibilities",
        "What they find rewarding or challenging"
      ],
      "followUp": "Why their experience interests you",
      "id": "p2-038"
    },
    {
      "topic": "An admired musical performer",
      "question": "Talk about a performer whose voice or music brings you enjoyment.",
      "points": [
        "How you discovered the performer",
        "The type of music they create",
        "A performance or song you remember"
      ],
      "followUp": "Why their style appeals to you",
      "id": "p2-039"
    },
    {
      "topic": "An admired older person",
      "question": "Talk about an older individual who has earned your respect.",
      "points": [
        "How you know them",
        "An achievement or experience of theirs",
        "A quality you value"
      ],
      "followUp": "How they have shaped your thinking",
      "id": "p2-040"
    },
    {
      "topic": "An altered plan",
      "question": "Talk about a recent arrangement that did not go as you originally intended.",
      "points": [
        "What you had planned",
        "The event that interrupted the plan",
        "How you adapted"
      ],
      "followUp": "Whether the new arrangement worked well",
      "id": "p2-041"
    },
    {
      "topic": "An animal story",
      "question": "Talk about a memorable story in which an animal plays an important role.",
      "points": [
        "How you discovered the story",
        "Which animal appears in it",
        "What happens or what you learned"
      ],
      "followUp": "Why the story remained memorable",
      "id": "p2-042"
    },
    {
      "topic": "An early start",
      "question": "Talk about an occasion when you began your day considerably earlier than usual.",
      "points": [
        "Why you needed to get up",
        "How you prepared the night before",
        "What you did in the early hours"
      ],
      "followUp": "How you felt afterwards",
      "id": "p2-043"
    },
    {
      "topic": "An engaging video",
      "question": "Talk about a video that held your attention and made you think.",
      "points": [
        "Where you found it",
        "The main subject of the video",
        "What made its presentation effective"
      ],
      "followUp": "Why you remember or would recommend it",
      "id": "p2-044"
    },
    {
      "topic": "An enjoyable evening together",
      "question": "Talk about an evening spent with friends that you remember fondly.",
      "points": [
        "Where you gathered",
        "What activities you enjoyed",
        "A moment that made the evening special"
      ],
      "followUp": "Why it stands out in your memory",
      "id": "p2-045"
    },
    {
      "topic": "An enthusiastic photographer",
      "question": "Talk about someone who frequently takes photographs as a hobby.",
      "points": [
        "What subjects attract their attention",
        "When or where they take pictures",
        "A photo of theirs you remember"
      ],
      "followUp": "Why you think photography appeals to them",
      "id": "p2-046"
    },
    {
      "topic": "An environmental policy idea",
      "question": "Talk about a proposal you have for a stronger environmental policy.",
      "points": [
        "The environmental issue involved",
        "The measures you would suggest",
        "Possible benefits or difficulties"
      ],
      "followUp": "Why the proposal seems useful",
      "id": "p2-047"
    },
    {
      "topic": "An especially noisy environment",
      "question": "Talk about somewhere you visited where the amount of noise surprised you.",
      "points": [
        "Where you were",
        "The source of the sounds",
        "How you spent your time there"
      ],
      "followUp": "How the noise affected your visit",
      "id": "p2-048"
    },
    {
      "topic": "An inexpensive day out",
      "question": "Talk about a memorable outing that did not require much spending.",
      "points": [
        "Where you went",
        "How you planned the trip",
        "What activities you enjoyed"
      ],
      "followUp": "Why it was satisfying despite its modest cost",
      "id": "p2-049"
    },
    {
      "topic": "An interest in healthcare careers",
      "question": "Talk about someone interested in a profession that involves caring for patients.",
      "points": [
        "How you know about their interest",
        "The kind of work they hope to do",
        "What attracts them to the field"
      ],
      "followUp": "The qualities they could bring to the profession",
      "id": "p2-050"
    },
    {
      "topic": "An interview with a public figure",
      "question": "Talk about a memorable interview or conversation involving a well-known person, real or one you would like to conduct.",
      "points": [
        "Who the person is",
        "What subjects the interview covers or would cover",
        "An interesting question or answer"
      ],
      "followUp": "Why the conversation matters to you",
      "id": "p2-051"
    },
    {
      "topic": "An inventive thinker",
      "question": "Talk about someone whose way of solving problems impresses you.",
      "points": [
        "How you know this person",
        "A situation in which they showed ingenuity",
        "What makes their approach distinctive"
      ],
      "followUp": "How you have benefited from observing them",
      "id": "p2-052"
    },
    {
      "topic": "An orderly person",
      "question": "Talk about someone whose approach to organising daily tasks you admire.",
      "points": [
        "How you came to know the person",
        "A habit or system they use",
        "What makes the approach effective"
      ],
      "followUp": "What you might learn from it",
      "id": "p2-053"
    },
    {
      "topic": "An underwhelming visit",
      "question": "Talk about somewhere you expected to enjoy but found rather uninteresting.",
      "points": [
        "The type of place",
        "Your reason for going",
        "What you experienced there"
      ],
      "followUp": "How the visit differed from your expectations",
      "id": "p2-054"
    },
    {
      "topic": "An unexpected traffic delay",
      "question": "Talk about a journey that took much longer than anticipated because of congestion.",
      "points": [
        "Where you were travelling",
        "What caused or contributed to the delay",
        "How you spent the additional time"
      ],
      "followUp": "What you learned about preparing for journeys",
      "id": "p2-055"
    },
    {
      "topic": "An unproductive habit",
      "question": "Talk about a routine activity you would prefer to spend less time on.",
      "points": [
        "When you tend to do it",
        "Why it became part of your routine",
        "What you might do instead"
      ],
      "followUp": "Why changing the habit would be useful",
      "id": "p2-056"
    },
    {
      "topic": "An unwelcome regular destination",
      "question": "Talk about somewhere you often need to visit even though you do not particularly enjoy it.",
      "points": [
        "Where it is",
        "Why your visits are necessary",
        "What makes it less enjoyable"
      ],
      "followUp": "How you would improve the experience",
      "id": "p2-057"
    },
    {
      "topic": "Celebratory food",
      "question": "Talk about a dish associated with a meaningful celebration.",
      "points": [
        "The cultural or family occasion",
        "How the dish is served",
        "Who usually prepares or shares it"
      ],
      "followUp": "What it means to you",
      "id": "p2-058"
    },
    {
      "topic": "Choosing a friend's present",
      "question": "Talk about something you would enjoy giving to a friend.",
      "points": [
        "The friend you have in mind",
        "The item or experience you would choose",
        "How it relates to their interests"
      ],
      "followUp": "Why you think it would be appreciated",
      "id": "p2-059"
    },
    {
      "topic": "Environmental protection rules",
      "question": "Talk about an existing environmental rule that you consider noteworthy.",
      "points": [
        "What the rule aims to protect",
        "How you became aware of it",
        "Who is affected by it"
      ],
      "followUp": "Your assessment of its usefulness",
      "id": "p2-060"
    },
    {
      "topic": "Excellent customer service",
      "question": "Talk about a shopping experience in which a member of staff was especially helpful.",
      "points": [
        "What kind of shop it was",
        "What help you needed",
        "How the staff handled the situation"
      ],
      "followUp": "Why you appreciated their approach",
      "id": "p2-061"
    },
    {
      "topic": "Guidance on a decision",
      "question": "Talk about a time when another person's advice helped you reach a choice.",
      "points": [
        "The question you were trying to resolve",
        "Who offered guidance",
        "How their advice affected your reasoning"
      ],
      "followUp": "What happened after you decided",
      "id": "p2-062"
    },
    {
      "topic": "Interest in the past",
      "question": "Talk about someone with a strong curiosity about history.",
      "points": [
        "The period or subject that interests them",
        "How they explore it",
        "Something they told you"
      ],
      "followUp": "Why their interest is unusual or memorable",
      "id": "p2-063"
    },
    {
      "topic": "Learning a language",
      "question": "Talk about an experience that helped you make progress in a foreign language.",
      "points": [
        "Which language you were practising",
        "The activity or resource you used",
        "What improved through the experience"
      ],
      "followUp": "Why you would or would not repeat it",
      "id": "p2-064"
    },
    {
      "topic": "Making a major choice",
      "question": "Talk about a choice that had an important effect on your life.",
      "points": [
        "The situation you were in",
        "The alternatives available to you",
        "What you considered before choosing"
      ],
      "followUp": "What you gained from the experience",
      "id": "p2-065"
    },
    {
      "topic": "Nature close to home",
      "question": "Talk about an outdoor natural area in or near your city that you enjoy.",
      "points": [
        "Its location and surroundings",
        "When you usually visit",
        "What you can do there"
      ],
      "followUp": "How the place affects your mood",
      "id": "p2-066"
    },
    {
      "topic": "Overcoming a challenge",
      "question": "Talk about somebody who achieved a goal despite a serious obstacle.",
      "points": [
        "Your relationship with this person",
        "The difficulty they encountered",
        "The steps they took"
      ],
      "followUp": "What you learned from their achievement",
      "id": "p2-067"
    },
    {
      "topic": "Patient listening",
      "question": "Talk about a conversation you continued listening to even though the subject did not appeal to you.",
      "points": [
        "Who was speaking",
        "The subject they wanted to discuss",
        "How you responded politely"
      ],
      "followUp": "What the experience taught you about communication",
      "id": "p2-068"
    },
    {
      "topic": "Planning a celebration",
      "question": "Talk about an occasion when you helped arrange a successful celebration.",
      "points": [
        "The purpose of the gathering",
        "Your planning responsibilities",
        "How you dealt with challenges"
      ],
      "followUp": "What made the occasion successful",
      "id": "p2-069"
    },
    {
      "topic": "Reconsidering a choice",
      "question": "Talk about an important choice you revised after thinking it through again.",
      "points": [
        "What you originally intended to do",
        "What caused you to reconsider",
        "How you reached a new decision"
      ],
      "followUp": "How you view the outcome now",
      "id": "p2-070"
    },
    {
      "topic": "Returning to a city",
      "question": "Talk about a city you have already explored and would happily visit again.",
      "points": [
        "When you first went there",
        "Features of the city you enjoyed",
        "What you missed on the first visit"
      ],
      "followUp": "Why a return trip appeals to you",
      "id": "p2-071"
    },
    {
      "topic": "Saving for a purchase",
      "question": "Talk about a time when you put money aside to afford something meaningful to you.",
      "points": [
        "What you hoped to buy",
        "Why you wanted it",
        "How you kept track of your progress"
      ],
      "followUp": "How you felt when you reached your goal",
      "id": "p2-072"
    },
    {
      "topic": "Stories from an older generation",
      "question": "Talk about an older person whose experiences you found fascinating.",
      "points": [
        "How you know the person",
        "An event or period they told you about",
        "What their experiences reveal"
      ],
      "followUp": "What you learned from listening to them",
      "id": "p2-073"
    },
    {
      "topic": "Teamwork experience",
      "question": "Talk about a project where you contributed as a member of a team.",
      "points": [
        "The task the group faced",
        "Your own responsibility",
        "How members coordinated their efforts"
      ],
      "followUp": "What you learned about teamwork",
      "id": "p2-074"
    },
    {
      "topic": "Unpleasant background music",
      "question": "Talk about a place where the background music was not to your taste.",
      "points": [
        "What kind of place it was",
        "The music or atmosphere there",
        "How it affected your visit"
      ],
      "followUp": "What would have improved the setting",
      "id": "p2-075"
    },
    {
      "topic": "Waiting for a message",
      "question": "Talk about a time when a message you sent went unanswered for longer than expected.",
      "points": [
        "Who you contacted",
        "What the message concerned",
        "How you dealt with the wait"
      ],
      "followUp": "What happened afterwards or how you felt",
      "id": "p2-076"
    }
  ],
  "3": [
    {
      "topic": "A celebration after an occasion",
      "question": "Why do communities mark milestones with celebrations?",
      "id": "p3-001"
    },
    {
      "topic": "A celebration after an occasion",
      "question": "How have celebrations changed across generations?",
      "id": "p3-002"
    },
    {
      "topic": "A celebration after an occasion",
      "question": "What makes a gathering meaningful beyond its cost?",
      "id": "p3-003"
    },
    {
      "topic": "A celebrity advertisement",
      "question": "Why do companies work with recognisable personalities?",
      "id": "p3-004"
    },
    {
      "topic": "A celebrity advertisement",
      "question": "What makes advertising trustworthy?",
      "id": "p3-005"
    },
    {
      "topic": "A celebrity advertisement",
      "question": "How can audiences evaluate endorsements critically?",
      "id": "p3-006"
    },
    {
      "topic": "A changed perspective",
      "question": "Why can it be difficult to revise a long-held belief?",
      "id": "p3-007"
    },
    {
      "topic": "A changed perspective",
      "question": "How can people discuss differing viewpoints constructively?",
      "id": "p3-008"
    },
    {
      "topic": "A changed perspective",
      "question": "What role should evidence play in forming opinions?",
      "id": "p3-009"
    },
    {
      "topic": "A childhood companion",
      "question": "Why do childhood friendships sometimes last for life?",
      "id": "p3-010"
    },
    {
      "topic": "A childhood companion",
      "question": "How can school activities help children form friendships?",
      "id": "p3-011"
    },
    {
      "topic": "A childhood companion",
      "question": "How have digital tools affected the way young people maintain friendships?",
      "id": "p3-012"
    },
    {
      "topic": "A childhood skill",
      "question": "Which practical abilities are useful for children to learn?",
      "id": "p3-013"
    },
    {
      "topic": "A childhood skill",
      "question": "How can adults make practice enjoyable?",
      "id": "p3-014"
    },
    {
      "topic": "A childhood skill",
      "question": "Why do confidence and feedback matter during learning?",
      "id": "p3-015"
    },
    {
      "topic": "A community news story",
      "question": "Why is local journalism valuable to communities?",
      "id": "p3-016"
    },
    {
      "topic": "A community news story",
      "question": "How can readers judge whether information is reliable?",
      "id": "p3-017"
    },
    {
      "topic": "A community news story",
      "question": "Do local and national news outlets have different responsibilities?",
      "id": "p3-018"
    },
    {
      "topic": "A crowded outing",
      "question": "What attracts people to crowded events?",
      "id": "p3-019"
    },
    {
      "topic": "A crowded outing",
      "question": "How can organisers make busy venues more comfortable?",
      "id": "p3-020"
    },
    {
      "topic": "A crowded outing",
      "question": "How does crowding influence the design of public transport?",
      "id": "p3-021"
    },
    {
      "topic": "A digital obstacle",
      "question": "What digital skills should people learn for everyday tasks?",
      "id": "p3-022"
    },
    {
      "topic": "A digital obstacle",
      "question": "How can companies design more accessible technology?",
      "id": "p3-023"
    },
    {
      "topic": "A digital obstacle",
      "question": "Why is patient problem-solving useful when learning technology?",
      "id": "p3-024"
    },
    {
      "topic": "A disappointing film",
      "question": "What makes people's film preferences differ?",
      "id": "p3-025"
    },
    {
      "topic": "A disappointing film",
      "question": "How do reviews influence entertainment choices?",
      "id": "p3-026"
    },
    {
      "topic": "A disappointing film",
      "question": "Why do some films remain popular even when critics dislike them?",
      "id": "p3-027"
    },
    {
      "topic": "A friend's distinctive home",
      "question": "How does interior design express personality?",
      "id": "p3-028"
    },
    {
      "topic": "A friend's distinctive home",
      "question": "Why do people value comfort differently?",
      "id": "p3-029"
    },
    {
      "topic": "A friend's distinctive home",
      "question": "What should designers consider when planning shared living areas?",
      "id": "p3-030"
    },
    {
      "topic": "A future aspiration",
      "question": "Why do people find goals motivating?",
      "id": "p3-031"
    },
    {
      "topic": "A future aspiration",
      "question": "How can mentors encourage realistic ambitions?",
      "id": "p3-032"
    },
    {
      "topic": "A future aspiration",
      "question": "What might cause people to change their long-term priorities?",
      "id": "p3-033"
    },
    {
      "topic": "A helpful invention",
      "question": "Why do some inventions become widely used?",
      "id": "p3-034"
    },
    {
      "topic": "A helpful invention",
      "question": "How can thoughtful design improve accessibility?",
      "id": "p3-035"
    },
    {
      "topic": "A helpful invention",
      "question": "What responsibilities do inventors have towards society?",
      "id": "p3-036"
    },
    {
      "topic": "A home gardener",
      "question": "What do people gain from tending plants?",
      "id": "p3-037"
    },
    {
      "topic": "A home gardener",
      "question": "How can gardening be made accessible in apartment buildings?",
      "id": "p3-038"
    },
    {
      "topic": "A home gardener",
      "question": "Should community gardens be encouraged in towns?",
      "id": "p3-039"
    },
    {
      "topic": "A home you enjoy visiting",
      "question": "Why do people have different housing preferences?",
      "id": "p3-040"
    },
    {
      "topic": "A home you enjoy visiting",
      "question": "How does family size influence housing choices?",
      "id": "p3-041"
    },
    {
      "topic": "A home you enjoy visiting",
      "question": "What features make a home welcoming to visitors?",
      "id": "p3-042"
    },
    {
      "topic": "A leisure destination",
      "question": "What facilities encourage people to enjoy their leisure time?",
      "id": "p3-043"
    },
    {
      "topic": "A leisure destination",
      "question": "How might leisure preferences vary by age?",
      "id": "p3-044"
    },
    {
      "topic": "A leisure destination",
      "question": "Why are accessible public recreation spaces useful?",
      "id": "p3-045"
    },
    {
      "topic": "A live sporting occasion",
      "question": "What draws spectators to live sport?",
      "id": "p3-046"
    },
    {
      "topic": "A live sporting occasion",
      "question": "How can community sports facilities benefit residents?",
      "id": "p3-047"
    },
    {
      "topic": "A live sporting occasion",
      "question": "Why do sporting events bring people together?",
      "id": "p3-048"
    },
    {
      "topic": "A local entrepreneur",
      "question": "Which skills help someone run a small business?",
      "id": "p3-049"
    },
    {
      "topic": "A local entrepreneur",
      "question": "How can small businesses support a community?",
      "id": "p3-050"
    },
    {
      "topic": "A local entrepreneur",
      "question": "What should entrepreneurs consider before expanding?",
      "id": "p3-051"
    },
    {
      "topic": "A meaningful conversation",
      "question": "What makes face-to-face conversation valuable?",
      "id": "p3-052"
    },
    {
      "topic": "A meaningful conversation",
      "question": "How can people cultivate better listening skills?",
      "id": "p3-053"
    },
    {
      "topic": "A meaningful conversation",
      "question": "Why do some discussions change people's perspectives?",
      "id": "p3-054"
    },
    {
      "topic": "A memorable cake",
      "question": "Why do edible gifts often have sentimental value?",
      "id": "p3-055"
    },
    {
      "topic": "A memorable cake",
      "question": "How do local customs influence celebratory desserts?",
      "id": "p3-056"
    },
    {
      "topic": "A memorable cake",
      "question": "What makes a personalised gift memorable?",
      "id": "p3-057"
    },
    {
      "topic": "A memorable learning programme",
      "question": "Which teaching methods help students retain knowledge?",
      "id": "p3-058"
    },
    {
      "topic": "A memorable learning programme",
      "question": "How can courses respond to learners with different needs?",
      "id": "p3-059"
    },
    {
      "topic": "A memorable learning programme",
      "question": "Why do people continue learning outside formal education?",
      "id": "p3-060"
    },
    {
      "topic": "A multilingual person",
      "question": "Why are some people motivated to learn several languages?",
      "id": "p3-061"
    },
    {
      "topic": "A multilingual person",
      "question": "What opportunities does multilingualism offer communities?",
      "id": "p3-062"
    },
    {
      "topic": "A multilingual person",
      "question": "How can learners practise speaking beyond the classroom?",
      "id": "p3-063"
    },
    {
      "topic": "A nature trip on your wish list",
      "question": "Why should natural destinations be protected from overcrowding?",
      "id": "p3-064"
    },
    {
      "topic": "A nature trip on your wish list",
      "question": "How can tourism benefit conservation?",
      "id": "p3-065"
    },
    {
      "topic": "A nature trip on your wish list",
      "question": "What makes outdoor trips accessible to different visitors?",
      "id": "p3-066"
    },
    {
      "topic": "A new acquaintance",
      "question": "How important is listening during an introduction?",
      "id": "p3-067"
    },
    {
      "topic": "A new acquaintance",
      "question": "Has technology changed how friendships begin?",
      "id": "p3-068"
    },
    {
      "topic": "A new acquaintance",
      "question": "What makes a new acquaintance turn into a lasting friendship?",
      "id": "p3-069"
    },
    {
      "topic": "A peaceful destination",
      "question": "What makes a place feel peaceful?",
      "id": "p3-070"
    },
    {
      "topic": "A peaceful destination",
      "question": "How can densely populated cities provide quieter environments?",
      "id": "p3-071"
    },
    {
      "topic": "A peaceful destination",
      "question": "Why might people's preferences for quiet and lively places change?",
      "id": "p3-072"
    },
    {
      "topic": "A personal achievement",
      "question": "What makes an achievement personally significant?",
      "id": "p3-073"
    },
    {
      "topic": "A personal achievement",
      "question": "How can encouragement help people attempt new challenges?",
      "id": "p3-074"
    },
    {
      "topic": "A personal achievement",
      "question": "Why might competition motivate some people but discourage others?",
      "id": "p3-075"
    },
    {
      "topic": "A positive personality",
      "question": "What contributes to people's sense of fulfilment?",
      "id": "p3-076"
    },
    {
      "topic": "A positive personality",
      "question": "Can small acts of kindness improve a community?",
      "id": "p3-077"
    },
    {
      "topic": "A positive personality",
      "question": "How do people define a happy life at different ages?",
      "id": "p3-078"
    },
    {
      "topic": "A proposed new rule",
      "question": "How should the public contribute to creating rules?",
      "id": "p3-079"
    },
    {
      "topic": "A proposed new rule",
      "question": "Why do effective laws need clear communication?",
      "id": "p3-080"
    },
    {
      "topic": "A proposed new rule",
      "question": "How can policymakers review whether a rule is working?",
      "id": "p3-081"
    },
    {
      "topic": "A recent positive change",
      "question": "Why do people sometimes resist unfamiliar routines?",
      "id": "p3-082"
    },
    {
      "topic": "A recent positive change",
      "question": "How can gradual changes be easier to maintain?",
      "id": "p3-083"
    },
    {
      "topic": "A recent positive change",
      "question": "What makes some lifestyle changes last?",
      "id": "p3-084"
    },
    {
      "topic": "A satisfying decision",
      "question": "What makes it difficult to choose between good alternatives?",
      "id": "p3-085"
    },
    {
      "topic": "A satisfying decision",
      "question": "How can people assess a decision after it is made?",
      "id": "p3-086"
    },
    {
      "topic": "A satisfying decision",
      "question": "Are quick decisions sometimes better than carefully planned ones?",
      "id": "p3-087"
    },
    {
      "topic": "A significant body of water",
      "question": "Why are waterways important to local communities?",
      "id": "p3-088"
    },
    {
      "topic": "A significant body of water",
      "question": "How can governments protect water quality?",
      "id": "p3-089"
    },
    {
      "topic": "A significant body of water",
      "question": "What challenges do growing cities face in managing water resources?",
      "id": "p3-090"
    },
    {
      "topic": "A striking high-rise",
      "question": "What trade-offs can come with high-rise development?",
      "id": "p3-091"
    },
    {
      "topic": "A striking high-rise",
      "question": "How does architecture influence people's impression of a city?",
      "id": "p3-092"
    },
    {
      "topic": "A striking high-rise",
      "question": "What should planners consider when protecting a skyline?",
      "id": "p3-093"
    },
    {
      "topic": "A talented craftsperson",
      "question": "What can people gain from learning a craft?",
      "id": "p3-094"
    },
    {
      "topic": "A talented craftsperson",
      "question": "Why might handmade products have greater emotional value?",
      "id": "p3-095"
    },
    {
      "topic": "A talented craftsperson",
      "question": "How could traditional skills be passed on to younger generations?",
      "id": "p3-096"
    },
    {
      "topic": "A tiring familiar journey",
      "question": "How can transport providers make regular journeys more comfortable?",
      "id": "p3-097"
    },
    {
      "topic": "A tiring familiar journey",
      "question": "Why do commuting experiences differ between cities?",
      "id": "p3-098"
    },
    {
      "topic": "A tiring familiar journey",
      "question": "How has remote work or study affected travel patterns?",
      "id": "p3-099"
    },
    {
      "topic": "A useful wellness article",
      "question": "Why is reliable public health information important?",
      "id": "p3-100"
    },
    {
      "topic": "A useful wellness article",
      "question": "How can readers evaluate claims made in wellness articles?",
      "id": "p3-101"
    },
    {
      "topic": "A useful wellness article",
      "question": "What makes scientific information accessible to the public?",
      "id": "p3-102"
    },
    {
      "topic": "A well-known local figure",
      "question": "What kinds of achievement bring local recognition?",
      "id": "p3-103"
    },
    {
      "topic": "A well-known local figure",
      "question": "How does fame affect people's responsibilities?",
      "id": "p3-104"
    },
    {
      "topic": "A well-known local figure",
      "question": "Can quiet contributions be as valuable as public success?",
      "id": "p3-105"
    },
    {
      "topic": "A well-liked individual",
      "question": "What distinguishes genuine kindness from popularity?",
      "id": "p3-106"
    },
    {
      "topic": "A well-liked individual",
      "question": "How can people include quieter members of a group?",
      "id": "p3-107"
    },
    {
      "topic": "A well-liked individual",
      "question": "Why do communities value dependable individuals?",
      "id": "p3-108"
    },
    {
      "topic": "A worthwhile destination",
      "question": "What makes recommendations between travellers useful?",
      "id": "p3-109"
    },
    {
      "topic": "A worthwhile destination",
      "question": "How do travel reviews influence destination choices?",
      "id": "p3-110"
    },
    {
      "topic": "A worthwhile destination",
      "question": "How can visitors respect local residents and customs?",
      "id": "p3-111"
    },
    {
      "topic": "An admired company employee",
      "question": "What makes an organisation a good place to work?",
      "id": "p3-112"
    },
    {
      "topic": "An admired company employee",
      "question": "How can mentoring help people develop professionally?",
      "id": "p3-113"
    },
    {
      "topic": "An admired company employee",
      "question": "What role does collaboration play in organisational success?",
      "id": "p3-114"
    },
    {
      "topic": "An admired musical performer",
      "question": "How does music communicate across languages?",
      "id": "p3-115"
    },
    {
      "topic": "An admired musical performer",
      "question": "What helps artists develop an individual style?",
      "id": "p3-116"
    },
    {
      "topic": "An admired musical performer",
      "question": "Why are live performances meaningful to audiences?",
      "id": "p3-117"
    },
    {
      "topic": "An admired older person",
      "question": "What can younger and older generations teach each other?",
      "id": "p3-118"
    },
    {
      "topic": "An admired older person",
      "question": "Why do some role models have a lasting influence?",
      "id": "p3-119"
    },
    {
      "topic": "An admired older person",
      "question": "How can communities make intergenerational relationships easier?",
      "id": "p3-120"
    },
    {
      "topic": "An altered plan",
      "question": "What makes some people better at adapting to change?",
      "id": "p3-121"
    },
    {
      "topic": "An altered plan",
      "question": "How can organising a backup plan be helpful?",
      "id": "p3-122"
    },
    {
      "topic": "An altered plan",
      "question": "Why do unexpected events sometimes lead to good outcomes?",
      "id": "p3-123"
    },
    {
      "topic": "An animal story",
      "question": "Why are animals common characters in children's stories?",
      "id": "p3-124"
    },
    {
      "topic": "An animal story",
      "question": "How can storytelling build respect for wildlife?",
      "id": "p3-125"
    },
    {
      "topic": "An animal story",
      "question": "What makes an educational story enjoyable?",
      "id": "p3-126"
    },
    {
      "topic": "An early start",
      "question": "Why do daily schedules differ between individuals?",
      "id": "p3-127"
    },
    {
      "topic": "An early start",
      "question": "How can flexible starting times benefit schools or workplaces?",
      "id": "p3-128"
    },
    {
      "topic": "An early start",
      "question": "What helps people maintain a sustainable routine?",
      "id": "p3-129"
    },
    {
      "topic": "An engaging video",
      "question": "What makes an educational video engaging?",
      "id": "p3-130"
    },
    {
      "topic": "An engaging video",
      "question": "How does short-form media influence attention?",
      "id": "p3-131"
    },
    {
      "topic": "An engaging video",
      "question": "Why is it important to check the information in online videos?",
      "id": "p3-132"
    },
    {
      "topic": "An enjoyable evening together",
      "question": "What makes informal gatherings enjoyable?",
      "id": "p3-133"
    },
    {
      "topic": "An enjoyable evening together",
      "question": "How have entertainment options for groups changed?",
      "id": "p3-134"
    },
    {
      "topic": "An enjoyable evening together",
      "question": "Why is spending time together important for friendships?",
      "id": "p3-135"
    },
    {
      "topic": "An enthusiastic photographer",
      "question": "How do photographs shape our memories?",
      "id": "p3-136"
    },
    {
      "topic": "An enthusiastic photographer",
      "question": "Why do some people document ordinary experiences?",
      "id": "p3-137"
    },
    {
      "topic": "An enthusiastic photographer",
      "question": "How has the popularity of phone cameras changed visual communication?",
      "id": "p3-138"
    },
    {
      "topic": "An environmental policy idea",
      "question": "What encourages businesses to adopt more sustainable practices?",
      "id": "p3-139"
    },
    {
      "topic": "An environmental policy idea",
      "question": "Should communities participate in environmental policy design?",
      "id": "p3-140"
    },
    {
      "topic": "An environmental policy idea",
      "question": "How can governments balance environmental and economic concerns?",
      "id": "p3-141"
    },
    {
      "topic": "An especially noisy environment",
      "question": "How can towns manage noise in public areas?",
      "id": "p3-142"
    },
    {
      "topic": "An especially noisy environment",
      "question": "Why do people respond differently to loud environments?",
      "id": "p3-143"
    },
    {
      "topic": "An especially noisy environment",
      "question": "Should quiet spaces be included in city planning?",
      "id": "p3-144"
    },
    {
      "topic": "An inexpensive day out",
      "question": "What makes a leisure activity enjoyable without a large budget?",
      "id": "p3-145"
    },
    {
      "topic": "An inexpensive day out",
      "question": "How can cities provide free recreation opportunities?",
      "id": "p3-146"
    },
    {
      "topic": "An inexpensive day out",
      "question": "Why do people value memorable experiences over expensive attractions?",
      "id": "p3-147"
    },
    {
      "topic": "An interest in healthcare careers",
      "question": "What motivates people to choose caring professions?",
      "id": "p3-148"
    },
    {
      "topic": "An interest in healthcare careers",
      "question": "Which interpersonal abilities matter in healthcare?",
      "id": "p3-149"
    },
    {
      "topic": "An interest in healthcare careers",
      "question": "How can schools introduce students to different career possibilities?",
      "id": "p3-150"
    },
    {
      "topic": "An interview with a public figure",
      "question": "What distinguishes a thoughtful interview from an ordinary conversation?",
      "id": "p3-151"
    },
    {
      "topic": "An interview with a public figure",
      "question": "Why are communication skills valuable in journalism?",
      "id": "p3-152"
    },
    {
      "topic": "An interview with a public figure",
      "question": "How can interviewers make people comfortable enough to speak honestly?",
      "id": "p3-153"
    },
    {
      "topic": "An inventive thinker",
      "question": "How can education encourage different kinds of intelligence?",
      "id": "p3-154"
    },
    {
      "topic": "An inventive thinker",
      "question": "Why is creativity useful alongside academic knowledge?",
      "id": "p3-155"
    },
    {
      "topic": "An inventive thinker",
      "question": "What environments help people develop problem-solving skills?",
      "id": "p3-156"
    },
    {
      "topic": "An orderly person",
      "question": "How can organisation reduce unnecessary stress?",
      "id": "p3-157"
    },
    {
      "topic": "An orderly person",
      "question": "Why do individuals prefer different planning methods?",
      "id": "p3-158"
    },
    {
      "topic": "An orderly person",
      "question": "Can schedules leave enough room for spontaneity?",
      "id": "p3-159"
    },
    {
      "topic": "An underwhelming visit",
      "question": "Why do people find different places interesting?",
      "id": "p3-160"
    },
    {
      "topic": "An underwhelming visit",
      "question": "How can museums or attractions appeal to varied audiences?",
      "id": "p3-161"
    },
    {
      "topic": "An underwhelming visit",
      "question": "When might doing something unfamiliar become enjoyable?",
      "id": "p3-162"
    },
    {
      "topic": "An unexpected traffic delay",
      "question": "What makes traffic congestion difficult to reduce?",
      "id": "p3-163"
    },
    {
      "topic": "An unexpected traffic delay",
      "question": "How can public transport encourage alternatives to private cars?",
      "id": "p3-164"
    },
    {
      "topic": "An unexpected traffic delay",
      "question": "Why do commuting patterns change over time?",
      "id": "p3-165"
    },
    {
      "topic": "An unproductive habit",
      "question": "Why do people repeat habits that they do not enjoy?",
      "id": "p3-166"
    },
    {
      "topic": "An unproductive habit",
      "question": "How can people make better use of spare time?",
      "id": "p3-167"
    },
    {
      "topic": "An unproductive habit",
      "question": "Should time management be taught at school?",
      "id": "p3-168"
    },
    {
      "topic": "An unwelcome regular destination",
      "question": "Why do some essential public facilities feel uninviting?",
      "id": "p3-169"
    },
    {
      "topic": "An unwelcome regular destination",
      "question": "How can design improve people's everyday experiences?",
      "id": "p3-170"
    },
    {
      "topic": "An unwelcome regular destination",
      "question": "What changes make a public space more pleasant?",
      "id": "p3-171"
    },
    {
      "topic": "Celebratory food",
      "question": "Why are shared meals central to many celebrations?",
      "id": "p3-172"
    },
    {
      "topic": "Celebratory food",
      "question": "How do food traditions change when people move abroad?",
      "id": "p3-173"
    },
    {
      "topic": "Celebratory food",
      "question": "What can children learn from family recipes?",
      "id": "p3-174"
    },
    {
      "topic": "Choosing a friend's present",
      "question": "What makes a gift thoughtful?",
      "id": "p3-175"
    },
    {
      "topic": "Choosing a friend's present",
      "question": "Why do traditions around giving vary across cultures?",
      "id": "p3-176"
    },
    {
      "topic": "Choosing a friend's present",
      "question": "Can shared experiences be more meaningful than possessions?",
      "id": "p3-177"
    },
    {
      "topic": "Environmental protection rules",
      "question": "How can governments encourage compliance with environmental rules?",
      "id": "p3-178"
    },
    {
      "topic": "Environmental protection rules",
      "question": "Are public education campaigns useful alongside regulations?",
      "id": "p3-179"
    },
    {
      "topic": "Environmental protection rules",
      "question": "What challenges arise when protecting the environment across regions?",
      "id": "p3-180"
    },
    {
      "topic": "Excellent customer service",
      "question": "Which aspects of service matter most to customers?",
      "id": "p3-181"
    },
    {
      "topic": "Excellent customer service",
      "question": "Can automated service be as helpful as personal assistance?",
      "id": "p3-182"
    },
    {
      "topic": "Excellent customer service",
      "question": "How should businesses respond to customer complaints?",
      "id": "p3-183"
    },
    {
      "topic": "Guidance on a decision",
      "question": "Why might people seek another opinion before deciding?",
      "id": "p3-184"
    },
    {
      "topic": "Guidance on a decision",
      "question": "How can advice be offered without putting pressure on someone?",
      "id": "p3-185"
    },
    {
      "topic": "Guidance on a decision",
      "question": "When is it useful to make choices independently?",
      "id": "p3-186"
    },
    {
      "topic": "Interest in the past",
      "question": "What makes history engaging for young learners?",
      "id": "p3-187"
    },
    {
      "topic": "Interest in the past",
      "question": "How can communities preserve historical knowledge?",
      "id": "p3-188"
    },
    {
      "topic": "Interest in the past",
      "question": "Why might accounts of the same event differ?",
      "id": "p3-189"
    },
    {
      "topic": "Learning a language",
      "question": "Which opportunities to use a language are most valuable?",
      "id": "p3-190"
    },
    {
      "topic": "Learning a language",
      "question": "How has digital technology influenced language education?",
      "id": "p3-191"
    },
    {
      "topic": "Learning a language",
      "question": "Why do learners sometimes understand more than they can say?",
      "id": "p3-192"
    },
    {
      "topic": "Making a major choice",
      "question": "What influences people's decisions at turning points in life?",
      "id": "p3-193"
    },
    {
      "topic": "Making a major choice",
      "question": "How can families support independent decision-making?",
      "id": "p3-194"
    },
    {
      "topic": "Making a major choice",
      "question": "Do people become better decision-makers with experience?",
      "id": "p3-195"
    },
    {
      "topic": "Nature close to home",
      "question": "Why should urban areas include accessible green spaces?",
      "id": "p3-196"
    },
    {
      "topic": "Nature close to home",
      "question": "How can cities protect nature while developing housing?",
      "id": "p3-197"
    },
    {
      "topic": "Nature close to home",
      "question": "What encourages people of different ages to spend time outdoors?",
      "id": "p3-198"
    },
    {
      "topic": "Overcoming a challenge",
      "question": "Should people be praised for effort even when they fail?",
      "id": "p3-199"
    },
    {
      "topic": "Overcoming a challenge",
      "question": "What helps a person recover from setbacks?",
      "id": "p3-200"
    },
    {
      "topic": "Overcoming a challenge",
      "question": "How can schools encourage perseverance?",
      "id": "p3-201"
    },
    {
      "topic": "Patient listening",
      "question": "How can people show respect when they disagree?",
      "id": "p3-202"
    },
    {
      "topic": "Patient listening",
      "question": "Why is active listening important in everyday life?",
      "id": "p3-203"
    },
    {
      "topic": "Patient listening",
      "question": "What makes a conversation enjoyable for both participants?",
      "id": "p3-204"
    },
    {
      "topic": "Planning a celebration",
      "question": "Why is planning important when bringing people together?",
      "id": "p3-205"
    },
    {
      "topic": "Planning a celebration",
      "question": "How can hosts include guests with different needs?",
      "id": "p3-206"
    },
    {
      "topic": "Planning a celebration",
      "question": "What roles can teamwork and communication play in event planning?",
      "id": "p3-207"
    },
    {
      "topic": "Reconsidering a choice",
      "question": "Why might people struggle to revise a decision?",
      "id": "p3-208"
    },
    {
      "topic": "Reconsidering a choice",
      "question": "What role should advice play in major choices?",
      "id": "p3-209"
    },
    {
      "topic": "Reconsidering a choice",
      "question": "When is flexibility more valuable than consistency?",
      "id": "p3-210"
    },
    {
      "topic": "Returning to a city",
      "question": "What can cities do to welcome visitors responsibly?",
      "id": "p3-211"
    },
    {
      "topic": "Returning to a city",
      "question": "How do tourists and residents view popular attractions differently?",
      "id": "p3-212"
    },
    {
      "topic": "Returning to a city",
      "question": "Why do travellers return to familiar destinations?",
      "id": "p3-213"
    },
    {
      "topic": "Saving for a purchase",
      "question": "Why is financial literacy useful for young people?",
      "id": "p3-214"
    },
    {
      "topic": "Saving for a purchase",
      "question": "How can people distinguish needs from wants?",
      "id": "p3-215"
    },
    {
      "topic": "Saving for a purchase",
      "question": "What role does patience play in reaching personal goals?",
      "id": "p3-216"
    },
    {
      "topic": "Stories from an older generation",
      "question": "Why is recording older people's memories valuable?",
      "id": "p3-217"
    },
    {
      "topic": "Stories from an older generation",
      "question": "How can oral history complement written records?",
      "id": "p3-218"
    },
    {
      "topic": "Stories from an older generation",
      "question": "What changes in everyday life can generations help each other understand?",
      "id": "p3-219"
    },
    {
      "topic": "Teamwork experience",
      "question": "What makes collaboration effective?",
      "id": "p3-220"
    },
    {
      "topic": "Teamwork experience",
      "question": "How should a group handle differences of opinion?",
      "id": "p3-221"
    },
    {
      "topic": "Teamwork experience",
      "question": "When is individual work more suitable than teamwork?",
      "id": "p3-222"
    },
    {
      "topic": "Unpleasant background music",
      "question": "Why do businesses use music in public spaces?",
      "id": "p3-223"
    },
    {
      "topic": "Unpleasant background music",
      "question": "How can background sound influence customers' comfort?",
      "id": "p3-224"
    },
    {
      "topic": "Unpleasant background music",
      "question": "Should shared spaces consider people's different music preferences?",
      "id": "p3-225"
    },
    {
      "topic": "Waiting for a message",
      "question": "How have messaging apps changed expectations about replies?",
      "id": "p3-226"
    },
    {
      "topic": "Waiting for a message",
      "question": "Why might people prefer different communication methods?",
      "id": "p3-227"
    },
    {
      "topic": "Waiting for a message",
      "question": "What makes digital communication considerate?",
      "id": "p3-228"
    }
  ]
};

const allQuestions = [
  {
    "id": "P1_1",
    "img": "resources/images/photo001.png",
    "audio": "resources/audio/track001.mp3",
    "diff": 1,
    "q": "What are they doing?",
    "options": [
      "Playing VR games",
      "Cooking",
      "Gardening",
      "Sleeping"
    ],
    "ans": "A",
    "hint": "Nhìn cái kính VR to đùng kìa!"
  },
  {
    "id": "P2_1",
    "img": "None",
    "audio": "resources/audio/track002.mp3",
    "diff": 2,
    "q": "Listen and choose the best response",
    "options": [
      "It's at 7PM",
      "Yes, I fancy it",
      "By bus",
      "In the park"
    ],
    "ans": "B",
    "hint": "Nghe từ 'fancy' là biết hỏi sở thích rồi."
  },
  {
    "id": "P5_1",
    "img": "None",
    "audio": "None",
    "diff": 1,
    "q": "Teenagers enjoy _______ social media.",
    "options": [
      "surf",
      "surfing",
      "to surf",
      "surfed"
    ],
    "ans": "B",
    "hint": "Enjoy + V-ing nhé, kiến thức cơ bản Unit 1."
  },
  {
    "id": "P5_2",
    "img": "None",
    "audio": "None",
    "diff": 1,
    "q": "I don't mind _______ the housework with my mom.",
    "options": [
      "do",
      "doing",
      "to do",
      "done"
    ],
    "ans": "B",
    "hint": "Mind + V-ing (không ngại làm gì đó)."
  },
  {
    "id": "P5_3",
    "img": "None",
    "audio": "None",
    "diff": 3,
    "q": "Many boys are _______ on playing football after school.",
    "options": [
      "fond",
      "interested",
      "keen",
      "crazy"
    ],
    "ans": "C",
    "hint": "Keen + ON (Fond + OF, Interested + IN)."
  },
  {
    "id": "P5_4",
    "img": "None",
    "audio": "None",
    "diff": 2,
    "q": "Which word has a different underlined part?",
    "options": [
      "leisure",
      "pressure",
      "treasure",
      "pleasure"
    ],
    "ans": "B",
    "hint": "Chữ 'ss' trong pressure phát âm là /ʃ/, còn lại là /ʒ/."
  },
  {
    "id": "P5_5",
    "img": "None",
    "audio": "None",
    "diff": 1,
    "q": "Spending too much time in front of a screen can _______ your eyes.",
    "options": [
      "improve",
      "help",
      "harm",
      "save"
    ],
    "ans": "C",
    "hint": "Harm (gây hại) cho mắt khi xem màn hình quá nhiều."
  },
  {
    "id": "P5_6",
    "img": "None",
    "audio": "None",
    "diff": 1,
    "q": "Mai is a _______ girl. She loves making DIY crafts.",
    "options": [
      "creative",
      "lazy",
      "boring",
      "active"
    ],
    "ans": "A",
    "hint": "Làm đồ thủ công (DIY) cần sự sáng tạo (creative)."
  },
  {
    "id": "P1_2",
    "img": "resources/images/photo002.png",
    "audio": "resources/audio/track003.mp3",
    "diff": 1,
    "q": "What is the girl doing?",
    "options": [
      "Knitting a sweater",
      "Playing piano",
      "Reading a book",
      "Painting"
    ],
    "ans": "A",
    "hint": "Nhìn đôi kim đan và len là biết Knitting rồi."
  },
  {
    "id": "P2_2",
    "img": "None",
    "audio": "resources/audio/track004.mp3",
    "diff": 2,
    "q": "Listen: \"How about going to the cinema tonight?\"",
    "options": [
      "I'm sorry, I'm busy",
      "Yes, I do",
      "No, I don't",
      "That's a good idea"
    ],
    "ans": "D",
    "hint": "Đáp lại lời rủ rê \"How about...?\" thường là đồng ý/từ chối lịch sự."
  },
  {
    "id": "P5_7",
    "img": "None",
    "audio": "None",
    "diff": 1,
    "q": "We love _______ to the youth club at weekends.",
    "options": [
      "go",
      "going",
      "to going",
      "went"
    ],
    "ans": "B",
    "hint": "Love + V-ing (Sở thích)."
  },
  {
    "id": "P5_8",
    "img": "None",
    "audio": "None",
    "diff": 2,
    "q": "My brother is addicted _______ playing computer games.",
    "options": [
      "in",
      "on",
      "at",
      "to"
    ],
    "ans": "D",
    "hint": "Addicted + TO (nghiện cái gì đó)."
  },
  {
    "id": "P5_9",
    "img": "None",
    "audio": "None",
    "diff": 1,
    "q": "Do you prefer _______ or playing sports?",
    "options": [
      "watch TV",
      "watching TV",
      "watched TV",
      "to watch TV"
    ],
    "ans": "B",
    "hint": "Sau Prefer là V-ing khi so sánh các hoạt động."
  },
  {
    "id": "P5_10",
    "img": "None",
    "audio": "None",
    "diff": 3,
    "q": "\"I detest doing origami.\" What does \"detest\" mean?",
    "options": [
      "like",
      "hate",
      "enjoy",
      "love"
    ],
    "ans": "B",
    "hint": "Detest = Hate (cực kỳ ghét)."
  },
  {
    "id": "P5_11",
    "img": "None",
    "audio": "None",
    "diff": 1,
    "q": "Hang out _______ friends is my favorite leisure activity.",
    "options": [
      "with",
      "for",
      "to",
      "of"
    ],
    "ans": "A",
    "hint": "Hang out WITH someone (đi chơi với ai đó)."
  },
  {
    "id": "P5_12",
    "img": "None",
    "audio": "None",
    "diff": 2,
    "q": "Find the word with different stress:",
    "options": [
      "satisfy",
      "socialize",
      "volunteer",
      "exercise"
    ],
    "ans": "C",
    "hint": "Volunteer nhấn âm 3, các từ còn lại nhấn âm 1."
  },
  {
    "id": "P1_3",
    "img": "resources/images/photo003.png",
    "audio": "resources/audio/track005.mp3",
    "diff": 3,
    "q": "What are the people doing?",
    "options": [
      "Harvesting rice",
      "Planting trees",
      "Playing folk games",
      "Going to market"
    ],
    "ans": "C",
    "hint": "Trong ảnh là trò chơi dân gian (folk games) như kéo co hay ô ăn quan."
  },
  {
    "id": "P2_3",
    "img": "None",
    "audio": "resources/audio/track006.mp3",
    "diff": 3,
    "q": "Listen: \"What do you like doing in your free time?\"",
    "options": [
      "I'm 14",
      "I like clouds",
      "I adore virtual cat",
      "No, I don't"
    ],
    "ans": "C",
    "hint": "Adore + Noun/V-ing là cách nói mạnh hơn của Like."
  },
  {
    "id": "P5_13",
    "img": "None",
    "audio": "None",
    "diff": 1,
    "q": "Using computers too much may lead to _______ health.",
    "options": [
      "good",
      "bad",
      "well",
      "better"
    ],
    "ans": "B",
    "hint": "Dùng máy tính quá nhiều dẫn đến sức khỏe tệ (bad)."
  },
  {
    "id": "P5_14",
    "img": "None",
    "audio": "None",
    "diff": 2,
    "q": "My sister _______ making crafts to playing games.",
    "options": [
      "likes",
      "loves",
      "prefers",
      "hates"
    ],
    "ans": "C",
    "hint": "Cấu trúc: Prefer V-ing TO V-ing (Thích cái này hơn cái kia)."
  },
  {
    "id": "P5_15",
    "img": "None",
    "audio": "None",
    "diff": 1,
    "q": "She is interested _______ joining our English club.",
    "options": [
      "on",
      "at",
      "in",
      "with"
    ],
    "ans": "C",
    "hint": "Interested + IN (quan tâm/thích thú cái gì)."
  },
  {
    "id": "P5_16",
    "img": "None",
    "audio": "None",
    "diff": 1,
    "q": "My father prefers _______ the news to reading newspapers.",
    "options": [
      "watch",
      "watching",
      "to watch",
      "watched"
    ],
    "ans": "B",
    "hint": "Prefer + V-ing + TO + V-ing."
  },
  {
    "id": "P5_17",
    "img": "None",
    "audio": "None",
    "diff": 2,
    "q": "Choosing a ______ hobby can help you relax and stay healthy.",
    "options": [
      "harm",
      "harmful",
      "harmless",
      "harmlessly"
    ],
    "ans": "C",
    "hint": "Harmless (vô hại/lành mạnh) là tính từ bổ nghĩa cho hobby."
  },
  {
    "id": "P5_18",
    "img": "None",
    "audio": "None",
    "diff": 3,
    "q": "\"I'm hooked on DIY projects.\" What does \"hooked on\" mean?",
    "options": [
      "tired of",
      "bored with",
      "enjoyed",
      "addicted to"
    ],
    "ans": "D",
    "hint": "Hooked on = Addicted to (bị nghiện/rất thích)."
  },
  {
    "id": "P1_4",
    "img": "resources/images/photo004.png",
    "audio": "resources/audio/track007.mp3",
    "diff": 2,
    "q": "What is the man doing?",
    "options": [
      "Surfing the net",
      "Texting friends",
      "Making a call",
      "Taking a photo"
    ],
    "ans": "A",
    "hint": "Nhìn vào màn hình máy tính và chuột là Surfing the net."
  },
  {
    "id": "P5_19",
    "img": "None",
    "audio": "None",
    "diff": 1,
    "q": "Sitting too close to the TV can cause _______.",
    "options": [
      "earache",
      "toothache",
      "eye tiredness",
      "stomachache"
    ],
    "ans": "C",
    "hint": "Xem TV quá gần gây mỏi mắt (eye tiredness)."
  },
  {
    "id": "P2_4",
    "img": "None",
    "audio": "resources/audio/track008.mp3",
    "diff": 2,
    "q": "Listen: \"Would you like to join our DIY club?\"",
    "options": [
      "Yes, I do",
      "I'd love to",
      "No, I'm not",
      "I like it"
    ],
    "ans": "B",
    "hint": "\"I'd love to\" là cách đồng ý lịch sự cho lời mời \"Would you like...?\""
  },
  {
    "id": "P5_20",
    "img": "None",
    "audio": "None",
    "diff": 1,
    "q": "I love _______ time with my family on Sundays.",
    "options": [
      "spending",
      "taking",
      "passing",
      "filling"
    ],
    "ans": "A",
    "hint": "Spend time + V-ing (dành thời gian làm gì)."
  },
  {
    "id": "P5_21",
    "img": "None",
    "audio": "None",
    "diff": 2,
    "q": "Which word has a different stress pattern?",
    "options": [
      "produce",
      "fancy",
      "relax",
      "adore"
    ],
    "ans": "B",
    "hint": "Fancy nhấn âm 1, còn lại nhấn âm 2."
  },
  {
    "id": "P5_22",
    "img": "None",
    "audio": "None",
    "diff": 3,
    "q": "People in the past lived _______ than we do now.",
    "options": [
      "happily",
      "more happily",
      "happy",
      "as happy"
    ],
    "ans": "B",
    "hint": "So sánh hơn với trạng từ dài: More + Adv + Than."
  }
];
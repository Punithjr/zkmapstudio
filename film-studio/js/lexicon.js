// Word lists that let the studio understand a story without any AI service.
// Kannada words are stems: a word in the story matches when it starts with one
// (ಕಾಡ matches ಕಾಡು, ಕಾಡಿನಲ್ಲಿ). English words match whole (plural allowed).
// Add your own words here to teach the studio more places and characters.
window.FS = window.FS || {};

FS.LEX = {
  place: {
    forest:   ['forest', 'jungle', 'woods', 'tree', 'ಕಾಡ', 'ಅರಣ್ಯ', 'ಮರ'],
    village:  ['village', 'hut', 'ಹಳ್ಳಿ', 'ಗ್ರಾಮ', 'ಊರ', 'ಗುಡಿಸಲ'],
    river:    ['river', 'lake', 'pond', 'stream', 'ನದಿ', 'ಕೆರೆ', 'ಹೊಳೆ', 'ಕೊಳ'],
    sea:      ['sea', 'beach', 'ocean', 'shore', 'ಸಮುದ್ರ', 'ಕಡಲ', 'ಕಡಲತೀರ'],
    house:    ['house', 'home', 'room', 'kitchen', 'ಮನೆ', 'ಕೋಣೆ', 'ಅಡುಗೆಮನೆ'],
    school:   ['school', 'class', 'classroom', 'ಶಾಲೆ', 'ತರಗತಿ'],
    city:     ['city', 'town', 'road', 'street', 'market', 'bus', 'ನಗರ', 'ಪಟ್ಟಣ', 'ರಸ್ತೆ', 'ಮಾರುಕಟ್ಟೆ', 'ಪೇಟೆ', 'ಬೆಂಗಳೂರ'],
    temple:   ['temple', 'ದೇವಸ್ಥಾನ', 'ದೇವಾಲಯ', 'ಗುಡಿ'],
    field:    ['field', 'farm', 'garden', 'crop', 'ಹೊಲ', 'ಗದ್ದೆ', 'ತೋಟ', 'ಬೆಳೆ'],
    mountain: ['mountain', 'hill', 'cave', 'ಬೆಟ್ಟ', 'ಗುಡ್ಡ', 'ಪರ್ವತ', 'ಗುಹೆ'],
    palace:   ['palace', 'kingdom', 'court', 'ಅರಮನೆ', 'ರಾಜ್ಯ', 'ಆಸ್ಥಾನ']
  },
  time: {
    night:   ['night', 'midnight', 'dark', 'moon', 'ರಾತ್ರಿ', 'ಕತ್ತಲ', 'ಚಂದ್ರ', 'ಇರುಳ'],
    evening: ['evening', 'sunset', 'dusk', 'ಸಂಜೆ', 'ಸಾಯಂಕಾಲ'],
    morning: ['morning', 'dawn', 'sunrise', 'ಬೆಳಿಗ್ಗೆ', 'ಬೆಳಗ್ಗೆ', 'ಮುಂಜಾನೆ', 'ಬೆಳಗ'],
    day:     ['afternoon', 'noon', 'ಮಧ್ಯಾಹ್ನ', 'ಹಗಲ']
  },
  mood: {
    happy:  ['happy', 'laughed', 'laugh', 'smiled', 'smile', 'joy', 'glad', 'danced', 'ಸಂತೋಷ', 'ಖುಷಿ', 'ನಕ್ಕ', 'ನಗು', 'ಆನಂದ', 'ಕುಣಿ'],
    sad:    ['sad', 'cried', 'cry', 'tears', 'wept', 'ದುಃಖ', 'ಅಳು', 'ಅತ್ತ', 'ಬೇಸರ', 'ಕಣ್ಣೀರ'],
    angry:  ['angry', 'shouted', 'shout', 'furious', 'ಕೋಪ', 'ಸಿಟ್ಟ', 'ಕೂಗಿ'],
    scared: ['afraid', 'scared', 'fear', 'frightened', 'ran', 'ಭಯ', 'ಹೆದರ', 'ಓಡಿ']
  },
  // kind: [words]  (first word in each list is the English name)
  kind: {
    elephant: ['elephant', 'ಆನೆ'],
    fox:      ['fox', 'jackal', 'ನರಿ'],
    crow:     ['crow', 'bird', 'parrot', 'sparrow', 'ಕಾಗೆ', 'ಹಕ್ಕಿ', 'ಪಕ್ಷಿ', 'ಗಿಳಿ', 'ಗುಬ್ಬಚ್ಚಿ'],
    rabbit:   ['rabbit', 'hare', 'ಮೊಲ'],
    tortoise: ['tortoise', 'turtle', 'ಆಮೆ'],
    tiger:    ['tiger', 'ಹುಲಿ'],
    lion:     ['lion', 'ಸಿಂಹ'],
    monkey:   ['monkey', 'ಮಂಗ', 'ಕೋತಿ', 'ಕಪಿ'],
    dog:      ['dog', 'puppy', 'ನಾಯಿ'],
    cat:      ['cat', 'kitten', 'ಬೆಕ್ಕ'],
    cow:      ['cow', 'ox', 'bull', 'ಹಸು', 'ದನ', 'ಎತ್ತ'],
    grandpa:  ['grandpa', 'grandfather', 'oldman', 'ಅಜ್ಜ', 'ತಾತ', 'ಮುದುಕ'],
    grandma:  ['grandma', 'grandmother', 'ಅಜ್ಜಿ', 'ಮುದುಕಿ'],
    boy:      ['boy', 'son', 'brother', 'ಹುಡುಗ', 'ಮಗ', 'ಬಾಲಕ', 'ತಮ್ಮ', 'ಅಣ್ಣ'],
    girl:     ['girl', 'daughter', 'sister', 'ಹುಡುಗಿ', 'ಮಗಳ', 'ಬಾಲಕಿ', 'ತಂಗಿ', 'ಅಕ್ಕ'],
    king:     ['king', 'prince', 'ರಾಜ', 'ರಾಜಕುಮಾರ', 'ಮಹಾರಾಜ'],
    queen:    ['queen', 'princess', 'ರಾಣಿ', 'ರಾಜಕುಮಾರಿ', 'ಮಹಾರಾಣಿ'],
    farmer:   ['farmer', 'ರೈತ', 'ಕೃಷಿಕ'],
    teacher:  ['teacher', 'guru', 'ಶಿಕ್ಷಕ', 'ಗುರು', 'ಮೇಷ್ಟ್ರ', 'ಟೀಚರ್'],
    man:      ['man', 'father', 'uncle', 'merchant', 'ಅಪ್ಪ', 'ತಂದೆ', 'ವ್ಯಕ್ತಿ', 'ಮಾವ', 'ವ್ಯಾಪಾರಿ', 'ಗಂಡ'],
    woman:    ['woman', 'mother', 'aunt', 'ಅಮ್ಮ', 'ತಾಯಿ', 'ಮಹಿಳೆ', 'ಅತ್ತೆ', 'ಹೆಂಡತಿ']
  }
};

FS.KIND_LABEL = {
  elephant: 'ಆನೆ · Elephant', fox: 'ನರಿ · Fox', crow: 'ಕಾಗೆ · Bird', rabbit: 'ಮೊಲ · Rabbit',
  tortoise: 'ಆಮೆ · Tortoise', tiger: 'ಹುಲಿ · Tiger', lion: 'ಸಿಂಹ · Lion', monkey: 'ಮಂಗ · Monkey',
  dog: 'ನಾಯಿ · Dog', cat: 'ಬೆಕ್ಕು · Cat', cow: 'ಹಸು · Cow', grandpa: 'ಅಜ್ಜ · Grandpa',
  grandma: 'ಅಜ್ಜಿ · Grandma', boy: 'ಹುಡುಗ · Boy', girl: 'ಹುಡುಗಿ · Girl', king: 'ರಾಜ · King',
  queen: 'ರಾಣಿ · Queen', farmer: 'ರೈತ · Farmer', teacher: 'ಶಿಕ್ಷಕ · Teacher', man: 'ಗಂಡಸು · Man',
  woman: 'ಹೆಂಗಸು · Woman'
};
FS.PLACE_LABEL = {
  forest: 'ಕಾಡು · Forest', village: 'ಹಳ್ಳಿ · Village', river: 'ನದಿ · River', sea: 'ಸಮುದ್ರ · Sea',
  house: 'ಮನೆ · House', school: 'ಶಾಲೆ · School', city: 'ನಗರ · City', temple: 'ದೇವಸ್ಥಾನ · Temple',
  field: 'ಹೊಲ · Field', mountain: 'ಬೆಟ್ಟ · Hills', palace: 'ಅರಮನೆ · Palace'
};
FS.TIME_LABEL = { morning: 'ಬೆಳಿಗ್ಗೆ · Morning', day: 'ಹಗಲು · Day', evening: 'ಸಂಜೆ · Evening', night: 'ರಾತ್ರಿ · Night' };
FS.MOOD_LABEL = { calm: 'ಶಾಂತ · Calm', happy: 'ಖುಷಿ · Happy', sad: 'ದುಃಖ · Sad', angry: 'ಕೋಪ · Angry', scared: 'ಭಯ · Scared' };

FS.SAMPLES = {
  kn: {
    title: 'ನರಿ ಮತ್ತು ಕಾಗೆ',
    story: 'ಒಂದು ಕಾಡಿನಲ್ಲಿ ಕಾಳು ಎಂಬ ಕಾಗೆ ಇತ್ತು. ಒಂದು ಬೆಳಿಗ್ಗೆ ಅದಕ್ಕೆ ಒಂದು ತುಂಡು ಬೆಣ್ಣೆ ಸಿಕ್ಕಿತು. ಕಾಗೆ ಮರದ ಕೊಂಬೆಯ ಮೇಲೆ ಕುಳಿತು ಖುಷಿಯಾಯಿತು.\n\n' +
      'ಅಲ್ಲಿಗೆ ಚಾಣ ಎಂಬ ನರಿ ಬಂತು. ನರಿ ಹೇಳಿತು, “ಕಾಗೆಯಣ್ಣ, ನಿನ್ನ ಧ್ವನಿ ತುಂಬಾ ಸುಂದರ. ಒಂದು ಹಾಡು ಹಾಡು!”\n\n' +
      'ಕಾಗೆ ಖುಷಿಯಿಂದ ಬಾಯಿ ತೆರೆದು “ಕಾ ಕಾ” ಎಂದು ಹಾಡಿತು. ಬೆಣ್ಣೆ ಕೆಳಗೆ ಬಿತ್ತು. ನರಿ ಅದನ್ನು ತಿಂದು ನಕ್ಕಿತು.\n\n' +
      'ಸಂಜೆ ಕಾಗೆ ಬೇಸರದಿಂದ ಕುಳಿತಿತ್ತು. ಕಾಗೆ ಹೇಳಿತು, “ಇನ್ನು ಮುಂದೆ ಹೊಗಳಿಕೆಗೆ ಮರುಳಾಗುವುದಿಲ್ಲ.”'
  },
  en: {
    title: 'The Clever Rabbit',
    story: 'In a big forest lived a lion who frightened every animal. One morning a little rabbit named Chinnu was sent to the lion.\n\n' +
      'Chinnu reached the lion very late. The lion shouted, “Why are you so late?” The rabbit said, “Another lion stopped me on the way!”\n\n' +
      'The angry lion followed the rabbit to an old well near the river. He looked down and saw his own face in the water.\n\n' +
      'He jumped in to fight and was never seen again. That evening all the animals of the forest danced with Chinnu.'
  }
};

export type PhonemeWord = { english: string; phonemes: string[] };

export const PHONEME_HINTS: Record<string, string> = {
  "p":"P (as in pin)", "t":"T (as in tin)", "k":"K (as in kin)",
  "b":"B (as in bin)", "d":"D (as in din)", "ɡ":"G (as in give)", "g":"G (as in give)",
  "n":"N (as in net)", "m":"M (as in met)", "ŋ":"NG (as in sing)",
  "f":"F (as in fin)", "s":"S (as in sin)", "θ":"TH (as in thin)", "ʃ":"SH (as in ship)",
  "v":"V (as in van)", "z":"Z (as in zip)", "ð":"TH (as in then)", "ʒ":"ZH (as in vision)",
  "l":"L (as in lip)", "ɹ":"R (as in red)", "w":"W (as in win)", "j":"Y (as in yes)",
  "h":"H (as in hat)", "tʃ":"CH (as in chin)", "dʒ":"J (as in jam)",
  "iː":"EE (as in see)", "ɪ":"I (as in sit)", "e":"E (as in bed)", "eː":"AIR-like vowel",
  "æ":"A (as in bad)", "ɐ":"U (as in bud)", "ɐː":"AR (as in bark)", "ɜː":"IR (as in bird)",
  "ʉː":"OO (as in boot)", "ɔ":"O (as in log)", "oː":"OR (as in fork)", "ʊ":"OO (as in book)",
  "æɪ":"AY (as in bait)", "ɑe":"I (as in bike)", "oɪ":"OY (as in boil)", "əʉ":"OH (as in boat)",
  "æɔ":"OW (as in sprout)", "ɪə":"EAR (as in beard)", "ə":"schwa"
};

export const KEYBOARD = [
  ["p","t","k"],["b","d","ɡ"],["n","m","ŋ"],["f","s","θ","ʃ"],["v","z","ð","ʒ"],
  ["l","ɹ","w","j"],["h","tʃ","dʒ"],["iː","ɪ","e","eː"],["æ","ɐ","ɐː","ɜː"],
  ["ʉː","ɔ","oː","ʊ"],["æɪ","ɑe","oɪ","əʉ"],["æɔ","ɪə","ə"]
];

export const WORDS: PhonemeWord[] = [
  { english:"bed", phonemes:["b","e","d"] },
  { english:"bad", phonemes:["b","æ","d"] },
  { english:"bird", phonemes:["b","ɜː","d"] },
  { english:"book", phonemes:["b","ʊ","k"] },
  { english:"boot", phonemes:["b","ʉː","t"] },
  { english:"boat", phonemes:["b","əʉ","t"] },
  { english:"bike", phonemes:["b","ɑe","k"] },
  { english:"bait", phonemes:["b","æɪ","t"] },
  { english:"boil", phonemes:["b","oɪ","l"] },
  { english:"thin", phonemes:["θ","ɪ","n"] },
  { english:"then", phonemes:["ð","e","n"] },
  { english:"ship", phonemes:["ʃ","ɪ","p"] },
  { english:"chin", phonemes:["tʃ","ɪ","n"] },
  { english:"jam", phonemes:["dʒ","æ","m"] },
  { english:"yes", phonemes:["j","e","s"] },
  { english:"win", phonemes:["w","ɪ","n"] },
  { english:"ring", phonemes:["ɹ","ɪ","ŋ"] },
  { english:"log", phonemes:["l","ɔ","ɡ"] },
  { english:"fan", phonemes:["f","æ","n"] },
  { english:"van", phonemes:["v","æ","n"] },
  { english:"sun", phonemes:["s","ɐ","n"] },
  { english:"stop", phonemes:["s","t","ɔ","p"] },
  { english:"frog", phonemes:["f","ɹ","ɔ","ɡ"] },
  { english:"clap", phonemes:["k","l","æ","p"] },
  { english:"drum", phonemes:["d","ɹ","ɐ","m"] },
  { english:"train", phonemes:["t","ɹ","æɪ","n"] },
  { english:"cloud", phonemes:["k","l","æɔ","d"] },
  { english:"snake", phonemes:["s","n","æɪ","k"] },
  { english:"stamp", phonemes:["s","t","æ","m","p"] },
  { english:"plant", phonemes:["p","l","æ","n","t"] },
  { english:"spring", phonemes:["s","p","ɹ","ɪ","ŋ"] },
  { english:"thrust", phonemes:["θ","ɹ","ɐ","s","t"] },
  { english:"sprout", phonemes:["s","p","ɹ","æɔ","t"] }
];

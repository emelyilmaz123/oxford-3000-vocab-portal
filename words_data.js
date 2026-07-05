const wordsData = [
  {
    "word": "a, an",
    "pos": [
      "Article"
    ],
    "level": "A1",
    "tr": "bir"
  },
  {
    "word": "abandon",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "terk etmek"
  },
  {
    "word": "ability",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "kabiliyet"
  },
  {
    "word": "able",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "yapabilmek"
  },
  {
    "word": "about",
    "pos": [
      "Adverb",
      "Preposition"
    ],
    "level": "A1",
    "tr": "hakkında"
  },
  {
    "word": "above",
    "pos": [
      "Adverb",
      "Preposition"
    ],
    "level": "A1",
    "tr": "yukarıda"
  },
  {
    "word": "abroad",
    "pos": [
      "Adverb"
    ],
    "level": "B2",
    "tr": "yurt dışı"
  },
  {
    "word": "absolute",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "kesin"
  },
  {
    "word": "absolutely",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "kesinlikle"
  },
  {
    "word": "academic",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "akademik"
  },
  {
    "word": "accept",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "kabul etmek"
  },
  {
    "word": "acceptable",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "kabul edilebilir"
  },
  {
    "word": "access",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "Giriş"
  },
  {
    "word": "accident",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "kaza"
  },
  {
    "word": "accompany",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "eşlik etmek"
  },
  {
    "word": "according to",
    "pos": [
      "Preposition"
    ],
    "level": "A2",
    "tr": "göre"
  },
  {
    "word": "account",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "hesap"
  },
  {
    "word": "accurate",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "doğru"
  },
  {
    "word": "accuse",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "suçlamak"
  },
  {
    "word": "achieve",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "başarmak"
  },
  {
    "word": "achievement",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "kazanım"
  },
  {
    "word": "acknowledge",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "tanındıktan"
  },
  {
    "word": "acquire",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "elde etmek"
  },
  {
    "word": "across",
    "pos": [
      "Adverb",
      "Preposition"
    ],
    "level": "A1",
    "tr": "karşısında"
  },
  {
    "word": "act",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "davranmak"
  },
  {
    "word": "action",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "aksiyon"
  },
  {
    "word": "active",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "aktif"
  },
  {
    "word": "activity",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "aktivite"
  },
  {
    "word": "actor",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "aktör"
  },
  {
    "word": "actress",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "aktris"
  },
  {
    "word": "actual",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "gerçek"
  },
  {
    "word": "actually",
    "pos": [
      "Adverb"
    ],
    "level": "A2",
    "tr": "aslında"
  },
  {
    "word": "ad",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "ilan"
  },
  {
    "word": "adapt",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "adapte olmak"
  },
  {
    "word": "add",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "Ekle"
  },
  {
    "word": "addition",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "ilave"
  },
  {
    "word": "additional",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "ek"
  },
  {
    "word": "address",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "adres"
  },
  {
    "word": "administration",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "üstyönetim"
  },
  {
    "word": "admire",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "beğenmek"
  },
  {
    "word": "admit",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "Kabul et"
  },
  {
    "word": "adopt",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "evlat edinmek"
  },
  {
    "word": "adult",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A1",
    "tr": "yetişkin"
  },
  {
    "word": "advance",
    "pos": [
      "Noun",
      "Verb",
      "Adjective"
    ],
    "level": "B2",
    "tr": "ilerlemek"
  },
  {
    "word": "advanced",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "ileri"
  },
  {
    "word": "advantage",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "avantaj"
  },
  {
    "word": "adventure",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "macera"
  },
  {
    "word": "advertise",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "duyurmak"
  },
  {
    "word": "advertisement",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "İlan"
  },
  {
    "word": "advertising",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "reklâm"
  },
  {
    "word": "advice",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "tavsiye"
  },
  {
    "word": "advise",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "öğüt vermek"
  },
  {
    "word": "affair",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "mesele"
  },
  {
    "word": "affect",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "etkilemek"
  },
  {
    "word": "afford",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "parası yetmek"
  },
  {
    "word": "afraid",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "korkmuş"
  },
  {
    "word": "after",
    "pos": [
      "Adverb",
      "Preposition",
      "Conjunction"
    ],
    "level": "A1",
    "tr": "sonra"
  },
  {
    "word": "afternoon",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "öğleden sonra"
  },
  {
    "word": "afterward",
    "pos": [
      "Adverb"
    ],
    "level": "B2",
    "tr": "sonrasında?"
  },
  {
    "word": "again",
    "pos": [
      "Adverb"
    ],
    "level": "A1",
    "tr": "tekrar"
  },
  {
    "word": "against",
    "pos": [
      "Preposition"
    ],
    "level": "A2",
    "tr": "karşısında"
  },
  {
    "word": "age",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "yaş"
  },
  {
    "word": "agency",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "Ajans"
  },
  {
    "word": "agenda",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "ajanda"
  },
  {
    "word": "agent",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "ajan"
  },
  {
    "word": "aggressive",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "agresif"
  },
  {
    "word": "ago",
    "pos": [
      "Adverb"
    ],
    "level": "A1",
    "tr": "önce"
  },
  {
    "word": "agree",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "Katılıyorum"
  },
  {
    "word": "agreement",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "anlaşma"
  },
  {
    "word": "ah",
    "pos": [
      "Exclamation"
    ],
    "level": "A2",
    "tr": "ah"
  },
  {
    "word": "ahead",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "önde"
  },
  {
    "word": "aid",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "yardım"
  },
  {
    "word": "aim",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "amaç"
  },
  {
    "word": "air",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "hava"
  },
  {
    "word": "aircraft",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "uçak"
  },
  {
    "word": "airline",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "havayolu"
  },
  {
    "word": "airport",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "havalimanı"
  },
  {
    "word": "alarm",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "alarm"
  },
  {
    "word": "album",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "albüm"
  },
  {
    "word": "alcohol",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "alkol"
  },
  {
    "word": "alcoholic",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "alkollü"
  },
  {
    "word": "alive",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "canlı"
  },
  {
    "word": "all",
    "pos": [
      "Adverb",
      "Pronoun",
      "Determiner"
    ],
    "level": "A1",
    "tr": "herşey"
  },
  {
    "word": "all right",
    "pos": [
      "Adjective",
      "Adverb"
    ],
    "level": "A2",
    "tr": "tamam"
  },
  {
    "word": "allow",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "izin vermek"
  },
  {
    "word": "almost",
    "pos": [
      "Adverb"
    ],
    "level": "A2",
    "tr": "neredeyse"
  },
  {
    "word": "alone",
    "pos": [
      "Adjective",
      "Adverb"
    ],
    "level": "A2",
    "tr": "tek başına"
  },
  {
    "word": "along",
    "pos": [
      "Adverb",
      "Preposition"
    ],
    "level": "A2",
    "tr": "boyunca"
  },
  {
    "word": "already",
    "pos": [
      "Adverb"
    ],
    "level": "A2",
    "tr": "zaten"
  },
  {
    "word": "also",
    "pos": [
      "Adverb"
    ],
    "level": "A1",
    "tr": "Ayrıca"
  },
  {
    "word": "alter",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "alter"
  },
  {
    "word": "alternative",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A2",
    "tr": "alternatif"
  },
  {
    "word": "although",
    "pos": [
      "Conjunction"
    ],
    "level": "A2",
    "tr": "olmasına rağmen"
  },
  {
    "word": "always",
    "pos": [
      "Adverb"
    ],
    "level": "A1",
    "tr": "her zaman"
  },
  {
    "word": "amazed",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "şaşırmış"
  },
  {
    "word": "amazing",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "inanılmaz"
  },
  {
    "word": "ambition",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "hırs"
  },
  {
    "word": "among",
    "pos": [
      "Preposition"
    ],
    "level": "A2",
    "tr": "arasında"
  },
  {
    "word": "amount",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "Miktar"
  },
  {
    "word": "analysis",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "analiz"
  },
  {
    "word": "analyze",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "incelemek"
  },
  {
    "word": "ancient",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "Antik"
  },
  {
    "word": "and",
    "pos": [
      "Conjunction"
    ],
    "level": "A1",
    "tr": "ve"
  },
  {
    "word": "anger",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "öfke"
  },
  {
    "word": "angle",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "açı"
  },
  {
    "word": "angry",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "kızgın"
  },
  {
    "word": "animal",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "hayvan"
  },
  {
    "word": "ankle",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "ayak bileği"
  },
  {
    "word": "anniversary",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "yıldönümü"
  },
  {
    "word": "announce",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "duyurmak"
  },
  {
    "word": "announcement",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "ilan"
  },
  {
    "word": "annoy",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "kızdırmak"
  },
  {
    "word": "annoyed",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "kızgın"
  },
  {
    "word": "annoying",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "Can sıkıcı"
  },
  {
    "word": "annual",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "yıllık"
  },
  {
    "word": "another",
    "pos": [
      "Pronoun",
      "Determiner"
    ],
    "level": "A1",
    "tr": "bir diğeri"
  },
  {
    "word": "answer",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "Cevap"
  },
  {
    "word": "anxious",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "endişeli"
  },
  {
    "word": "any",
    "pos": [
      "Adverb",
      "Pronoun",
      "Determiner"
    ],
    "level": "A1",
    "tr": "hiç"
  },
  {
    "word": "anybody",
    "pos": [
      "Pronoun"
    ],
    "level": "A2",
    "tr": "kimse"
  },
  {
    "word": "anymore",
    "pos": [
      "Adverb"
    ],
    "level": "A2",
    "tr": "muhasebecilerin ve denetçilerin oetleri, dennis pos"
  },
  {
    "word": "anyone",
    "pos": [
      "Pronoun"
    ],
    "level": "A1",
    "tr": "kimse"
  },
  {
    "word": "anything",
    "pos": [
      "Pronoun"
    ],
    "level": "A1",
    "tr": "herhangi bir şey"
  },
  {
    "word": "anyway",
    "pos": [
      "Adverb"
    ],
    "level": "A2",
    "tr": "neyse"
  },
  {
    "word": "anywhere",
    "pos": [
      "Adverb",
      "Pronoun"
    ],
    "level": "A2",
    "tr": "herhangi bir yer"
  },
  {
    "word": "apart",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "ayrı"
  },
  {
    "word": "apartment",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "apartman"
  },
  {
    "word": "apologize",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "özür dilemek"
  },
  {
    "word": "app",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "uygulama"
  },
  {
    "word": "apparent",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "bariz"
  },
  {
    "word": "apparently",
    "pos": [
      "Adverb"
    ],
    "level": "B2",
    "tr": "görünüşe göre"
  },
  {
    "word": "appeal",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "temyiz"
  },
  {
    "word": "appear",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "görünmek"
  },
  {
    "word": "appearance",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "görünüm"
  },
  {
    "word": "apple",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "elma"
  },
  {
    "word": "application",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "uygulama"
  },
  {
    "word": "apply",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "uygulamak"
  },
  {
    "word": "appointment",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "randevu"
  },
  {
    "word": "appreciate",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "takdir etmek"
  },
  {
    "word": "approach",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "yaklaşmak"
  },
  {
    "word": "appropriate",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "uygun"
  },
  {
    "word": "approval",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "onay"
  },
  {
    "word": "approve",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "onaylamak"
  },
  {
    "word": "approximately",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "yaklaşık olarak"
  },
  {
    "word": "April",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Nisan"
  },
  {
    "word": "architect",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "mimar"
  },
  {
    "word": "architecture",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "mimarlık"
  },
  {
    "word": "area",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "alan"
  },
  {
    "word": "argue",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "tartışmak"
  },
  {
    "word": "argument",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "tartışma"
  },
  {
    "word": "arise",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "ortaya çıkmak"
  },
  {
    "word": "arm",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "kol"
  },
  {
    "word": "armed",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "silahlı"
  },
  {
    "word": "arms",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "silâh"
  },
  {
    "word": "army",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "Ordu"
  },
  {
    "word": "around",
    "pos": [
      "Adverb",
      "Preposition"
    ],
    "level": "A1",
    "tr": "etrafında"
  },
  {
    "word": "arrange",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "düzenlemek"
  },
  {
    "word": "arrangement",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "aranjman"
  },
  {
    "word": "arrest",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "tutuklamak"
  },
  {
    "word": "arrival",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "varış"
  },
  {
    "word": "arrive",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "varmak"
  },
  {
    "word": "art",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Sanat"
  },
  {
    "word": "article",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "makale"
  },
  {
    "word": "artificial",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "yapay"
  },
  {
    "word": "artist",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "sanatçı"
  },
  {
    "word": "artistic",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "artistik"
  },
  {
    "word": "as",
    "pos": [
      "Adverb",
      "Preposition",
      "Conjunction"
    ],
    "level": "A1",
    "tr": "gibi"
  },
  {
    "word": "ashamed",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "utanmış"
  },
  {
    "word": "aside",
    "pos": [
      "Adverb"
    ],
    "level": "B2",
    "tr": "bir kenara"
  },
  {
    "word": "ask",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "Sor"
  },
  {
    "word": "asleep",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "uykuda"
  },
  {
    "word": "aspect",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "Görünüş"
  },
  {
    "word": "assess",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "değerlendirmek"
  },
  {
    "word": "assessment",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "değerlendirme"
  },
  {
    "word": "assignment",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "görevlendirme"
  },
  {
    "word": "assist",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "yardım"
  },
  {
    "word": "assistant",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A2",
    "tr": "asistan"
  },
  {
    "word": "associate",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "ortak"
  },
  {
    "word": "associated",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "birleşmiş"
  },
  {
    "word": "association",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "bağlantı"
  },
  {
    "word": "assume",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "üstlenmek"
  },
  {
    "word": "at",
    "pos": [
      "Preposition"
    ],
    "level": "A1",
    "tr": "en"
  },
  {
    "word": "athlete",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "sporcu"
  },
  {
    "word": "atmosphere",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "atmosfer"
  },
  {
    "word": "attach",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "iliştirmek"
  },
  {
    "word": "attack",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "saldırı"
  },
  {
    "word": "attempt",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "girişim"
  },
  {
    "word": "attend",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "düzenli gidenler"
  },
  {
    "word": "attention",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "Dikkat"
  },
  {
    "word": "attitude",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "tutum"
  },
  {
    "word": "attorney",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "avukat"
  },
  {
    "word": "attract",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "çekmek"
  },
  {
    "word": "attraction",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "cazibe"
  },
  {
    "word": "attractive",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "çekici"
  },
  {
    "word": "audience",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "seyirci"
  },
  {
    "word": "August",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Ağustos"
  },
  {
    "word": "aunt",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "teyze"
  },
  {
    "word": "author",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "yazar"
  },
  {
    "word": "authority",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "yetki"
  },
  {
    "word": "automatic",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "otomatik"
  },
  {
    "word": "automatically",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "otomatik olarak"
  },
  {
    "word": "available",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "mevcut"
  },
  {
    "word": "average",
    "pos": [
      "Noun",
      "Verb",
      "Adjective"
    ],
    "level": "A2",
    "tr": "ortalama"
  },
  {
    "word": "avoid",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "önlemek"
  },
  {
    "word": "award",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "ödül"
  },
  {
    "word": "aware",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "farkında"
  },
  {
    "word": "away",
    "pos": [
      "Adverb"
    ],
    "level": "A1",
    "tr": "uzakta"
  },
  {
    "word": "awesome",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "awesomecomment"
  },
  {
    "word": "awful",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "korkunç"
  },
  {
    "word": "baby",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "bebek"
  },
  {
    "word": "back",
    "pos": [
      "Noun",
      "Verb",
      "Adjective",
      "Adverb"
    ],
    "level": "A1",
    "tr": "geri"
  },
  {
    "word": "background",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "arka fon"
  },
  {
    "word": "backward",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "geriye"
  },
  {
    "word": "bacteria",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "bakteriler"
  },
  {
    "word": "bad",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "kötü"
  },
  {
    "word": "badly",
    "pos": [
      "Adverb"
    ],
    "level": "A2",
    "tr": "kötü"
  },
  {
    "word": "bag",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "sırt çantası"
  },
  {
    "word": "bake",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "pişirmek"
  },
  {
    "word": "balance",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "denge"
  },
  {
    "word": "ball",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "top"
  },
  {
    "word": "ban",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "yasak"
  },
  {
    "word": "banana",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "muz"
  },
  {
    "word": "band",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "grup"
  },
  {
    "word": "bank (money)",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "banka"
  },
  {
    "word": "bank (river)",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "banka"
  },
  {
    "word": "bar",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "bar"
  },
  {
    "word": "barrier",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "bariyer"
  },
  {
    "word": "base",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "baz"
  },
  {
    "word": "baseball",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "beyzbol"
  },
  {
    "word": "based",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "merkezli"
  },
  {
    "word": "basic",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "temel"
  },
  {
    "word": "basically",
    "pos": [
      "Adverb"
    ],
    "level": "B2",
    "tr": "temel olarak"
  },
  {
    "word": "basis",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "temel"
  },
  {
    "word": "basketball",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "boyayın"
  },
  {
    "word": "bath",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "banyo"
  },
  {
    "word": "bathroom",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "banyo"
  },
  {
    "word": "battery",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "pil"
  },
  {
    "word": "battle",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "savaş"
  },
  {
    "word": "be",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "olmak"
  },
  {
    "word": "beach",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "plaj"
  },
  {
    "word": "bean",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "fasulye"
  },
  {
    "word": "bear (animal)",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "ayı"
  },
  {
    "word": "bear (deal with)",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "ayı"
  },
  {
    "word": "beat",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "dövmek"
  },
  {
    "word": "beautiful",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "güzel"
  },
  {
    "word": "beauty",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "güzellik"
  },
  {
    "word": "because",
    "pos": [
      "Conjunction"
    ],
    "level": "A1",
    "tr": "Çünkü"
  },
  {
    "word": "become",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "olmak"
  },
  {
    "word": "bed",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "yatak"
  },
  {
    "word": "bedroom",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "yatak odası"
  },
  {
    "word": "bee",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "arı"
  },
  {
    "word": "beef",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "sığır eti"
  },
  {
    "word": "beer",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "bira"
  },
  {
    "word": "before",
    "pos": [
      "Adverb",
      "Preposition",
      "Conjunction"
    ],
    "level": "A1",
    "tr": "önce"
  },
  {
    "word": "beg",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "başlangiç"
  },
  {
    "word": "begin",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "başla"
  },
  {
    "word": "beginning",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "başlangıç"
  },
  {
    "word": "behave",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "Davranmak"
  },
  {
    "word": "behavior",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "tavır"
  },
  {
    "word": "behind",
    "pos": [
      "Adverb",
      "Preposition"
    ],
    "level": "A1",
    "tr": "arkasında"
  },
  {
    "word": "being",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "oluş"
  },
  {
    "word": "belief",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "inanç"
  },
  {
    "word": "believe",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "inanmak"
  },
  {
    "word": "bell",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "çan"
  },
  {
    "word": "belong",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "ait olmak"
  },
  {
    "word": "below",
    "pos": [
      "Adverb",
      "Preposition"
    ],
    "level": "A1",
    "tr": "altında"
  },
  {
    "word": "belt",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "kemer"
  },
  {
    "word": "bend",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "Bükmek"
  },
  {
    "word": "benefit",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "yarar"
  },
  {
    "word": "bent",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "kıvrılmış"
  },
  {
    "word": "best",
    "pos": [
      "Noun",
      "Adjective",
      "Adverb"
    ],
    "level": "A1",
    "tr": "en iyi"
  },
  {
    "word": "bet",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "bahis"
  },
  {
    "word": "better",
    "pos": [
      "Noun",
      "Adjective",
      "Adverb"
    ],
    "level": "A1",
    "tr": "daha iyi"
  },
  {
    "word": "between",
    "pos": [
      "Adverb",
      "Preposition"
    ],
    "level": "A1",
    "tr": "arasında"
  },
  {
    "word": "beyond",
    "pos": [
      "Adverb",
      "Preposition"
    ],
    "level": "B2",
    "tr": "ötesinde"
  },
  {
    "word": "bicycle",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "bisiklet"
  },
  {
    "word": "big",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "büyük"
  },
  {
    "word": "bike",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "bisiklet"
  },
  {
    "word": "bill",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "fatura"
  },
  {
    "word": "billion",
    "pos": [
      "Other"
    ],
    "level": "A2",
    "tr": "milyar"
  },
  {
    "word": "biology",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "Biyoloji"
  },
  {
    "word": "bird",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "kuş"
  },
  {
    "word": "birth",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "doğum"
  },
  {
    "word": "birthday",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "doğum günü"
  },
  {
    "word": "bit",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "bit"
  },
  {
    "word": "bite",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "ısırmak"
  },
  {
    "word": "bitter",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "acı"
  },
  {
    "word": "black",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A1",
    "tr": "siyah"
  },
  {
    "word": "blame",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "suçlama"
  },
  {
    "word": "blank",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A2",
    "tr": "boş"
  },
  {
    "word": "blind",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "kör"
  },
  {
    "word": "block",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "blok"
  },
  {
    "word": "blog",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "blog"
  },
  {
    "word": "blond",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "sarışın"
  },
  {
    "word": "blood",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "kan"
  },
  {
    "word": "blow",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "darbe"
  },
  {
    "word": "blue",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A1",
    "tr": "mavi"
  },
  {
    "word": "board",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "yazı tahtası"
  },
  {
    "word": "boat",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "tekne"
  },
  {
    "word": "body",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "vücut"
  },
  {
    "word": "boil",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "kaynama"
  },
  {
    "word": "bomb",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "bomba"
  },
  {
    "word": "bond",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "yazı kağıdı"
  },
  {
    "word": "bone",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "kemik"
  },
  {
    "word": "book",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "kitap"
  },
  {
    "word": "boot",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "çizme"
  },
  {
    "word": "border",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "sınır"
  },
  {
    "word": "bored",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "canı sıkkın"
  },
  {
    "word": "boring",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "sıkıcı"
  },
  {
    "word": "born",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "doğan"
  },
  {
    "word": "borrow",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "ödünç almak"
  },
  {
    "word": "boss",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "patron"
  },
  {
    "word": "both",
    "pos": [
      "Pronoun",
      "Determiner"
    ],
    "level": "A1",
    "tr": "her ikisi de"
  },
  {
    "word": "bother",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "zahmet"
  },
  {
    "word": "bottle",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "şişe"
  },
  {
    "word": "bottom",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A2",
    "tr": "alt"
  },
  {
    "word": "bowl",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "kâse"
  },
  {
    "word": "box",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Kutu"
  },
  {
    "word": "boy",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "oğlan"
  },
  {
    "word": "boyfriend",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "erkek arkadaş"
  },
  {
    "word": "brain",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "beyin"
  },
  {
    "word": "branch",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "şube"
  },
  {
    "word": "brand",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "marka"
  },
  {
    "word": "brave",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "cesur"
  },
  {
    "word": "bread",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "ekmek"
  },
  {
    "word": "break",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "mola"
  },
  {
    "word": "breakfast",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "kahvaltı"
  },
  {
    "word": "breast",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "meme"
  },
  {
    "word": "breath",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "nefes"
  },
  {
    "word": "breathe",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "nefes almak"
  },
  {
    "word": "breathing",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "nefes"
  },
  {
    "word": "bride",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "geli̇n"
  },
  {
    "word": "bridge",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "köprü"
  },
  {
    "word": "brief",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "kısa"
  },
  {
    "word": "bright",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "parlak"
  },
  {
    "word": "brilliant",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "parlak"
  },
  {
    "word": "bring",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "getirmek"
  },
  {
    "word": "broad",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "kalın"
  },
  {
    "word": "broadcast",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "yayın yapmak"
  },
  {
    "word": "broken",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "kırık"
  },
  {
    "word": "brother",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "erkek kardeş"
  },
  {
    "word": "brown",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A1",
    "tr": "Kahverengi"
  },
  {
    "word": "brush",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "fırça"
  },
  {
    "word": "bubble",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "kabarcık"
  },
  {
    "word": "budget",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "bütçe"
  },
  {
    "word": "build",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "inşa etmek"
  },
  {
    "word": "building",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "bina"
  },
  {
    "word": "bullet",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "mermi"
  },
  {
    "word": "bunch",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "Demet"
  },
  {
    "word": "burn",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "yanmak"
  },
  {
    "word": "bury",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "gömmek"
  },
  {
    "word": "bus",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "otobüs"
  },
  {
    "word": "bush",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "çalı"
  },
  {
    "word": "business",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "iş"
  },
  {
    "word": "businessman",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "işadamı"
  },
  {
    "word": "busy",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "meşgul"
  },
  {
    "word": "but",
    "pos": [
      "Preposition",
      "Conjunction"
    ],
    "level": "A1",
    "tr": "fakat"
  },
  {
    "word": "butter",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Tereyağı"
  },
  {
    "word": "button",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "buton"
  },
  {
    "word": "buy",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "satın"
  },
  {
    "word": "by",
    "pos": [
      "Adverb",
      "Preposition"
    ],
    "level": "A1",
    "tr": "tarafından"
  },
  {
    "word": "bye",
    "pos": [
      "Exclamation"
    ],
    "level": "A1",
    "tr": "Hoşçakal"
  },
  {
    "word": "cable",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "kablo"
  },
  {
    "word": "cafe",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "kafe"
  },
  {
    "word": "cake",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "kek"
  },
  {
    "word": "calculate",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "hesaplamak"
  },
  {
    "word": "call",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "aramak"
  },
  {
    "word": "calm",
    "pos": [
      "Noun",
      "Verb",
      "Adjective"
    ],
    "level": "B1",
    "tr": "sakin"
  },
  {
    "word": "camera",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "kamera"
  },
  {
    "word": "camp",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "kamp"
  },
  {
    "word": "campaign",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "kampanya"
  },
  {
    "word": "camping",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "kamp yapmak"
  },
  {
    "word": "campus",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "kampus"
  },
  {
    "word": "can",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "-ebilmek"
  },
  {
    "word": "can modal",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "can modal"
  },
  {
    "word": "cancel",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "iptal etmek"
  },
  {
    "word": "cancer",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "kanser"
  },
  {
    "word": "candidate",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "aday"
  },
  {
    "word": "candy",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "Şeker"
  },
  {
    "word": "cannot",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "olumsuz"
  },
  {
    "word": "cap",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "kapak"
  },
  {
    "word": "capable",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "yetenekli"
  },
  {
    "word": "capacity",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "kapasite"
  },
  {
    "word": "capital",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A1",
    "tr": "Başkent"
  },
  {
    "word": "captain",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "Kaptan"
  },
  {
    "word": "capture",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "ele geçirmek"
  },
  {
    "word": "car",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "araba"
  },
  {
    "word": "card",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "kart"
  },
  {
    "word": "care",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "bakım"
  },
  {
    "word": "career",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "kariyer"
  },
  {
    "word": "careful",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "dikkatli"
  },
  {
    "word": "carefully",
    "pos": [
      "Adverb"
    ],
    "level": "A2",
    "tr": "dikkatlice"
  },
  {
    "word": "careless",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "dikkatsiz"
  },
  {
    "word": "carpet",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "halı"
  },
  {
    "word": "carrot",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "havuç"
  },
  {
    "word": "carry",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "Taşımak"
  },
  {
    "word": "cartoon",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "çizgi film"
  },
  {
    "word": "case",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "durum"
  },
  {
    "word": "cash",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "nakit"
  },
  {
    "word": "cast",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "oyuncular"
  },
  {
    "word": "cat",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "kedi"
  },
  {
    "word": "catch",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "tutmak"
  },
  {
    "word": "category",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "kategori"
  },
  {
    "word": "cause",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "sebep olmak"
  },
  {
    "word": "CD",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "CD"
  },
  {
    "word": "ceiling",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "tavan"
  },
  {
    "word": "celebrate",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "kutlamak"
  },
  {
    "word": "celebration",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "kutlama"
  },
  {
    "word": "celebrity",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "ünlü"
  },
  {
    "word": "cell",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "hücre"
  },
  {
    "word": "cent",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "sent"
  },
  {
    "word": "center",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "merkez"
  },
  {
    "word": "central",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "merkezi"
  },
  {
    "word": "century",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "yüzyıl"
  },
  {
    "word": "ceremony",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "tören"
  },
  {
    "word": "certain",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "belirli"
  },
  {
    "word": "certainly",
    "pos": [
      "Adverb"
    ],
    "level": "A2",
    "tr": "kesinlikle"
  },
  {
    "word": "chain",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "Zincir"
  },
  {
    "word": "chair",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "sandalye"
  },
  {
    "word": "chairman",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "başkan"
  },
  {
    "word": "challenge",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "meydan okuma"
  },
  {
    "word": "champion",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "şampiyon"
  },
  {
    "word": "chance",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "şans"
  },
  {
    "word": "change",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "değişiklik"
  },
  {
    "word": "channel",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "kanal"
  },
  {
    "word": "chapter",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "bölüm"
  },
  {
    "word": "character",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "karakter"
  },
  {
    "word": "characteristic",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "B2",
    "tr": "karakteristik"
  },
  {
    "word": "charge",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "şarj etmek"
  },
  {
    "word": "charity",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "sadaka"
  },
  {
    "word": "chart",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "grafik"
  },
  {
    "word": "chat",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "sohbet"
  },
  {
    "word": "cheap",
    "pos": [
      "Adjective",
      "Adverb"
    ],
    "level": "A1",
    "tr": "ucuz"
  },
  {
    "word": "cheat",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "hile"
  },
  {
    "word": "check",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "Kontrol"
  },
  {
    "word": "cheerful",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "neşeli"
  },
  {
    "word": "cheese",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "peynir"
  },
  {
    "word": "chef",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "şef"
  },
  {
    "word": "chemical",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "B1",
    "tr": "kimyasal"
  },
  {
    "word": "chemistry",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "kimya"
  },
  {
    "word": "chest",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "göğüs"
  },
  {
    "word": "chicken",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "tavuk"
  },
  {
    "word": "chief",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "B2",
    "tr": "şef"
  },
  {
    "word": "child",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "çocuk"
  },
  {
    "word": "childhood",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "çocukluk"
  },
  {
    "word": "chip",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "yonga"
  },
  {
    "word": "chocolate",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "çikolata"
  },
  {
    "word": "choice",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "tercih"
  },
  {
    "word": "choose",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "Seç"
  },
  {
    "word": "church",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "kilise"
  },
  {
    "word": "cigarette",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "sigara"
  },
  {
    "word": "circle",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "daire"
  },
  {
    "word": "circumstance",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "durum"
  },
  {
    "word": "cite",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "anmak"
  },
  {
    "word": "citizen",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "vatandaş"
  },
  {
    "word": "city",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Kent"
  },
  {
    "word": "civil",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "sivil"
  },
  {
    "word": "claim",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "İddia"
  },
  {
    "word": "class",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "sınıf"
  },
  {
    "word": "classic",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "B2",
    "tr": "klasik"
  },
  {
    "word": "classical",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "klasik"
  },
  {
    "word": "classroom",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "sınıf"
  },
  {
    "word": "clause",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "bent"
  },
  {
    "word": "clean",
    "pos": [
      "Verb",
      "Adjective"
    ],
    "level": "A1",
    "tr": "temiz"
  },
  {
    "word": "clear",
    "pos": [
      "Verb",
      "Adjective"
    ],
    "level": "A2",
    "tr": "açık"
  },
  {
    "word": "clearly",
    "pos": [
      "Adverb"
    ],
    "level": "A2",
    "tr": "Açıkça"
  },
  {
    "word": "clerk",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "kâtip"
  },
  {
    "word": "clever",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "zeki"
  },
  {
    "word": "click",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "Tıklayın"
  },
  {
    "word": "client",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "müşteri"
  },
  {
    "word": "climate",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "iklim"
  },
  {
    "word": "climb",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "tırmanış"
  },
  {
    "word": "clock",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "saat"
  },
  {
    "word": "close",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "kapat"
  },
  {
    "word": "close",
    "pos": [
      "Adjective",
      "Adverb"
    ],
    "level": "A2",
    "tr": "kapat"
  },
  {
    "word": "closed",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "kapalı"
  },
  {
    "word": "closely",
    "pos": [
      "Adverb"
    ],
    "level": "B2",
    "tr": "yakından"
  },
  {
    "word": "closet",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "dolap"
  },
  {
    "word": "cloth",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "bez"
  },
  {
    "word": "clothes",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "çamaşırlar"
  },
  {
    "word": "clothing",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "Giyim"
  },
  {
    "word": "cloud",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "bulut"
  },
  {
    "word": "club",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "kulüp"
  },
  {
    "word": "clue",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "ipucu"
  },
  {
    "word": "coach",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "Koç"
  },
  {
    "word": "coal",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "kömür"
  },
  {
    "word": "coast",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "sahil"
  },
  {
    "word": "coat",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "ceket"
  },
  {
    "word": "code",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "kod"
  },
  {
    "word": "coffee",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Kahve"
  },
  {
    "word": "coin",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "madeni para"
  },
  {
    "word": "cold",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A1",
    "tr": "soğuk"
  },
  {
    "word": "collapse",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "çöküş"
  },
  {
    "word": "colleague",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "çalışma arkadaşı"
  },
  {
    "word": "collect",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "toplamak"
  },
  {
    "word": "collection",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "Toplamak"
  },
  {
    "word": "college",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "kolej"
  },
  {
    "word": "color",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "rengi:"
  },
  {
    "word": "colored",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "enkli"
  },
  {
    "word": "column",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "kolon"
  },
  {
    "word": "combination",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "kombinasyon"
  },
  {
    "word": "combine",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "birleştirmek"
  },
  {
    "word": "come",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "gel"
  },
  {
    "word": "comedy",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "komedi"
  },
  {
    "word": "comfort",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "konfor"
  },
  {
    "word": "comfortable",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "rahat"
  },
  {
    "word": "command",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "komuta"
  },
  {
    "word": "comment",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "yorum Yap"
  },
  {
    "word": "commercial",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "B1",
    "tr": "ticari"
  },
  {
    "word": "commission",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "komisyon"
  },
  {
    "word": "commit",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "işlemek"
  },
  {
    "word": "commitment",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "taahhüt"
  },
  {
    "word": "committee",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "Kurul"
  },
  {
    "word": "common",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "Yaygın"
  },
  {
    "word": "commonly",
    "pos": [
      "Adverb"
    ],
    "level": "B2",
    "tr": "çoğunlukla"
  },
  {
    "word": "communicate",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "iletişim kurmak"
  },
  {
    "word": "communication",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "iletişim"
  },
  {
    "word": "community",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "topluluk"
  },
  {
    "word": "company",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "şirket"
  },
  {
    "word": "compare",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "karşılaştırmak"
  },
  {
    "word": "comparison",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "karşılaştırma"
  },
  {
    "word": "compete",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "rekabet"
  },
  {
    "word": "competition",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "yarışma"
  },
  {
    "word": "competitive",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "rekabetçi"
  },
  {
    "word": "competitor",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "rakip"
  },
  {
    "word": "complain",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "şikayet"
  },
  {
    "word": "complaint",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "şikâyet"
  },
  {
    "word": "complete",
    "pos": [
      "Verb",
      "Adjective"
    ],
    "level": "A1",
    "tr": "tamamlayınız"
  },
  {
    "word": "completely",
    "pos": [
      "Adverb"
    ],
    "level": "A2",
    "tr": "tamamen"
  },
  {
    "word": "complex",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "B1",
    "tr": "karmaşık"
  },
  {
    "word": "complicated",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "karmaşık"
  },
  {
    "word": "component",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "bileşen"
  },
  {
    "word": "computer",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "bilgisayar"
  },
  {
    "word": "concentrate",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "yoğunlaşmak"
  },
  {
    "word": "concentration",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "konsantrasyon"
  },
  {
    "word": "concept",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "kavram"
  },
  {
    "word": "concern",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "ilgilendirmek"
  },
  {
    "word": "concerned",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "endişeli"
  },
  {
    "word": "concert",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "konser"
  },
  {
    "word": "conclude",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "sonuçlandırmak"
  },
  {
    "word": "conclusion",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "Sonuç"
  },
  {
    "word": "condition",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "şart"
  },
  {
    "word": "conduct",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "yönetmek"
  },
  {
    "word": "conference",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "konferans"
  },
  {
    "word": "confidence",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "güven"
  },
  {
    "word": "confident",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "kendine güvenen"
  },
  {
    "word": "confirm",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "onaylamak"
  },
  {
    "word": "conflict",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "fikir ayrılığı"
  },
  {
    "word": "confuse",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "şaşırtmak"
  },
  {
    "word": "confused",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "Şaşkın"
  },
  {
    "word": "confusing",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "kafa karıştırıcı"
  },
  {
    "word": "congress",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "kongre"
  },
  {
    "word": "connect",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "connect"
  },
  {
    "word": "connected",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "bağlı"
  },
  {
    "word": "connection",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "bağ"
  },
  {
    "word": "conscious",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "bilinçli"
  },
  {
    "word": "consequence",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "sonuç"
  },
  {
    "word": "conservative",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "B2",
    "tr": "muhafazakâr"
  },
  {
    "word": "consider",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "düşünmek"
  },
  {
    "word": "consideration",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "düşünce"
  },
  {
    "word": "consist",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "oluşmaktadır"
  },
  {
    "word": "consistent",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "tutarlı"
  },
  {
    "word": "constant",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "sabit"
  },
  {
    "word": "constantly",
    "pos": [
      "Adverb"
    ],
    "level": "B2",
    "tr": "sürekli"
  },
  {
    "word": "construct",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "yapı"
  },
  {
    "word": "construction",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "inşaat"
  },
  {
    "word": "consume",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "kullanmak"
  },
  {
    "word": "consumer",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "tüketici"
  },
  {
    "word": "contact",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "İletişim"
  },
  {
    "word": "contain",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "içermek"
  },
  {
    "word": "container",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "konteyner"
  },
  {
    "word": "contemporary",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "çağdaş"
  },
  {
    "word": "content",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "içerik"
  },
  {
    "word": "contest",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "yarışma"
  },
  {
    "word": "context",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "bağlam"
  },
  {
    "word": "continent",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "kıta"
  },
  {
    "word": "continue",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "devam et"
  },
  {
    "word": "continuous",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "sürekli"
  },
  {
    "word": "contract",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "sözleşme"
  },
  {
    "word": "contrast",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "kontrast"
  },
  {
    "word": "contribute",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "katkıda bulunmak"
  },
  {
    "word": "contribution",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "katkı"
  },
  {
    "word": "control",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "kontrol"
  },
  {
    "word": "convenient",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "uygun"
  },
  {
    "word": "conversation",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "konuşma"
  },
  {
    "word": "convert",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "dönüştürmek"
  },
  {
    "word": "convince",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "ikna etmek"
  },
  {
    "word": "convinced",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "i̇kna mı oldunuz?"
  },
  {
    "word": "cook",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "pişirmek"
  },
  {
    "word": "cookie",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "kurabiye"
  },
  {
    "word": "cooking",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "yemek pişirme"
  },
  {
    "word": "cool",
    "pos": [
      "Verb",
      "Adjective"
    ],
    "level": "A1",
    "tr": "güzel"
  },
  {
    "word": "copy",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "kopya"
  },
  {
    "word": "core",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "B2",
    "tr": "çekirdek"
  },
  {
    "word": "corn",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "mısır"
  },
  {
    "word": "corner",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "köşe"
  },
  {
    "word": "corporate",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "kurumsal"
  },
  {
    "word": "correct",
    "pos": [
      "Verb",
      "Adjective"
    ],
    "level": "A1",
    "tr": "doğru"
  },
  {
    "word": "correctly",
    "pos": [
      "Adverb"
    ],
    "level": "A2",
    "tr": "doğru şekilde"
  },
  {
    "word": "cost",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "maliyet"
  },
  {
    "word": "costume",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "elbise giymek"
  },
  {
    "word": "cotton",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "pamuk"
  },
  {
    "word": "could modal",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "modal olabilir"
  },
  {
    "word": "council",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "konsey"
  },
  {
    "word": "count",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "Miktar"
  },
  {
    "word": "country",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "ülke"
  },
  {
    "word": "countryside",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "kırsal bölge"
  },
  {
    "word": "county",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "ilçe"
  },
  {
    "word": "couple",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "çift"
  },
  {
    "word": "courage",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "cesaret"
  },
  {
    "word": "course",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "kurs"
  },
  {
    "word": "court",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "mahkeme"
  },
  {
    "word": "cousin",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "hala kızı"
  },
  {
    "word": "cover",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "örtmek"
  },
  {
    "word": "covered",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "kapalı"
  },
  {
    "word": "cow",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "inek"
  },
  {
    "word": "crash",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "kaza"
  },
  {
    "word": "crazy",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "çılgın"
  },
  {
    "word": "cream",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A1",
    "tr": "krem"
  },
  {
    "word": "create",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "oluşturmak"
  },
  {
    "word": "creation",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "eser"
  },
  {
    "word": "creative",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "yaratıcı."
  },
  {
    "word": "creature",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "yaratık"
  },
  {
    "word": "credit",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "kredi"
  },
  {
    "word": "crew",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "yayıncı"
  },
  {
    "word": "crime",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "suç"
  },
  {
    "word": "criminal",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A2",
    "tr": "adli"
  },
  {
    "word": "crisis",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "kriz"
  },
  {
    "word": "criterion",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "kriter"
  },
  {
    "word": "critic",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "eleştiri"
  },
  {
    "word": "critical",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "kritik"
  },
  {
    "word": "criticism",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "eleştiri"
  },
  {
    "word": "criticize",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "eleştirmek"
  },
  {
    "word": "crop",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "ekin"
  },
  {
    "word": "cross",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "çapraz"
  },
  {
    "word": "crowd",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "kalabalık"
  },
  {
    "word": "crowded",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "kalabalık"
  },
  {
    "word": "crucial",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "çok önemli"
  },
  {
    "word": "cruel",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "zalim"
  },
  {
    "word": "cry",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "Ağla"
  },
  {
    "word": "cultural",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "kültürel"
  },
  {
    "word": "culture",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "kültür"
  },
  {
    "word": "cup",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Fincan"
  },
  {
    "word": "cupboard",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "dolap"
  },
  {
    "word": "cure",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "Çare"
  },
  {
    "word": "curly",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "Kıvırcık"
  },
  {
    "word": "currency",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "para birimi"
  },
  {
    "word": "current",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "B1",
    "tr": "şimdiki"
  },
  {
    "word": "currently",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "şu anda"
  },
  {
    "word": "curtain",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "perde"
  },
  {
    "word": "curve",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "eğri"
  },
  {
    "word": "curved",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "kavisli"
  },
  {
    "word": "custom",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "görenek"
  },
  {
    "word": "customer",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "müşteri"
  },
  {
    "word": "cut",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "kesmek"
  },
  {
    "word": "cycle",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "döngü"
  },
  {
    "word": "dad",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "baba"
  },
  {
    "word": "daily",
    "pos": [
      "Adjective",
      "Adverb"
    ],
    "level": "A2",
    "tr": "günlük"
  },
  {
    "word": "damage",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "hasar"
  },
  {
    "word": "dance",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "dans"
  },
  {
    "word": "dancer",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "dansçı"
  },
  {
    "word": "dancing",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "dans"
  },
  {
    "word": "danger",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "Tehlike"
  },
  {
    "word": "dangerous",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "tehlikeli"
  },
  {
    "word": "dark",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A1",
    "tr": "karanlık"
  },
  {
    "word": "data",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "veri"
  },
  {
    "word": "date",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "tarih"
  },
  {
    "word": "daughter",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "kız evlat"
  },
  {
    "word": "day",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "gün"
  },
  {
    "word": "dead",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "ölü"
  },
  {
    "word": "deal",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "anlaştık mı"
  },
  {
    "word": "dear",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "Sayın"
  },
  {
    "word": "death",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "ölüm"
  },
  {
    "word": "debate",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "tartışma"
  },
  {
    "word": "debt",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "borç"
  },
  {
    "word": "decade",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "onyıl"
  },
  {
    "word": "December",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Aralık"
  },
  {
    "word": "decent",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "görgü"
  },
  {
    "word": "decide",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "karar ver"
  },
  {
    "word": "decision",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "karar"
  },
  {
    "word": "declare",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "bildirmek"
  },
  {
    "word": "decline",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "düşüş"
  },
  {
    "word": "decorate",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "süslemek"
  },
  {
    "word": "decoration",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "dekorasyon"
  },
  {
    "word": "decrease",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "azaltmak"
  },
  {
    "word": "deep",
    "pos": [
      "Adjective",
      "Adverb"
    ],
    "level": "A2",
    "tr": "derin"
  },
  {
    "word": "deeply",
    "pos": [
      "Adverb"
    ],
    "level": "B2",
    "tr": "derinden"
  },
  {
    "word": "defeat",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "yenilgi"
  },
  {
    "word": "defend",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "savunmak"
  },
  {
    "word": "defense",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "savunma"
  },
  {
    "word": "define",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "tanımlamak"
  },
  {
    "word": "definite",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "kesin"
  },
  {
    "word": "definitely",
    "pos": [
      "Adverb"
    ],
    "level": "A2",
    "tr": "kesinlikle"
  },
  {
    "word": "definition",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "tanım"
  },
  {
    "word": "degree",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "derece"
  },
  {
    "word": "delay",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "gecikme"
  },
  {
    "word": "deliberate",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "kasten, kasıtlı, planlı"
  },
  {
    "word": "deliberately",
    "pos": [
      "Adverb"
    ],
    "level": "B2",
    "tr": "kasten"
  },
  {
    "word": "delicious",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "lezzetli"
  },
  {
    "word": "deliver",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "teslim etmek"
  },
  {
    "word": "delivery",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "teslim"
  },
  {
    "word": "demand",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "talep"
  },
  {
    "word": "demonstrate",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "göstermek"
  },
  {
    "word": "dentist",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "diş doktoru"
  },
  {
    "word": "deny",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "reddetmek"
  },
  {
    "word": "department",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "Bölüm"
  },
  {
    "word": "departure",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "kalkış"
  },
  {
    "word": "depend",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "bağımlı"
  },
  {
    "word": "depressed",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "bunalımlı"
  },
  {
    "word": "depressing",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "iç karartıcı"
  },
  {
    "word": "depth",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "derinlik"
  },
  {
    "word": "describe",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "tanımlamak"
  },
  {
    "word": "description",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "açıklama"
  },
  {
    "word": "desert",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "çöl"
  },
  {
    "word": "deserve",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "hak etmek"
  },
  {
    "word": "design",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "dizayn"
  },
  {
    "word": "designer",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "tasarımcı"
  },
  {
    "word": "desire",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "arzu etmek"
  },
  {
    "word": "desk",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "sıra"
  },
  {
    "word": "desperate",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "umutsuz"
  },
  {
    "word": "despite",
    "pos": [
      "Preposition"
    ],
    "level": "B1",
    "tr": "rağmen"
  },
  {
    "word": "dessert",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "tatlı"
  },
  {
    "word": "destination",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "riskleri"
  },
  {
    "word": "destroy",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "yıkmak"
  },
  {
    "word": "detail",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "detay"
  },
  {
    "word": "detailed",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "detaylı"
  },
  {
    "word": "detect",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "bulmak"
  },
  {
    "word": "detective",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "dedektif"
  },
  {
    "word": "determine",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "belirlemek"
  },
  {
    "word": "determined",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "belirlenen"
  },
  {
    "word": "develop",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "geliştirmek"
  },
  {
    "word": "development",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "gelişme"
  },
  {
    "word": "device",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "cihaz"
  },
  {
    "word": "diagram",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "diyagram"
  },
  {
    "word": "dialogue",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "diyalog"
  },
  {
    "word": "diamond",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "elmas"
  },
  {
    "word": "diary",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "günlük"
  },
  {
    "word": "dictionary",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "sözlük"
  },
  {
    "word": "die",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "ölmek"
  },
  {
    "word": "diet",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "diyet"
  },
  {
    "word": "difference",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "fark"
  },
  {
    "word": "different",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "farklı"
  },
  {
    "word": "differently",
    "pos": [
      "Adverb"
    ],
    "level": "A2",
    "tr": "farklı olarak"
  },
  {
    "word": "difficult",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "zor"
  },
  {
    "word": "difficulty",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "zorluk"
  },
  {
    "word": "dig",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "kazmak"
  },
  {
    "word": "digital",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "dijital"
  },
  {
    "word": "dinner",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "akşam yemegi"
  },
  {
    "word": "direct",
    "pos": [
      "Verb",
      "Adjective",
      "Adverb"
    ],
    "level": "A2",
    "tr": "direkt"
  },
  {
    "word": "direction",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "yön"
  },
  {
    "word": "directly",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "direkt olarak"
  },
  {
    "word": "director",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "yönetmen"
  },
  {
    "word": "dirt",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "kir"
  },
  {
    "word": "dirty",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "kirli"
  },
  {
    "word": "disadvantage",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "dezavantaj"
  },
  {
    "word": "disagree",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "katılmıyorum"
  },
  {
    "word": "disappear",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "kaybolmak"
  },
  {
    "word": "disappointed",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "hüsrana uğramış"
  },
  {
    "word": "disappointing",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "hayal kırıklığı"
  },
  {
    "word": "disaster",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "afet"
  },
  {
    "word": "discipline",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "disiplin"
  },
  {
    "word": "discount",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "indirim"
  },
  {
    "word": "discover",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "discover"
  },
  {
    "word": "discovery",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "keşif"
  },
  {
    "word": "discuss",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "tartışmak"
  },
  {
    "word": "discussion",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "tartışma"
  },
  {
    "word": "disease",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "hastalık"
  },
  {
    "word": "dish",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "tabak"
  },
  {
    "word": "dishonest",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "sahtekâr"
  },
  {
    "word": "disk",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "disk"
  },
  {
    "word": "dislike",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "Beğenmemek"
  },
  {
    "word": "dismiss",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "Reddet"
  },
  {
    "word": "display",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "Görüntüle"
  },
  {
    "word": "distance",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "mesafe"
  },
  {
    "word": "distribute",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "dağıtmak"
  },
  {
    "word": "distribution",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "dağıtım"
  },
  {
    "word": "district",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "ilçe"
  },
  {
    "word": "divide",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "bölmek"
  },
  {
    "word": "division",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "bölünme"
  },
  {
    "word": "divorced",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "boşanmış"
  },
  {
    "word": "do",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "değişik"
  },
  {
    "word": "doctor",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "doktor"
  },
  {
    "word": "document",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "belge"
  },
  {
    "word": "documentary",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "belgesel"
  },
  {
    "word": "dog",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "köpek"
  },
  {
    "word": "dollar",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "dolar"
  },
  {
    "word": "domestic",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "yerli"
  },
  {
    "word": "dominate",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "baskın"
  },
  {
    "word": "donate",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "donate"
  },
  {
    "word": "door",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "kapı"
  },
  {
    "word": "double",
    "pos": [
      "Verb",
      "Adjective",
      "Adverb",
      "Pronoun",
      "Determiner"
    ],
    "level": "A2",
    "tr": "çift"
  },
  {
    "word": "doubt",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "şüphe"
  },
  {
    "word": "down",
    "pos": [
      "Adverb",
      "Preposition"
    ],
    "level": "A1",
    "tr": "aşağı"
  },
  {
    "word": "download",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "indir"
  },
  {
    "word": "downstairs",
    "pos": [
      "Adjective",
      "Adverb"
    ],
    "level": "A1",
    "tr": "alt kat"
  },
  {
    "word": "downtown",
    "pos": [
      "Noun",
      "Adjective",
      "Adverb"
    ],
    "level": "A2",
    "tr": "şehir merkezi"
  },
  {
    "word": "downward",
    "pos": [
      "Adjective",
      "Adverb"
    ],
    "level": "B2",
    "tr": "aşağıya doğru"
  },
  {
    "word": "dozen",
    "pos": [
      "Noun",
      "Determiner"
    ],
    "level": "B2",
    "tr": "düzine"
  },
  {
    "word": "draft",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "taslak"
  },
  {
    "word": "drag",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "sürüklemek"
  },
  {
    "word": "drama",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "dram"
  },
  {
    "word": "dramatic",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "dramatik"
  },
  {
    "word": "draw",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "çizmek"
  },
  {
    "word": "drawing",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "çizim"
  },
  {
    "word": "dream",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "rüya"
  },
  {
    "word": "dress",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "elbise"
  },
  {
    "word": "dressed",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "giyinmiş"
  },
  {
    "word": "drink",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "İçmek"
  },
  {
    "word": "drive",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "sürücü"
  },
  {
    "word": "driver",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "sürücü"
  },
  {
    "word": "driving",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "sürme"
  },
  {
    "word": "drop",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "düşürmek"
  },
  {
    "word": "drug",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "uyuşturucu madde"
  },
  {
    "word": "drum",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "tambur"
  },
  {
    "word": "drunk",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "sarhoş"
  },
  {
    "word": "dry",
    "pos": [
      "Verb",
      "Adjective"
    ],
    "level": "A2",
    "tr": "kuru"
  },
  {
    "word": "due",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "nedeniyle"
  },
  {
    "word": "during",
    "pos": [
      "Preposition"
    ],
    "level": "A1",
    "tr": "sırasında"
  },
  {
    "word": "dust",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "toz"
  },
  {
    "word": "duty",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "görev"
  },
  {
    "word": "DVD",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "DVD"
  },
  {
    "word": "each",
    "pos": [
      "Adverb",
      "Pronoun",
      "Determiner"
    ],
    "level": "A1",
    "tr": "her biri"
  },
  {
    "word": "ear",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "kulak"
  },
  {
    "word": "early",
    "pos": [
      "Adjective",
      "Adverb"
    ],
    "level": "A1",
    "tr": "erken"
  },
  {
    "word": "earn",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "kazanmak"
  },
  {
    "word": "earth",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "Dünya"
  },
  {
    "word": "earthquake",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "deprem"
  },
  {
    "word": "easily",
    "pos": [
      "Adverb"
    ],
    "level": "A2",
    "tr": "kolayca"
  },
  {
    "word": "east",
    "pos": [
      "Noun",
      "Adjective",
      "Adverb"
    ],
    "level": "A1",
    "tr": "Doğu"
  },
  {
    "word": "eastern",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "doğu"
  },
  {
    "word": "easy",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "kolay"
  },
  {
    "word": "eat",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "yemek"
  },
  {
    "word": "economic",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "ekonomik"
  },
  {
    "word": "economy",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "ekonomi"
  },
  {
    "word": "edge",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "kenar"
  },
  {
    "word": "edit",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "düzenle"
  },
  {
    "word": "edition",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "baskı"
  },
  {
    "word": "editor",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "editör"
  },
  {
    "word": "educate",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "Eğitim vermek"
  },
  {
    "word": "educated",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "eğitimli"
  },
  {
    "word": "education",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "Eğitim"
  },
  {
    "word": "educational",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "eğitsel"
  },
  {
    "word": "effect",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "etki"
  },
  {
    "word": "effective",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "etkili"
  },
  {
    "word": "effectively",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "etkili bir şekilde"
  },
  {
    "word": "efficient",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "verimli"
  },
  {
    "word": "effort",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "çaba"
  },
  {
    "word": "egg",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Yumurta"
  },
  {
    "word": "eight",
    "pos": [
      "Other"
    ],
    "level": "A1",
    "tr": "sekiz"
  },
  {
    "word": "eighteen",
    "pos": [
      "Other"
    ],
    "level": "A1",
    "tr": "onsekiz"
  },
  {
    "word": "eighty",
    "pos": [
      "Other"
    ],
    "level": "A1",
    "tr": "seksen"
  },
  {
    "word": "either",
    "pos": [
      "Adverb",
      "Pronoun",
      "Determiner"
    ],
    "level": "A2",
    "tr": "ya"
  },
  {
    "word": "elderly",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "yaşlı"
  },
  {
    "word": "elect",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "seçilmiş"
  },
  {
    "word": "election",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "seçim"
  },
  {
    "word": "electric",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "elektrik"
  },
  {
    "word": "electrical",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "elektriksel"
  },
  {
    "word": "electricity",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "elektrik"
  },
  {
    "word": "electronic",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "elektronik"
  },
  {
    "word": "element",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "eleman"
  },
  {
    "word": "elephant",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "fil"
  },
  {
    "word": "elevator",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "asansör"
  },
  {
    "word": "eleven",
    "pos": [
      "Other"
    ],
    "level": "A1",
    "tr": "on bir"
  },
  {
    "word": "else",
    "pos": [
      "Adverb"
    ],
    "level": "A1",
    "tr": "Başka"
  },
  {
    "word": "elsewhere",
    "pos": [
      "Adverb"
    ],
    "level": "B2",
    "tr": "başka yerde"
  },
  {
    "word": "email",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "E-posta"
  },
  {
    "word": "embarrassed",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "mahçup"
  },
  {
    "word": "embarrassing",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "utandırıcı"
  },
  {
    "word": "emerge",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "ortaya çıkmak"
  },
  {
    "word": "emergency",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "acil Durum"
  },
  {
    "word": "emotion",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "duygu"
  },
  {
    "word": "emotional",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "duygusal"
  },
  {
    "word": "emphasis",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "vurgu"
  },
  {
    "word": "emphasize",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "vurgulamak"
  },
  {
    "word": "employ",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "kullanmak"
  },
  {
    "word": "employee",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "işçi"
  },
  {
    "word": "employer",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "işveren"
  },
  {
    "word": "employment",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "iş"
  },
  {
    "word": "empty",
    "pos": [
      "Verb",
      "Adjective"
    ],
    "level": "A2",
    "tr": "boş"
  },
  {
    "word": "enable",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "etkinleştirme"
  },
  {
    "word": "encounter",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "karşılaşma"
  },
  {
    "word": "encourage",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "teşvik etmek"
  },
  {
    "word": "end",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "son"
  },
  {
    "word": "ending",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "bitirme"
  },
  {
    "word": "enemy",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "düşman"
  },
  {
    "word": "energy",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "enerji"
  },
  {
    "word": "engage",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "Tut"
  },
  {
    "word": "engaged",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "nişanlı"
  },
  {
    "word": "engine",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "motor"
  },
  {
    "word": "engineer",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "mühendis"
  },
  {
    "word": "engineering",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "mühendislik"
  },
  {
    "word": "enhance",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "yükseltmek"
  },
  {
    "word": "enjoy",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "zevk almak"
  },
  {
    "word": "enormous",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "muazzam"
  },
  {
    "word": "enough",
    "pos": [
      "Adverb",
      "Pronoun",
      "Determiner"
    ],
    "level": "A1",
    "tr": "yeter"
  },
  {
    "word": "ensure",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "sağlamak"
  },
  {
    "word": "enter",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "giriş"
  },
  {
    "word": "entertain",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "eğlendirmek"
  },
  {
    "word": "entertainment",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "eğlence"
  },
  {
    "word": "enthusiasm",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "coşku"
  },
  {
    "word": "enthusiastic",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "hevesli"
  },
  {
    "word": "entire",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "tüm"
  },
  {
    "word": "entirely",
    "pos": [
      "Adverb"
    ],
    "level": "B2",
    "tr": "Baştan sona"
  },
  {
    "word": "entrance",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "giriş"
  },
  {
    "word": "entry",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "giriş"
  },
  {
    "word": "environment",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "çevre"
  },
  {
    "word": "environmental",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "çevre"
  },
  {
    "word": "episode",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "bölüm"
  },
  {
    "word": "equal",
    "pos": [
      "Noun",
      "Verb",
      "Adjective"
    ],
    "level": "B1",
    "tr": "eşit"
  },
  {
    "word": "equally",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "aynı derecede"
  },
  {
    "word": "equipment",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "ekipman"
  },
  {
    "word": "error",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "hata"
  },
  {
    "word": "escape",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "kaçış"
  },
  {
    "word": "especially",
    "pos": [
      "Adverb"
    ],
    "level": "A2",
    "tr": "özellikle"
  },
  {
    "word": "essay",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "makale"
  },
  {
    "word": "essential",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "gerekli"
  },
  {
    "word": "establish",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "kurmak"
  },
  {
    "word": "estate",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "arazi"
  },
  {
    "word": "estimate",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "tahmin"
  },
  {
    "word": "ethical",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "etik"
  },
  {
    "word": "euro",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "euro"
  },
  {
    "word": "evaluate",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "değerlendirme (evaluation)"
  },
  {
    "word": "even",
    "pos": [
      "Adjective",
      "Adverb"
    ],
    "level": "A1",
    "tr": "hatta"
  },
  {
    "word": "evening",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "akşam"
  },
  {
    "word": "event",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Etkinlik"
  },
  {
    "word": "eventually",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "Sonuçta"
  },
  {
    "word": "ever",
    "pos": [
      "Adverb"
    ],
    "level": "A1",
    "tr": "hiç"
  },
  {
    "word": "every",
    "pos": [
      "Determiner"
    ],
    "level": "A1",
    "tr": "her"
  },
  {
    "word": "everybody",
    "pos": [
      "Pronoun"
    ],
    "level": "A1",
    "tr": "herkes"
  },
  {
    "word": "everyday",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "her gün"
  },
  {
    "word": "everyone",
    "pos": [
      "Pronoun"
    ],
    "level": "A1",
    "tr": "herkes"
  },
  {
    "word": "everything",
    "pos": [
      "Pronoun"
    ],
    "level": "A1",
    "tr": "her şey"
  },
  {
    "word": "everywhere",
    "pos": [
      "Adverb"
    ],
    "level": "A2",
    "tr": "her yerde"
  },
  {
    "word": "evidence",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "kanıt"
  },
  {
    "word": "evil",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "B2",
    "tr": "kötülük"
  },
  {
    "word": "exact",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "kesin"
  },
  {
    "word": "exactly",
    "pos": [
      "Adverb"
    ],
    "level": "A2",
    "tr": "kesinlikle"
  },
  {
    "word": "exam",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "sınav"
  },
  {
    "word": "examination",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "sınav"
  },
  {
    "word": "examine",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "muayene etmek"
  },
  {
    "word": "example",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "misal"
  },
  {
    "word": "excellent",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "mükemmel"
  },
  {
    "word": "except",
    "pos": [
      "Preposition",
      "Conjunction"
    ],
    "level": "A2",
    "tr": "dışında"
  },
  {
    "word": "exchange",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "değiş tokuş"
  },
  {
    "word": "excited",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "uyarılmış"
  },
  {
    "word": "excitement",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "heyecan"
  },
  {
    "word": "exciting",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "heyecan verici"
  },
  {
    "word": "excuse",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "bahane"
  },
  {
    "word": "executive",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "B2",
    "tr": "yönetici"
  },
  {
    "word": "exercise",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "egzersiz yapmak"
  },
  {
    "word": "exhibit",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "sergi"
  },
  {
    "word": "exhibition",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "sergi"
  },
  {
    "word": "exist",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "var olmak"
  },
  {
    "word": "existence",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "varoluş"
  },
  {
    "word": "exit",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "çıkış"
  },
  {
    "word": "expand",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "genişletmek"
  },
  {
    "word": "expect",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "beklemek"
  },
  {
    "word": "expectation",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "beklenti"
  },
  {
    "word": "expected",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "beklenen"
  },
  {
    "word": "expense",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "gider"
  },
  {
    "word": "expensive",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "pahalı"
  },
  {
    "word": "experience",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "deneyim"
  },
  {
    "word": "experienced",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "Tecrübeli"
  },
  {
    "word": "experiment",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "Deney"
  },
  {
    "word": "expert",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A2",
    "tr": "uzman"
  },
  {
    "word": "explain",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "açıklamak"
  },
  {
    "word": "explanation",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "açıklama"
  },
  {
    "word": "explode",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "patlamak"
  },
  {
    "word": "exploration",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "arama"
  },
  {
    "word": "explore",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "keşfetmek"
  },
  {
    "word": "explosion",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "patlama"
  },
  {
    "word": "export",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "ihracat"
  },
  {
    "word": "expose",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "maruz bırakmak"
  },
  {
    "word": "express",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "ekspres"
  },
  {
    "word": "expression",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "ifade"
  },
  {
    "word": "extend",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "uzatmak"
  },
  {
    "word": "extent",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "derece"
  },
  {
    "word": "external",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "external"
  },
  {
    "word": "extra",
    "pos": [
      "Noun",
      "Adjective",
      "Adverb"
    ],
    "level": "A1",
    "tr": "ekstra"
  },
  {
    "word": "extraordinary",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "olağanüstü"
  },
  {
    "word": "extreme",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A2",
    "tr": "aşırı"
  },
  {
    "word": "extremely",
    "pos": [
      "Adverb"
    ],
    "level": "A2",
    "tr": "son derece"
  },
  {
    "word": "eye",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "göz"
  },
  {
    "word": "face",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "yüz"
  },
  {
    "word": "facility",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "tesis"
  },
  {
    "word": "fact",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "gerçek"
  },
  {
    "word": "factor",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "faktör"
  },
  {
    "word": "factory",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "fabrika"
  },
  {
    "word": "fail",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "başarısız"
  },
  {
    "word": "failure",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "başarısızlık"
  },
  {
    "word": "fair",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "fuar"
  },
  {
    "word": "fairly",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "oldukça"
  },
  {
    "word": "faith",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "inanç"
  },
  {
    "word": "fall",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "sonbahar"
  },
  {
    "word": "false",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "true"
  },
  {
    "word": "familiar",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "tanıdık"
  },
  {
    "word": "family",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A1",
    "tr": "aile"
  },
  {
    "word": "famous",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "tanınmış"
  },
  {
    "word": "fan",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "yelpaze"
  },
  {
    "word": "fancy",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "fantezi"
  },
  {
    "word": "fantastic",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "fantastik"
  },
  {
    "word": "far",
    "pos": [
      "Adjective",
      "Adverb"
    ],
    "level": "A1",
    "tr": "Irak"
  },
  {
    "word": "farm",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "Çiftlik"
  },
  {
    "word": "farmer",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "çiftçi"
  },
  {
    "word": "farming",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "tarım"
  },
  {
    "word": "fascinating",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "büyüleyici"
  },
  {
    "word": "fashion",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "moda"
  },
  {
    "word": "fashionable",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "moda"
  },
  {
    "word": "fast",
    "pos": [
      "Adjective",
      "Adverb"
    ],
    "level": "A1",
    "tr": "hızlı"
  },
  {
    "word": "fasten",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "bağlamak"
  },
  {
    "word": "fat",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A1",
    "tr": "şişman"
  },
  {
    "word": "father",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "baba"
  },
  {
    "word": "fault",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "hata"
  },
  {
    "word": "favor",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "i̇yilik?"
  },
  {
    "word": "favorite",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A1",
    "tr": "favori"
  },
  {
    "word": "fear",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "korku"
  },
  {
    "word": "feather",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "tüy"
  },
  {
    "word": "feature",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "özellik"
  },
  {
    "word": "February",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Şubat"
  },
  {
    "word": "federal",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "federal"
  },
  {
    "word": "fee",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "ücret"
  },
  {
    "word": "feed",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "besleme"
  },
  {
    "word": "feedback",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "geribildirim"
  },
  {
    "word": "feel",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "hissetmek"
  },
  {
    "word": "feeling",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "duygu"
  },
  {
    "word": "fellow",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "dost"
  },
  {
    "word": "female",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A2",
    "tr": "kadın"
  },
  {
    "word": "fence",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "çit"
  },
  {
    "word": "festival",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Festival"
  },
  {
    "word": "fever",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "ateş"
  },
  {
    "word": "few",
    "pos": [
      "Adjective",
      "Pronoun",
      "Determiner"
    ],
    "level": "A1",
    "tr": "az"
  },
  {
    "word": "fiction",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "kurgu"
  },
  {
    "word": "field",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "alan"
  },
  {
    "word": "fifteen",
    "pos": [
      "Other"
    ],
    "level": "A1",
    "tr": "onbeş"
  },
  {
    "word": "fifth",
    "pos": [
      "Other"
    ],
    "level": "A1",
    "tr": "beşinci"
  },
  {
    "word": "fifty",
    "pos": [
      "Other"
    ],
    "level": "A1",
    "tr": "elli"
  },
  {
    "word": "fight",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "kavga"
  },
  {
    "word": "fighting",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "savaş"
  },
  {
    "word": "figure",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "şekil"
  },
  {
    "word": "file",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "dosya"
  },
  {
    "word": "fill",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "dolgu"
  },
  {
    "word": "film",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "film"
  },
  {
    "word": "final",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A1",
    "tr": "nihai"
  },
  {
    "word": "finally",
    "pos": [
      "Adverb"
    ],
    "level": "A2",
    "tr": "en sonunda"
  },
  {
    "word": "finance",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "maliye"
  },
  {
    "word": "financial",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "parasal"
  },
  {
    "word": "find",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "bulmak"
  },
  {
    "word": "finding",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "buluntu"
  },
  {
    "word": "fine",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "ince"
  },
  {
    "word": "finger",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "parmak"
  },
  {
    "word": "finish",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "bitiş"
  },
  {
    "word": "fire",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "ateş"
  },
  {
    "word": "firm",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "firma"
  },
  {
    "word": "first",
    "pos": [
      "Noun",
      "Adverb",
      "Determiner"
    ],
    "level": "A1",
    "tr": "ilk"
  },
  {
    "word": "fish",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "balık"
  },
  {
    "word": "fishing",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "Balık tutma"
  },
  {
    "word": "fit",
    "pos": [
      "Verb",
      "Adjective"
    ],
    "level": "A2",
    "tr": "Uygun"
  },
  {
    "word": "fitness",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "spor"
  },
  {
    "word": "five",
    "pos": [
      "Other"
    ],
    "level": "A1",
    "tr": "beş"
  },
  {
    "word": "fix",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "düzeltme"
  },
  {
    "word": "fixed",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "sabit"
  },
  {
    "word": "flag",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "bayrak"
  },
  {
    "word": "flame",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "alev"
  },
  {
    "word": "flash",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "flaş"
  },
  {
    "word": "flat",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "düz"
  },
  {
    "word": "flexible",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "esnek"
  },
  {
    "word": "flight",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "uçuş"
  },
  {
    "word": "float",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "şamandıra"
  },
  {
    "word": "flood",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "sel"
  },
  {
    "word": "floor",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "zemin"
  },
  {
    "word": "flour",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "un"
  },
  {
    "word": "flow",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "akış"
  },
  {
    "word": "flower",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "çiçek"
  },
  {
    "word": "flu",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "grip"
  },
  {
    "word": "fly",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "uçmak"
  },
  {
    "word": "flying",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A2",
    "tr": "uçan"
  },
  {
    "word": "focus",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "odak"
  },
  {
    "word": "fold",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "kat"
  },
  {
    "word": "folding",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "katlama"
  },
  {
    "word": "folk",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "B1",
    "tr": "ahali"
  },
  {
    "word": "follow",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "takip et"
  },
  {
    "word": "following",
    "pos": [
      "Noun",
      "Adjective",
      "Preposition"
    ],
    "level": "A2",
    "tr": "takip etme"
  },
  {
    "word": "food",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Gıda"
  },
  {
    "word": "foot",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "ayak"
  },
  {
    "word": "football",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Futbol"
  },
  {
    "word": "for",
    "pos": [
      "Preposition"
    ],
    "level": "A1",
    "tr": "için"
  },
  {
    "word": "force",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "güç"
  },
  {
    "word": "foreign",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "Dış"
  },
  {
    "word": "forest",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "orman"
  },
  {
    "word": "forever",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "sonsuza dek"
  },
  {
    "word": "forget",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "unutmak"
  },
  {
    "word": "forgive",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "affetmek"
  },
  {
    "word": "fork",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "çatal"
  },
  {
    "word": "form",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "form"
  },
  {
    "word": "formal",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "biçimsel"
  },
  {
    "word": "former",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "eski"
  },
  {
    "word": "fortunately",
    "pos": [
      "Adverb"
    ],
    "level": "A2",
    "tr": "neyse ki,"
  },
  {
    "word": "fortune",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "servet"
  },
  {
    "word": "forty",
    "pos": [
      "Other"
    ],
    "level": "A1",
    "tr": "kırk"
  },
  {
    "word": "forward",
    "pos": [
      "Adjective",
      "Adverb"
    ],
    "level": "A2",
    "tr": "ileri"
  },
  {
    "word": "found",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "bulundu"
  },
  {
    "word": "four",
    "pos": [
      "Other"
    ],
    "level": "A1",
    "tr": "dört"
  },
  {
    "word": "fourteen",
    "pos": [
      "Other"
    ],
    "level": "A1",
    "tr": "on dört"
  },
  {
    "word": "fourth",
    "pos": [
      "Other"
    ],
    "level": "A1",
    "tr": "dördüncü"
  },
  {
    "word": "frame",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "çerçeve"
  },
  {
    "word": "free",
    "pos": [
      "Verb",
      "Adjective",
      "Adverb"
    ],
    "level": "A1",
    "tr": "Bedava"
  },
  {
    "word": "freedom",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "özgürlük"
  },
  {
    "word": "freeze",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "donmak"
  },
  {
    "word": "frequency",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "frekans"
  },
  {
    "word": "frequently",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "sık sık"
  },
  {
    "word": "fresh",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "taze"
  },
  {
    "word": "Friday",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Cuma"
  },
  {
    "word": "friend",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "arkadaş"
  },
  {
    "word": "friendly",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "arkadaş canlısı"
  },
  {
    "word": "friendship",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "dostluk"
  },
  {
    "word": "frighten",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "korkutmak"
  },
  {
    "word": "frightened",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "korkmuş"
  },
  {
    "word": "frightening",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "korkutucu"
  },
  {
    "word": "frog",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "kurbağa"
  },
  {
    "word": "from",
    "pos": [
      "Preposition"
    ],
    "level": "A1",
    "tr": "itibaren"
  },
  {
    "word": "front",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A1",
    "tr": "ön"
  },
  {
    "word": "frozen",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "dondurulmuş"
  },
  {
    "word": "fruit",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "meyve"
  },
  {
    "word": "fry",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "kızartmak"
  },
  {
    "word": "fuel",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "yakıt"
  },
  {
    "word": "full",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "tam"
  },
  {
    "word": "fully",
    "pos": [
      "Adverb"
    ],
    "level": "B2",
    "tr": "tamamen"
  },
  {
    "word": "fun",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A1",
    "tr": "eğlence"
  },
  {
    "word": "function",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "fonksiyon"
  },
  {
    "word": "fund",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "fon, sermaye"
  },
  {
    "word": "fundamental",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "temel"
  },
  {
    "word": "funding",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "finansman"
  },
  {
    "word": "funny",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "komik"
  },
  {
    "word": "fur",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "kürk"
  },
  {
    "word": "furniture",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "mobilya"
  },
  {
    "word": "further",
    "pos": [
      "Adjective",
      "Adverb"
    ],
    "level": "A2",
    "tr": "Daha ileri"
  },
  {
    "word": "furthermore",
    "pos": [
      "Adverb"
    ],
    "level": "B2",
    "tr": "baska bir gorus"
  },
  {
    "word": "future",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A1",
    "tr": "gelecek"
  },
  {
    "word": "gain",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "kazanç"
  },
  {
    "word": "gallery",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "galeri"
  },
  {
    "word": "game",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "oyun"
  },
  {
    "word": "gang",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "gang"
  },
  {
    "word": "gap",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "boşluk"
  },
  {
    "word": "garage",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "garaj"
  },
  {
    "word": "garbage",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "çöp"
  },
  {
    "word": "garden",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Bahçe"
  },
  {
    "word": "gas",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "gaz"
  },
  {
    "word": "gate",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "kapı"
  },
  {
    "word": "gather",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "toplamak"
  },
  {
    "word": "general",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "genel"
  },
  {
    "word": "generally",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "genellikle"
  },
  {
    "word": "generate",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "üretmek"
  },
  {
    "word": "generation",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "nesil"
  },
  {
    "word": "generous",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "cömert"
  },
  {
    "word": "genre",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "tür"
  },
  {
    "word": "gentle",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "nazik"
  },
  {
    "word": "gentleman",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "beyefendi"
  },
  {
    "word": "geography",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "coğrafya"
  },
  {
    "word": "get",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "almak"
  },
  {
    "word": "ghost",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "gölge"
  },
  {
    "word": "giant",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "B1",
    "tr": "dev"
  },
  {
    "word": "gift",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "hediye"
  },
  {
    "word": "girl",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "kız"
  },
  {
    "word": "girlfriend",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "kız arkadaşı"
  },
  {
    "word": "give",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "vermek"
  },
  {
    "word": "glad",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "memnun"
  },
  {
    "word": "glass",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "bardak"
  },
  {
    "word": "global",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "global"
  },
  {
    "word": "glove",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "eldiven"
  },
  {
    "word": "go",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "Git"
  },
  {
    "word": "goal",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "hedef"
  },
  {
    "word": "god",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "Tanrı"
  },
  {
    "word": "gold",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A2",
    "tr": "altın"
  },
  {
    "word": "golf",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "golf"
  },
  {
    "word": "good",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A1",
    "tr": "iyi"
  },
  {
    "word": "goodbye",
    "pos": [
      "Noun",
      "Exclamation"
    ],
    "level": "A1",
    "tr": "Güle güle"
  },
  {
    "word": "goods",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "mal"
  },
  {
    "word": "govern",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "yönetmek"
  },
  {
    "word": "government",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "hükümet"
  },
  {
    "word": "governor",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "Vali"
  },
  {
    "word": "grab",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "kapmak"
  },
  {
    "word": "grade",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "sınıf"
  },
  {
    "word": "gradually",
    "pos": [
      "Adverb"
    ],
    "level": "B2",
    "tr": "kademeli olarak"
  },
  {
    "word": "graduate",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "mezun olmak"
  },
  {
    "word": "grain",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "tane"
  },
  {
    "word": "grand",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "ulu"
  },
  {
    "word": "grandfather",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Büyük baba"
  },
  {
    "word": "grandmother",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Nene"
  },
  {
    "word": "grandparent",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "büyükbaba veya büyükanne"
  },
  {
    "word": "grant",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "hibe"
  },
  {
    "word": "grass",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "çimen"
  },
  {
    "word": "grateful",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "minnettar"
  },
  {
    "word": "gray",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A1",
    "tr": "gri"
  },
  {
    "word": "great",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "harika"
  },
  {
    "word": "green",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A1",
    "tr": "yeşil"
  },
  {
    "word": "greet",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "selamlamak"
  },
  {
    "word": "grocery",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "Bakkal"
  },
  {
    "word": "ground",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "zemin"
  },
  {
    "word": "group",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "grup"
  },
  {
    "word": "grow",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "büyümek"
  },
  {
    "word": "growth",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "büyüme"
  },
  {
    "word": "guarantee",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "garanti"
  },
  {
    "word": "guard",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "bekçi"
  },
  {
    "word": "guess",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "tahmin"
  },
  {
    "word": "guest",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "misafir"
  },
  {
    "word": "guide",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "kılavuz"
  },
  {
    "word": "guilty",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "suçlu"
  },
  {
    "word": "guitar",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "gitar"
  },
  {
    "word": "gun",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "tabanca"
  },
  {
    "word": "guy",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "insan"
  },
  {
    "word": "gym",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "jimnastik"
  },
  {
    "word": "habit",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "alışkanlık"
  },
  {
    "word": "hair",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "saç"
  },
  {
    "word": "half",
    "pos": [
      "Noun",
      "Adverb",
      "Pronoun",
      "Determiner"
    ],
    "level": "A1",
    "tr": "yarım"
  },
  {
    "word": "hall",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "salon"
  },
  {
    "word": "hand",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "el"
  },
  {
    "word": "handle",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "üstesinden gelmek"
  },
  {
    "word": "hang",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "asmak"
  },
  {
    "word": "happen",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "olmak"
  },
  {
    "word": "happily",
    "pos": [
      "Adverb"
    ],
    "level": "A2",
    "tr": "mutlulukla"
  },
  {
    "word": "happiness",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "mutluluk"
  },
  {
    "word": "happy",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "mutlu"
  },
  {
    "word": "hard",
    "pos": [
      "Adjective",
      "Adverb"
    ],
    "level": "A1",
    "tr": "zor"
  },
  {
    "word": "hardly",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "zorlukla"
  },
  {
    "word": "harm",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "zarar"
  },
  {
    "word": "harmful",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "zararlı"
  },
  {
    "word": "hat",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "şapka"
  },
  {
    "word": "hate",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "nefret"
  },
  {
    "word": "have",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "Sahip olmak"
  },
  {
    "word": "have to modal",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "modal olmak zorunda"
  },
  {
    "word": "he",
    "pos": [
      "Pronoun"
    ],
    "level": "A1",
    "tr": "o"
  },
  {
    "word": "head",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "kafa"
  },
  {
    "word": "headache",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "baş ağrısı"
  },
  {
    "word": "headline",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "başlık"
  },
  {
    "word": "health",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "sağlık"
  },
  {
    "word": "healthy",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "sağlıklı"
  },
  {
    "word": "hear",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "duymak"
  },
  {
    "word": "hearing",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "işitme"
  },
  {
    "word": "heart",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "kalp"
  },
  {
    "word": "heat",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "sıcaklık"
  },
  {
    "word": "heating",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "ısıtma"
  },
  {
    "word": "heaven",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "cennet"
  },
  {
    "word": "heavily",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "ağır şekilde"
  },
  {
    "word": "heavy",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "ağır"
  },
  {
    "word": "heel",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "topuk"
  },
  {
    "word": "height",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "yükseklik"
  },
  {
    "word": "helicopter",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "helikopter [i ]"
  },
  {
    "word": "hell",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "cehennem"
  },
  {
    "word": "hello",
    "pos": [
      "Noun",
      "Exclamation"
    ],
    "level": "A1",
    "tr": "Merhaba"
  },
  {
    "word": "help",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "Yardım"
  },
  {
    "word": "helpful",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "faydalı"
  },
  {
    "word": "her",
    "pos": [
      "Pronoun",
      "Determiner"
    ],
    "level": "A1",
    "tr": "ona"
  },
  {
    "word": "here",
    "pos": [
      "Adverb"
    ],
    "level": "A1",
    "tr": "İşte"
  },
  {
    "word": "hero",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "kahraman"
  },
  {
    "word": "hers",
    "pos": [
      "Pronoun"
    ],
    "level": "A2",
    "tr": "onunki"
  },
  {
    "word": "herself",
    "pos": [
      "Pronoun"
    ],
    "level": "A2",
    "tr": "kendini"
  },
  {
    "word": "hesitate",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "tereddüt"
  },
  {
    "word": "hey",
    "pos": [
      "Exclamation"
    ],
    "level": "A1",
    "tr": "hey."
  },
  {
    "word": "hi",
    "pos": [
      "Exclamation"
    ],
    "level": "A1",
    "tr": "Selam"
  },
  {
    "word": "hide",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "saklamak"
  },
  {
    "word": "high",
    "pos": [
      "Noun",
      "Adjective",
      "Adverb"
    ],
    "level": "A1",
    "tr": "yüksek"
  },
  {
    "word": "highlight",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "vurgulamak"
  },
  {
    "word": "highly",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "büyük ölçüde"
  },
  {
    "word": "highway",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "karayolu"
  },
  {
    "word": "hill",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "Tepe"
  },
  {
    "word": "him",
    "pos": [
      "Pronoun"
    ],
    "level": "A1",
    "tr": "onu"
  },
  {
    "word": "himself",
    "pos": [
      "Pronoun"
    ],
    "level": "A2",
    "tr": "kendisi"
  },
  {
    "word": "hire",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "kiralama"
  },
  {
    "word": "his",
    "pos": [
      "Pronoun",
      "Determiner"
    ],
    "level": "A1",
    "tr": "onun"
  },
  {
    "word": "historic",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "tarihi"
  },
  {
    "word": "historical",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "tarihi"
  },
  {
    "word": "history",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Tarih"
  },
  {
    "word": "hit",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "isabet"
  },
  {
    "word": "hobby",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "hobi"
  },
  {
    "word": "hockey",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "hokey"
  },
  {
    "word": "hold",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "ambar"
  },
  {
    "word": "hole",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "delik"
  },
  {
    "word": "holiday",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "tatil"
  },
  {
    "word": "hollow",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "oyuk"
  },
  {
    "word": "holy",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "kutsal"
  },
  {
    "word": "home",
    "pos": [
      "Noun",
      "Adjective",
      "Adverb"
    ],
    "level": "A1",
    "tr": "ev"
  },
  {
    "word": "homework",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "ödev"
  },
  {
    "word": "honest",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "dürüst"
  },
  {
    "word": "honor",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "nişan"
  },
  {
    "word": "hope",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "umut"
  },
  {
    "word": "horrible",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "korkunç"
  },
  {
    "word": "horror",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "korku"
  },
  {
    "word": "horse",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "at"
  },
  {
    "word": "hospital",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "hastane"
  },
  {
    "word": "host",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "evsahibi"
  },
  {
    "word": "hot",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "Sıcak"
  },
  {
    "word": "hotel",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "otel"
  },
  {
    "word": "hour",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "saat"
  },
  {
    "word": "house",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "ev"
  },
  {
    "word": "household",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "ev halkı"
  },
  {
    "word": "housing",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "Konut"
  },
  {
    "word": "how",
    "pos": [
      "Adverb"
    ],
    "level": "A1",
    "tr": "Nasıl"
  },
  {
    "word": "however",
    "pos": [
      "Adverb"
    ],
    "level": "A1",
    "tr": "ancak"
  },
  {
    "word": "huge",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "Kocaman"
  },
  {
    "word": "human",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A2",
    "tr": "insan"
  },
  {
    "word": "humor",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "mizah"
  },
  {
    "word": "humorous",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "nükteli, komik"
  },
  {
    "word": "hundred",
    "pos": [
      "Other"
    ],
    "level": "A1",
    "tr": "yüz"
  },
  {
    "word": "hungry",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "aç"
  },
  {
    "word": "hunt",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "avlanmak"
  },
  {
    "word": "hunting",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "avcılık"
  },
  {
    "word": "hurricane",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "kasırga"
  },
  {
    "word": "hurry",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "acele"
  },
  {
    "word": "hurt",
    "pos": [
      "Noun",
      "Verb",
      "Adjective"
    ],
    "level": "A2",
    "tr": "canını yakmak"
  },
  {
    "word": "husband",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "koca"
  },
  {
    "word": "ice",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "buz"
  },
  {
    "word": "ice cream",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "dondurma"
  },
  {
    "word": "idea",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Fikir"
  },
  {
    "word": "ideal",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A2",
    "tr": "ideal"
  },
  {
    "word": "identify",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "belirlemek"
  },
  {
    "word": "identity",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "Kimlik"
  },
  {
    "word": "if",
    "pos": [
      "Conjunction"
    ],
    "level": "A1",
    "tr": "Eğer"
  },
  {
    "word": "ignore",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "göz ardı etmek"
  },
  {
    "word": "ill",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "hasta"
  },
  {
    "word": "illegal",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "yasadışı"
  },
  {
    "word": "illness",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "hastalık"
  },
  {
    "word": "illustrate",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "gözünde canlandırmak"
  },
  {
    "word": "illustration",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "örnek"
  },
  {
    "word": "image",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "görüntü"
  },
  {
    "word": "imaginary",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "hayali"
  },
  {
    "word": "imagination",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "hayal gücü"
  },
  {
    "word": "imagine",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "hayal etmek"
  },
  {
    "word": "immediate",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "acil"
  },
  {
    "word": "immediately",
    "pos": [
      "Adverb"
    ],
    "level": "A2",
    "tr": "hemen"
  },
  {
    "word": "immigrant",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "göçmen"
  },
  {
    "word": "impact",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "etki"
  },
  {
    "word": "impatient",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "sabırsız"
  },
  {
    "word": "imply",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "ima etmek"
  },
  {
    "word": "import",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "ithalat"
  },
  {
    "word": "importance",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "önem"
  },
  {
    "word": "important",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "önemli"
  },
  {
    "word": "impose",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "empoze etmek"
  },
  {
    "word": "impossible",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "imkansız"
  },
  {
    "word": "impress",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "etkilemek"
  },
  {
    "word": "impressed",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "etkilendim"
  },
  {
    "word": "impression",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "izlenim"
  },
  {
    "word": "impressive",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "etkileyici"
  },
  {
    "word": "improve",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "iyileştirmek"
  },
  {
    "word": "improvement",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "Gelişme"
  },
  {
    "word": "in",
    "pos": [
      "Adverb",
      "Preposition"
    ],
    "level": "A1",
    "tr": "içinde"
  },
  {
    "word": "inch",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "inç"
  },
  {
    "word": "incident",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "olay"
  },
  {
    "word": "include",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "Dahil etmek"
  },
  {
    "word": "included",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "dahil"
  },
  {
    "word": "including",
    "pos": [
      "Preposition"
    ],
    "level": "A2",
    "tr": "dahil olmak üzere"
  },
  {
    "word": "income",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "Gelir"
  },
  {
    "word": "increase",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "artırmak"
  },
  {
    "word": "increasingly",
    "pos": [
      "Adverb"
    ],
    "level": "B2",
    "tr": "giderek"
  },
  {
    "word": "incredible",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "inanılmaz"
  },
  {
    "word": "incredibly",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "inanılmaz bir şekilde"
  },
  {
    "word": "indeed",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "aslında"
  },
  {
    "word": "independent",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "bağımsız"
  },
  {
    "word": "indicate",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "belirtmek"
  },
  {
    "word": "indirect",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "dolaylı"
  },
  {
    "word": "individual",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A2",
    "tr": "bireysel"
  },
  {
    "word": "indoor",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "kapalı"
  },
  {
    "word": "indoors",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "içeriye"
  },
  {
    "word": "industrial",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "Sanayi"
  },
  {
    "word": "industry",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "sanayi"
  },
  {
    "word": "infection",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "enfeksiyon"
  },
  {
    "word": "influence",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "etkilemek"
  },
  {
    "word": "inform",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "bilgi vermek"
  },
  {
    "word": "informal",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "resmi olmayan"
  },
  {
    "word": "information",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "bilgi"
  },
  {
    "word": "ingredient",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "bileşen"
  },
  {
    "word": "initial",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "ilk"
  },
  {
    "word": "initially",
    "pos": [
      "Adverb"
    ],
    "level": "B2",
    "tr": "başlangıçta"
  },
  {
    "word": "initiative",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "girişim"
  },
  {
    "word": "injure",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "yaralamıyorum"
  },
  {
    "word": "injured",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "yaralı"
  },
  {
    "word": "injury",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "yaralanma"
  },
  {
    "word": "inner",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "iç"
  },
  {
    "word": "innocent",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "masum"
  },
  {
    "word": "inquiry",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "tahkikat"
  },
  {
    "word": "insect",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "böcek"
  },
  {
    "word": "inside",
    "pos": [
      "Noun",
      "Adjective",
      "Adverb",
      "Preposition"
    ],
    "level": "A2",
    "tr": "içeride"
  },
  {
    "word": "insight",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "içyüzünü anlama"
  },
  {
    "word": "insist",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "ısrar etmek"
  },
  {
    "word": "inspire",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "ilham vermek"
  },
  {
    "word": "install",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "Yüklemek"
  },
  {
    "word": "instance",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "örnek"
  },
  {
    "word": "instead",
    "pos": [
      "Adverb"
    ],
    "level": "A2",
    "tr": "yerine"
  },
  {
    "word": "institute",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "enstitü"
  },
  {
    "word": "institution",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "kurum"
  },
  {
    "word": "instruction",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "talimat"
  },
  {
    "word": "instructor",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "eğitmen"
  },
  {
    "word": "instrument",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "müzik aleti"
  },
  {
    "word": "insurance",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "sigorta"
  },
  {
    "word": "intelligence",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "zeka"
  },
  {
    "word": "intelligent",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "akıllı"
  },
  {
    "word": "intend",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "niyet etmek"
  },
  {
    "word": "intended",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "istenilen"
  },
  {
    "word": "intense",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "<g id=\"1\">dokunmadan </g><g id=\"2\">kulağa takılan</g>"
  },
  {
    "word": "intention",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "niyet"
  },
  {
    "word": "interest",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "faiz"
  },
  {
    "word": "interested",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "Ilgilenen"
  },
  {
    "word": "interesting",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "ilginç"
  },
  {
    "word": "internal",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "iç"
  },
  {
    "word": "international",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "Uluslararası"
  },
  {
    "word": "internet",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Internet"
  },
  {
    "word": "interpret",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "yorumlamak"
  },
  {
    "word": "interrupt",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "kesmek"
  },
  {
    "word": "interview",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "röportaj"
  },
  {
    "word": "into",
    "pos": [
      "Preposition"
    ],
    "level": "A1",
    "tr": "içine"
  },
  {
    "word": "introduce",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "takdim etmek"
  },
  {
    "word": "introduction",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "Giriş"
  },
  {
    "word": "invent",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "icat etmek"
  },
  {
    "word": "invention",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "icat"
  },
  {
    "word": "invest",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "Invest"
  },
  {
    "word": "investigate",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "incelemek"
  },
  {
    "word": "investigation",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "soruşturma"
  },
  {
    "word": "investment",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "yatırım"
  },
  {
    "word": "invitation",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "davetiye"
  },
  {
    "word": "invite",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "Davet et"
  },
  {
    "word": "involve",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "dahil"
  },
  {
    "word": "involved",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "yer"
  },
  {
    "word": "iron",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "Demir"
  },
  {
    "word": "island",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "ada"
  },
  {
    "word": "issue",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "sorun"
  },
  {
    "word": "IT",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "o"
  },
  {
    "word": "it",
    "pos": [
      "Pronoun"
    ],
    "level": "A1",
    "tr": "o"
  },
  {
    "word": "item",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "madde"
  },
  {
    "word": "its",
    "pos": [
      "Determiner"
    ],
    "level": "A1",
    "tr": "onun"
  },
  {
    "word": "itself",
    "pos": [
      "Pronoun"
    ],
    "level": "A2",
    "tr": "kendisi"
  },
  {
    "word": "jacket",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "ceket"
  },
  {
    "word": "jam",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "reçel"
  },
  {
    "word": "January",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Ocak"
  },
  {
    "word": "jazz",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "caz"
  },
  {
    "word": "jeans",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "kot"
  },
  {
    "word": "jewelry",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "kuyumculuk"
  },
  {
    "word": "job",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "iş"
  },
  {
    "word": "join",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "katılmak"
  },
  {
    "word": "joke",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "şaka"
  },
  {
    "word": "journal",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "günlük"
  },
  {
    "word": "journalist",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "gazeteci"
  },
  {
    "word": "journey",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "seyahat"
  },
  {
    "word": "joy",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "sevinç"
  },
  {
    "word": "judge",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "hakim"
  },
  {
    "word": "judgment",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "karar"
  },
  {
    "word": "juice",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Meyve suyu"
  },
  {
    "word": "July",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Temmuz"
  },
  {
    "word": "jump",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "atlama"
  },
  {
    "word": "June",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Haziran"
  },
  {
    "word": "junior",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "genç"
  },
  {
    "word": "just",
    "pos": [
      "Adverb"
    ],
    "level": "A1",
    "tr": "sadece"
  },
  {
    "word": "justice",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "adalet"
  },
  {
    "word": "justify",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "haklı çıkarmak"
  },
  {
    "word": "keep",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "Tut"
  },
  {
    "word": "key",
    "pos": [
      "Noun",
      "Verb",
      "Adjective"
    ],
    "level": "A1",
    "tr": "anahtar"
  },
  {
    "word": "keyboard",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "tuş takımı"
  },
  {
    "word": "kick",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "Atmak"
  },
  {
    "word": "kid",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "çocuk"
  },
  {
    "word": "kill",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "öldürmek"
  },
  {
    "word": "killing",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "öldürme"
  },
  {
    "word": "kilometer",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "kilometre"
  },
  {
    "word": "kind (caring)",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "tür"
  },
  {
    "word": "kind (type)",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "tür"
  },
  {
    "word": "king",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "kral"
  },
  {
    "word": "kiss",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "öpücük"
  },
  {
    "word": "kitchen",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "mutfak"
  },
  {
    "word": "knee",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "diz"
  },
  {
    "word": "knife",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "bıçak"
  },
  {
    "word": "knock",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "vurmak"
  },
  {
    "word": "know",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "bilmek"
  },
  {
    "word": "knowledge",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "bilgi"
  },
  {
    "word": "lab",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "laboratuvar"
  },
  {
    "word": "label",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "etiket"
  },
  {
    "word": "labor",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "görev"
  },
  {
    "word": "laboratory",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "laboratuvar"
  },
  {
    "word": "lack",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "eksiklik"
  },
  {
    "word": "lady",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "Hanım"
  },
  {
    "word": "lake",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "göl"
  },
  {
    "word": "lamp",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "Lamba"
  },
  {
    "word": "land",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "arazi"
  },
  {
    "word": "landscape",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "peyzaj"
  },
  {
    "word": "language",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "dil"
  },
  {
    "word": "laptop",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "dizüstü bilgisayar"
  },
  {
    "word": "large",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "büyük"
  },
  {
    "word": "largely",
    "pos": [
      "Adverb"
    ],
    "level": "B2",
    "tr": "büyük oranda"
  },
  {
    "word": "last (final)",
    "pos": [
      "Noun",
      "Adverb",
      "Determiner"
    ],
    "level": "A1",
    "tr": "son (son)"
  },
  {
    "word": "last (taking time)",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "son (zaman alıyor)"
  },
  {
    "word": "late",
    "pos": [
      "Adjective",
      "Adverb"
    ],
    "level": "A1",
    "tr": "geç"
  },
  {
    "word": "later",
    "pos": [
      "Adjective",
      "Adverb"
    ],
    "level": "A1",
    "tr": "sonra"
  },
  {
    "word": "latest",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "B1",
    "tr": "En son"
  },
  {
    "word": "laugh",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "gülmek"
  },
  {
    "word": "laughter",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "bir bardak çay saçma"
  },
  {
    "word": "launch",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "başlatmak"
  },
  {
    "word": "law",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "yasa"
  },
  {
    "word": "lawyer",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "avukat"
  },
  {
    "word": "lay",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "lay"
  },
  {
    "word": "layer",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "katman"
  },
  {
    "word": "lazy",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "tembel"
  },
  {
    "word": "lead",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "fırsat"
  },
  {
    "word": "leader",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "Önder"
  },
  {
    "word": "leadership",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "liderlik"
  },
  {
    "word": "leading",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "yönlendiren"
  },
  {
    "word": "leaf",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "Yaprak"
  },
  {
    "word": "league",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "lig"
  },
  {
    "word": "lean",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "yağsız - Yağsız"
  },
  {
    "word": "learn",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "öğrenmek"
  },
  {
    "word": "learning",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "öğrenme"
  },
  {
    "word": "least",
    "pos": [
      "Adverb",
      "Pronoun",
      "Determiner"
    ],
    "level": "A2",
    "tr": "en az"
  },
  {
    "word": "leather",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "deri"
  },
  {
    "word": "leave",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "ayrılmak"
  },
  {
    "word": "lecture",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "ders"
  },
  {
    "word": "left",
    "pos": [
      "Noun",
      "Adjective",
      "Adverb"
    ],
    "level": "A1",
    "tr": "ayrıldı"
  },
  {
    "word": "leg",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "bacak"
  },
  {
    "word": "legal",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "yasal"
  },
  {
    "word": "leisure",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "boş vakit"
  },
  {
    "word": "lemon",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "Limon"
  },
  {
    "word": "lend",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "ödünç vermek"
  },
  {
    "word": "length",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "uzunluk"
  },
  {
    "word": "less",
    "pos": [
      "Adverb",
      "Pronoun",
      "Determiner"
    ],
    "level": "A2",
    "tr": "Daha az"
  },
  {
    "word": "lesson",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "ders"
  },
  {
    "word": "let",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "İzin Vermek"
  },
  {
    "word": "letter",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "mektup"
  },
  {
    "word": "level",
    "pos": [
      "Noun",
      "Verb",
      "Adjective"
    ],
    "level": "A2",
    "tr": "seviye"
  },
  {
    "word": "library",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "kütüphane"
  },
  {
    "word": "license",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "lisans"
  },
  {
    "word": "lie",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "yalan"
  },
  {
    "word": "lie (tell a lie)",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "lie (yalan söyle)"
  },
  {
    "word": "life",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "hayat"
  },
  {
    "word": "lifestyle",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "yaşam tarzı"
  },
  {
    "word": "lift",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "asansör"
  },
  {
    "word": "light (from the sun/a lamp)",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "ışık"
  },
  {
    "word": "light (not heavy)",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "ışık"
  },
  {
    "word": "like (find sb/sth pleasant)",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "sevmek"
  },
  {
    "word": "like (similar)",
    "pos": [
      "Preposition"
    ],
    "level": "A1",
    "tr": "sevmek"
  },
  {
    "word": "likely",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "muhtemelen"
  },
  {
    "word": "limit",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "sınır"
  },
  {
    "word": "limited",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "sınırlı"
  },
  {
    "word": "line",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "hat"
  },
  {
    "word": "link",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "bağlantı"
  },
  {
    "word": "lion",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "aslan"
  },
  {
    "word": "lip",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "dudak"
  },
  {
    "word": "liquid",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "B1",
    "tr": "sıvı"
  },
  {
    "word": "list",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "liste"
  },
  {
    "word": "listen",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "dinlemek"
  },
  {
    "word": "listener",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "dinleyici"
  },
  {
    "word": "literature",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "Edebiyat"
  },
  {
    "word": "little",
    "pos": [
      "Adjective",
      "Adverb",
      "Pronoun",
      "Determiner"
    ],
    "level": "A1",
    "tr": "küçük"
  },
  {
    "word": "live",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "yaşamak"
  },
  {
    "word": "live",
    "pos": [
      "Adjective",
      "Adverb"
    ],
    "level": "B1",
    "tr": "yaşamak"
  },
  {
    "word": "lively",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "canlı"
  },
  {
    "word": "living",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "B1",
    "tr": "yaşam"
  },
  {
    "word": "load",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "yük"
  },
  {
    "word": "loan",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "borç"
  },
  {
    "word": "local",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A1",
    "tr": "yerel"
  },
  {
    "word": "locate",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "yerleştirmek"
  },
  {
    "word": "located",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "bulunan"
  },
  {
    "word": "location",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "yer"
  },
  {
    "word": "lock",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "kilit"
  },
  {
    "word": "logical",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "mantıklı"
  },
  {
    "word": "lonely",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "yalnız"
  },
  {
    "word": "long",
    "pos": [
      "Adjective",
      "Adverb"
    ],
    "level": "A1",
    "tr": "uzun"
  },
  {
    "word": "long-term",
    "pos": [
      "Adjective",
      "Adverb"
    ],
    "level": "B2",
    "tr": "long-term"
  },
  {
    "word": "look",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "bak"
  },
  {
    "word": "loose",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "gevşek"
  },
  {
    "word": "lord",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "Kral"
  },
  {
    "word": "lose",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "kaybetmek"
  },
  {
    "word": "loss",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "kayıp"
  },
  {
    "word": "lost",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "kayıp"
  },
  {
    "word": "lot",
    "pos": [
      "Adverb",
      "Pronoun",
      "Determiner"
    ],
    "level": "A1",
    "tr": "çok"
  },
  {
    "word": "loud",
    "pos": [
      "Adjective",
      "Adverb"
    ],
    "level": "A2",
    "tr": "yüksek sesle"
  },
  {
    "word": "loudly",
    "pos": [
      "Adverb"
    ],
    "level": "A2",
    "tr": "yüksek sesle"
  },
  {
    "word": "love",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "Aşk"
  },
  {
    "word": "low",
    "pos": [
      "Noun",
      "Adjective",
      "Adverb"
    ],
    "level": "A2",
    "tr": "düşük"
  },
  {
    "word": "lower",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "bağımlılığı"
  },
  {
    "word": "luck",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "şans"
  },
  {
    "word": "lucky",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "şanslı"
  },
  {
    "word": "lunch",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "öğle yemeği"
  },
  {
    "word": "lung",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "akciğer"
  },
  {
    "word": "luxury",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "lüks"
  },
  {
    "word": "machine",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "makine"
  },
  {
    "word": "mad",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "deli"
  },
  {
    "word": "magazine",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "dergi"
  },
  {
    "word": "magic",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "B1",
    "tr": "sihirli"
  },
  {
    "word": "mail",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "posta"
  },
  {
    "word": "main",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "ana"
  },
  {
    "word": "mainly",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "esasen"
  },
  {
    "word": "maintain",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "sürdürmek"
  },
  {
    "word": "major",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A2",
    "tr": "majör"
  },
  {
    "word": "majority",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "çoğunluk"
  },
  {
    "word": "make",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "Yapmak"
  },
  {
    "word": "male",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A2",
    "tr": "erkek"
  },
  {
    "word": "mall",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "alışveriş Merkezi"
  },
  {
    "word": "man",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "adam"
  },
  {
    "word": "manage",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "yönetmek"
  },
  {
    "word": "management",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "yönetim"
  },
  {
    "word": "manager",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "yönetici"
  },
  {
    "word": "manner",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "tavır"
  },
  {
    "word": "many",
    "pos": [
      "Pronoun",
      "Determiner"
    ],
    "level": "A1",
    "tr": "çok"
  },
  {
    "word": "map",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "harita"
  },
  {
    "word": "March",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Mart"
  },
  {
    "word": "mark",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "işaret"
  },
  {
    "word": "market",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "Market"
  },
  {
    "word": "marketing",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "pazarlama"
  },
  {
    "word": "marriage",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "evlilik"
  },
  {
    "word": "married",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "evli"
  },
  {
    "word": "marry",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "evlenmek"
  },
  {
    "word": "mass",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "B2",
    "tr": "kitle"
  },
  {
    "word": "massive",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "masif"
  },
  {
    "word": "master",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "usta"
  },
  {
    "word": "match (contest/correspond)",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "eşleşme"
  },
  {
    "word": "matching",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "eşleştirme"
  },
  {
    "word": "material",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A2",
    "tr": "malzeme"
  },
  {
    "word": "math",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "matematik"
  },
  {
    "word": "mathematics",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "matematik"
  },
  {
    "word": "matter",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "Önemli olmak"
  },
  {
    "word": "maximum",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "B2",
    "tr": "maksimum"
  },
  {
    "word": "May",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Mayıs"
  },
  {
    "word": "may modal",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "may modal"
  },
  {
    "word": "maybe",
    "pos": [
      "Adverb"
    ],
    "level": "A1",
    "tr": "olabilir"
  },
  {
    "word": "mayor",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "Belediye Başkanı"
  },
  {
    "word": "me",
    "pos": [
      "Pronoun"
    ],
    "level": "A1",
    "tr": "ben mi"
  },
  {
    "word": "meal",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "yemek"
  },
  {
    "word": "mean",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "anlamına gelmek"
  },
  {
    "word": "meaning",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "anlamı"
  },
  {
    "word": "means",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "anlamına geliyor"
  },
  {
    "word": "meanwhile",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "o esnada"
  },
  {
    "word": "measure",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "tedbir"
  },
  {
    "word": "measurement",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "ölçüm"
  },
  {
    "word": "meat",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "et"
  },
  {
    "word": "media",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "medya"
  },
  {
    "word": "medical",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "tıbbi"
  },
  {
    "word": "medicine",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "ilaç"
  },
  {
    "word": "medium",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "B1",
    "tr": "orta"
  },
  {
    "word": "meet",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "karşılamak"
  },
  {
    "word": "meeting",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "toplantı"
  },
  {
    "word": "melt",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "erimek"
  },
  {
    "word": "member",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "üye"
  },
  {
    "word": "memory",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "hafıza"
  },
  {
    "word": "mental",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "zihinsel"
  },
  {
    "word": "mention",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "Anma"
  },
  {
    "word": "menu",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Menü"
  },
  {
    "word": "mess",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "dağınıklık"
  },
  {
    "word": "message",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "İleti"
  },
  {
    "word": "metal",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "metal"
  },
  {
    "word": "meter",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "metre"
  },
  {
    "word": "method",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "yöntem"
  },
  {
    "word": "middle",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A2",
    "tr": "orta"
  },
  {
    "word": "midnight",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "gece yarısı"
  },
  {
    "word": "might modal",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "might modal"
  },
  {
    "word": "mild",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "hafif"
  },
  {
    "word": "mile",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "mil"
  },
  {
    "word": "military",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "B2",
    "tr": "askeri"
  },
  {
    "word": "milk",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Süt"
  },
  {
    "word": "million",
    "pos": [
      "Other"
    ],
    "level": "A1",
    "tr": "milyon"
  },
  {
    "word": "mind",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "zihin"
  },
  {
    "word": "mine (belongs to me)",
    "pos": [
      "Pronoun"
    ],
    "level": "A2",
    "tr": "benim"
  },
  {
    "word": "mine (hole in the ground)",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "benim"
  },
  {
    "word": "mineral",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "mineral"
  },
  {
    "word": "minimum",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "B2",
    "tr": "asgari"
  },
  {
    "word": "minister",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "bakan"
  },
  {
    "word": "minor",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "küçük"
  },
  {
    "word": "minority",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "azınlık"
  },
  {
    "word": "minute",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "dakika"
  },
  {
    "word": "mirror",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "ayna"
  },
  {
    "word": "miss",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "Özlemek"
  },
  {
    "word": "missing",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "eksik"
  },
  {
    "word": "mission",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "misyon"
  },
  {
    "word": "mistake",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "hata"
  },
  {
    "word": "mix",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "mix"
  },
  {
    "word": "mixed",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "karışık"
  },
  {
    "word": "mixture",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "karışım"
  },
  {
    "word": "model",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "model"
  },
  {
    "word": "modern",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "modern"
  },
  {
    "word": "modify",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "bu rolü değiştiremezsiniz."
  },
  {
    "word": "mom",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "anne"
  },
  {
    "word": "moment",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "an"
  },
  {
    "word": "Monday",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Pazartesi"
  },
  {
    "word": "money",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "para"
  },
  {
    "word": "monitor",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "izlemek"
  },
  {
    "word": "monkey",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "maymun"
  },
  {
    "word": "month",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "ay"
  },
  {
    "word": "mood",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "ruh hali"
  },
  {
    "word": "moon",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "ay"
  },
  {
    "word": "moral",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "B2",
    "tr": "manevi"
  },
  {
    "word": "more",
    "pos": [
      "Adverb",
      "Pronoun",
      "Determiner"
    ],
    "level": "A1",
    "tr": "Daha"
  },
  {
    "word": "morning",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "sabah"
  },
  {
    "word": "most",
    "pos": [
      "Adverb",
      "Pronoun",
      "Determiner"
    ],
    "level": "A1",
    "tr": "çoğu"
  },
  {
    "word": "mostly",
    "pos": [
      "Adverb"
    ],
    "level": "A2",
    "tr": "çoğunlukla"
  },
  {
    "word": "mother",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "anne"
  },
  {
    "word": "motor",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "B2",
    "tr": "motor"
  },
  {
    "word": "motorcycle",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "motosiklet"
  },
  {
    "word": "mount",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "dağ"
  },
  {
    "word": "mountain",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "dağ"
  },
  {
    "word": "mouse",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "fare"
  },
  {
    "word": "mouth",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "ağız"
  },
  {
    "word": "move",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "hareket"
  },
  {
    "word": "movement",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "hareket"
  },
  {
    "word": "movie",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "film"
  },
  {
    "word": "much",
    "pos": [
      "Adverb",
      "Pronoun",
      "Determiner"
    ],
    "level": "A1",
    "tr": "çok"
  },
  {
    "word": "mud",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "çamur"
  },
  {
    "word": "multiple",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "birden fazla"
  },
  {
    "word": "multiply",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "çarpmak"
  },
  {
    "word": "murder",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "cinayet"
  },
  {
    "word": "muscle",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "kas"
  },
  {
    "word": "museum",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "müze"
  },
  {
    "word": "music",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "müzik"
  },
  {
    "word": "musical",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A2",
    "tr": "müzikal"
  },
  {
    "word": "musician",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "müzisyen"
  },
  {
    "word": "must modal",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "must modal"
  },
  {
    "word": "my",
    "pos": [
      "Determiner"
    ],
    "level": "A1",
    "tr": "benim"
  },
  {
    "word": "myself",
    "pos": [
      "Pronoun"
    ],
    "level": "A2",
    "tr": "kendim"
  },
  {
    "word": "mysterious",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "gizemli"
  },
  {
    "word": "mystery",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "gizem"
  },
  {
    "word": "nail",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "tırnak"
  },
  {
    "word": "name",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "isim"
  },
  {
    "word": "narrative",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "B1",
    "tr": "anlatı"
  },
  {
    "word": "narrow",
    "pos": [
      "Verb",
      "Adjective"
    ],
    "level": "A2",
    "tr": "dar"
  },
  {
    "word": "nation",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "ulus"
  },
  {
    "word": "national",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A2",
    "tr": "Ulusal"
  },
  {
    "word": "native",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "B1",
    "tr": "yerel"
  },
  {
    "word": "natural",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "doğal"
  },
  {
    "word": "naturally",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "doğal olarak"
  },
  {
    "word": "nature",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "doğa"
  },
  {
    "word": "near",
    "pos": [
      "Adjective",
      "Adverb",
      "Preposition"
    ],
    "level": "A1",
    "tr": "yakın"
  },
  {
    "word": "nearly",
    "pos": [
      "Adverb"
    ],
    "level": "A2",
    "tr": "neredeyse"
  },
  {
    "word": "neat",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "temiz"
  },
  {
    "word": "necessarily",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "zorunlu olarak"
  },
  {
    "word": "necessary",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "gerekli"
  },
  {
    "word": "neck",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "boyun"
  },
  {
    "word": "need",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "ihtiyaç"
  },
  {
    "word": "needle",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "iğne"
  },
  {
    "word": "negative",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A1",
    "tr": "olumsuz"
  },
  {
    "word": "neighbor",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "komşu"
  },
  {
    "word": "neighborhood",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "mahalle"
  },
  {
    "word": "neither",
    "pos": [
      "Adverb",
      "Pronoun",
      "Determiner"
    ],
    "level": "A2",
    "tr": "ne"
  },
  {
    "word": "nerve",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "sinir"
  },
  {
    "word": "nervous",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "sinirli"
  },
  {
    "word": "net",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "ağ"
  },
  {
    "word": "network",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "ağ"
  },
  {
    "word": "never",
    "pos": [
      "Adverb"
    ],
    "level": "A1",
    "tr": "asla"
  },
  {
    "word": "nevertheless",
    "pos": [
      "Adverb"
    ],
    "level": "B2",
    "tr": "yine de"
  },
  {
    "word": "new",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "yeni"
  },
  {
    "word": "news",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Haberler"
  },
  {
    "word": "newspaper",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "gazete"
  },
  {
    "word": "next",
    "pos": [
      "Noun",
      "Adjective",
      "Adverb"
    ],
    "level": "A1",
    "tr": "Sonraki"
  },
  {
    "word": "next to",
    "pos": [
      "Preposition"
    ],
    "level": "A1",
    "tr": "bitişik, yanında"
  },
  {
    "word": "nice",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "Güzel"
  },
  {
    "word": "night",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "gece"
  },
  {
    "word": "nightmare",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "kabus"
  },
  {
    "word": "nine",
    "pos": [
      "Other"
    ],
    "level": "A1",
    "tr": "dokuz"
  },
  {
    "word": "nineteen",
    "pos": [
      "Other"
    ],
    "level": "A1",
    "tr": "on dokuz"
  },
  {
    "word": "ninety",
    "pos": [
      "Other"
    ],
    "level": "A1",
    "tr": "doksan"
  },
  {
    "word": "no",
    "pos": [
      "Determiner",
      "Exclamation"
    ],
    "level": "A1",
    "tr": "Hayır"
  },
  {
    "word": "no one",
    "pos": [
      "Pronoun"
    ],
    "level": "A1",
    "tr": "hiç kimse"
  },
  {
    "word": "nobody",
    "pos": [
      "Pronoun"
    ],
    "level": "A1",
    "tr": "kimse"
  },
  {
    "word": "noise",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "gürültü, ses"
  },
  {
    "word": "noisy",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "gürültülü"
  },
  {
    "word": "none",
    "pos": [
      "Pronoun"
    ],
    "level": "A2",
    "tr": "Yok"
  },
  {
    "word": "nor",
    "pos": [
      "Adverb",
      "Conjunction"
    ],
    "level": "B1",
    "tr": "ne de"
  },
  {
    "word": "normal",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A2",
    "tr": "normal"
  },
  {
    "word": "normally",
    "pos": [
      "Adverb"
    ],
    "level": "A2",
    "tr": "normalde"
  },
  {
    "word": "north",
    "pos": [
      "Noun",
      "Adjective",
      "Adverb"
    ],
    "level": "A1",
    "tr": "kuzeyinde"
  },
  {
    "word": "northern",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "kuzey"
  },
  {
    "word": "nose",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "burun"
  },
  {
    "word": "not",
    "pos": [
      "Adverb"
    ],
    "level": "A1",
    "tr": "değil"
  },
  {
    "word": "note",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "Not"
  },
  {
    "word": "nothing",
    "pos": [
      "Pronoun"
    ],
    "level": "A1",
    "tr": "hiçbir şey değil"
  },
  {
    "word": "notice",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "farkına varmak"
  },
  {
    "word": "notion",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "notion"
  },
  {
    "word": "novel",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "Roman"
  },
  {
    "word": "November",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Kasım"
  },
  {
    "word": "now",
    "pos": [
      "Adverb",
      "Conjunction"
    ],
    "level": "A1",
    "tr": "şimdi"
  },
  {
    "word": "nowhere",
    "pos": [
      "Adverb"
    ],
    "level": "A2",
    "tr": "Hiçbir yerde"
  },
  {
    "word": "nuclear",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "nükleer"
  },
  {
    "word": "numerous",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "sayısız"
  },
  {
    "word": "nurse",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "hemşire"
  },
  {
    "word": "nut",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "fındık"
  },
  {
    "word": "obey",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "itaat etmek"
  },
  {
    "word": "object",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "nesne"
  },
  {
    "word": "objective",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "B2",
    "tr": "amaç"
  },
  {
    "word": "obligation",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "yükümlülük"
  },
  {
    "word": "observation",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "gözlem"
  },
  {
    "word": "observe",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "gözlemek"
  },
  {
    "word": "obtain",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "elde etmek"
  },
  {
    "word": "obvious",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "açık"
  },
  {
    "word": "obviously",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "belli ki"
  },
  {
    "word": "occasion",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "fırsat"
  },
  {
    "word": "occasionally",
    "pos": [
      "Adverb"
    ],
    "level": "B2",
    "tr": "bazen"
  },
  {
    "word": "occur",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "meydana"
  },
  {
    "word": "ocean",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "okyanus"
  },
  {
    "word": "October",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Ekim"
  },
  {
    "word": "odd",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "garip"
  },
  {
    "word": "of",
    "pos": [
      "Preposition"
    ],
    "level": "A1",
    "tr": "nın-nin"
  },
  {
    "word": "off",
    "pos": [
      "Adverb",
      "Preposition"
    ],
    "level": "A1",
    "tr": "kapalı"
  },
  {
    "word": "offend",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "gücendirmek"
  },
  {
    "word": "offense",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "suç"
  },
  {
    "word": "offensive",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "saldırgan"
  },
  {
    "word": "offer",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "teklif"
  },
  {
    "word": "office",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "ofis"
  },
  {
    "word": "officer",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "subay"
  },
  {
    "word": "official",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "B1",
    "tr": "resmi"
  },
  {
    "word": "often",
    "pos": [
      "Adverb"
    ],
    "level": "A1",
    "tr": "sıklıkla"
  },
  {
    "word": "oh",
    "pos": [
      "Exclamation"
    ],
    "level": "A1",
    "tr": "aman"
  },
  {
    "word": "oil",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "sıvı yağ"
  },
  {
    "word": "OK",
    "pos": [
      "Adjective",
      "Adverb",
      "Exclamation"
    ],
    "level": "A1",
    "tr": "TAMAM MI"
  },
  {
    "word": "old",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "eski"
  },
  {
    "word": "old-fashioned",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "eski moda"
  },
  {
    "word": "on",
    "pos": [
      "Adverb",
      "Preposition"
    ],
    "level": "A1",
    "tr": "üzerinde"
  },
  {
    "word": "once",
    "pos": [
      "Adverb",
      "Conjunction"
    ],
    "level": "A1",
    "tr": "bir Zamanlar"
  },
  {
    "word": "one",
    "pos": [
      "Pronoun",
      "Determiner"
    ],
    "level": "A1",
    "tr": "bir"
  },
  {
    "word": "onion",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "soğan"
  },
  {
    "word": "online",
    "pos": [
      "Adjective",
      "Adverb"
    ],
    "level": "A1",
    "tr": "internet üzerinden"
  },
  {
    "word": "only",
    "pos": [
      "Adjective",
      "Adverb"
    ],
    "level": "A1",
    "tr": "sadece"
  },
  {
    "word": "onto",
    "pos": [
      "Preposition"
    ],
    "level": "A2",
    "tr": "üstüne"
  },
  {
    "word": "open",
    "pos": [
      "Verb",
      "Adjective"
    ],
    "level": "A1",
    "tr": "açık"
  },
  {
    "word": "opening",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "açılış"
  },
  {
    "word": "operate",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "işletmek"
  },
  {
    "word": "operation",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "operasyon"
  },
  {
    "word": "opinion",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "görüş"
  },
  {
    "word": "opponent",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "karşı taraf"
  },
  {
    "word": "opportunity",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "fırsat"
  },
  {
    "word": "oppose",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "karşı çıkmak"
  },
  {
    "word": "opposed",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "zıt"
  },
  {
    "word": "opposite",
    "pos": [
      "Noun",
      "Adjective",
      "Adverb",
      "Preposition"
    ],
    "level": "A1",
    "tr": "karşısında"
  },
  {
    "word": "opposition",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "muhalefet"
  },
  {
    "word": "option",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "seçenek"
  },
  {
    "word": "or",
    "pos": [
      "Conjunction"
    ],
    "level": "A1",
    "tr": "veya"
  },
  {
    "word": "orange",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A1",
    "tr": "Portakal"
  },
  {
    "word": "order",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "sipariş"
  },
  {
    "word": "ordinary",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "sıradan"
  },
  {
    "word": "organ",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "organ"
  },
  {
    "word": "organization",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "organizasyon"
  },
  {
    "word": "organize",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "düzenlemek"
  },
  {
    "word": "organized",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "örgütlü"
  },
  {
    "word": "organizer",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "organizatör"
  },
  {
    "word": "origin",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "Menşei"
  },
  {
    "word": "original",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A2",
    "tr": "orijinal"
  },
  {
    "word": "originally",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "aslında"
  },
  {
    "word": "other",
    "pos": [
      "Adjective",
      "Pronoun"
    ],
    "level": "A1",
    "tr": "diğer"
  },
  {
    "word": "otherwise",
    "pos": [
      "Adverb"
    ],
    "level": "B2",
    "tr": "aksi takdirde"
  },
  {
    "word": "ought modal",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "should modal"
  },
  {
    "word": "our",
    "pos": [
      "Determiner"
    ],
    "level": "A1",
    "tr": "bizim"
  },
  {
    "word": "ours",
    "pos": [
      "Pronoun"
    ],
    "level": "B1",
    "tr": "bizim"
  },
  {
    "word": "ourselves",
    "pos": [
      "Pronoun"
    ],
    "level": "A2",
    "tr": "kendimizi"
  },
  {
    "word": "out",
    "pos": [
      "Adverb",
      "Preposition"
    ],
    "level": "A1",
    "tr": "dışarı"
  },
  {
    "word": "outcome",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "sonuç"
  },
  {
    "word": "outdoor",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "dış mekan"
  },
  {
    "word": "outdoors",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "açık havada"
  },
  {
    "word": "outer",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "dış"
  },
  {
    "word": "outline",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "taslak"
  },
  {
    "word": "outside",
    "pos": [
      "Adverb",
      "Preposition"
    ],
    "level": "A1",
    "tr": "dışarıda"
  },
  {
    "word": "oven",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "fırın"
  },
  {
    "word": "over",
    "pos": [
      "Adverb",
      "Preposition"
    ],
    "level": "A1",
    "tr": "bitmiş"
  },
  {
    "word": "overall",
    "pos": [
      "Adjective",
      "Adverb"
    ],
    "level": "B2",
    "tr": "tüm"
  },
  {
    "word": "overseas",
    "pos": [
      "Adjective",
      "Adverb"
    ],
    "level": "A2",
    "tr": "yurt dışı"
  },
  {
    "word": "owe",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "borçlu olmak"
  },
  {
    "word": "own",
    "pos": [
      "Verb",
      "Adjective",
      "Pronoun"
    ],
    "level": "A1",
    "tr": "kendi"
  },
  {
    "word": "owner",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "sahip"
  },
  {
    "word": "o’clock",
    "pos": [
      "Adverb"
    ],
    "level": "A1",
    "tr": "saat"
  },
  {
    "word": "pace",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "oyun temposu"
  },
  {
    "word": "pack",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "pack"
  },
  {
    "word": "package",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "paket"
  },
  {
    "word": "page",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "sayfa"
  },
  {
    "word": "pain",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "Ağrı"
  },
  {
    "word": "painful",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "acı verici"
  },
  {
    "word": "paint",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "boya"
  },
  {
    "word": "painter",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "ressam"
  },
  {
    "word": "painting",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "boyama"
  },
  {
    "word": "pair",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "çift"
  },
  {
    "word": "palace",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "Saray"
  },
  {
    "word": "pale",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "soluk"
  },
  {
    "word": "pan",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "tava."
  },
  {
    "word": "panel",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "panel"
  },
  {
    "word": "pants",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "pantolon"
  },
  {
    "word": "paper",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "kâğıt"
  },
  {
    "word": "paragraph",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "fıkra"
  },
  {
    "word": "parent",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "ebeveyn"
  },
  {
    "word": "park",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "park"
  },
  {
    "word": "parking",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "park yeri"
  },
  {
    "word": "part",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Bölüm"
  },
  {
    "word": "participant",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "katılımcı"
  },
  {
    "word": "participate",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "katılmak"
  },
  {
    "word": "particular",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "belirli"
  },
  {
    "word": "particularly",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "özellikle"
  },
  {
    "word": "partly",
    "pos": [
      "Adverb"
    ],
    "level": "B2",
    "tr": "kısmen"
  },
  {
    "word": "partner",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "ortak"
  },
  {
    "word": "party",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Parti"
  },
  {
    "word": "pass",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "geçmek"
  },
  {
    "word": "passage",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "geçit"
  },
  {
    "word": "passenger",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "yolcu"
  },
  {
    "word": "passion",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "tutku"
  },
  {
    "word": "passport",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "pasaport"
  },
  {
    "word": "past",
    "pos": [
      "Noun",
      "Adjective",
      "Adverb",
      "Preposition"
    ],
    "level": "A1",
    "tr": "geçmiş"
  },
  {
    "word": "path",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "yol"
  },
  {
    "word": "patient",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A2",
    "tr": "hasta"
  },
  {
    "word": "pattern",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "Desen"
  },
  {
    "word": "pay",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "ödemek"
  },
  {
    "word": "payment",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "ödeme"
  },
  {
    "word": "peace",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "Barış"
  },
  {
    "word": "peaceful",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "huzurlu"
  },
  {
    "word": "pen",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "dolma kalem"
  },
  {
    "word": "pencil",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "kalem"
  },
  {
    "word": "penny",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "kuruş"
  },
  {
    "word": "people",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "insanlar"
  },
  {
    "word": "pepper",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "biber"
  },
  {
    "word": "per",
    "pos": [
      "Preposition"
    ],
    "level": "A2",
    "tr": "başına"
  },
  {
    "word": "percent noun.",
    "pos": [
      "Adjective",
      "Adverb"
    ],
    "level": "A2",
    "tr": "yüzde isim."
  },
  {
    "word": "percentage",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "yüzde"
  },
  {
    "word": "perfect",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "mükemmel"
  },
  {
    "word": "perfectly",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "mükemmel bir şekilde"
  },
  {
    "word": "perform",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "yapmak"
  },
  {
    "word": "performance",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "verim"
  },
  {
    "word": "perhaps",
    "pos": [
      "Adverb"
    ],
    "level": "A2",
    "tr": "belki"
  },
  {
    "word": "period",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "dönem"
  },
  {
    "word": "permanent",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "kalıcı"
  },
  {
    "word": "permission",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "izin"
  },
  {
    "word": "permit",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "izin"
  },
  {
    "word": "person",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "kişi"
  },
  {
    "word": "personal",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "kişiye özel"
  },
  {
    "word": "personality",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "kişilik"
  },
  {
    "word": "personally",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "Şahsen"
  },
  {
    "word": "perspective",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "perspektif"
  },
  {
    "word": "persuade",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "ikna etmek"
  },
  {
    "word": "pet",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "Evcil Hayvan"
  },
  {
    "word": "phase",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "evre"
  },
  {
    "word": "phenomenon",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "."
  },
  {
    "word": "philosophy",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "Felsefe"
  },
  {
    "word": "phone",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "telefon"
  },
  {
    "word": "photo",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Fotoğraf"
  },
  {
    "word": "photograph",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "fotoğraf"
  },
  {
    "word": "photographer",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "fotoğrafçı"
  },
  {
    "word": "photography",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "fotoğrafçılık"
  },
  {
    "word": "phrase",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "ifade"
  },
  {
    "word": "physical",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "fiziksel"
  },
  {
    "word": "physics",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "fizik"
  },
  {
    "word": "piano",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "piyano"
  },
  {
    "word": "pick",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "toplamak"
  },
  {
    "word": "picture",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "resim"
  },
  {
    "word": "piece",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "parça"
  },
  {
    "word": "pig",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "domuz"
  },
  {
    "word": "pile",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "istif"
  },
  {
    "word": "pilot",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "pilot"
  },
  {
    "word": "pin",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "toplu iğne"
  },
  {
    "word": "pink",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A1",
    "tr": "pembe"
  },
  {
    "word": "pipe",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "boru"
  },
  {
    "word": "pitch",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "Saha"
  },
  {
    "word": "place",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "yer"
  },
  {
    "word": "plain",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "sade"
  },
  {
    "word": "plan",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "plan"
  },
  {
    "word": "plane",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "uçak"
  },
  {
    "word": "planet",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "gezegen"
  },
  {
    "word": "planning",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "planlama"
  },
  {
    "word": "plant",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "bitki"
  },
  {
    "word": "plastic",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A2",
    "tr": "plastik"
  },
  {
    "word": "plate",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "tabak"
  },
  {
    "word": "platform",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "platform"
  },
  {
    "word": "play",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "Oyna"
  },
  {
    "word": "player",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "oyuncu"
  },
  {
    "word": "pleasant",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "hoş"
  },
  {
    "word": "please",
    "pos": [
      "Verb",
      "Exclamation"
    ],
    "level": "A1",
    "tr": "Lütfen"
  },
  {
    "word": "pleased",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "memnun"
  },
  {
    "word": "pleasure",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "Zevk"
  },
  {
    "word": "plenty",
    "pos": [
      "Pronoun"
    ],
    "level": "B1",
    "tr": "bol"
  },
  {
    "word": "plot",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "arsa"
  },
  {
    "word": "plus",
    "pos": [
      "Noun",
      "Adjective",
      "Preposition",
      "Conjunction"
    ],
    "level": "B1",
    "tr": "artı"
  },
  {
    "word": "pocket",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "cep"
  },
  {
    "word": "poem",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "şiir"
  },
  {
    "word": "poet",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "şair"
  },
  {
    "word": "poetry",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "şiir"
  },
  {
    "word": "point",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "nokta"
  },
  {
    "word": "pointed",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "işaretlendi"
  },
  {
    "word": "poison",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "zehir"
  },
  {
    "word": "poisonous",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "zehirli"
  },
  {
    "word": "police",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "polis"
  },
  {
    "word": "policeman",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "polis memuru"
  },
  {
    "word": "policy",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "politika"
  },
  {
    "word": "polite",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "kibar"
  },
  {
    "word": "political",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "siyasi"
  },
  {
    "word": "politician",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "politikacı"
  },
  {
    "word": "politics",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "siyaset"
  },
  {
    "word": "pollution",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "kirlilik"
  },
  {
    "word": "pool",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "havuz"
  },
  {
    "word": "poor",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "yoksul"
  },
  {
    "word": "pop",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A2",
    "tr": "pop"
  },
  {
    "word": "popular",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "popüler"
  },
  {
    "word": "popularity",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "popülerlik"
  },
  {
    "word": "population",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "nüfus"
  },
  {
    "word": "port",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "Liman"
  },
  {
    "word": "portrait",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "dikey"
  },
  {
    "word": "pose",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "poz"
  },
  {
    "word": "position",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "durum"
  },
  {
    "word": "positive",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A1",
    "tr": "pozitif"
  },
  {
    "word": "possess",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "sahip olmak"
  },
  {
    "word": "possession",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "kontrol altına alma"
  },
  {
    "word": "possibility",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "olasılık"
  },
  {
    "word": "possible",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "mümkün"
  },
  {
    "word": "possibly",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "belki"
  },
  {
    "word": "post",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "İleti"
  },
  {
    "word": "poster",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "poster"
  },
  {
    "word": "pot",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "tencere"
  },
  {
    "word": "potato",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Patates"
  },
  {
    "word": "potential",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "B2",
    "tr": "potansiyel"
  },
  {
    "word": "pound",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "pound"
  },
  {
    "word": "pour",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "dökün"
  },
  {
    "word": "poverty",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "yoksulluk"
  },
  {
    "word": "powder",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "pudra"
  },
  {
    "word": "power",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "güç"
  },
  {
    "word": "powerful",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "güçlü"
  },
  {
    "word": "practical",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "pratik"
  },
  {
    "word": "practice",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "uygulama"
  },
  {
    "word": "praise",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "övgü"
  },
  {
    "word": "pray",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "dua etmek"
  },
  {
    "word": "prayer",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "namaz"
  },
  {
    "word": "predict",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "tahmin"
  },
  {
    "word": "prediction",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "tahmin"
  },
  {
    "word": "prefer",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "tercih etmek"
  },
  {
    "word": "pregnant",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "hamile"
  },
  {
    "word": "preparation",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "hazırlık"
  },
  {
    "word": "prepare",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "Hazırlamak"
  },
  {
    "word": "prepared",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "hazırlanmış"
  },
  {
    "word": "presence",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "varlık"
  },
  {
    "word": "present",
    "pos": [
      "Noun",
      "Verb",
      "Adjective"
    ],
    "level": "A1",
    "tr": "mevcut"
  },
  {
    "word": "presentation",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "sunum"
  },
  {
    "word": "preserve",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "korumak"
  },
  {
    "word": "president",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "Devlet Başkanı"
  },
  {
    "word": "press",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "basın"
  },
  {
    "word": "pressure",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "basınç"
  },
  {
    "word": "pretend",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "taklit"
  },
  {
    "word": "pretty",
    "pos": [
      "Adjective",
      "Adverb"
    ],
    "level": "A1",
    "tr": "güzel"
  },
  {
    "word": "prevent",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "önlemek"
  },
  {
    "word": "previous",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "önceki"
  },
  {
    "word": "previously",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "Önceden"
  },
  {
    "word": "price",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "fiyat"
  },
  {
    "word": "priest",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "rahip"
  },
  {
    "word": "primary",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "birincil"
  },
  {
    "word": "prime",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "(lastikte) sert"
  },
  {
    "word": "prince",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "prens"
  },
  {
    "word": "princess",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "prenses"
  },
  {
    "word": "principal",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "B1",
    "tr": "anapara"
  },
  {
    "word": "principle",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "prensip"
  },
  {
    "word": "print",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "Yazdır"
  },
  {
    "word": "printer",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "yazıcı"
  },
  {
    "word": "printing",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "baskı"
  },
  {
    "word": "priority",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "öncelik"
  },
  {
    "word": "prison",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "hapis"
  },
  {
    "word": "prisoner",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "mahkum"
  },
  {
    "word": "privacy",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "gizlilik"
  },
  {
    "word": "private",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "özel"
  },
  {
    "word": "prize",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "ödül"
  },
  {
    "word": "probably",
    "pos": [
      "Adverb"
    ],
    "level": "A1",
    "tr": "muhtemelen"
  },
  {
    "word": "problem",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "sorun"
  },
  {
    "word": "procedure",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "prosedür"
  },
  {
    "word": "process",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "süreç"
  },
  {
    "word": "produce",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "üretmek"
  },
  {
    "word": "producer",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "üretici"
  },
  {
    "word": "product",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "ürün"
  },
  {
    "word": "production",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "üretim"
  },
  {
    "word": "profession",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "meslek"
  },
  {
    "word": "professional",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A2",
    "tr": "profesyonel"
  },
  {
    "word": "professor",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "profesör"
  },
  {
    "word": "profile",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "profil"
  },
  {
    "word": "profit",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "kâr"
  },
  {
    "word": "program",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "program"
  },
  {
    "word": "progress",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "ilerleme"
  },
  {
    "word": "project",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "proje"
  },
  {
    "word": "promise",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "söz vermek"
  },
  {
    "word": "promote",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "desteklemek"
  },
  {
    "word": "pronounce",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "telaffuz"
  },
  {
    "word": "proof",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "kanıt"
  },
  {
    "word": "proper",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "uygun"
  },
  {
    "word": "properly",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "uygun şekilde"
  },
  {
    "word": "property",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "Emlak"
  },
  {
    "word": "proposal",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "öneri"
  },
  {
    "word": "propose",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "teklif etmek, önermek"
  },
  {
    "word": "prospect",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "olasılık"
  },
  {
    "word": "protect",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "korumak"
  },
  {
    "word": "protection",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "koruma"
  },
  {
    "word": "protest",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "protesto"
  },
  {
    "word": "proud",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "gururlu"
  },
  {
    "word": "prove",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "kanıtlamak"
  },
  {
    "word": "provide",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "sağlamak"
  },
  {
    "word": "psychologist",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "psikolog"
  },
  {
    "word": "psychology",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "psikoloji"
  },
  {
    "word": "public",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A2",
    "tr": "halka açık"
  },
  {
    "word": "publication",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "yayın"
  },
  {
    "word": "publish",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "Yayınla"
  },
  {
    "word": "pull",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "Çek"
  },
  {
    "word": "punish",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "cezalandırmak"
  },
  {
    "word": "punishment",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "ceza"
  },
  {
    "word": "purchase",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "satın alma"
  },
  {
    "word": "pure",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "saf"
  },
  {
    "word": "purple",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A1",
    "tr": "mor"
  },
  {
    "word": "purpose",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "amaç"
  },
  {
    "word": "pursue",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "sürdürmek"
  },
  {
    "word": "push",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "it"
  },
  {
    "word": "put",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "koymak"
  },
  {
    "word": "qualification",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "vasıf"
  },
  {
    "word": "qualified",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "nitelikli"
  },
  {
    "word": "qualify",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "nitelemek"
  },
  {
    "word": "quality",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "kalite"
  },
  {
    "word": "quantity",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "miktar"
  },
  {
    "word": "quarter",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "çeyrek"
  },
  {
    "word": "queen",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "kraliçe"
  },
  {
    "word": "question",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "soru"
  },
  {
    "word": "quick",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "hızlı"
  },
  {
    "word": "quickly",
    "pos": [
      "Adverb"
    ],
    "level": "A1",
    "tr": "hızlı bir şekilde"
  },
  {
    "word": "quiet",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "sessiz"
  },
  {
    "word": "quietly",
    "pos": [
      "Adverb"
    ],
    "level": "A2",
    "tr": "sessizce"
  },
  {
    "word": "quit",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "çıkmak"
  },
  {
    "word": "quite",
    "pos": [
      "Adverb"
    ],
    "level": "A1",
    "tr": "epeyce"
  },
  {
    "word": "quotation",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "fiyat teklifi"
  },
  {
    "word": "quote",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "alıntı"
  },
  {
    "word": "race (competition)",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "yarış"
  },
  {
    "word": "race (of people)",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "yarış"
  },
  {
    "word": "racing",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "yarış"
  },
  {
    "word": "radio",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "radyo"
  },
  {
    "word": "railroad",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "demiryolu"
  },
  {
    "word": "rain",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "yağmur"
  },
  {
    "word": "raise",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "yükseltmek"
  },
  {
    "word": "range",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "Aralık"
  },
  {
    "word": "rank",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "rütbe"
  },
  {
    "word": "rapid",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "hızlı"
  },
  {
    "word": "rapidly",
    "pos": [
      "Adverb"
    ],
    "level": "B2",
    "tr": "hızla"
  },
  {
    "word": "rare",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "nadir"
  },
  {
    "word": "rarely",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "seyrek"
  },
  {
    "word": "rate",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "oran"
  },
  {
    "word": "rather",
    "pos": [
      "Adverb"
    ],
    "level": "A2",
    "tr": "daha doğrusu"
  },
  {
    "word": "raw",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "çiğ"
  },
  {
    "word": "reach",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "uzanma"
  },
  {
    "word": "react",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "tepki"
  },
  {
    "word": "reaction",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "reaksiyon"
  },
  {
    "word": "read",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "okumak"
  },
  {
    "word": "reader",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "okuyucu"
  },
  {
    "word": "reading",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "okuma"
  },
  {
    "word": "ready",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "hazır"
  },
  {
    "word": "real",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "gerçek"
  },
  {
    "word": "realistic",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "gerçekçi"
  },
  {
    "word": "reality",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "gerçeklik"
  },
  {
    "word": "realize",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "Fark"
  },
  {
    "word": "really",
    "pos": [
      "Adverb"
    ],
    "level": "A1",
    "tr": "Gerçekten mi"
  },
  {
    "word": "reason",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "neden"
  },
  {
    "word": "reasonable",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "makul"
  },
  {
    "word": "recall",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "hatırlama"
  },
  {
    "word": "receipt",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "fiş"
  },
  {
    "word": "receive",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "teslim almak"
  },
  {
    "word": "recent",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "son"
  },
  {
    "word": "recently",
    "pos": [
      "Adverb"
    ],
    "level": "A2",
    "tr": "son günlerde"
  },
  {
    "word": "reception",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "resepsiyon"
  },
  {
    "word": "recipe",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "tari̇f"
  },
  {
    "word": "recognize",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "tanımak"
  },
  {
    "word": "recommend",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "önermek"
  },
  {
    "word": "recommendation",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "tavsiye kararı"
  },
  {
    "word": "record",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "kayıt"
  },
  {
    "word": "recording",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "kayıt"
  },
  {
    "word": "recover",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "kurtarmak"
  },
  {
    "word": "recycle",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "geri dönüştürme"
  },
  {
    "word": "red",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A1",
    "tr": "kırmızı"
  },
  {
    "word": "reduce",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "azaltmak"
  },
  {
    "word": "reduction",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "indirgeme"
  },
  {
    "word": "refer",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "başvurmak"
  },
  {
    "word": "reference",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "referans"
  },
  {
    "word": "reflect",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "yansıtmak"
  },
  {
    "word": "refrigerator",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "buzdolabı"
  },
  {
    "word": "refuse",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "reddetmek"
  },
  {
    "word": "regard",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "saygı"
  },
  {
    "word": "region",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "bölge"
  },
  {
    "word": "regional",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "bölgesel"
  },
  {
    "word": "register",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "Kayıt ol"
  },
  {
    "word": "regret",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "pişmanlık"
  },
  {
    "word": "regular",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "düzenli"
  },
  {
    "word": "regularly",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "düzenli olarak"
  },
  {
    "word": "regulation",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "düzenleme"
  },
  {
    "word": "reject",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "reddetmek"
  },
  {
    "word": "relate",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "ilgili olmak"
  },
  {
    "word": "related",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "ilişkili"
  },
  {
    "word": "relation",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "ilişki"
  },
  {
    "word": "relationship",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "ilişki"
  },
  {
    "word": "relative",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "B1",
    "tr": "bağıl"
  },
  {
    "word": "relatively",
    "pos": [
      "Adverb"
    ],
    "level": "B2",
    "tr": "Nispeten"
  },
  {
    "word": "relax",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "Rahatlayın"
  },
  {
    "word": "relaxed",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "rahat"
  },
  {
    "word": "relaxing",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "rahatlatıcı"
  },
  {
    "word": "release",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "serbest bırakmak"
  },
  {
    "word": "relevant",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "uygun"
  },
  {
    "word": "reliable",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "güvenilir"
  },
  {
    "word": "relief",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "Rahatlama"
  },
  {
    "word": "religion",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "din"
  },
  {
    "word": "religious",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "dini"
  },
  {
    "word": "rely",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "güvenmek"
  },
  {
    "word": "remain",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "kalmak"
  },
  {
    "word": "remark",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "düşünce"
  },
  {
    "word": "remember",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "hatırlamak"
  },
  {
    "word": "remind",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "hatırlatmak"
  },
  {
    "word": "remote",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "uzak"
  },
  {
    "word": "remove",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "Kaldır"
  },
  {
    "word": "rent",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "kira"
  },
  {
    "word": "repair",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "tamir etmek"
  },
  {
    "word": "repeat",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "tekrar et"
  },
  {
    "word": "repeated",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "tekrarlanan"
  },
  {
    "word": "replace",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "değiştirmek"
  },
  {
    "word": "reply",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "cevap"
  },
  {
    "word": "report",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "bildiri"
  },
  {
    "word": "reporter",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "mukabir"
  },
  {
    "word": "represent",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "temsil etmek"
  },
  {
    "word": "representative",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "B2",
    "tr": "temsilci"
  },
  {
    "word": "reputation",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "itibar"
  },
  {
    "word": "request",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "istek"
  },
  {
    "word": "require",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "gerektirir"
  },
  {
    "word": "requirement",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "gereklilik"
  },
  {
    "word": "rescue",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "kurtarmak"
  },
  {
    "word": "research",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "Araştırma"
  },
  {
    "word": "researcher",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "araştırma görevlisi"
  },
  {
    "word": "reservation",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "rezervasyon"
  },
  {
    "word": "reserve",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "rezerv"
  },
  {
    "word": "resident",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "B2",
    "tr": "oturan"
  },
  {
    "word": "resist",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "direnmek"
  },
  {
    "word": "resolve",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "çözmek"
  },
  {
    "word": "resort",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "dinlenme tesisi"
  },
  {
    "word": "resource",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "kaynak"
  },
  {
    "word": "respect",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "saygı"
  },
  {
    "word": "respond",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "cevap vermek"
  },
  {
    "word": "response",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "tepki"
  },
  {
    "word": "responsibility",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "sorumluluk"
  },
  {
    "word": "responsible",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "sorumluluk sahibi"
  },
  {
    "word": "rest (remaining part)",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "dinlenme"
  },
  {
    "word": "rest (sleep/relax)",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "dinlenme"
  },
  {
    "word": "restaurant",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "restoran"
  },
  {
    "word": "result",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "sonuç"
  },
  {
    "word": "retain",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "tutmak"
  },
  {
    "word": "retire",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "emekli olmak"
  },
  {
    "word": "retired",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "emekli"
  },
  {
    "word": "return",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "dönüş"
  },
  {
    "word": "reveal",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "ortaya çıkartmak"
  },
  {
    "word": "review",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "gözden geçirmek"
  },
  {
    "word": "revise",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "tashih"
  },
  {
    "word": "revolution",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "devrim"
  },
  {
    "word": "reward",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "ödül"
  },
  {
    "word": "rhythm",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "ritim"
  },
  {
    "word": "rice",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "pirinç"
  },
  {
    "word": "rich",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "zengin"
  },
  {
    "word": "rid",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "kurtulmak"
  },
  {
    "word": "ride",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "binmek"
  },
  {
    "word": "right",
    "pos": [
      "Noun",
      "Adjective",
      "Adverb"
    ],
    "level": "A1",
    "tr": "sağ"
  },
  {
    "word": "ring",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "."
  },
  {
    "word": "rise",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "yükselmek"
  },
  {
    "word": "risk",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "risk"
  },
  {
    "word": "river",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "nehir"
  },
  {
    "word": "road",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "yol"
  },
  {
    "word": "robot",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "robot"
  },
  {
    "word": "rock (music)",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "Kaya"
  },
  {
    "word": "rock (stone)",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "Kaya"
  },
  {
    "word": "role",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "rol"
  },
  {
    "word": "roll",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "rulo"
  },
  {
    "word": "romantic",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "romantik"
  },
  {
    "word": "roof",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "çatı"
  },
  {
    "word": "room",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "oda"
  },
  {
    "word": "root",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "kök"
  },
  {
    "word": "rope",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "İp"
  },
  {
    "word": "rough",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "kaba"
  },
  {
    "word": "round",
    "pos": [
      "Noun",
      "Adjective",
      "Adverb",
      "Preposition"
    ],
    "level": "A2",
    "tr": "yuvarlak"
  },
  {
    "word": "route",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "rota"
  },
  {
    "word": "routine",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A1",
    "tr": "rutin"
  },
  {
    "word": "row",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "sıra"
  },
  {
    "word": "royal",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "Kraliyet"
  },
  {
    "word": "rub",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "ovmak"
  },
  {
    "word": "rubber",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "B2",
    "tr": "silgi"
  },
  {
    "word": "rude",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "kaba"
  },
  {
    "word": "rule",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "kural"
  },
  {
    "word": "run",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "Çalıştırmak"
  },
  {
    "word": "runner",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "koşucu"
  },
  {
    "word": "running",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "çalışan"
  },
  {
    "word": "rural",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "kırsal"
  },
  {
    "word": "rush",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "acele"
  },
  {
    "word": "sad",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "üzgün"
  },
  {
    "word": "sadly",
    "pos": [
      "Adverb"
    ],
    "level": "A2",
    "tr": "ne yazık ki"
  },
  {
    "word": "safe",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "kasa"
  },
  {
    "word": "safety",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "Emniyet"
  },
  {
    "word": "sail",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "yelken"
  },
  {
    "word": "sailing",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "yelkencilik"
  },
  {
    "word": "sailor",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "denizci"
  },
  {
    "word": "salad",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "salata"
  },
  {
    "word": "salary",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "maaş"
  },
  {
    "word": "sale",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "satış"
  },
  {
    "word": "salt",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "tuz"
  },
  {
    "word": "same",
    "pos": [
      "Adjective",
      "Adverb",
      "Pronoun"
    ],
    "level": "A1",
    "tr": "aynı"
  },
  {
    "word": "sample",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "örneklem"
  },
  {
    "word": "sand",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "kum"
  },
  {
    "word": "sandwich",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "sandviç"
  },
  {
    "word": "satellite",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "uydu"
  },
  {
    "word": "satisfied",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "memnun"
  },
  {
    "word": "satisfy",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "tatmin etmek"
  },
  {
    "word": "Saturday",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Cumartesi"
  },
  {
    "word": "sauce",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "Sos"
  },
  {
    "word": "save",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "kayıt etmek"
  },
  {
    "word": "saving",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "tasarruf"
  },
  {
    "word": "say",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "söyle"
  },
  {
    "word": "scale",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "ölçek"
  },
  {
    "word": "scan",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "tarama"
  },
  {
    "word": "scared",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "korkuttu"
  },
  {
    "word": "scary",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "korkunç"
  },
  {
    "word": "scene",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "faliyet alani, sahne"
  },
  {
    "word": "schedule",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "program"
  },
  {
    "word": "school",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "okul"
  },
  {
    "word": "science",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Bilim"
  },
  {
    "word": "scientific",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "ilmi"
  },
  {
    "word": "scientist",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Bilim insanı"
  },
  {
    "word": "score",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "Puan"
  },
  {
    "word": "scream",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "çığlık"
  },
  {
    "word": "screen",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "ekran"
  },
  {
    "word": "script",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "betik"
  },
  {
    "word": "sculpture",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "heykel"
  },
  {
    "word": "sea",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "deniz"
  },
  {
    "word": "search",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "arama"
  },
  {
    "word": "season",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "mevsim"
  },
  {
    "word": "seat",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "oturma yeri"
  },
  {
    "word": "second (next after the first)",
    "pos": [
      "Determiner"
    ],
    "level": "A1",
    "tr": "ikinci (ilkinden sonraki)"
  },
  {
    "word": "second (unit of time)",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "saniye (zaman birimi)"
  },
  {
    "word": "secondary",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "ikincil"
  },
  {
    "word": "secret",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A2",
    "tr": "gizli"
  },
  {
    "word": "secretary",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "Sekreter"
  },
  {
    "word": "section",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Bölüm"
  },
  {
    "word": "sector",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "sektör"
  },
  {
    "word": "secure",
    "pos": [
      "Verb",
      "Adjective"
    ],
    "level": "B2",
    "tr": "güvenli"
  },
  {
    "word": "security",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "güvenlik"
  },
  {
    "word": "see",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "görmek"
  },
  {
    "word": "seed",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "tohum"
  },
  {
    "word": "seek",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "aramak"
  },
  {
    "word": "seem",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "görünmek"
  },
  {
    "word": "select",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "seçmek"
  },
  {
    "word": "selection",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "seçim"
  },
  {
    "word": "self",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "öz"
  },
  {
    "word": "sell",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "satmak"
  },
  {
    "word": "senate",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "senato"
  },
  {
    "word": "senator",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "senatör"
  },
  {
    "word": "send",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "gönderme"
  },
  {
    "word": "senior",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "kıdemli"
  },
  {
    "word": "sense",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "duyu"
  },
  {
    "word": "sensible",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "mantıklı"
  },
  {
    "word": "sensitive",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "hassas"
  },
  {
    "word": "sentence",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "cümle"
  },
  {
    "word": "separate",
    "pos": [
      "Verb",
      "Adjective"
    ],
    "level": "A2",
    "tr": "ayrı"
  },
  {
    "word": "September",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Eylül"
  },
  {
    "word": "sequence",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "tespiti"
  },
  {
    "word": "series",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "dizi"
  },
  {
    "word": "serious",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "ciddi"
  },
  {
    "word": "seriously",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "ciddi anlamda"
  },
  {
    "word": "servant",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "hizmetçi"
  },
  {
    "word": "serve",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "servis"
  },
  {
    "word": "service",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "hizmet"
  },
  {
    "word": "session",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "oturum, toplantı, celse"
  },
  {
    "word": "set (group)",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "Ayarlamak"
  },
  {
    "word": "set (put)",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "Ayarlamak"
  },
  {
    "word": "setting",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "ayar"
  },
  {
    "word": "settle",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "yerleşmek"
  },
  {
    "word": "seven",
    "pos": [
      "Other"
    ],
    "level": "A1",
    "tr": "Yedi"
  },
  {
    "word": "seventeen",
    "pos": [
      "Other"
    ],
    "level": "A1",
    "tr": "on yedi"
  },
  {
    "word": "seventy",
    "pos": [
      "Other"
    ],
    "level": "A1",
    "tr": "yetmiş"
  },
  {
    "word": "several",
    "pos": [
      "Pronoun",
      "Determiner"
    ],
    "level": "A2",
    "tr": "birkaç"
  },
  {
    "word": "severe",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "şiddetli"
  },
  {
    "word": "sex",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "seks"
  },
  {
    "word": "sexual",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "cinsel"
  },
  {
    "word": "shade",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "gölge"
  },
  {
    "word": "shadow",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "gölge"
  },
  {
    "word": "shake",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "sallamak"
  },
  {
    "word": "shall modal",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "modal olacaktır"
  },
  {
    "word": "shallow",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "sığ"
  },
  {
    "word": "shame",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "utanç"
  },
  {
    "word": "shape",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "şekil"
  },
  {
    "word": "share",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "Paylaş"
  },
  {
    "word": "sharp",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "keskin"
  },
  {
    "word": "she",
    "pos": [
      "Pronoun"
    ],
    "level": "A1",
    "tr": "o"
  },
  {
    "word": "sheep",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "koyun"
  },
  {
    "word": "sheet",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "tabaka"
  },
  {
    "word": "shelf",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "raf"
  },
  {
    "word": "shell",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "kabuk"
  },
  {
    "word": "shelter",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "barınak"
  },
  {
    "word": "shift",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "vardiya"
  },
  {
    "word": "shine",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "parlamak"
  },
  {
    "word": "shiny",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "parlak"
  },
  {
    "word": "ship",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "gemi"
  },
  {
    "word": "shirt",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "gömlek"
  },
  {
    "word": "shock",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "şok"
  },
  {
    "word": "shocked",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "şok"
  },
  {
    "word": "shoe",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "ayakkabı"
  },
  {
    "word": "shoot",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "ateş etmek"
  },
  {
    "word": "shooting",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "çekim"
  },
  {
    "word": "shop",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "Dükkan"
  },
  {
    "word": "shopping",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "alışveriş yapmak"
  },
  {
    "word": "short",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "kısa"
  },
  {
    "word": "shot",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "atış"
  },
  {
    "word": "should modal",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "modal olmalıdır"
  },
  {
    "word": "shoulder",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "omuz"
  },
  {
    "word": "shout",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "bağırmak"
  },
  {
    "word": "show",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "göstermek"
  },
  {
    "word": "shower",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "duş"
  },
  {
    "word": "shut",
    "pos": [
      "Verb",
      "Adjective"
    ],
    "level": "A2",
    "tr": "kapamak"
  },
  {
    "word": "shy",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "utangaç"
  },
  {
    "word": "sick",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "hasta"
  },
  {
    "word": "side",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "yan"
  },
  {
    "word": "sight",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "görme"
  },
  {
    "word": "sign",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "işaret"
  },
  {
    "word": "signal",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "işaret"
  },
  {
    "word": "significant",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "önemli"
  },
  {
    "word": "significantly",
    "pos": [
      "Adverb"
    ],
    "level": "B2",
    "tr": "önemli ölçüde"
  },
  {
    "word": "silence",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "Sessizlik"
  },
  {
    "word": "silent",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "sessiz"
  },
  {
    "word": "silk",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "ipek"
  },
  {
    "word": "silly",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "saçma"
  },
  {
    "word": "silver",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A2",
    "tr": "gümüş"
  },
  {
    "word": "similar",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "benzer"
  },
  {
    "word": "similarity",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "benzerlik"
  },
  {
    "word": "similarly",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "benzer şekilde"
  },
  {
    "word": "simple",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "basit"
  },
  {
    "word": "simply",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "basitçe"
  },
  {
    "word": "since",
    "pos": [
      "Adverb",
      "Preposition",
      "Conjunction"
    ],
    "level": "A2",
    "tr": "dan beri"
  },
  {
    "word": "sincere",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "samimi"
  },
  {
    "word": "sing",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "şarkı söyle"
  },
  {
    "word": "singer",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "şarkıcı"
  },
  {
    "word": "singing",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "Şarkı söyleme"
  },
  {
    "word": "single",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A2",
    "tr": "tek"
  },
  {
    "word": "sink",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "lavabo"
  },
  {
    "word": "sir",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "Bayım"
  },
  {
    "word": "sister",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "kız kardeş"
  },
  {
    "word": "sit",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "sit"
  },
  {
    "word": "site",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "yer"
  },
  {
    "word": "situation",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "durum"
  },
  {
    "word": "six",
    "pos": [
      "Other"
    ],
    "level": "A1",
    "tr": "altı"
  },
  {
    "word": "sixteen",
    "pos": [
      "Other"
    ],
    "level": "A1",
    "tr": "on altı"
  },
  {
    "word": "sixty",
    "pos": [
      "Other"
    ],
    "level": "A1",
    "tr": "altmış"
  },
  {
    "word": "size",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "boyut"
  },
  {
    "word": "ski",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "kayak"
  },
  {
    "word": "skiing",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "kayak"
  },
  {
    "word": "skill",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "beceri"
  },
  {
    "word": "skin",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "cilt"
  },
  {
    "word": "skirt",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "etek"
  },
  {
    "word": "sky",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "gökyüzü"
  },
  {
    "word": "slave",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "köle"
  },
  {
    "word": "sleep",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "uyku"
  },
  {
    "word": "slice",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "dilim"
  },
  {
    "word": "slide",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "kaymak"
  },
  {
    "word": "slight",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "hafif"
  },
  {
    "word": "slightly",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "hafifçe"
  },
  {
    "word": "slip",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "kayma"
  },
  {
    "word": "slope",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "eğim"
  },
  {
    "word": "slow",
    "pos": [
      "Verb",
      "Adjective"
    ],
    "level": "A1",
    "tr": "yavaş"
  },
  {
    "word": "slowly",
    "pos": [
      "Adverb"
    ],
    "level": "A2",
    "tr": "yavaşça"
  },
  {
    "word": "small",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "küçük"
  },
  {
    "word": "smart",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "akıllı"
  },
  {
    "word": "smartphone",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "uslu çınka"
  },
  {
    "word": "smell",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "koku"
  },
  {
    "word": "smile",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "gülümsemek"
  },
  {
    "word": "smoke",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "Sigara içmek"
  },
  {
    "word": "smoking",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "sigara içmek"
  },
  {
    "word": "smooth",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "pürüzsüz"
  },
  {
    "word": "snake",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "yılan"
  },
  {
    "word": "sneaker",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "sneaker"
  },
  {
    "word": "snow",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "kar"
  },
  {
    "word": "so",
    "pos": [
      "Adverb",
      "Conjunction"
    ],
    "level": "A1",
    "tr": "yani"
  },
  {
    "word": "soap",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "sabun"
  },
  {
    "word": "soccer",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "futbol"
  },
  {
    "word": "social",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "sosyal"
  },
  {
    "word": "society",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "toplum"
  },
  {
    "word": "sock",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "çorap"
  },
  {
    "word": "soft",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "yumuşak"
  },
  {
    "word": "software",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "yazılım"
  },
  {
    "word": "soil",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "toprak"
  },
  {
    "word": "solar",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "güneş"
  },
  {
    "word": "soldier",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "asker"
  },
  {
    "word": "solid",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "B1",
    "tr": "katı"
  },
  {
    "word": "solution",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "çözüm"
  },
  {
    "word": "solve",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "çözmek"
  },
  {
    "word": "some",
    "pos": [
      "Pronoun",
      "Determiner"
    ],
    "level": "A1",
    "tr": "biraz"
  },
  {
    "word": "somebody",
    "pos": [
      "Pronoun"
    ],
    "level": "A1",
    "tr": "birisi"
  },
  {
    "word": "someone",
    "pos": [
      "Pronoun"
    ],
    "level": "A1",
    "tr": "birisi"
  },
  {
    "word": "something",
    "pos": [
      "Pronoun"
    ],
    "level": "A1",
    "tr": "bir şey"
  },
  {
    "word": "sometimes",
    "pos": [
      "Adverb"
    ],
    "level": "A1",
    "tr": "ara sıra"
  },
  {
    "word": "somewhat",
    "pos": [
      "Adverb"
    ],
    "level": "B2",
    "tr": "biraz"
  },
  {
    "word": "somewhere",
    "pos": [
      "Adverb",
      "Pronoun"
    ],
    "level": "A2",
    "tr": "bir yerde"
  },
  {
    "word": "son",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "oğul"
  },
  {
    "word": "song",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "şarkı"
  },
  {
    "word": "soon",
    "pos": [
      "Adverb"
    ],
    "level": "A1",
    "tr": "yakında"
  },
  {
    "word": "sorry",
    "pos": [
      "Adjective",
      "Exclamation"
    ],
    "level": "A1",
    "tr": "afedersiniz"
  },
  {
    "word": "sort",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "çeşit"
  },
  {
    "word": "soul",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "ruh"
  },
  {
    "word": "sound",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "ses"
  },
  {
    "word": "soup",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "çorba"
  },
  {
    "word": "source",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "kaynak"
  },
  {
    "word": "south",
    "pos": [
      "Noun",
      "Adjective",
      "Adverb"
    ],
    "level": "A1",
    "tr": "güney"
  },
  {
    "word": "southern",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "güney"
  },
  {
    "word": "space",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Uzay"
  },
  {
    "word": "speak",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "konuşması"
  },
  {
    "word": "speaker",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "konuşmacı"
  },
  {
    "word": "special",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "özel"
  },
  {
    "word": "specialist",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "B2",
    "tr": "uzman"
  },
  {
    "word": "species",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "."
  },
  {
    "word": "specific",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "özel"
  },
  {
    "word": "specifically",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "özellikle"
  },
  {
    "word": "speech",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "konuşma"
  },
  {
    "word": "speed",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "hız"
  },
  {
    "word": "spell",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "harf harf kodlamak"
  },
  {
    "word": "spelling",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "yazım"
  },
  {
    "word": "spend",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "geçirmek"
  },
  {
    "word": "spending",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "harcama"
  },
  {
    "word": "spicy",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "baharatlı"
  },
  {
    "word": "spider",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "örümcek"
  },
  {
    "word": "spirit",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "ruh"
  },
  {
    "word": "spiritual",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "manevi"
  },
  {
    "word": "split",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "Bölünmüş"
  },
  {
    "word": "spoken",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "konuşulmuş"
  },
  {
    "word": "sponsor",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "sponsor"
  },
  {
    "word": "spoon",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "kaşık"
  },
  {
    "word": "sport",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "spor"
  },
  {
    "word": "spot",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "yer"
  },
  {
    "word": "spread",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "yayılmış"
  },
  {
    "word": "spring",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "bahar"
  },
  {
    "word": "square",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A2",
    "tr": "Meydan"
  },
  {
    "word": "stable",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "kararlı"
  },
  {
    "word": "stadium",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "stadyum"
  },
  {
    "word": "staff",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "Personel"
  },
  {
    "word": "stage",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "sahne"
  },
  {
    "word": "stair",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "basamak"
  },
  {
    "word": "stamp",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "pul"
  },
  {
    "word": "stand",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "ayakta durmak"
  },
  {
    "word": "standard",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "B1",
    "tr": "standart"
  },
  {
    "word": "star",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "star"
  },
  {
    "word": "stare",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "gözünü dikmek"
  },
  {
    "word": "start",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "Başlat"
  },
  {
    "word": "state",
    "pos": [
      "Noun",
      "Verb",
      "Adjective"
    ],
    "level": "A2",
    "tr": "durum"
  },
  {
    "word": "statement",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Beyan"
  },
  {
    "word": "station",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "istasyon"
  },
  {
    "word": "statistic",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "i̇statistik"
  },
  {
    "word": "statue",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "heykel"
  },
  {
    "word": "status",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "durum"
  },
  {
    "word": "stay",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "kalmak"
  },
  {
    "word": "steady",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "istikrarlı"
  },
  {
    "word": "steal",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "çalmak"
  },
  {
    "word": "steel",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "çelik"
  },
  {
    "word": "steep",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "dik"
  },
  {
    "word": "step",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "adım"
  },
  {
    "word": "stick (piece of wood)",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "Çubuk"
  },
  {
    "word": "stick (push into/attach)",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "Çubuk"
  },
  {
    "word": "sticky",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "yapışkan"
  },
  {
    "word": "stiff",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "katı"
  },
  {
    "word": "still",
    "pos": [
      "Adjective",
      "Adverb"
    ],
    "level": "A1",
    "tr": "yine"
  },
  {
    "word": "stock",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "Stok"
  },
  {
    "word": "stomach",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "mide"
  },
  {
    "word": "stone",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "taş"
  },
  {
    "word": "stop",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "Dur"
  },
  {
    "word": "store",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "mağaza"
  },
  {
    "word": "storm",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "fırtına"
  },
  {
    "word": "story",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "hikaye"
  },
  {
    "word": "stove",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "soba, fırın, ocak"
  },
  {
    "word": "straight",
    "pos": [
      "Adjective",
      "Adverb"
    ],
    "level": "A2",
    "tr": "Düz"
  },
  {
    "word": "strange",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "garip"
  },
  {
    "word": "stranger",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "yabancı"
  },
  {
    "word": "strategy",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "strateji"
  },
  {
    "word": "stream",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "Akış"
  },
  {
    "word": "street",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "sokak"
  },
  {
    "word": "strength",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "kuvvet"
  },
  {
    "word": "stress",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "stres"
  },
  {
    "word": "stretch",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "Uzatmak"
  },
  {
    "word": "strict",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "sıkı"
  },
  {
    "word": "strike",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "vuruş"
  },
  {
    "word": "string",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "sicim"
  },
  {
    "word": "strong",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "kuvvetli"
  },
  {
    "word": "strongly",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "şiddetle"
  },
  {
    "word": "structure",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "yapı"
  },
  {
    "word": "struggle",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "mücadele etmek"
  },
  {
    "word": "student",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Öğrenci"
  },
  {
    "word": "studio",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "stüdyo"
  },
  {
    "word": "study",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "ders çalışma"
  },
  {
    "word": "stuff",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "şey"
  },
  {
    "word": "stupid",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "Aptal"
  },
  {
    "word": "style",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "stil"
  },
  {
    "word": "subject",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A1",
    "tr": "konu"
  },
  {
    "word": "submit",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "gönder"
  },
  {
    "word": "substance",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "madde"
  },
  {
    "word": "subway",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "metro"
  },
  {
    "word": "succeed",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "başarılı olmak"
  },
  {
    "word": "success",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "başarı"
  },
  {
    "word": "successful",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "başarılı"
  },
  {
    "word": "successfully",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "başarılı olarak"
  },
  {
    "word": "such",
    "pos": [
      "Pronoun",
      "Determiner"
    ],
    "level": "A2",
    "tr": "böyle"
  },
  {
    "word": "sudden",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "ani"
  },
  {
    "word": "suddenly",
    "pos": [
      "Adverb"
    ],
    "level": "A2",
    "tr": "aniden"
  },
  {
    "word": "suffer",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "acı çekmek"
  },
  {
    "word": "sugar",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "şeker"
  },
  {
    "word": "suggest",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "önermek"
  },
  {
    "word": "suggestion",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "öneri"
  },
  {
    "word": "suit",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "takım elbise"
  },
  {
    "word": "suitable",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "uygun"
  },
  {
    "word": "sum",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "toplam"
  },
  {
    "word": "summarize",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "özetlemek"
  },
  {
    "word": "summary",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "özet"
  },
  {
    "word": "summer",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "yaz"
  },
  {
    "word": "sun",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Güneş"
  },
  {
    "word": "Sunday",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Pazar"
  },
  {
    "word": "supermarket",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "süpermarket"
  },
  {
    "word": "supply",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "arz"
  },
  {
    "word": "support",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "destek"
  },
  {
    "word": "supporter",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "destekçi"
  },
  {
    "word": "suppose",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "varsaymak"
  },
  {
    "word": "sure",
    "pos": [
      "Adjective",
      "Adverb"
    ],
    "level": "A1",
    "tr": "Elbette"
  },
  {
    "word": "surely",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "elbette"
  },
  {
    "word": "surface",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "yüzey"
  },
  {
    "word": "surgery",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "varlığı"
  },
  {
    "word": "surprise",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "sürpriz"
  },
  {
    "word": "surprised",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "sürpriz"
  },
  {
    "word": "surprising",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "şaşırtıcı"
  },
  {
    "word": "surround",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "kuşatma"
  },
  {
    "word": "surrounding",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "çevreleyen"
  },
  {
    "word": "survey",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "anket"
  },
  {
    "word": "survive",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "hayatta kalmak"
  },
  {
    "word": "suspect",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "şüpheli"
  },
  {
    "word": "swear",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "yemin etmek"
  },
  {
    "word": "sweater",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Kazak"
  },
  {
    "word": "sweep",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "süpürme"
  },
  {
    "word": "sweet",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "tatlı"
  },
  {
    "word": "swim",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "yüzmek"
  },
  {
    "word": "swimming",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "yüzme"
  },
  {
    "word": "switch",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "değiştirmek"
  },
  {
    "word": "symbol",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "sembol"
  },
  {
    "word": "sympathy",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "sempati"
  },
  {
    "word": "symptom",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "belirti"
  },
  {
    "word": "system",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "sistem"
  },
  {
    "word": "T-shirt",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "tişört"
  },
  {
    "word": "table",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "tablo"
  },
  {
    "word": "tablet",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "tablet"
  },
  {
    "word": "tail",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "kuyruk"
  },
  {
    "word": "take",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "almak"
  },
  {
    "word": "tale",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "hikâye"
  },
  {
    "word": "talent",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "-"
  },
  {
    "word": "talented",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "yetenekli"
  },
  {
    "word": "talk",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "konuşma"
  },
  {
    "word": "tall",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "uzun boylu"
  },
  {
    "word": "tank",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "tank"
  },
  {
    "word": "tape",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "bant"
  },
  {
    "word": "target",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "hedef"
  },
  {
    "word": "task",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "görev"
  },
  {
    "word": "taste",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "damak zevki"
  },
  {
    "word": "tax",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "vergi"
  },
  {
    "word": "taxi",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "taksi"
  },
  {
    "word": "tea",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Çay"
  },
  {
    "word": "teach",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "öğretme"
  },
  {
    "word": "teacher",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "öğretmen"
  },
  {
    "word": "teaching",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "öğretim"
  },
  {
    "word": "team",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "takım"
  },
  {
    "word": "tear",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "yırtma"
  },
  {
    "word": "technical",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "teknik"
  },
  {
    "word": "technique",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "teknik"
  },
  {
    "word": "technology",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "teknoloji"
  },
  {
    "word": "teenage",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "adolesan"
  },
  {
    "word": "teenager",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "genç"
  },
  {
    "word": "telephone",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "telefon"
  },
  {
    "word": "television",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "televizyon"
  },
  {
    "word": "tell",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "söylemek"
  },
  {
    "word": "temperature",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "sıcaklık"
  },
  {
    "word": "temporary",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "geçici"
  },
  {
    "word": "ten",
    "pos": [
      "Other"
    ],
    "level": "A1",
    "tr": "on"
  },
  {
    "word": "tend",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "Bakmak"
  },
  {
    "word": "tennis",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "tenis"
  },
  {
    "word": "tent",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "çadır"
  },
  {
    "word": "term",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "terim"
  },
  {
    "word": "terrible",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "korkunç"
  },
  {
    "word": "test",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "Ölçek"
  },
  {
    "word": "text",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "Metin"
  },
  {
    "word": "than",
    "pos": [
      "Conjunction"
    ],
    "level": "A1",
    "tr": "göre"
  },
  {
    "word": "thank",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "teşekkür"
  },
  {
    "word": "thanks",
    "pos": [
      "Noun",
      "Exclamation"
    ],
    "level": "A1",
    "tr": "Teşekkürler"
  },
  {
    "word": "that",
    "pos": [
      "Adverb",
      "Pronoun",
      "Determiner",
      "Conjunction"
    ],
    "level": "A1",
    "tr": "o"
  },
  {
    "word": "the",
    "pos": [
      "Article"
    ],
    "level": "A1",
    "tr": "danışmanım"
  },
  {
    "word": "theater",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "tiyatro"
  },
  {
    "word": "their",
    "pos": [
      "Determiner"
    ],
    "level": "A1",
    "tr": "onların"
  },
  {
    "word": "theirs",
    "pos": [
      "Pronoun"
    ],
    "level": "B1",
    "tr": "onların"
  },
  {
    "word": "them",
    "pos": [
      "Pronoun"
    ],
    "level": "A1",
    "tr": "onları"
  },
  {
    "word": "theme",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "tema"
  },
  {
    "word": "themselves",
    "pos": [
      "Pronoun"
    ],
    "level": "A2",
    "tr": "kendilerini"
  },
  {
    "word": "then",
    "pos": [
      "Adverb"
    ],
    "level": "A1",
    "tr": "sonra"
  },
  {
    "word": "theory",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "teori"
  },
  {
    "word": "therapy",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "sonu"
  },
  {
    "word": "there",
    "pos": [
      "Adverb"
    ],
    "level": "A1",
    "tr": "Orada"
  },
  {
    "word": "therefore",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "bu nedenle"
  },
  {
    "word": "they",
    "pos": [
      "Pronoun"
    ],
    "level": "A1",
    "tr": "onlar"
  },
  {
    "word": "thick",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "kalın"
  },
  {
    "word": "thief",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "hırsız"
  },
  {
    "word": "thin",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "ince"
  },
  {
    "word": "thing",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "şey"
  },
  {
    "word": "think",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "düşünmek"
  },
  {
    "word": "thinking",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "düşünme"
  },
  {
    "word": "third",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "üçüncü"
  },
  {
    "word": "thirsty",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "susuz"
  },
  {
    "word": "thirteen",
    "pos": [
      "Other"
    ],
    "level": "A1",
    "tr": "on üç"
  },
  {
    "word": "thirty",
    "pos": [
      "Other"
    ],
    "level": "A1",
    "tr": "otuz"
  },
  {
    "word": "this",
    "pos": [
      "Adverb",
      "Pronoun",
      "Determiner"
    ],
    "level": "A1",
    "tr": "bu"
  },
  {
    "word": "though",
    "pos": [
      "Adverb",
      "Conjunction"
    ],
    "level": "B1",
    "tr": "rağmen"
  },
  {
    "word": "thought",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "düşünce"
  },
  {
    "word": "thousand",
    "pos": [
      "Other"
    ],
    "level": "A1",
    "tr": "bin"
  },
  {
    "word": "threat",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "tehdit"
  },
  {
    "word": "threaten",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "tehdit etmek"
  },
  {
    "word": "three",
    "pos": [
      "Other"
    ],
    "level": "A1",
    "tr": "üç"
  },
  {
    "word": "throat",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "boğaz"
  },
  {
    "word": "through",
    "pos": [
      "Adverb",
      "Preposition"
    ],
    "level": "A1",
    "tr": "vasıtasıyla"
  },
  {
    "word": "throughout",
    "pos": [
      "Adverb",
      "Preposition"
    ],
    "level": "B1",
    "tr": "boyunca"
  },
  {
    "word": "throw",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "atmak"
  },
  {
    "word": "Thursday",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Perşembe"
  },
  {
    "word": "thus",
    "pos": [
      "Adverb"
    ],
    "level": "B2",
    "tr": "Böylece"
  },
  {
    "word": "ticket",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "bilet"
  },
  {
    "word": "tie",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "kravat"
  },
  {
    "word": "tight",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "sıkı"
  },
  {
    "word": "till",
    "pos": [
      "Preposition",
      "Conjunction"
    ],
    "level": "B1",
    "tr": "kadar"
  },
  {
    "word": "time",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "zaman"
  },
  {
    "word": "tiny",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "çok küçük"
  },
  {
    "word": "tip",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "İpucu"
  },
  {
    "word": "tire",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "tekerlek"
  },
  {
    "word": "tired",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "yorgun"
  },
  {
    "word": "title",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "Başlık"
  },
  {
    "word": "to",
    "pos": [
      "Preposition"
    ],
    "level": "A1",
    "tr": "için"
  },
  {
    "word": "today",
    "pos": [
      "Noun",
      "Adverb"
    ],
    "level": "A1",
    "tr": "bugün"
  },
  {
    "word": "toe",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "ayak parmağı"
  },
  {
    "word": "together",
    "pos": [
      "Adverb"
    ],
    "level": "A1",
    "tr": "birlikte"
  },
  {
    "word": "toilet",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "tuvalet"
  },
  {
    "word": "tomato",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "domates"
  },
  {
    "word": "tomorrow",
    "pos": [
      "Noun",
      "Adverb"
    ],
    "level": "A1",
    "tr": "yarın"
  },
  {
    "word": "ton",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "ton"
  },
  {
    "word": "tone",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "ton"
  },
  {
    "word": "tongue",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "dil"
  },
  {
    "word": "tonight",
    "pos": [
      "Noun",
      "Adverb"
    ],
    "level": "A1",
    "tr": "Bu gece"
  },
  {
    "word": "too",
    "pos": [
      "Adverb"
    ],
    "level": "A1",
    "tr": "çok"
  },
  {
    "word": "tool",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "araç"
  },
  {
    "word": "tooth",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "diş"
  },
  {
    "word": "top",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A2",
    "tr": "üst"
  },
  {
    "word": "topic",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "konu"
  },
  {
    "word": "total",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "B1",
    "tr": "Toplam"
  },
  {
    "word": "totally",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "bütünüyle"
  },
  {
    "word": "touch",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "dokunma"
  },
  {
    "word": "tough",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "zorlu"
  },
  {
    "word": "tour",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "tur"
  },
  {
    "word": "tourism",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "turizm"
  },
  {
    "word": "tourist",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "turist"
  },
  {
    "word": "toward",
    "pos": [
      "Preposition"
    ],
    "level": "A2",
    "tr": "doğru"
  },
  {
    "word": "towel",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "havlu"
  },
  {
    "word": "tower",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "kule"
  },
  {
    "word": "town",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "kasaba"
  },
  {
    "word": "toy",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A2",
    "tr": "oyuncak"
  },
  {
    "word": "track",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "Izlemek"
  },
  {
    "word": "trade",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "Ticaret"
  },
  {
    "word": "tradition",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "gelenek"
  },
  {
    "word": "traditional",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "geleneksel"
  },
  {
    "word": "traffic",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "trafik"
  },
  {
    "word": "train",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "tren"
  },
  {
    "word": "trainer",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "trainer"
  },
  {
    "word": "training",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "Eğitim"
  },
  {
    "word": "transfer",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "Aktar"
  },
  {
    "word": "transform",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "dönüştürmek"
  },
  {
    "word": "transition",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "geçiş"
  },
  {
    "word": "translate",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "Çevirmek"
  },
  {
    "word": "translation",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "tercüme"
  },
  {
    "word": "transport",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "Ulaşım"
  },
  {
    "word": "transportation",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "taşımacılık"
  },
  {
    "word": "trash",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "çöp"
  },
  {
    "word": "travel",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "seyahat"
  },
  {
    "word": "traveler",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "yolcu"
  },
  {
    "word": "treat",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "tedavi etmek"
  },
  {
    "word": "treatment",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "tedavi"
  },
  {
    "word": "tree",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "ağaç"
  },
  {
    "word": "trend",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "akım"
  },
  {
    "word": "trial",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "Deneme"
  },
  {
    "word": "trick",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "hile"
  },
  {
    "word": "trip",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "gezi"
  },
  {
    "word": "tropical",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "tropikal"
  },
  {
    "word": "trouble",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "sorun"
  },
  {
    "word": "truck",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "kamyon"
  },
  {
    "word": "true",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "true"
  },
  {
    "word": "truly",
    "pos": [
      "Adverb"
    ],
    "level": "B2",
    "tr": "gerçekten"
  },
  {
    "word": "trust",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "güven"
  },
  {
    "word": "truth",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "hakikat"
  },
  {
    "word": "try",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "Deneyin"
  },
  {
    "word": "tube",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "tüp"
  },
  {
    "word": "Tuesday",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Salı"
  },
  {
    "word": "tune",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "melodi"
  },
  {
    "word": "tunnel",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "tünel"
  },
  {
    "word": "turn",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "çevirmek"
  },
  {
    "word": "TV",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "televizyon"
  },
  {
    "word": "twelve",
    "pos": [
      "Other"
    ],
    "level": "A1",
    "tr": "on iki"
  },
  {
    "word": "twenty",
    "pos": [
      "Other"
    ],
    "level": "A1",
    "tr": "yirmi"
  },
  {
    "word": "twice",
    "pos": [
      "Adverb"
    ],
    "level": "A1",
    "tr": "iki defa"
  },
  {
    "word": "twin",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A2",
    "tr": "ikiz"
  },
  {
    "word": "two",
    "pos": [
      "Other"
    ],
    "level": "A1",
    "tr": "iki"
  },
  {
    "word": "type",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "tip"
  },
  {
    "word": "typical",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "tipik"
  },
  {
    "word": "typically",
    "pos": [
      "Adverb"
    ],
    "level": "B1",
    "tr": "tipik"
  },
  {
    "word": "ugly",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "çirkin"
  },
  {
    "word": "ultimately",
    "pos": [
      "Adverb"
    ],
    "level": "B2",
    "tr": "en sonunda"
  },
  {
    "word": "umbrella",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "şemsiye"
  },
  {
    "word": "unable",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "aciz"
  },
  {
    "word": "uncle",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "amca dayı"
  },
  {
    "word": "uncomfortable",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "rahatsız"
  },
  {
    "word": "unconscious",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "bilinçsiz"
  },
  {
    "word": "under",
    "pos": [
      "Adverb",
      "Preposition"
    ],
    "level": "A1",
    "tr": "altında"
  },
  {
    "word": "underground",
    "pos": [
      "Adjective",
      "Adverb"
    ],
    "level": "A2",
    "tr": "yeraltı"
  },
  {
    "word": "understand",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "anlama"
  },
  {
    "word": "understanding",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "anlayış"
  },
  {
    "word": "underwear",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "iç çamaşırı"
  },
  {
    "word": "unemployed",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "işsiz"
  },
  {
    "word": "unemployment",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "işsizlik"
  },
  {
    "word": "unexpected",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "beklenmedik"
  },
  {
    "word": "unfair",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "haksız"
  },
  {
    "word": "unfortunately",
    "pos": [
      "Adverb"
    ],
    "level": "A2",
    "tr": "ne yazık ki"
  },
  {
    "word": "unhappy",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "mutsuz"
  },
  {
    "word": "uniform",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "üniforma"
  },
  {
    "word": "union",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "Birlik"
  },
  {
    "word": "unique",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "benzersiz"
  },
  {
    "word": "unit",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "birim"
  },
  {
    "word": "united",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "Birleşik"
  },
  {
    "word": "universe",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "Evren"
  },
  {
    "word": "university",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Üniversite"
  },
  {
    "word": "unknown",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "Bilinmeyen"
  },
  {
    "word": "unless",
    "pos": [
      "Conjunction"
    ],
    "level": "B1",
    "tr": "olmadıkça"
  },
  {
    "word": "unlike",
    "pos": [
      "Preposition"
    ],
    "level": "B1",
    "tr": "aksine"
  },
  {
    "word": "unlikely",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "olası olmayan"
  },
  {
    "word": "unnecessary",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "gereksiz"
  },
  {
    "word": "unpleasant",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "hoş olmayan"
  },
  {
    "word": "until",
    "pos": [
      "Preposition",
      "Conjunction"
    ],
    "level": "A1",
    "tr": "a kadar"
  },
  {
    "word": "unusual",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "olağandışı"
  },
  {
    "word": "up",
    "pos": [
      "Adverb",
      "Preposition"
    ],
    "level": "A1",
    "tr": "yukarı"
  },
  {
    "word": "update",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "güncelle"
  },
  {
    "word": "upon",
    "pos": [
      "Preposition"
    ],
    "level": "B1",
    "tr": "üzerine"
  },
  {
    "word": "upper",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "üst"
  },
  {
    "word": "upset",
    "pos": [
      "Verb",
      "Adjective"
    ],
    "level": "B1",
    "tr": "üzgün"
  },
  {
    "word": "upstairs",
    "pos": [
      "Adjective",
      "Adverb"
    ],
    "level": "A1",
    "tr": "üst katta"
  },
  {
    "word": "upward",
    "pos": [
      "Adverb"
    ],
    "level": "B2",
    "tr": "yukarı"
  },
  {
    "word": "urban",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "kentsel"
  },
  {
    "word": "urge",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "dürtü"
  },
  {
    "word": "us",
    "pos": [
      "Pronoun"
    ],
    "level": "A1",
    "tr": "bize"
  },
  {
    "word": "use",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "kullanım"
  },
  {
    "word": "used",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "kullanılan"
  },
  {
    "word": "used to modal",
    "pos": [
      "Verb"
    ],
    "level": "A2",
    "tr": "modal için kullanılır"
  },
  {
    "word": "useful",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "işe yarar"
  },
  {
    "word": "user",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "kullanıcı"
  },
  {
    "word": "usual",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "olağan"
  },
  {
    "word": "usually",
    "pos": [
      "Adverb"
    ],
    "level": "A1",
    "tr": "genelde"
  },
  {
    "word": "vacation",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "tatil"
  },
  {
    "word": "valley",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "vadi"
  },
  {
    "word": "valuable",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "değerli"
  },
  {
    "word": "value",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "değer"
  },
  {
    "word": "van",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "kamyonet"
  },
  {
    "word": "variety",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "Çeşitlilik"
  },
  {
    "word": "various",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "çeşitli"
  },
  {
    "word": "vary",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "farklılık göstermek"
  },
  {
    "word": "vast",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "Muazzam"
  },
  {
    "word": "vegetable",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "sebze"
  },
  {
    "word": "vehicle",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "araç"
  },
  {
    "word": "venue",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "mekan"
  },
  {
    "word": "version",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "versiyon"
  },
  {
    "word": "very",
    "pos": [
      "Adjective",
      "Adverb"
    ],
    "level": "A1",
    "tr": "çok"
  },
  {
    "word": "via",
    "pos": [
      "Preposition"
    ],
    "level": "B2",
    "tr": "üzerinden"
  },
  {
    "word": "victim",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "kurban"
  },
  {
    "word": "victory",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "zafer"
  },
  {
    "word": "video",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "video"
  },
  {
    "word": "view",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "görünüm"
  },
  {
    "word": "viewer",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "görüntüleyici"
  },
  {
    "word": "village",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "köy"
  },
  {
    "word": "violence",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "şiddet"
  },
  {
    "word": "violent",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "şiddetli"
  },
  {
    "word": "virtual",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "sanal"
  },
  {
    "word": "virus",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "virüs"
  },
  {
    "word": "vision",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "vizyon"
  },
  {
    "word": "visit",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "ziyaret etmek"
  },
  {
    "word": "visitor",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "ziyaretçi"
  },
  {
    "word": "visual",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "görsel"
  },
  {
    "word": "vital",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "hayati"
  },
  {
    "word": "vitamin",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "vitamin"
  },
  {
    "word": "voice",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "ses"
  },
  {
    "word": "volume",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "Ses"
  },
  {
    "word": "volunteer",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "gonullu"
  },
  {
    "word": "vote",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "oy"
  },
  {
    "word": "wage",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "ücret"
  },
  {
    "word": "wait",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "Bekle"
  },
  {
    "word": "waiter",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Garson"
  },
  {
    "word": "wake",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "uyanmak"
  },
  {
    "word": "walk",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "yürümek"
  },
  {
    "word": "wall",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "duvar"
  },
  {
    "word": "want",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "istemek"
  },
  {
    "word": "war",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "savaş"
  },
  {
    "word": "warm",
    "pos": [
      "Verb",
      "Adjective"
    ],
    "level": "A1",
    "tr": "Ilık, hafif sıcak"
  },
  {
    "word": "warn",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "uyarmak"
  },
  {
    "word": "warning",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "uyarı"
  },
  {
    "word": "wash",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "yıkama"
  },
  {
    "word": "washing",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "yıkama"
  },
  {
    "word": "waste",
    "pos": [
      "Noun",
      "Verb",
      "Adjective"
    ],
    "level": "B1",
    "tr": "atık"
  },
  {
    "word": "watch",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "izlemek"
  },
  {
    "word": "water",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "Su"
  },
  {
    "word": "wave",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "dalga"
  },
  {
    "word": "way",
    "pos": [
      "Noun",
      "Adverb"
    ],
    "level": "A1",
    "tr": "yol"
  },
  {
    "word": "we",
    "pos": [
      "Pronoun"
    ],
    "level": "A1",
    "tr": "Biz"
  },
  {
    "word": "weak",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "güçsüz"
  },
  {
    "word": "weakness",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "zayıflık"
  },
  {
    "word": "wealth",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "servet"
  },
  {
    "word": "wealthy",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "zengin"
  },
  {
    "word": "weapon",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "silah"
  },
  {
    "word": "wear",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "giyinmek"
  },
  {
    "word": "weather",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "hava"
  },
  {
    "word": "web",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "ağ"
  },
  {
    "word": "website",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "İnternet sitesi"
  },
  {
    "word": "wedding",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "düğün"
  },
  {
    "word": "Wednesday",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Çarşamba"
  },
  {
    "word": "week",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "hafta"
  },
  {
    "word": "weekend",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "hafta sonu"
  },
  {
    "word": "weigh",
    "pos": [
      "Verb"
    ],
    "level": "B1",
    "tr": "tartmak"
  },
  {
    "word": "weight",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "ağırlık"
  },
  {
    "word": "welcome",
    "pos": [
      "Noun",
      "Verb",
      "Adjective",
      "Exclamation"
    ],
    "level": "A1",
    "tr": "Hoşgeldiniz"
  },
  {
    "word": "well",
    "pos": [
      "Adjective",
      "Adverb",
      "Exclamation"
    ],
    "level": "A1",
    "tr": "iyi"
  },
  {
    "word": "west",
    "pos": [
      "Noun",
      "Adjective",
      "Adverb"
    ],
    "level": "A1",
    "tr": "batı"
  },
  {
    "word": "western",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "batı"
  },
  {
    "word": "wet",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "ıslak"
  },
  {
    "word": "what",
    "pos": [
      "Pronoun",
      "Determiner"
    ],
    "level": "A1",
    "tr": "ne"
  },
  {
    "word": "whatever",
    "pos": [
      "Pronoun",
      "Determiner"
    ],
    "level": "B1",
    "tr": "her neyse"
  },
  {
    "word": "wheel",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "tekerlek"
  },
  {
    "word": "when",
    "pos": [
      "Adverb",
      "Pronoun",
      "Conjunction"
    ],
    "level": "A1",
    "tr": "ne zaman"
  },
  {
    "word": "whenever",
    "pos": [
      "Conjunction"
    ],
    "level": "B1",
    "tr": "her ne zaman"
  },
  {
    "word": "where",
    "pos": [
      "Adverb",
      "Conjunction"
    ],
    "level": "A1",
    "tr": "nerede"
  },
  {
    "word": "whereas",
    "pos": [
      "Conjunction"
    ],
    "level": "B2",
    "tr": "buna karşılık"
  },
  {
    "word": "wherever",
    "pos": [
      "Conjunction"
    ],
    "level": "B2",
    "tr": "her nerede"
  },
  {
    "word": "whether",
    "pos": [
      "Conjunction"
    ],
    "level": "B1",
    "tr": "olup olmadığını"
  },
  {
    "word": "which",
    "pos": [
      "Pronoun",
      "Determiner"
    ],
    "level": "A1",
    "tr": "hangi"
  },
  {
    "word": "while",
    "pos": [
      "Noun",
      "Conjunction"
    ],
    "level": "A2",
    "tr": "süre"
  },
  {
    "word": "whisper",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "fısıltı"
  },
  {
    "word": "white",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A1",
    "tr": "beyaz"
  },
  {
    "word": "who",
    "pos": [
      "Pronoun"
    ],
    "level": "A1",
    "tr": "DSÖ"
  },
  {
    "word": "whole",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A2",
    "tr": "bütün"
  },
  {
    "word": "whom",
    "pos": [
      "Pronoun"
    ],
    "level": "B2",
    "tr": "kime"
  },
  {
    "word": "whose",
    "pos": [
      "Pronoun",
      "Determiner"
    ],
    "level": "A2",
    "tr": "kimin"
  },
  {
    "word": "why",
    "pos": [
      "Adverb"
    ],
    "level": "A1",
    "tr": "neden"
  },
  {
    "word": "wide",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "geniş"
  },
  {
    "word": "widely",
    "pos": [
      "Adverb"
    ],
    "level": "B2",
    "tr": "geniş ölçüde"
  },
  {
    "word": "wife",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "kadın eş"
  },
  {
    "word": "wild",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "vahşi"
  },
  {
    "word": "wildlife",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "vahşi yaşam"
  },
  {
    "word": "will modal",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "will modal"
  },
  {
    "word": "willing",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "istekli"
  },
  {
    "word": "win",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "kazanmak"
  },
  {
    "word": "wind",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "rüzgâr"
  },
  {
    "word": "wind",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "rüzgâr"
  },
  {
    "word": "window",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "pencere"
  },
  {
    "word": "wine",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "şarap"
  },
  {
    "word": "wing",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "kanat"
  },
  {
    "word": "winner",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "kazanan"
  },
  {
    "word": "winter",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "kış"
  },
  {
    "word": "wire",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "tel"
  },
  {
    "word": "wise",
    "pos": [
      "Adjective"
    ],
    "level": "B2",
    "tr": "bilge"
  },
  {
    "word": "wish",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "dilek"
  },
  {
    "word": "with",
    "pos": [
      "Preposition"
    ],
    "level": "A1",
    "tr": "ile"
  },
  {
    "word": "within",
    "pos": [
      "Preposition"
    ],
    "level": "B1",
    "tr": "içinde"
  },
  {
    "word": "without",
    "pos": [
      "Preposition"
    ],
    "level": "A1",
    "tr": "olmadan"
  },
  {
    "word": "witness",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "tanık"
  },
  {
    "word": "woman",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Kadın"
  },
  {
    "word": "wonder",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B1",
    "tr": "merak etmek"
  },
  {
    "word": "wonderful",
    "pos": [
      "Adjective"
    ],
    "level": "A1",
    "tr": "olağanüstü"
  },
  {
    "word": "wood",
    "pos": [
      "Noun"
    ],
    "level": "A2",
    "tr": "Odun"
  },
  {
    "word": "wooden",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "ahşap"
  },
  {
    "word": "wool",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "yün"
  },
  {
    "word": "word",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "sözcük"
  },
  {
    "word": "work",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A1",
    "tr": "iş"
  },
  {
    "word": "worker",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "çalışan"
  },
  {
    "word": "working",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "Çalışma"
  },
  {
    "word": "world",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "Dünya"
  },
  {
    "word": "worldwide",
    "pos": [
      "Adjective",
      "Adverb"
    ],
    "level": "B1",
    "tr": "dünya çapında"
  },
  {
    "word": "worried",
    "pos": [
      "Adjective"
    ],
    "level": "A2",
    "tr": "endişeli"
  },
  {
    "word": "worry",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "A2",
    "tr": "endişelenmek"
  },
  {
    "word": "worse",
    "pos": [
      "Noun",
      "Adjective",
      "Adverb"
    ],
    "level": "A2",
    "tr": "daha da kötüsü"
  },
  {
    "word": "worst",
    "pos": [
      "Noun",
      "Adjective",
      "Adverb"
    ],
    "level": "A2",
    "tr": "en kötü"
  },
  {
    "word": "worth",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "B1",
    "tr": "değer"
  },
  {
    "word": "would modal",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "modal olur"
  },
  {
    "word": "wound",
    "pos": [
      "Noun",
      "Verb"
    ],
    "level": "B2",
    "tr": "boyunca şüpheli yaralanma"
  },
  {
    "word": "wow",
    "pos": [
      "Exclamation"
    ],
    "level": "A2",
    "tr": "şaşırtıcı"
  },
  {
    "word": "wrap",
    "pos": [
      "Verb"
    ],
    "level": "B2",
    "tr": "paketlemek"
  },
  {
    "word": "write",
    "pos": [
      "Verb"
    ],
    "level": "A1",
    "tr": "yazmak"
  },
  {
    "word": "writer",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "yazar"
  },
  {
    "word": "writing",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "yazı"
  },
  {
    "word": "written",
    "pos": [
      "Adjective"
    ],
    "level": "B1",
    "tr": "yazılı"
  },
  {
    "word": "wrong",
    "pos": [
      "Noun",
      "Adjective",
      "Adverb"
    ],
    "level": "A1",
    "tr": "yanlış"
  },
  {
    "word": "yard",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "avlu"
  },
  {
    "word": "yeah",
    "pos": [
      "Exclamation"
    ],
    "level": "A1",
    "tr": "Evet"
  },
  {
    "word": "year",
    "pos": [
      "Noun"
    ],
    "level": "A1",
    "tr": "yıl"
  },
  {
    "word": "yellow",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A1",
    "tr": "Sarı"
  },
  {
    "word": "yes",
    "pos": [
      "Exclamation"
    ],
    "level": "A1",
    "tr": "Evet"
  },
  {
    "word": "yesterday",
    "pos": [
      "Noun",
      "Adverb"
    ],
    "level": "A1",
    "tr": "dün"
  },
  {
    "word": "yet",
    "pos": [
      "Adverb",
      "Conjunction"
    ],
    "level": "A2",
    "tr": "hala"
  },
  {
    "word": "you",
    "pos": [
      "Pronoun"
    ],
    "level": "A1",
    "tr": "sen"
  },
  {
    "word": "young",
    "pos": [
      "Noun",
      "Adjective"
    ],
    "level": "A1",
    "tr": "genç"
  },
  {
    "word": "your",
    "pos": [
      "Determiner"
    ],
    "level": "A1",
    "tr": "sizin"
  },
  {
    "word": "yours",
    "pos": [
      "Pronoun"
    ],
    "level": "A2",
    "tr": "seninki"
  },
  {
    "word": "yourself",
    "pos": [
      "Pronoun"
    ],
    "level": "A1",
    "tr": "kendin"
  },
  {
    "word": "youth",
    "pos": [
      "Noun"
    ],
    "level": "B1",
    "tr": "gençlik"
  },
  {
    "word": "zero",
    "pos": [
      "Other"
    ],
    "level": "A2",
    "tr": "sıfır"
  },
  {
    "word": "zone",
    "pos": [
      "Noun"
    ],
    "level": "B2",
    "tr": "bölge"
  }
];
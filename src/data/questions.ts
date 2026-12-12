export interface Question {
  id: number;
  pdfNum: number;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  image?: string;
  optionImages?: [string, string, string, string];
}

export interface Chapter {
  id: number;
  title: string;
  subtitle: string;
}

export interface Level {
  id: number;
  chapterId: number;
  title: string;
  questionIds: number[];
}

export const CHAPTERS: Chapter[] = [
  {
    "id": 1,
    "title": "Amategeko Rusange n'Ibinyabiziga",
    "subtitle": "Ibisobanuro by'umuhanda, ibipimo n'ibinyabiziga"
  },
  {
    "id": 2,
    "title": "Ibyapa n'Amabwiriza y'Umuhanda",
    "subtitle": "Amabara y'ibyapa, umuvuduko n'amategeko y'inkomane"
  },
  {
    "id": 3,
    "title": "Gusoma Ibyapa by'Umuhanda",
    "subtitle": "Ibimenyetso bigaragara, ibitegeka n'ibibuzanya"
  },
  {
    "id": 4,
    "title": "Imigenzereze mu Muhanda",
    "subtitle": "Ibibazo by'ubuzima bwa buri munsi mu muhanda"
  }
];

export const LEVELS: Level[] = [
  {
    "id": 1,
    "chapterId": 1,
    "title": "Inkomoko n'Amategeko y'Ibanze",
    "questionIds": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12,
      13,
      14,
      15,
      16,
      17,
      18,
      19,
      20
    ]
  },
  {
    "id": 2,
    "chapterId": 1,
    "title": "Abayobozi n'Ibinyabiziga",
    "questionIds": [
      21,
      22,
      23,
      24,
      25,
      26,
      27,
      28,
      29,
      30,
      31,
      32,
      33,
      34,
      35,
      36,
      37,
      38,
      39,
      40
    ]
  },
  {
    "id": 3,
    "chapterId": 1,
    "title": "Kunyuranaho no Guhagarara",
    "questionIds": [
      41,
      42,
      43,
      44,
      45,
      46,
      47,
      48,
      49,
      50,
      51,
      52,
      53,
      54,
      55,
      56,
      57,
      58,
      59,
      60
    ]
  },
  {
    "id": 4,
    "chapterId": 1,
    "title": "Uburemere n'Ibipimo by'Ibinyabiziga",
    "questionIds": [
      61,
      62,
      63,
      64,
      65,
      66,
      67,
      68,
      69,
      70,
      71,
      72,
      73,
      74,
      75,
      76,
      77,
      78,
      79,
      80
    ]
  },
  {
    "id": 5,
    "chapterId": 1,
    "title": "Amatara n'Ibimenyetso by'Imbere",
    "questionIds": [
      81,
      82,
      83,
      84,
      85,
      86,
      87,
      88,
      89,
      90,
      91,
      92,
      93,
      94,
      95,
      96,
      97,
      98,
      99,
      100
    ]
  },
  {
    "id": 6,
    "chapterId": 2,
    "title": "Amabara n'Imiterere y'Ibyapa",
    "questionIds": [
      101,
      102,
      103,
      104,
      105,
      106,
      107,
      108,
      109,
      110,
      111,
      112,
      113,
      114,
      115,
      116,
      117,
      118,
      119,
      120
    ]
  },
  {
    "id": 7,
    "chapterId": 2,
    "title": "Ibinyabiziga Bikururana n'Imizigo",
    "questionIds": [
      121,
      122,
      123,
      124,
      125,
      126,
      127,
      128,
      129,
      130,
      131,
      132,
      133,
      134,
      135,
      136,
      137,
      138,
      139,
      140
    ]
  },
  {
    "id": 8,
    "chapterId": 2,
    "title": "Ibyapa Biburira n'Ibibuza",
    "questionIds": [
      141,
      142,
      143,
      144,
      145,
      146,
      147,
      148,
      149,
      150,
      151,
      152,
      153,
      154,
      155,
      156,
      157,
      158,
      159,
      160
    ]
  },
  {
    "id": 9,
    "chapterId": 2,
    "title": "Umuvuduko n'Inkomane",
    "questionIds": [
      161,
      162,
      163,
      164,
      165,
      166,
      167,
      168,
      169,
      170,
      171,
      172,
      173,
      174,
      175,
      176,
      177,
      178,
      179,
      180
    ]
  },
  {
    "id": 10,
    "chapterId": 2,
    "title": "Imirimo mu Muhanda n'Impanuka",
    "questionIds": [
      181,
      182,
      183,
      184,
      185,
      186,
      187,
      188,
      189,
      190,
      191,
      192,
      193,
      194,
      195,
      196,
      197,
      198,
      199,
      200
    ]
  },
  {
    "id": 11,
    "chapterId": 3,
    "title": "Ibyapa Bitegeka n'Ibibuza (I)",
    "questionIds": [
      201,
      202,
      203,
      204,
      205,
      206,
      207,
      208,
      209,
      210,
      211,
      212,
      213,
      214,
      215,
      216,
      217,
      218,
      219,
      220
    ]
  },
  {
    "id": 12,
    "chapterId": 3,
    "title": "Ibyapa Byerekana Inzira n'Amategeko",
    "questionIds": [
      221,
      222,
      223,
      224,
      225,
      226,
      227,
      228,
      229,
      230,
      231,
      232,
      233,
      234,
      235,
      236,
      237,
      238,
      239,
      240
    ]
  },
  {
    "id": 13,
    "chapterId": 3,
    "title": "Ibyapa Biburira by'Akaga (II)",
    "questionIds": [
      241,
      242,
      243,
      244,
      245,
      246,
      247,
      248,
      249,
      250,
      251,
      252,
      253,
      254,
      255,
      256,
      257,
      258,
      259,
      260
    ]
  },
  {
    "id": 14,
    "chapterId": 3,
    "title": "Imirongo Yo mu Muhanda n'Inkomane",
    "questionIds": [
      261,
      262,
      263,
      264,
      265,
      266,
      267,
      268,
      269,
      270,
      271,
      272,
      273,
      274,
      275,
      276,
      277,
      278,
      279,
      280
    ]
  },
  {
    "id": 15,
    "chapterId": 3,
    "title": "Uburenganzira bwo Gutambuka Mbere",
    "questionIds": [
      281,
      282,
      283,
      284,
      285,
      286,
      287,
      288,
      289,
      290,
      291,
      292,
      293,
      294,
      295,
      296,
      297,
      298,
      299,
      300
    ]
  },
  {
    "id": 16,
    "chapterId": 4,
    "title": "Amatara yo mu Muhanda n'Abanyamaguru",
    "questionIds": [
      301,
      302,
      303,
      304,
      305,
      306,
      307,
      308,
      309,
      310,
      311,
      312,
      313,
      314,
      315,
      316,
      317,
      318,
      319,
      320
    ]
  },
  {
    "id": 17,
    "chapterId": 4,
    "title": "Gutwara mu Bihe Bigoye n'Umunaniro",
    "questionIds": [
      321,
      322,
      323,
      324,
      325,
      326,
      327,
      328,
      329,
      330,
      331,
      332,
      333,
      334,
      335,
      336,
      337,
      338,
      339,
      340
    ]
  },
  {
    "id": 18,
    "chapterId": 4,
    "title": "Ibimenyetso by'Umukozi wa Polisi",
    "questionIds": [
      341,
      342,
      343,
      344,
      345,
      346,
      347,
      348,
      349,
      350,
      351,
      352,
      353,
      354,
      355,
      356,
      357,
      358,
      359,
      360
    ]
  },
  {
    "id": 19,
    "chapterId": 4,
    "title": "Uko Bitwara mu Muhanda (I)",
    "questionIds": [
      361,
      362,
      363,
      364,
      365,
      366,
      367,
      368,
      369,
      370,
      371,
      372,
      373,
      374,
      375,
      376,
      377,
      378,
      379,
      380,
      381,
      382
    ]
  },
  {
    "id": 20,
    "chapterId": 4,
    "title": "Uko Bitwara mu Muhanda (II)",
    "questionIds": [
      383,
      384,
      385,
      386,
      387,
      388,
      389,
      390,
      391,
      392,
      393,
      394,
      395,
      396,
      397,
      398,
      399,
      400,
      401,
      402,
      403,
      404
    ]
  }
];

export const QUESTIONS: Question[] = [
  {
    "id": 1,
    "pdfNum": 1,
    "prompt": "Ikinyabiziga cyose cyangwa ibinyabiziga bigenda bigomba kugira:",
    "options": [
      "Umuyobozi",
      "Umuherekeza",
      "A na B ni ibisubizo by’ukuri",
      "Nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 0
  },
  {
    "id": 2,
    "pdfNum": 2,
    "prompt": "Ijambo “akayira” bivuga inzira nyabagendwa ifunganye yagenewe gusa:",
    "options": [
      "Abanyamaguru",
      "Ibinyabiziga bigendera ku biziga bibiri",
      "A na B ni ibisubizo by’ukuri",
      "Nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 2
  },
  {
    "id": 3,
    "pdfNum": 3,
    "prompt": "Umurongo uciyemo uduce umenyesha ahegereye umurongo ushobora kuzuzwa n’uturanga gukata tw’ibara ryera utwo turanga cyerekezo tumenyesha :",
    "options": [
      "Igisate cy’umuhanda abayobozi bagomba gukurikira",
      "Ahegereye umurongo ukomeje",
      "Igabanurwa ry’umubare w’ibisateby’umuhanda mu cyerekezo bajyamo",
      "A na C nibyo"
    ],
    "correctIndex": 2
  },
  {
    "id": 4,
    "pdfNum": 4,
    "prompt": "Ahantu ho kugendera mu muhanda herekanwa n’ibimenyetso bimurika ibinyabiziga ntibishobora kuhagenda :",
    "options": [
      "Biteganye",
      "Ku murongo umwe",
      "A na B nibyo",
      "Nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 5,
    "pdfNum": 5,
    "prompt": "Ibinyabiziga bikurikira bigomba gukorerwa isuzumwa buri mwaka:",
    "options": [
      "Ibinyabiziga bigenewe gutwara abagenzi muri rusange",
      "Ibinyabizigabigenewe gutwara ibintu birengeje toni 3.5",
      "Ibinyabiziga bigenewe kwigisha gutwara",
      "Nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 6,
    "pdfNum": 6,
    "prompt": "Ubugari bwa romoruki ikuruwe n’ikinyamitende itatu ntibugomba kurenza ibipimo bikurikira:",
    "options": [
      "cm75",
      "cm125",
      "cm265",
      "Ntagisubizo cy’ukuri"
    ],
    "correctIndex": 3
  },
  {
    "id": 7,
    "pdfNum": 7,
    "prompt": "Uburebure bw’ibinyabiziga bikurikira ntibugomba kurenga metero 11 :",
    "options": [
      "Ibifite umutambiko umwe uhuza imipira",
      "Ibifite imitambiko ibiri ikurikiranye mu bugari bwayo",
      "Makuzungu",
      "Nta gisubizo cy’ukuri"
    ],
    "correctIndex": 3
  },
  {
    "id": 8,
    "pdfNum": 8,
    "prompt": "Ikinyabiziga kibujijwe guhagarara akanya kanini aha hakurikira :",
    "options": [
      "Ahatarengeje metero 1 imbere cyangwa inyuma y’ikinyabiziga gihagaze akanya gato cyangwa kanini:",
      "Ahantu hari ibimenyetso bibuza byabugenewe",
      "Aho abanyamaguru banyura mu muhanda ngo bakikire inkomyi",
      "Ibisubizo byose nibyo"
    ],
    "correctIndex": 3
  },
  {
    "id": 9,
    "pdfNum": 9,
    "prompt": "Kunyuranaho bikorerwa:",
    "options": [
      "Mu ruhande rw’iburyo gusa",
      "Igihe cyose ni ibumoso",
      "Iburyo iyo unyura ku nyamaswa",
      "Nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 10,
    "pdfNum": 10,
    "prompt": "Icyapa cyerekana umuvuduko ntarengwa ikinyabiziga kitagomba kurenza gishyirwa gusa ku binyabiziga bifite uburemere ntarengwa bukurikira:",
    "options": [
      "Burenga toni 1",
      "Burenga toni 2",
      "Burenga toni 24",
      "Nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 11,
    "pdfNum": 11,
    "prompt": "Ahatari mu nsisiro umuvuduko ntarengwa mu isaha wa velomoteri ni:",
    "options": [
      "Km50",
      "Km40",
      "Km30",
      "Nta gisubizo cy’ukuri"
    ],
    "correctIndex": 0
  },
  {
    "id": 12,
    "pdfNum": 12,
    "prompt": "Umuyobozi ugenda mu muhanda igihe ubugari bwawo budatuma anyuranaho nta nkomyi ashobora kunyura mu kayira k’abanyamaguru ariko amaze kureba ibi bikurikira:",
    "options": [
      "Umuvuduko w’abanyamaguru",
      "Ubugari bw’umuhanda",
      "Umubare w’abanyamaguru",
      "Nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 13,
    "pdfNum": 13,
    "prompt": "Ku byerekeye kwerekana ibinyabiziga n’ukumurika kwabyo ndetse no kwerekana ihindura ry’ibyerekezo byabyo. Birabujijwe gukora andi matara cyangwa utugarurarumuri uretse ibitegetswe ariko ntibireba amatara akurikira:",
    "options": [
      "Amatara ndanga",
      "Amatara ari imbere mu modoka",
      "Amatara ndangaburambarare",
      "Ibisubizo byose nibyo"
    ],
    "correctIndex": 1
  },
  {
    "id": 14,
    "pdfNum": 14,
    "prompt": "Iyo nta mategeko awugabanya by’umwihariko umuvuduko ntarengwa w’amapikipiki mu isaha ni:",
    "options": [
      "Km25",
      "Km70",
      "Km40",
      "Nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 15,
    "pdfNum": 15,
    "prompt": "Uburyo bukoreshwa kugirango ikinyabiziga kigende gahoro igihe feri idakora neza babwita:",
    "options": [
      "Feri y’urugendo",
      "Feri yo guhagarara umwanya munini",
      "Feri yo gutabara",
      "Nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 2
  },
  {
    "id": 16,
    "pdfNum": 16,
    "prompt": "Nibura ikinyabiziga gitegetswe kugira uduhanagurakirahure tungahe:",
    "options": [
      "2",
      "3",
      "1",
      "Nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 2
  },
  {
    "id": 17,
    "pdfNum": 17,
    "prompt": "Amatara maremare y’ikinyabiziga agomba kuzimwa mu bihe bikurikira:",
    "options": [
      "Iyo umuhanda umurikiye umuyobozi abasha kureba muri metero 20",
      "Iyo ikinyabiziga kigiye kubisikana n’ibindi",
      "Iyo ari mu nsisiro",
      "Ibisubizo byose ni ukuri"
    ],
    "correctIndex": 1
  },
  {
    "id": 18,
    "pdfNum": 18,
    "prompt": "Ikinyabiziga ntigishobora kugira amatara arenga abiri y’ubwoko bumwe keretse kubyerekeye amatara akurikira:",
    "options": [
      "Itara ndangamubyimba",
      "Itara ryerekana icyerekezo",
      "Itara ndangaburumbarare",
      "Ibisubizo byose ni ukuri"
    ],
    "correctIndex": 3
  },
  {
    "id": 19,
    "pdfNum": 19,
    "prompt": "Ubugari bwa romoruki ikuruwe n’igare cyangwa velomoteri ntiburenza ibipimo bikurikira:",
    "options": [
      "cm25",
      "cm125",
      "cm45",
      "Nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 20,
    "pdfNum": 20,
    "prompt": "Ibinyabiziga bikoreshwa nka tagisi, bitegerereza abantu mu nzira nyabagendwa, bishobora gushyirwaho itara ryerekana ko ikinyabiziga kitakodeshejwe. Iryo tara rishyirwaho ku buryo bukurikira:",
    "options": [
      "Ni itara ry’icyatsi rishyirwa imbere ku kinyabiziga",
      "Ni itara ry’icyatsi rishyirwa ibumoso",
      "Ni itara ry’umuhondo rishyirwa inyuma",
      "A na C ni ibisubizo by’ukuri"
    ],
    "correctIndex": 0
  },
  {
    "id": 21,
    "pdfNum": 21,
    "prompt": "Za otobisi zagenewe gutwara abanyeshuri zishobora gushyirwaho amatara abiri asa n’icunga rihishije amyasa kugirango yerekane ko zihagaze no kwerekana ko bagomba kwitonda, ayo matara ashyirwaho ku buryo bukurikira :",
    "options": [
      "Amatara abiri ashyirwa inyuma",
      "Amatara abiri ashyirwa imbere",
      "Rimwe rishyirwa imbere irindi inyuma",
      "b na c ni ibisubizo by’ukuri"
    ],
    "correctIndex": 2
  },
  {
    "id": 22,
    "pdfNum": 22,
    "prompt": "Itara ryo guhagarara ry’ibara ritukura rigomba kugaragara igihe ijuru rikeye nibura mu ntera ikurikira:",
    "options": [
      "Metero 100 ku manywa na metero 20 mu ijoro",
      "Metero 150 ku manywa na metero50 mu ijoro",
      "Metero 200 ku manywa na metero100 mu ijoro",
      "Nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 23,
    "pdfNum": 23,
    "prompt": "Iyo umuvuduko w’ibinyabiziga bidapakiye ushobora kurenga km50 mu isaha ahategamye, bigomba kuba bifite ibikoresho by’ihoni byumvikanira mu ntera:",
    "options": [
      "Metero 100",
      "Metero 200",
      "Metero 50",
      "Metero 150"
    ],
    "correctIndex": 2
  },
  {
    "id": 24,
    "pdfNum": 24,
    "prompt": "Birabujijwe kugenza ibinyabiziga bigendeshwa na moteri naza romoruki zikururwa nabyo, iyo ibiziga byambaye inziga zidahagwa cyangwa inziga zikururuka zifite umubyimba uri hasi ya cm 4. Ariko ibyo ntibikurikizwa kubinyabiziga bikurikira:",
    "options": [
      "Ku binyabiziga by’ingabo bijya ahatarenga km25",
      "Ibinyabiziga bihinga",
      "Ibinyabiziga bya police",
      "Nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 25,
    "pdfNum": 25,
    "prompt": "Igice cy'inzira nyabagendwa kigarukira ku mirongo ibiri yera icagaguye ibangikanye kandi gifite ubugari budahagije kugira ngo imodoka zitambuke neza, kiba ari:",
    "options": [
      "Ahanyurwa n’amagare na velomoteri",
      "Ahanyurwa n’ingorofani",
      "Ahanyurwa n’ibinyamitende",
      "Nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 2
  },
  {
    "id": 26,
    "pdfNum": 26,
    "prompt": "Ubugari bwa romoruki ntiburenza ubugari bw’ikinyabiziga kiyikurura iyo ikuruwe n’ibinyabiziga bikurikira:",
    "options": [
      "Igare",
      "Velomoteri",
      "Ipikipiki ifite akanyabiziga kometse ku ruhande rwayo",
      "Nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 2
  },
  {
    "id": 27,
    "pdfNum": 27,
    "prompt": "Iyo hatarimo indi myanya birabujijwe gutwara ku ntebe y’imbere y’imodoka abana badafite imyaka:",
    "options": [
      "Imyaka 10",
      "Imyaka 12",
      "Imyaka 7",
      "Ntagisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 1
  },
  {
    "id": 28,
    "pdfNum": 28,
    "prompt": "Icyapa kivuga gutambuka mbere y’ibinyabiziga biturutse imbere gifite amabara akurikira:",
    "options": [
      "Ubuso ni umweru",
      "Ikirango ni umutuku n’umukara",
      "Ikirango ni umweru n’umukara",
      "Nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 29,
    "pdfNum": 29,
    "prompt": "Ni ryari itegeko rigenga gutambuka mbere kw’iburyo rikurikizwa mu masangano:",
    "options": [
      "Iyo nta cyapa cyo gutambuka mbere gihari",
      "Iyo ikimenyetso kimurika cyagenewe ibinyabiziga kidakora",
      "A na B ni ibisubizo by’ukuri",
      "Nta gisubizo cy’ukuri"
    ],
    "correctIndex": 2
  },
  {
    "id": 30,
    "pdfNum": 30,
    "prompt": "Ibimenyetso bimurika byerekana uburyo bwo kugendera mu muhanda kw'ibinyabiziga bishyirwa iburyo bw'umuhanda. Ariko bishobora no gushyirwa ibumoso cyangwa hejuru y’umuhanda:",
    "options": [
      "Hakurikijwe icyerekezo abagenzi bireba baganamo",
      "Hakurikijwe icyo ibyo bimenyetso bigamije kwerekana",
      "Kugirango birusheho kugaragara neza",
      "Ibisubizo byose ni ukuri"
    ],
    "correctIndex": 2
  },
  {
    "id": 31,
    "pdfNum": 31,
    "prompt": "Iyo itara ry’umuhondo rimyatsa rikoreshejwe mu masangano y’amayira ahwanyije agaciro rishyirwa ahagana he:",
    "options": [
      "Kuri buri nzira",
      "Hagati y’amasangano",
      "Iburyo bw’amasangano",
      "a na b ni ibisubizo by’ ukuri"
    ],
    "correctIndex": 3
  },
  {
    "id": 32,
    "pdfNum": 32,
    "prompt": "Inkombe z’inzira nyabagendwa cyangwa z’umuhanda zishobora kugaragazwa n’ibikoresho ngarurarumuri. Ibyo bikoresho bigomba gushyirwaho ku buryo abagenzi babibona :",
    "options": [
      "Babona gusa ibumoso bwabo iby’ibara ritukura",
      "Iburyo babona iby’ibara risa n’icunga rihishije gusa",
      "Babona iby’ibara ry’umuhondo ibumoso",
      "Nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 33,
    "pdfNum": 33,
    "prompt": "Ibinyabiziga bikurikira bigomba gukorerwa isuzumwa rimwe mu mezi 6:",
    "options": [
      "Ibinyabiziga bitwara abagenzi muri rusange",
      "Ibinyabiziga bigenewe gutwara ibintu birengeje toni 3.5",
      "Ibinyabiziga bigenewe kwigisha gutwara",
      "Ibisubizo byose ni ukuri"
    ],
    "correctIndex": 3
  },
  {
    "id": 34,
    "pdfNum": 34,
    "prompt": "Iyo kuyobya umuhanda ari ngombwa bigaragazwa kuva aho uhera no kuburebure bwawo n’icyapa gifite ubuso bw’amabara akurikira:",
    "options": [
      "Ubururu",
      "Umweru",
      "Umutuku",
      "Nta gisubizo cy’ukuri"
    ],
    "correctIndex": 0
  },
  {
    "id": 35,
    "pdfNum": 35,
    "prompt": "Ku mihanda ibyapa bikurikira bigomba kugaragazwa ku buryo bumwe:",
    "options": [
      "Ibyapa biyobora n’ibitegeka",
      "Ibyapa biburira n’ibitegeka",
      "Ibyapa bibuza n’ibitegeka",
      "Nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 2
  },
  {
    "id": 36,
    "pdfNum": 36,
    "prompt": "Niiyihe feri ituma imodoka igenda buhoro kandi igahagarara ku buryo bwizewe bubangutse kandi nyabwo, uko imodoka yaba yikoreye kose yaba igeze ahacuramye cyangwa ahaterera:",
    "options": [
      "Feri y’urugendo",
      "Feri yo gutabara",
      "Feri yo guhagarara umwanya munini",
      "Nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 0
  },
  {
    "id": 37,
    "pdfNum": 37,
    "prompt": "Ibizirikisho by’iminyururu cyangwa by’insinga kimwe n’ibindi by’ingoboka bikoreshwa gusa igihe nta kundi umuntu yabigenza kandi nta kindi bigiriwe uretse gusa kugirango ikinyabiziga kigere aho kigomba gukorerwa kandi nturenze na rimwe km 20 mu isaha, ibyo bizirikisho bigaragazwa ku buryo bukurikira:",
    "options": [
      "Agatambaro gatukura kuri cm 50 z’umuhanda",
      "Ikimenyetso cy’itara risa n’icunga rihishije",
      "Icyapa cyera cya mpande enye zingana gifite cm 20 kuri buri ruhande",
      "Nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 38,
    "pdfNum": 38,
    "prompt": "Uretse mu mujyi, ku yindi mihanda yajyenwe na minisitiri ushinzwe gutwara abantu n’ibintu, uburemere ntarengwa ku binyabiziga bifite imitambiko itatu cyangwa irenga hatarimo makuzungu ni :",
    "options": [
      "Toni 10",
      "Toni 12",
      "Toni 16",
      "Toni 24"
    ],
    "correctIndex": 2
  },
  {
    "id": 39,
    "pdfNum": 39,
    "prompt": "Ubugari bw’imizigo yikorewe n’ibinyamitende itatu n’ubwiyikorewe n’ibinyamitende 4 bifite cyangwa bidafite moteri kimwe n’ubw’iyikorewe na romuruki zikuruwe n’ibyo binyabiziga ntibushobora kurenga ibipimo bikurikira:",
    "options": [
      "cm 30 ku bugari bw’icyo kinyabiziga kidapakiye",
      "Ubugari ntarengwa budakuka ni metero 2 na sentimetero 50",
      "A na B ni ibisubizo by’ukuri",
      "Nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 2
  },
  {
    "id": 40,
    "pdfNum": 40,
    "prompt": "Kunyura ku binyabiziga bindi, uretse icy’ibiziga bibiri, bibujijwe aha hakurikira:",
    "options": [
      "Hafi y’iteme iyo hari umuhanda ufunganye",
      "Hafi y’aho abanyamaguru banyura",
      "Hafi y’ibice by’umuhanda bimeze nabi",
      "Ibi bisubizo byose ni ukuri"
    ],
    "correctIndex": 3
  },
  {
    "id": 41,
    "pdfNum": 41,
    "prompt": "Iyo nta mategeko awugabanya by’umwihariko, umuvuduko ntarengwa ku modoka zitwara abagenzi mu buryo bwa rusange ni:",
    "options": [
      "Km 60 mu isaha",
      "Km 40 mu isaha",
      "Km 25 mu isaha",
      "Km20 mu isaha"
    ],
    "correctIndex": 0
  },
  {
    "id": 42,
    "pdfNum": 42,
    "prompt": "Iyo nta mategeko awugabanya by’umwihariko, umuvuduko ntarengwa ku modoka zikoreshwa nk’amavatiri y’ifasi cyangwa amatagisi zifite uburemere bwemewe butarenga kilogarama 3500 ni:",
    "options": [
      "Km 60 mu isaha",
      "Km 40 mu isaha",
      "Km 75 mu isaha",
      "Km20 mu isaha"
    ],
    "correctIndex": 2
  },
  {
    "id": 43,
    "pdfNum": 43,
    "prompt": "Ikinyabiziga kibujijwe guhagarara akanya kanini aha hakurikira :",
    "options": [
      "Imbere y’ahantu hinjirwa hakasohokerwa n’abantu benshi",
      "Mu muhanda aho ugabanyijemo ibisate bigaragazwa n’imirongo idacagaguye",
      "A na B ni ibisubizo by’ukuri",
      "Nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 2
  },
  {
    "id": 44,
    "pdfNum": 44,
    "prompt": "Iyo bwije kugeza bukeye cyangwa bitewe n’uko ibihe bimeze nk’igihe cy’ibihu cyangwa cy’imvura bitagishoboka kubona neza muri m 200, udutsiko twose tw’abanyamaguru nk’imperekerane cyangwa udutsiko tw’abanyeshuri bari ku murongo bayobowe n’umwarimu, iyo bagenda mu muhanda ku isonga hakaba hari abantu barenze umwe bagomba kugaragazwa kuburyo bukurikira :",
    "options": [
      "Imbere ni itara ry’umuhondo ritwariwe ibumoso",
      "Inyuma ni itara ryera ritwariwe ibumoso n’umuntu uri ku murongo w’inyuma hafi y’umurongo ugabanya umuhanda mo kabiri",
      "A na B ni ibisubizo by’ukuri",
      "Nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 45,
    "pdfNum": 45,
    "prompt": "Utuyira turi ku mpande z’umuhanda n’ inkengero zigiye hejuru biharirwa abanyamaguru mu bihe bikurikira:",
    "options": [
      "Iyo hari amategeko yihariye yerekanwa n’ibimenyetso",
      "Iyo badatatanye kandi bayobowe n’umwarimu",
      "Iyo hatari amategeko yihariye yerekanwa n’ibimenyetso",
      "Ibisubizo byose ni ukuri"
    ],
    "correctIndex": 2
  },
  {
    "id": 46,
    "pdfNum": 46,
    "prompt": "Imburira zimurika zemerewe gukoreshwa kugirango bamenyeshe umuyobozi ko bagiye kumunyuraho aha hakurikira:",
    "options": [
      "Mu nsisiro gusa",
      "Ahegereye inyamaswa zikurura",
      "Hafi y’amatungo",
      "Nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 47,
    "pdfNum": 47,
    "prompt": "Uburemere ntarengwa bwemewe ntibushobora kurenga ½ cy’uburemere bw’ikinyabiziga gikurura nubw’umuyobozi kuri romoruki zikurikira :",
    "options": [
      "Romoruki ifite feri y’urugendo",
      "Romoruki idafite feri y’urugendo",
      "Romoruki itarenza kg 750",
      "Nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 1
  },
  {
    "id": 48,
    "pdfNum": 48,
    "prompt": "Ibinyabiziga bifite ubugari bufite ibipimo bikurikira bigomba kugira amatara ndangaburumbarare:",
    "options": [
      "Metero 2 na cm 10",
      "Metero 2 na cm 50",
      "Metero 3",
      "Metero 2"
    ],
    "correctIndex": 0
  },
  {
    "id": 49,
    "pdfNum": 49,
    "prompt": "Nta tara na rimwe cyangwa akagarurarumuri bishobora kuba bifunze ku buryo igice cyabyo cyo hasi cyane kimurika kitaba kiri hasi y’ibipimo bikurikira kuva ku butaka igihe ikinyabiziga kidapakiye :",
    "options": [
      "Cm 30",
      "Cm 40",
      "Cm 50",
      "Metero 1 na cm 55"
    ],
    "correctIndex": 1
  },
  {
    "id": 50,
    "pdfNum": 50,
    "prompt": "Iyo ikinyabiziga gifite amatara abiri cyangwa menshi y’ubwoko bumwe ayo matara agomba kugira ibara rimwe n’ingufu zingana kandi akagomba gushyirwaho ku buryo buteganye uhereye ku murongo ugabanya ikinyabizigamo kabiri mu burebure bwacyo. Ariko ibi ntibikurikizwa ku matara akurikira:",
    "options": [
      "itara ndangamubyimba",
      "itara ndangaburumbarare",
      "ita ra ribonesha icyapa kiranga numero y’ikinyabiziga inyuma",
      "A na B byose nibyo"
    ],
    "correctIndex": 2
  },
  {
    "id": 51,
    "pdfNum": 51,
    "prompt": "Ahari hejuru cyane y’ubuso bumurika h’amatara ndangambere na ndanganyuma ntihashobora kuba aharenze ibipimo bikurikira hejuru y’ubutaka iyo ikinyabiziga kidapakiye:",
    "options": [
      "m1 na cm 50",
      "m1 na cm 75",
      "m 1 na cm 90",
      "m2 na cm 10"
    ],
    "correctIndex": 2
  },
  {
    "id": 52,
    "pdfNum": 52,
    "prompt": "Ni ryari ikinyabiziga gishobora kugenda mu muhanda moteri itaka cyangwa vitesi idakora:",
    "options": [
      "igihe kigenda ahamanuka",
      "igihe gikuruwe n’ikindi kinyabiziga",
      "igihe gifite feri y’urugendo",
      "ibisubizo byose ni byo"
    ],
    "correctIndex": 1
  },
  {
    "id": 53,
    "pdfNum": 52,
    "prompt": "Umurongo mugari wera udacagaguye ushobora gucibwa ku muhanda kugirango ugaragaze ibi bikurikira:",
    "options": [
      "inkombe mpimbano z’umuhanda",
      "ahahagararwa umwanya muto n’umunini",
      "ahanyura abayobozi b’amagare",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 0
  },
  {
    "id": 54,
    "pdfNum": 53,
    "prompt": "Buri modoka cyangwa buri romoruki ikuruwe n’iyo modoka bishobora kugira itara risa n’icyatsi kibisi bituma umuyobozi yerekana ko yabonye ikimenyetso cy’uwitegura kumunyuraho. Iryo tara rigomba gushyirwa aha hakurikira:",
    "options": [
      "hafi y’inguni y’ibumoso bw’ikinyabiziga",
      "inyuma hafi y’impera y’iburyo bw’ikinyabiziga",
      "inyuma ahegereye inguni y’iburyo",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 55,
    "pdfNum": 54,
    "prompt": "Ibinyabiziga bikurikira bigomba kugira icyerekana umuvuduko kiri aho umuyobozi areba neza kandi kigahora kitabwahokugirango kigume gukora neza:",
    "options": [
      "ibinyabiziga bifite umuvuduko nibura wa km 60 mu isaha",
      "ibinyabiziga bishobora kurenza km 40 mu isaha",
      "ibinyabiziga bishobora kurenza km 30 mu isaha",
      "ibinyabiziga bishobora kurenza km 25 mu isaha"
    ],
    "correctIndex": 1
  },
  {
    "id": 56,
    "pdfNum": 55,
    "prompt": "Ubugari bw’imizigo yikorewe n’ipikipiki idafite akanyabiziga ko kuruhande kimwe n’ubwa romoruki ikuruwe na bene icyo kinyabiziga ntibushobora kurenza ibipimo bikurikira:",
    "options": [
      "m 1.25",
      "cm 30",
      "cm 75",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 0
  },
  {
    "id": 57,
    "pdfNum": 56,
    "prompt": "Ibinyabiziga bikurikira bigomba kugira itara ry’ubururu rimyatsa riboneka mu mpande zose:",
    "options": [
      "ibinyabiziga bifite ubugari burenga m 2 na cm 10",
      "ibinyabiziga bya police y’igihugu",
      "ibinyabiziga ndakumirwa",
      "ibisubizo byose ni ukuri"
    ],
    "correctIndex": 2
  },
  {
    "id": 58,
    "pdfNum": 57,
    "prompt": "Ibinyabiziga bihinga n’ibindi bikoresho byihariye bikoreshwa n’ibigo bipatana imirimo, iyo bigenda mu nzira nyabagendwa igihe cya nijoro cyangwa bitewe n’uko ibihe bimeze bitagishoboka kubona neza muri m 200 bishobora kugaragazwa inyuma n’amatara 2 atukura, bipfa kuba bitarenza ibipimo bikurikira:",
    "options": [
      "kutarenza umuvuduko wa km20 mu isaha",
      "uburebure bwabyo habariwemo ibyo bitwaye bukaba butarengeje m6",
      "uburebure ntarengwa ntiburenga m8",
      "A na B nibyo bisubizo by’ukuri"
    ],
    "correctIndex": 3
  },
  {
    "id": 59,
    "pdfNum": 58,
    "prompt": "Iyo romoruki iziritse ku kinyamitende, velomoteri n’amapikipiki bidafite akanyabiziga ko kuruhande uretse ikinyamitende na velomoteri bidafite umuyobozi, iyo uburumbarare bwayo cyangwa bw’ibyo yikoreye bituma itara ry’ikinyabiziga gikurura ritagaragara igihe bitagishoboka kubona neza muri m 200 bigomba kugaragazwa ku buryo bukurikira:",
    "options": [
      "itara ryera cyangwa ry’umuhondo cyangwa risa n’icunga rihishije riri kuri rumoruki inyuma",
      "itara ry’icyatsi cyangwa ry’umuhondo cyangwa risa n’icunga rihishije riri kuri rumoruki inyuma",
      "A na B ni ibisubizo by’ukuri",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 0
  },
  {
    "id": 60,
    "pdfNum": 59,
    "prompt": "Ku kinyabiziga cyangwa ibinyabiziga bikururana igice kirenga ku biziga ntikigomba kurenga ibipimo bikurikira:",
    "options": [
      "inyuma ni m 3 na cm 50",
      "imbere ni m 1 na cm 70",
      "A na B ni ibisubizo by’ukuri",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 0
  },
  {
    "id": 61,
    "pdfNum": 60,
    "prompt": "Iyo amatara y’ikinyabiziga agomba gucanwa kandi igihe imizigo isumba impera y’ikinyabiziga ho metero irenga igice gihera cy’imizigo kigaragazwa ku buryo bukurikira:",
    "options": [
      "itara ritukura cyangwa akagarurarumuri ku mutuku ku manywa",
      "agatambaro gatukura gafite nibura cm 50 z’uruhande mu ijoro",
      "itara ry’umuhondo cyangwa akagarurarumuri k’umuhondo",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 62,
    "pdfNum": 61,
    "prompt": "Iyo imizigo igizwe n’ibinyampeke, ikawa, ipamba idatonoye, ibishara, ibyatsi, ibishami cyangwa ubwatsi bw’amatungo bidahambiriye uretse amapaki afunze, ubugari bwayo bushobora kugera ku bipimo bikurikira:",
    "options": [
      "m 2.50",
      "m 2.75",
      "m 3",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 1
  },
  {
    "id": 63,
    "pdfNum": 62,
    "prompt": "Uretse mu mijyi kuyindi mihanda yagenywe na minisiteri ushinzwe gutwara ibintu n’abantu, uburemere ntarengwa bwemewe ku binyabiziga bifatanye bifite imitambiko itatu ni:",
    "options": [
      "toni 20",
      "toni 16",
      "toni 12",
      "toni 10"
    ],
    "correctIndex": 2
  },
  {
    "id": 64,
    "pdfNum": 63,
    "prompt": "Buri modoka cyangwa buri romoruki ikuruwe n’iyo modoka bishobora kugira itara rituma umuyobozi yerekana ko yabonye ikimenyetso cy’uwitegura kumunyuraho. Iryo tara rifite amabara akurikira:",
    "options": [
      "umuhondo",
      "icyatsi kibisi",
      "umweru",
      "umutuku"
    ],
    "correctIndex": 1
  },
  {
    "id": 65,
    "pdfNum": 64,
    "prompt": "Ikinyabiziga cyangwa ibinyabiziga bikururana bifite imitambiko ibiri ikurikiranye mu bugari bwayo ni ukuvuga imitambiko yihindukiza kucyo ifungiyeho, uburebure bwabyo ntibugomba kurenza ibipimo bikurikira:",
    "options": [
      "m11",
      "m10",
      "m7",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 2
  },
  {
    "id": 66,
    "pdfNum": 65,
    "prompt": "Bumwe muri ubu bwoko bwa feri ituma imodoka iguma aho iri uko yaba yikoreye kose ku muzamuko cyangwa ku gacuri bya 16%, imyanya ya feri igomba gufata igakomeza kwegera kuburyo bw’ibyuma niyo umuyobozi yaba atarimo:",
    "options": [
      "feri yo guhagarara umwanya munini",
      "feri y’urugendo",
      "feri yo gutabara",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 0
  },
  {
    "id": 67,
    "pdfNum": 66,
    "prompt": "Utugarurarumuri turi mu mbavu z’ikinyabiziga tugomba kugira ibara rikurikira:",
    "options": [
      "umweru",
      "umuhondo",
      "umutuku",
      "Nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 1
  },
  {
    "id": 68,
    "pdfNum": 67,
    "prompt": "Romoruki zifite ubugari ntarengwa bwa cm 80 zishobora gushyirwaho akagarurarumuri kamwe gusa iyo zikuruwe n’ibinyabiziga bikurikira:",
    "options": [
      "velomoteri",
      "ipikipiki idafite akanyabiziga ku ruhande",
      "amavatiri y’ifasi",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 1
  },
  {
    "id": 69,
    "pdfNum": 68,
    "prompt": "Amatara maremare y’ibara ryera cyangwa ry’umuhondo agomba, nijoro igihe ijuru rikeye, kumurika mu muhanda mu ntera ya m 100 nibura imbere y’ikinyabiziga, ariko ku binyabiziga bifite moteri itarengeje za sentimeterokibe 125 iyo ntera igira ibipimo bikurikira:",
    "options": [
      "m200",
      "m100",
      "m85",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 70,
    "pdfNum": 69,
    "prompt": "Iyo banyuze iruhande rw’inkomyi abanyamaguru bagomba gukikira banyuze mu muhanda, abayobozi bagomba gusiga umwanya ufite ubugari bwa m 1 nibura hagati yabo nayo. Iyo ibyo bidashobora kubahirizwa kandi umunyamaguru akaba anyura hafi yiyo nkomyi, umuyobozi agomba kuyikikira afite umuvuduko utarengeje ibipimo bikurikira:",
    "options": [
      "km 10 mu isaha",
      "km 20 mu isaha",
      "km 30 mu isaha",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 71,
    "pdfNum": 70,
    "prompt": "Guhagarara akanya gato no guhagarara akanya kanini bibujijwe cyane cyane aha hakurikira:",
    "options": [
      "ku mihanda y’icyerekezo kimwe hose",
      "mu ruhande ruteganye n’urwo ikindi kinyabiziga gihagazemo akanya gato cyangwa kanini",
      "ku mihanda ibisikanirwamo, iyo ubugari bw’umwanya w’ibinyabiziga ugomba gutuma bibisikana butagifite m12",
      "ibisubizo byose nibyo"
    ],
    "correctIndex": 1
  },
  {
    "id": 72,
    "pdfNum": 71,
    "prompt": "Amatara ndangambere n’aya ndanganyuma y’imodoka zitarengeje m 6 z’uburebure na m 2 z’ubugari habariwemo imitwaro kdi nta kinyabiziga kindi kiziritseho ashobora gusimburwa n’amatara akurikira, iyo ibyo binyabiziga bihagaze umwanya muto cyangwa munini mu nsisiro bibangikanye ku ruhande rw’umuhanda:",
    "options": [
      "amatara magufi",
      "amatara ndangaburumbarare",
      "amatara yo guhagarara umwanya munini",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 2
  },
  {
    "id": 73,
    "pdfNum": 72,
    "prompt": "Iyo kuva bwije kugeza bukeye cyangwa bitewe nuko ibihe bimeze nk’igihe cy’igihu cyangwa cy’imvura bitagishoboka kubona neza muri m 200, imirongo y’ingabo z’igihugu zigendera kuri gahunda n’utundi dutsiko twose tw’abanyamaguru nk’imperekerane cyangwa udutsiko tw’abanyeshuri bari ku murongo bayobowe na mwarimu, iyo bagenda mu muhanda ku isonga hakaba hari abantu barenze umwe, bagaragzwa ku buryo bukurikira:",
    "options": [
      "imbere ni itara ryera ritwariwe ku ruhanderw’ibumoso n’umuntu uri ku murongo w’imbere hafi y’umurongo ugabanya umuhanda mo kabiri",
      "inyuma ni itara umuhondo ritwariwe ku ruhande rw’ibumoso n’umuntu uri ku murongo w’inyuma hafi y’umurongo ugabanya umuhanda mo kabiri",
      "A na B ni ibisubizo by’ukuri",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 0
  },
  {
    "id": 74,
    "pdfNum": 73,
    "prompt": "Imizigo yikorewe n’amagare, velomoteri, amapikipiki, ibinyamitende by’ibiziga bitatu nibyo ibiziga bine bifite cyangwa bidafite moteri inyuma ntishobora kurenza ibipimo bikurikira:",
    "options": [
      "cm 20",
      "cm 30",
      "cm 50",
      "cm 60"
    ],
    "correctIndex": 2
  },
  {
    "id": 75,
    "pdfNum": 74,
    "prompt": "Itara ndanganyuma rigomba gushyirwa aha hakurikira:",
    "options": [
      "ahagereye inguni y’ibumoso y’ikinyabiziga",
      "ahagereye inguni y’iburyo bw’ikinyabiziga",
      "inyuma kandi y’impera y’ibumoso bw’ikinyabiziga",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 0
  },
  {
    "id": 76,
    "pdfNum": 75,
    "prompt": "Nta tara na rimwe cyangwa utugarurarumuri bishobora kuba bifunze kuburyo igice cyabyo cyo hasi cyane kimurika kitaba kiri hasi ya cm 40 kuva ku butaka igihe ikinyabiziga kidapakiye ariko ibyo ntibikurikizwa ku matara akurikira:",
    "options": [
      "amatara kamenabihu",
      "amatara yo gusubira inyuma",
      "A na B ni ibisubizo by’ukuri",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 2
  },
  {
    "id": 77,
    "pdfNum": 76,
    "prompt": "Iyo tumuritswe n’amatara y’urugendo y’i kinyabiziga utugarurarumuri tugomba n’ijoro, igihe ijuru rikeye kubonwa n’umuyobozi w’ikinyabiziga kiri mu ntera ikurikira:",
    "options": [
      "metero 100",
      "metero 150",
      "metero 200",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 1
  },
  {
    "id": 78,
    "pdfNum": 77,
    "prompt": "Ibinyabiziga bigendeshwa na moteri, hatarimo velomoteri n’ibinyabiziga bidapakiye umuvuduko wabyo udashobora kurenga km 50 mu isaha ahateganye bigomba kuba bifite ibikoresho by’ihoni byumvikanira mu ntera ikurikira:",
    "options": [
      "metero 200",
      "metero 150",
      "metero 100",
      "metero 50"
    ],
    "correctIndex": 2
  },
  {
    "id": 79,
    "pdfNum": 78,
    "prompt": "Ahatari mu nsisiro ibyapa biburira n’ibyapa byo gutambuka mbere bigomba gushyirwa mu ntera ikurikira y’ahantu habyerekana:",
    "options": [
      "metero 150 kugeza kuri 200",
      "metero 100 kugeza kuri 150",
      "metero 50 kugeza kuri 100",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 0
  },
  {
    "id": 80,
    "pdfNum": 79,
    "prompt": "Inkombe z’inzira nyabagendwa cyangwa z’umuhanda zishobora kugaragazwa n’ibikoresho ngarurarumuri. Ibyo bikoresho bigomba gushyirwaho ku buryo abagenzi babibona ku buryo bukurikira:",
    "options": [
      "babona iburyo bwabo ibyibara ritukura cyangwa ibisa n’icunga rihishije",
      "ibumoso babona iby’ibara ryera",
      "A na B ni ibisubizo by’ukuri",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 2
  },
  {
    "id": 81,
    "pdfNum": 80,
    "prompt": "Ahatari mu nsisiro, umuyobozi wese ugenza ikinyabiziga kimwe cyangwa ibinyabiziga bikomatanye bifite uburemere ntarengwa bwemewe burenga ibiro 3500 cyangwa bifite uburebure bwite burenga metero 10 agomba, keretse iyo anyuze cyangwa agiye kunyura ku bindi binyabiziga, gusiga hagati y’ikinyabiziga cye n’iki muri imbere umwanya uhagije kugirango ibinyabiziga bimuhiseho bishobore kuhigobeka bidateje impanuka igihe bibaye ngombwa ariko ibyo ntibikurikizwa mu bihe bikurikira:",
    "options": [
      "mu gihe ibigendera mu muhanda ari byinshi kimwe no mu duce tw'inzira nyabagendwa aho kunyuranaho bibujijwe",
      "igihe ibigendera mu muhanda ari byinshi",
      "mu duce tw’inzira nyabagendwa aho kunyuranaho bibujijwe",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 0
  },
  {
    "id": 82,
    "pdfNum": 96,
    "prompt": "Ibiziga by’ibinyabiziga bigendeshwa na moteri n’ibya velomoteri kimwe n’ibya romoruki zabyo bigomba kuba byambaye inziga zihagwa zifite amano n’ubujyakuzimu butari munsi ya milimetero imwe ku migongo yabyo yose nubudodo bwabyo ntibugire ahantu na hamwe bugaragara kandi ntibugire aho byacitse bikomeye mu mpande zabyo ariko ibyo ntibikurikizwa ku binyabiziga bikurikira:",
    "options": [
      "ibinyabiziga bidapakiye kandi bitajya birenza umuvuduko wa km 25 mu isaha ahateganye",
      "ibinyabiziga bya police bijya ahatarenga km 25 uvuye aho biba",
      "A na Bni ibisubizo by’ukuri",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 0
  },
  {
    "id": 83,
    "pdfNum": 81,
    "prompt": "Amatara ndangacyerekezo agomba kuba agizwe n’ibintu bifashe ku rumuri rumyasa, biringaniye ku buryo bigira umubare utari igiharwe ku mpande z’imbere n’inyuma z’ikinyabiziga ayo matara aba afite amabara akurikira:",
    "options": [
      "amatara y’imbere aba yera cyangwa ari umuhondo",
      "ayinyuma aba atukura cyangwa asa n’icunga rihishije",
      "A na B ni ibisubizo by’ukuri",
      "ayinyuma aba asa n’icunga rihishije"
    ],
    "correctIndex": 2
  },
  {
    "id": 84,
    "pdfNum": 82,
    "prompt": "Amahoni y’ibinyabiziga bigendeshwa na moteri agomba kohereza ijwi ry’injyana imwe rikomeza kandi ridacengera amatwi ariko ibinyabiziga bikurikira bishobora kugira ihoni ridasanzwe ridahuye n’ibivuzwe haruguru:",
    "options": [
      "ibinyabiziga ndakumirwa",
      "ibinyabiziga bikora ku mihanda",
      "ibinyabiziga bifite ubugari burenze m2.10",
      "A na B ni ibisubizo by’ukuri"
    ],
    "correctIndex": 3
  },
  {
    "id": 85,
    "pdfNum": 83,
    "prompt": "Icyapa kibuza kunyura kubindi binyabiziga byose uretse ibinyamitende ibiri n’amapikipiki adafite akanyabiziga ku ruhande gifite ibimenyetso by’amabara akurikira:",
    "options": [
      "umweru n’umukara",
      "umutuku n’umukara",
      "ubururu",
      "A na B ni ibisubizo by’ukuri"
    ],
    "correctIndex": 1
  },
  {
    "id": 86,
    "pdfNum": 84,
    "prompt": "Icyapa kivuga ko hatanyurwa mu byerekezo byombi kirangwa n’ubuso bw’ibara rikurikira:",
    "options": [
      "umukara",
      "umweru",
      "ubururu",
      "umutuku"
    ],
    "correctIndex": 1
  },
  {
    "id": 87,
    "pdfNum": 85,
    "prompt": "Ibinyabiziga bikurikira bigomba kugira ibikoresho by’ihoni byumvikanira mu ntera ya m 20:",
    "options": [
      "amapikipiki",
      "velomoteri",
      "ibinyabiziga bigendeshwa na moteri bidapakiye",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 1
  },
  {
    "id": 88,
    "pdfNum": 86,
    "prompt": "Imirongo y’ingabo z’igihugu zigendera kuri gahunda n’utundi dutsiko twose tw’abanyamaguru nk’imperekerane cyangwa udutsiko tw’abanyeshuri iyo bitagishoboka kubona neza muri m200, bagaragazwa ni itara ryera imbere naho inyuma ni itara ry’umutuku ariko iyo uburebure bwiyo mirongo cyangwa bw’utwo dutsiko burenga m6 impande zatwo cyangwa zayo zigaragazwa ku buryo bukurikira:",
    "options": [
      "itara rimwe cyangwa menshi yera",
      "amatara menshi y’umuhondo",
      "amatara menshi asa n’icunga rihishije",
      "ibisubizo byose nibyo"
    ],
    "correctIndex": 3
  },
  {
    "id": 89,
    "pdfNum": 87,
    "prompt": "Amatara ndangambere na ndanganyuma y’imodoka zitarengeje m 6 z’uburebure na m 2 z’ubugari habariwemo imitwarokandi nta kindi kinyabiziga kiziritseho ashobora gusimburwa n’amatara yo guhagarara umwanya munini iyo ibyo binyabiziga bihagaze umwanya muto cyangwa munini mu nsisiro bibangikanye ku ruhande rw’umuhanda. Ayo matara arangwa n’amabara akurikira:",
    "options": [
      "umweru cyangwa umuhondo imbere",
      "umutuku cyangwa umuhondo inyuma",
      "A na B ni ibisubizo by’ukuri",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 2
  },
  {
    "id": 90,
    "pdfNum": 88,
    "prompt": "Amatara ndangaburumbarare agomba kubonwa nijoro igihe ijuru rikeye n’umuyobozi w’ikinyabiziga kiri mu ntera ya :",
    "options": [
      "m 50 nibura",
      "m 100",
      "m 150",
      "m 200 nibura"
    ],
    "correctIndex": 3
  },
  {
    "id": 91,
    "pdfNum": 89,
    "prompt": "Uretse ku byerekeye imihanda iromboreje y’ibisate byinshi n’imihanda yimodoka igice cy’umuhanda kiri hakurya y’umurongo mugari wera ucibwa ku muhanda ngo ugaragaze inkombe mpimbano zawo kigenewe ibi bikurikira:",
    "options": [
      "guhagararwamo umwanya muto gusa",
      "guhagararwamo umwanya munini gusa",
      "guhagararwamo umwanya muto n’umunini",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 2
  },
  {
    "id": 92,
    "pdfNum": 90,
    "prompt": "Ibimenyetso by’agateganyo bigizwe n’imitemeri y’ibara risa n’icunga rihishije bishobora gusimbura ibi bikurikira:",
    "options": [
      "imirongo yera irombereje idacagaguye gusa",
      "imirongo yera irombereje idacagaguye n’icagaguye",
      "imirongo icagaguye n’idacagaguye ibangikanye",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 1
  },
  {
    "id": 93,
    "pdfNum": 91,
    "prompt": "Iyo bitagishoboka kubona muri m 200 imodoka zikuruwe n’inyamaswa, ingorofani, inyamaswa zitwaye imizigo cyangwa zigenderwamo kimwe n’amatungo bigomba kurangwa na :",
    "options": [
      "imbere ni itara ryera",
      "imbere ni itara ry’umuhondo cyangwa risa n’icunga rihishije",
      "inyuma ni itara rimwe ritukura",
      "ibisubizo byose ni ukuri"
    ],
    "correctIndex": 3
  },
  {
    "id": 94,
    "pdfNum": 92,
    "prompt": "Uretse igihe hari amategeko yihariye akurikizwa muri ako karere ikinyabiziga cyose gihagaze umwanya muto cyangwa munini, iyo gihagaze mu mwanya wo kuruhande wagenewe abanyamaguru, kugirango bashobore kugenda batagombye kunyura mu muhanda, umuyobozi agombye kubasigira akayira gafite byibura ibipimo bikurikira by’ubugari:",
    "options": [
      "m 1",
      "m 2",
      "m 0.5",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 0
  },
  {
    "id": 95,
    "pdfNum": 93,
    "prompt": "Icyapa cyerekana ahantu hagenewe guhagararwamo n’imodoka nini zagenewe gutwara abantu cyirangwa n’ubuso bw’amabara akurikira:",
    "options": [
      "ubururu",
      "umweru",
      "umutuku",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 96,
    "pdfNum": 94,
    "prompt": "Icyapa cyerekana ko inzira giteyeho mu ntangiriro idakomeza kigaragazwa n’ikirango (ikimenyetso) cy’amabara akurikira:",
    "options": [
      "umukara n’umutuku",
      "umukara n’umweru",
      "umweru n’umutuku",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 2
  },
  {
    "id": 97,
    "pdfNum": 95,
    "prompt": "Buri modoka yagenewe gutwara abantu, ariko umubare wabo ntarengwa ukaba munsi ya 6 umuyobozi abariwemo igomba kugira imikandara yo kurinda ibyago igenewe aba bakurikira:",
    "options": [
      "umuyobozi",
      "umugenzi wicaye ku ntebe y’imbere",
      "ishobora no kugira imikandara kuzindi ntebe z’inyuma",
      "ibisubizo byose ni ukuri"
    ],
    "correctIndex": 3
  },
  {
    "id": 98,
    "pdfNum": 96,
    "prompt": "Usibye ibinyabiziga by'ingabo z'Igihugu, Ikinyabiziga kigendeshwa na moteri kiriho ibyuma ntamenwa cyangwa ikindi cyose gituma gikoreshwa mu gutera cyangwa mu kwitabara ntigishobora kugenda mu nzira nyabagendwa kidafite uruhushya rwihariye. Urwo ruhushya rutangwa naba bakurikira:",
    "options": [
      "police y’igihugu",
      "minisitiri ushinzwe gutwara abantu n’ibintu",
      "minisitiri w’ingabo",
      "ikigo cy’igihugu gishinzwe imisoro n’amahoro."
    ],
    "correctIndex": 1
  },
  {
    "id": 99,
    "pdfNum": 97,
    "prompt": "Iyo umukumbi ugizwe n’amatungo maremare arenze ane cyangwa amatungo magufi arenze atandatu mu nzira nyabagendwa iyo hatakibona neza kuburyo umuyobozi abona muri m 200 ugomba kugaragazwa kuburyo bukurikira:",
    "options": [
      "itara ry’urumuri rwera cyangwa rusa n’icunga rihishije imbere y’umukumbi",
      "itara ry’urumuri rutukura cyangwaumuhondo ritwawe inyuma y’umukumbi",
      "A na B ni ibisubizo by’ukuri",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 100,
    "pdfNum": 98,
    "prompt": "Ibinyabiziga biherekeranyije mu butumwa ntibishobora gutonda uburebure burenga umurongo wa m 500. Iyi bibaye bityo ibinyabiziga biherekeranye mu butumwa bishobora kugabanwamo amatsinda atonze umurongo atarengeje m 50 z’uburebure kdi hagati yayo hakaba byibura m 50 ariko ibyo ntibikurikizwa kubinyabiziga bikurikira:",
    "options": [
      "ibinyabiziga bya police biherekeranyije",
      "ibinyabiziga by’abasirikare biherekeranyije mu nsisiro",
      "A na B ni ibisubizo by’ukuri",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 1
  },
  {
    "id": 101,
    "pdfNum": 99,
    "prompt": "Iyo ikinyabiziga gikururwa n’inyamaswa nacyo gikuruye ikindi uburebure bw’ibikururwa bukaba burenga m 18 hatabariwemo icyo kinyabiziga cya mbere kiziritseho hagomba ibi bikurikira:",
    "options": [
      "umuherekeza w’ikinyabiziga cya kabiri",
      "abaherekeza babiri",
      "A na B ni ibisubizo by’ukuri",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 0
  },
  {
    "id": 102,
    "pdfNum": 100,
    "prompt": "Ibinyabiziga bikurikira ntibitegetswe kugira ibimenyetso bibyerekana iyo byambukiranya umuhanda cyangwa bigenda ku ruhande rwawo:",
    "options": [
      "ibinyabiziga bigendwamo n’abana",
      "ibinyabiziga bigendwamo n’abamugaye",
      "A na B ni ibisubizo by’ukuri",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 2
  },
  {
    "id": 103,
    "pdfNum": 101,
    "prompt": "Icyapa cy’inyongera kigaragaza ikibanza cy’ingando cyangwa cy’abantu benshi bagendera ku nyamaswa kirangwa n’amabara akurikira:",
    "options": [
      "ubururu, umweru n’umukara",
      "umukara umweru n’umuhondo",
      "icyatsi kibisi, umuhondo n’ikirango cy’umukara",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 0
  },
  {
    "id": 104,
    "pdfNum": 102,
    "prompt": "Icyapa cyerekana ahantu amategeko y’ Umuhanda urombeje w’ibice byinshi atangirira gukurikizwa, kirangwa n’ibirango (ibimenyetso) by’amabara akurikira:",
    "options": [
      "umweru n’umukara",
      "umweru n’umutuku",
      "umweru n’umuhondo",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 105,
    "pdfNum": 103,
    "prompt": "Igihe ikorwa ry’imirimo ribangamiye cyane cyangwa buke uburyo bwo kugenda mu nzira nyabagendwa, ahakorerwa imirimo hagaragazwa ku buryo bukurikira:",
    "options": [
      "icyapa cyera cya mpande enye, zingana zifite uruhande rwa metero 0.30",
      "uruzitiro ruri ku mpera y’iburyo",
      "A na B ni ibisubizo by’ukuri",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 106,
    "pdfNum": 104,
    "prompt": "Iyo mu muhanda, imirimo yihariye ubugari butuma abayobozi bagomba kuva mu mwanya wabo usanzwe kugirango bakomeze urugendo, ahategetswe kunyurwa hagaragazwa n’ikimenyetso gishyirwa aho imirimo irangirira mu ruhande rugenderwamo. Icyo kimenyetso kirangwa n’amabara akurikira:",
    "options": [
      "ubuso bw’ubururu ikirango cy’umweru",
      "umuzenguruko w’umutuku, ubuso umweru n’ikirango cy’umukara",
      "umuzenguruko w’umutuku, ubuso mu ibara ryera, ikirango mu ibara ry’umutuku n’umukara",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 0
  },
  {
    "id": 107,
    "pdfNum": 105,
    "prompt": "Icyapa cyerekana ko hari amabwiriza yihariye mu buryo bwo kugendera mu cyambu cyangwa ku kibuga cy’indege giteye ku buryo bukurikira:",
    "options": [
      "ishusho mpandeshatu, ubuso mu ibara ryera, ikirango mu ibara ry’umukara",
      "ishusho mpandenye, ubuso mu ibara ry’ubururu n’ikirango kiri mu ibara ryera",
      "ishusho y’uruziga mu ibara ry’ubururu ni ikirango kiri mu ibara ryera",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 1
  },
  {
    "id": 108,
    "pdfNum": 106,
    "prompt": "Nijoroigihe ijuru rikeye, itara ribonesha icyapa kiranga numero y’ikinyabiziga rigomba gutuma izo numero zisomerwa nibura mu ntera ikurikira:",
    "options": [
      "m150",
      "m50",
      "m20",
      "m10"
    ],
    "correctIndex": 2
  },
  {
    "id": 109,
    "pdfNum": 107,
    "prompt": "Ibyapa byerekana icyago cyidahoraho kandi bigenewe kwerekana aho bagana cyangwa ahoberekeza umuhanda nk’igihe cy’impanuka cyangwa hari imirimo ikorwa mu muhanda birangwa n’amabara akurikira:",
    "options": [
      "umweru n’umukara",
      "umweru n’umuhondo",
      "ubuso bw’umweru gusa",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 110,
    "pdfNum": 108,
    "prompt": "Birabujijwe kubangamira imigendere isanzwe y’ibindi binyabiziga kubera ibi bikurikira:",
    "options": [
      "kugabanya umuvuduko kuburyo budasanzwe",
      "gukacira feri bidatewe no kwirinda ibyago",
      "A na B ni ibisubizo by’ukuri",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 2
  },
  {
    "id": 111,
    "pdfNum": 109,
    "prompt": "Iyo kuva bwije kugeza bukeye cyangwa bitewe n’uko ibihe bimeze bitagishoboka kubona neza muri m 200, mu nzira nyabagendwa, romoruki iziritse kuri velomoteri cyangwa ipikipiki idafite akanyabiziga ku ruhande, uretse velomoteri idafite umuyobozi, kandi uburumbarare bwayo, cyangwa bw’ibyo yikoreye bukaba butuma itara ry’ikinyabiziga biyikurura ritagaragara, iyo romoruki igaragazwa ku buryo bukurikira:",
    "options": [
      "itara ryera riri kuri romoruki inyuma",
      "itara ry’umuhondo riri kuri romoruki inyuma",
      "itara risa n’icunga riri kuri romoruki inyuma",
      "ibi bisubizo byose nibyo"
    ],
    "correctIndex": 3
  },
  {
    "id": 112,
    "pdfNum": 110,
    "prompt": "Amatara maremare y’ikinyabiziga agomba kuzimwa mu bihe bikurikira:",
    "options": [
      "iyo umuhanda umurikiwe hose kandi umuyobozi ashobora kubona nibura mu ntera ingana na metero 200",
      "iyo ikinyabiziga gikurikiye mu ntambwe zitagera muri m100 keretse iyo umuyobozi wacyo ashaka kunyura kucyo akurikiye acana azimya vuba vuba amatara maremare",
      "A na B ni ibisubizo by’ukuri",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 2
  },
  {
    "id": 113,
    "pdfNum": 111,
    "prompt": "Iyo akanyabiziga gasunikwa cyangwa ibyo gatwaye bidatuma umuyobozi abona neza imbere ye, uwo muyobozi agomba gukora ibi bikurikira:",
    "options": [
      "gushaka umuherekeza",
      "gukurura ikinyabiziga cye",
      "A na B ni ibisubizo by’ukuri",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 1
  },
  {
    "id": 114,
    "pdfNum": 112,
    "prompt": "Uretse igihe hari amategeko yihariye akurikizwa muri ako karere cyangwa imitunganyirize bwite y’aho, ikinyabiziga cyose cyangwa inyamaswa ihagaze umwanya muto cyangwa munini igomba kuba iri aha hakurikira:",
    "options": [
      "mu kaboko k’iburyo hakurikijwe aho yaganaga uretse igihe ari mu muhanda w’icyerekezo kimwe",
      "ahegereye bishobotse akayira k’abanyamaguru iyo umuhanda ugafite ariko umwanya w’ibiziga n’akayira ntube urenga santimetero 50",
      "A na B ni ibisubizo by’ukuri",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 2
  },
  {
    "id": 115,
    "pdfNum": 113,
    "prompt": "Iyo ikinyabiziga gihagaritswe n’ijoro ku buryo abayobozi bakigana badashobora kumenya ko kibabereye imbogamizi, kigomba kurangirwa kure n’ikimenyetso cyabigenewe kiri ahantu hagaragara kugirango kiburire hakiri kare abandi bayobozi baza bagisanga, ariko ntibireba ibinyabiziga bikurikira:",
    "options": [
      "velomoteri",
      "ipikipiki idafite akanyabiziga ku ruhande",
      "A naB ni ibisubizo by’ukuri",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 2
  },
  {
    "id": 116,
    "pdfNum": 114,
    "prompt": "Abanyamaguru batatanye cyangwa bagize udutsiko tudafatanyije gahunda kdi batanayobowe n’umwarimu bategetswe kunyura mu tuyira turi ku mpande z’umuhanda no ku nkengero zigiye hejuru uretse ubutaka butsindagiye butandukanya imihanda ibiri bwo kunyurwamo gusa n’aba bakurikira:",
    "options": [
      "abanyamaguru bashaka guhagarara akanya gato igihe bambukiranya umuhanda",
      "abanyamaguru bagize udutsiko tw’abantu benshi",
      "A na B ni ibisubizo by’ukuri",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 0
  },
  {
    "id": 117,
    "pdfNum": 115,
    "prompt": "Ibinyabiziga biherekeranyije mu butumwa ntibishobora gutonda uburebure burenga umurongo wa m 500, iyo bibaye bityo ibinyabiziga biherekeranyije mu butumwa bishobora kugabanywamo amatsinda atonze umurongo utarengeje ibipimo bikurikira:",
    "options": [
      "utarengeje m50",
      "utarengeje m100",
      "utarengeje 150",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 0
  },
  {
    "id": 118,
    "pdfNum": 116,
    "prompt": "Ibyapa byereka inkomane y’inzira nyabagendwa n’inzira ya gariyamoshi bigomba iteka kumurikwa cyangwa kugarura urumuri ku buryo bigaragarira nibura mu ntera ikurikira igihe ijuru rikeye:",
    "options": [
      "m200",
      "m 250",
      "m300",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 119,
    "pdfNum": 117,
    "prompt": "Imbibi ziri ku mpera z’ubwihugiko bw’abanyamaguru kandi ziri mu muhanda kimwe n’imbibi n’ibindi bikoresho bigenewe gutuma bagenda mu muhanda nta muvundo zisigwa irangiry’ibara rikurikira:",
    "options": [
      "irangi ry’umuhondo ngarurarumuri",
      "irangi ry’umweru ngarurarumuri",
      "irangi risa n’icunga rihishije ngarurarumuri",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 0
  },
  {
    "id": 120,
    "pdfNum": 118,
    "prompt": "Kugirango ikinyabiziga kive ahantu hari urwondo cyangwa hanyerera bidasanzwe hashobora gukoreshwa uburyo bukurikira:",
    "options": [
      "inziga zishobora gushyirwaho udushyundu",
      "inziga zishobora gushyirwaho iminyururuirwanya ubunyerere",
      "A na B ni ibisubizo by’ukuri",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 1
  },
  {
    "id": 121,
    "pdfNum": 119,
    "prompt": "Iyo imizigo igizwe n’ibinyampeke, ikawa, amakara, ubwatsi bw’amatungo bidahambiriye, ubugari bwayo bushobora kugera kuri m2 na cm75 ariko iyo iyo mizigo ijyanwa mu karere katarenga km25 uvuye aho yapakiriwe, usibye mu nsisiro, ubugari bwayo bushobora kugera ku bipimo bikurikira:",
    "options": [
      "m4",
      "m3 nacm50",
      "m3",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 2
  },
  {
    "id": 122,
    "pdfNum": 120,
    "prompt": "Mu mujyi no ku mihanda y’igihugu igenwa na minisitiri ushinzwe gutwara abantu n’ibintu, ubwikorere ntarengwa ku ikamyo iyo ariyo yose ntibushobora kurenga ibipimo bikurikira:",
    "options": [
      "toni 10",
      "toni 16",
      "toni 24",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 123,
    "pdfNum": 121,
    "prompt": "Iyo bitewe n’imiterere y’ahantu intera itandukanya icyapa n’ahantu habi iri munsi ya m150 ku buryo bugaragara, iyo ntera yerekanishwa icyapa cy’inyongera giteye ku buryo bukurikira:",
    "options": [
      "kare ifite ubuso bw’ibara ryera",
      "urukiramende rufite ubuso bw’ibara ryera",
      "mpandeshatu ifite umuzenguruko utukura",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 1
  },
  {
    "id": 124,
    "pdfNum": 122,
    "prompt": "Nijoro, amatara yo kubisikana y’ibara ryera cyangwa y’umuhondo agomba, igihe ijoro rikeye kumurika mu muhanda nibura mu ntera ikurikira:",
    "options": [
      "m100",
      "m50",
      "m40",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 2
  },
  {
    "id": 125,
    "pdfNum": 123,
    "prompt": "Ikintu cyose cyatuma hahindurwa ibyanditse bireba nyirikarita cyangwa ibiranga ikinyabiziga kigomba kumenyeshwa ibiro by’umusoro haba mu magambo cyangwa mu ibaruwa ishinganye ibyo bikorwa mu gihe kingana gute:",
    "options": [
      "mu mezi 2",
      "mu kwezi kumwe",
      "mu minsi cumi n’itanu",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 126,
    "pdfNum": 124,
    "prompt": "Kugirango berekane ahantu habi cyane, hakoreshwa ikimenyetso cy’itara ry’umuhondo rimyasa, rivuga uburenganzira bwo gutambuka icyo kimenyetso barushijeho kwitonda. Ese icyo kimenyetso gihindura iki ku mategeko agenga gutambuka mbere:",
    "options": [
      "ntacyo gihindura",
      "abo rireba nibo batambuka mbere",
      "abatwaye ibinyabiziga binini nibo batambuka mbere",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 0
  },
  {
    "id": 127,
    "pdfNum": 125,
    "prompt": "Romoruki zifite ubugari ntarengwa bwa sentimetero 80 zishobora gushyirwaho akagarurarumuri kamwe gusa iyo zikuruwe n’ibinyabiziga bikurikira:",
    "options": [
      "velomoteri",
      "ipikipiki ifite akanyabiziga kuruhande",
      "igare",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 128,
    "pdfNum": 126,
    "prompt": "Amatara maremarey’ibara ryera cyangwa ry’umuhondo agomba nijoro igihe ijuru rikeye kumurika mu ntera ikurikira ku binyabiziga bifite moteri itarengeje ingufu zigera kuri sentimetero kibe 125",
    "options": [
      "m100",
      "m75",
      "m25",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 1
  },
  {
    "id": 129,
    "pdfNum": 127,
    "prompt": "Iyo kuva bwije kugeza bukeye cyangwa bitewe n’uko ibintu bimeze bitagishoboka kubona muri m 200, ibinyabiziga cyangwa imitwaro bifite ubugari burenga m 2.50 iyo bigenda mu nzira nyabagendwa bigaragazwa ku buryo bukurikira:",
    "options": [
      "inyuma ni amatara abiri atukura",
      "iyo bibayengombwa no ku mpera y’amabondo y’ikinyabiziga cyangwa y’imitwaro ni itara ndangaburumbarare risa n’icunga rihishije cyangwa ry’umuhondo",
      "A na B ni ibisubizo by’ukuri",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 2
  },
  {
    "id": 130,
    "pdfNum": 128,
    "prompt": "Igice cy’umuhanda kiri hakurya y’umurongo mugariwera udacagaguye ugaragaza inkombe mpimbano y’umuhanda kiba kigenewe ibi bikurikira:",
    "options": [
      "guhagararwamo umwanya muto gusa",
      "guhagararwamo umwanya muto n’umunini ndetse no kumihanda irombereje y’ibisate byinshi n’imihanda y’imodoka",
      "A na B ni ibisubizo by’ukuri",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 131,
    "pdfNum": 130,
    "prompt": "Iminyururu n’ibindi byuma bifashisha bishobora kuvanwaho cyangwa binagana, hatabariwemo ibimenyetso byerekana ibyerekezo bigomba gutungurwa ku kinyabiziga ku buryo igihe byizunguza bitarenga impande zihera uburumbarare bw’ikinyabiziga kandi ibyo byuma bifashisha ntibigomba gukururuka ku butaka ariko ibyo ntibibujijwe ku binyabiziga bikurikira:",
    "options": [
      "imashini zihinga",
      "ibinyabiziga bitwaye ibintu bidashobora gufata inkongi",
      "A na B ni ibisubizo by’ukuri",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 0
  },
  {
    "id": 132,
    "pdfNum": 131,
    "prompt": "Ku binyabiziga cyangwa ibinyabiziga bikururana igice kirenga ku biziga ntigishobora kurenga ibipimo bikurikira:",
    "options": [
      "iby’inyuma: m3",
      "iby’imbere: m2.70",
      "A na B ni ibisubizo by’ukuri",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 1
  },
  {
    "id": 133,
    "pdfNum": 132,
    "prompt": "Uretse bibonewe uruhushya, ubundi birabujijwe gushyira no gukomeza kugendesha imodoka cyangwa romoruki mu nzira nyabagendwa iyo uburemere bw’ibyikorewe burenze uburemere ntarengwa bwemewe n’ikarita iranga ikinyabiziga ariko ibyo ntibikurikizwa ku binyabiziga bikurikira:",
    "options": [
      "ibinyabiziga bya police",
      "ibinyabiziga bihinga",
      "imashini zikoreshwa mu kubaka imihanda",
      "ibisubizo byose ni ukuri"
    ],
    "correctIndex": 2
  },
  {
    "id": 134,
    "pdfNum": 133,
    "prompt": "Gushyira mu muhanda ku buryo budasanzwe ibinyabiziga bikururana birenze bitatu bigomba gutangirwa uruhusa, uretse imashini ihinga iyo zigenda uregendo rutarenze km 25, ibinyabiziga bikururana bitwaye ibyamamazwa n’ibindi biteganwa n’iri teka ariko igiteranyo cy’uburebure bw’ibyo binyabiziga bikururana ntigishobora kurenga ibipimo bikurikira:",
    "options": [
      "m50",
      "m35",
      "m25",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 2
  },
  {
    "id": 135,
    "pdfNum": 134,
    "prompt": "Ibinyamitende itatu bifite moteri bigomba kugira amatara akurikira:",
    "options": [
      "amatara abiri ndangambere n’amatara abiri ndanganyuma yerekana ko ikinyabiziga gihagaze",
      "utugarurarumuri tubiri",
      "A na B ni ibisubizo by’ukuri",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 2
  },
  {
    "id": 136,
    "pdfNum": 135,
    "prompt": "Ibyapa bibuza n’ibitegeka bikurikizwa gusa aha hakurikira:",
    "options": [
      "mu masangano",
      "mu gice cy’inzira nyabagendwa kiri hagatiyaho bishinze n’inkomane ikurikiyeho ku ruhande rw’inzira bishinzeho",
      "ibyo byapa bishyirwaho hakurikijwe intera ibitandukanya",
      "B na C ni ibisubizo by’ukuri"
    ],
    "correctIndex": 1
  },
  {
    "id": 137,
    "pdfNum": 136,
    "prompt": "Icyapa cy’inyongera kerekana aho bagobokera ibinyabiziga kirangwa n’amabara akurikira:",
    "options": [
      "ubururu, umweru, umutuku",
      "umweru, umukara, ubururu",
      "umutuku, umweru n’umukara",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 1
  },
  {
    "id": 138,
    "pdfNum": 137,
    "prompt": "Icyapa cyerekana uburebure bw’igice cyatera ibyago cyangwa bw’ahantu amabwiriza y’icyo cyapa agomba gukurikizwa kirangwa n’ubuso n’ibimenyetso bikurikira:",
    "options": [
      "ubuso umweru, ikimenyetso ubururu",
      "ubuso ubururu, ikimenyetso umweru",
      "ubuso ubururu, ikimenyetso umweru n’umukara",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 139,
    "pdfNum": 138,
    "prompt": "Umurongo w’umuhondo ucagaguye uciye ku nkombe nyayo y’umuhanda, umusezero w’inzira y’abanyamaguru cyangwa w’inkengero y’umuhanda yegutse uvuga ibi bikurikira:",
    "options": [
      "guhagarara umwanya muto birabujijwe ku burebure bw’uwo murongo",
      "guhagarara umwanya muto n’umunini birabujijwe ku burebure bw’uwo murongo",
      "aho bahagarara umwanya munini cyangwa muto",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 140,
    "pdfNum": 139,
    "prompt": "Ku binyabiziga cyangwa ibinyabiziga bikururana igice kirenga ku biziga ntigishobora kurenga ibipimo bikurikira:",
    "options": [
      "iby’inyuma m 3.40",
      "iby’imbere m 2.50",
      "A na B ni ibisubizo by’ukuri",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 141,
    "pdfNum": 171,
    "prompt": "Mu migi no ku yindi mihanda y’igihugu igenwa na minisitiri ushinzwe gutwara abantu n’ibintu uburebure ntarengwa kuri buri mitambiko 3 ifungwaho ibiziga bine ni:",
    "options": [
      "toni 24",
      "toni 10",
      "toni 16",
      "toni 53"
    ],
    "correctIndex": 0
  },
  {
    "id": 142,
    "pdfNum": 172,
    "prompt": "Iyo hagati y’uruhande rw’imbere rwa romoruki n’uruhande rw’inyuma rw’ikinyabiziga kiyikurura hari umwanya urenze m 3 ikibizirikanyije kigomba kugaragazwa ku buryo bukurikira iyo amatara y’ikinyabiziga agomba gucanwa:",
    "options": [
      "agatambaro gatukura gafite nibura cm 50 z’uruhande",
      "itara risa n’icunga rihishije rigaragara mu mbavu igihe ikibizirikanyije kimuritswe",
      "A na B ni ibisubizo by’ukuri",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 1
  },
  {
    "id": 143,
    "pdfNum": 173,
    "prompt": "Itara ryo guhagarara ry’ibara ritukura rigomba kuba ridahumisha, kandi rigomba kugaragarira mu ntera ikurikira:",
    "options": [
      "nijoro igihe ijuru rikeye nibura muri m 200",
      "ku manywa igihe cy’umucyo niburamuri m50",
      "nijoro nibura muri m 100 igihe ijuru rikeye",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 144,
    "pdfNum": 174,
    "prompt": "Birabujijwe kongera ku mpande z’ikinyabiziga kigendeshwa na moteri cyangwa velomoteri ibi bikurikira:",
    "options": [
      "imitako",
      "ibintu bifite imigongo cyangwa ibirenga ku mubyimba kandi bishobora gutera ibyago abandi bagenzi",
      "A na B ni ibisubizo by’ukuri",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 2
  },
  {
    "id": 145,
    "pdfNum": 175,
    "prompt": "Ikintu cyose cyatuma hahindurwa ibyanditswe bireba nyirikarita cyangwa ibiranga ikinyabiziga kigomba kumenyeshwa ibiro by’imisoro haba mu magambo cyangwa mu ibaruwa ishinganye. Ibyo bikorwa mu gihe kingana gute:",
    "options": [
      "mu minsi 5",
      "mu minsi 8",
      "mu minsi 15",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 1
  },
  {
    "id": 146,
    "pdfNum": 176,
    "prompt": "Kunyuranaho bikorerwa:",
    "options": [
      "mu ruhande rw’iburyogusa",
      "igihe cyose ni ibumoso",
      "iburyo iyo unyura ku nyamaswa",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 147,
    "pdfNum": 177,
    "prompt": "Iyo ubugari bw’inzira nyabagendwa igenderwamo n’ibinyabiziga budahagije kugirango bibisikane nta nkomyi abagenzi bategetswe:",
    "options": [
      "kunyura mu nzira z’impande z’abanyamaguru",
      "guhagarara aho bageze",
      "koroherana",
      "gukuraho inkomyi"
    ],
    "correctIndex": 2
  },
  {
    "id": 148,
    "pdfNum": 178,
    "prompt": "Umuyobozi ugenda mu muhanda igihe ubugari bwawo budatuma anyuranaho nta nkomyi ashobora kunyura mu kayira k’abanyamaguru ariko amaze kureba ibi bikurikira:",
    "options": [
      "umuvuduko w’abanyamaguru",
      "ubugari bw’umuhanda",
      "umubare w’abanyamaguru",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 149,
    "pdfNum": 179,
    "prompt": "Icyapa cyerekana umuvuduko ntarengwa ikinyabiziga kitagomba kurenza gishyirwa ku binyabiziga bifite uburebure ntarengwa bukurikira:",
    "options": [
      "burenga toni 1",
      "burenga toni 2",
      "burenga toni 24",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 150,
    "pdfNum": 180,
    "prompt": "Iyo nta mategeko awugabanya by’umwihariko, umuvuduko ntarengwa w’amapikipiki mu isaha ni:",
    "options": [
      "km 25",
      "km 70",
      "km 40",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 151,
    "pdfNum": 181,
    "prompt": "Ahatari mu nsisiro umuvuduko ntarengwa wa velomoteri mu isaha ni:",
    "options": [
      "km 50",
      "km 40",
      "km 30",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 0
  },
  {
    "id": 152,
    "pdfNum": 182,
    "prompt": "Birabujijwe guhagarara akanya kanini aha hakurikira:",
    "options": [
      "mu duhanda tw’abanyamagare",
      "mu duhanda twagenewe velomoteri",
      "A na B ni ibisubizo by’ukuri",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 2
  },
  {
    "id": 153,
    "pdfNum": 183,
    "prompt": "Amatara maremare y’ikinyabiziga agomba kutamurika mu bihe bikurikira:",
    "options": [
      "iyo umuhanda umurikiwe umuyobozi abasha kureba muri m 200",
      "iyo ikinyabiziga kigiye kubisikana nikindi",
      "iyo ari mu nsisiro",
      "ibisubizo byose nibyo"
    ],
    "correctIndex": 1
  },
  {
    "id": 154,
    "pdfNum": 184,
    "prompt": "Ubugari bwa romoruki ikuruwe n’igare cyangwa velomoteri ntiburenza ibipimo bikurikira:",
    "options": [
      "cm 25",
      "cm 125",
      "cm 45",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 155,
    "pdfNum": 185,
    "prompt": "Uburyo bukoreshwa kugirango ikinyabiziga kigende gahoro igihe feri ida kora neza bwitwa:",
    "options": [
      "feri y’urugendo",
      "feri yo guhagarara",
      "feri yo gutabara",
      "Nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 2
  },
  {
    "id": 156,
    "pdfNum": 186,
    "prompt": "Nta mwanya n’umwe feri ifungiraho ushobora kurekurana n’ibiziga keretse:",
    "options": [
      "iyo bireba feri y’urugendo",
      "iyo kurekurana ari ibyakanya gato",
      "iyo bireba feri yo guhagarara umwanya munini, ubwo kurekurana bikaba bidashoboka bidakozwe n'umuyobozi",
      "byose ni ibisubizo by’ukuri"
    ],
    "correctIndex": 3
  },
  {
    "id": 157,
    "pdfNum": 187,
    "prompt": "Ikinyabiziga ntigishobora kugira amatara arenze abiri y’ubwoko bumwe keretse kubyerekeye amatara akurikira:",
    "options": [
      "itara ndangamubyimba",
      "itara ryerekana icyerekezo",
      "itara ndangaburumbarare",
      "ibisubizo byose ni ukuri"
    ],
    "correctIndex": 3
  },
  {
    "id": 158,
    "pdfNum": 188,
    "prompt": "Itara ndanganyuma rigomba gushyirwa aha hakurikira:",
    "options": [
      "ku nguni y’iburyo y’ikinyabiziga",
      "ku gice cy’inyuma ku kinyabiziga",
      "ahegereye inguni y’ibumoso y’ikinyabiziga",
      "ibisubizo byose ni ukuri"
    ],
    "correctIndex": 2
  },
  {
    "id": 159,
    "pdfNum": 189,
    "prompt": "Nibura ikinyabiziga gitegetswe kugira uduhanagurabirahuri dukurikira:",
    "options": [
      "2",
      "3",
      "1",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 2
  },
  {
    "id": 160,
    "pdfNum": 190,
    "prompt": "Ibiziga by’ibinyabiziga bigendeshwa na moteri n’ibya velomoteri kimwe n’ibya romoruki zabyo bigomba kuba byambaye inziga zihagwa zifite amano n’ubujyakuzimu butari munsi ya milimetero imwe ku migongo yabyo yose, n’ubudodo bwabyo ntibugire ahantu na hamwe bugaragara kdi ntibigire aho byacitse bikomeye mu mpande zabyo. Ariko ibyo ntibikurikizwa ku binyabiziga bikurikira:",
    "options": [
      "ibinyabiziga bidapakiye kdi bitajya birenza umuvuduko wa km 25 mu isaha ahateganye",
      "ibinyabiziga bya police bijya ahatarenga km 25 uvuye aho biba",
      "A na B ni ibisubizo by’ukuri",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 0
  },
  {
    "id": 161,
    "pdfNum": 191,
    "prompt": "Birabujijwe kugenza ibinyabiziga bigendeshwa na moteri na za romoruki zikururwa nabyo, iyo ibiziga byambaye inziga zidahagwa cyangwa inziga zikururuka zifite umubyimba uri hasi ya cm 4. Ariko ibyo ntibikurikizwa ku binyabiziga bikurikira:",
    "options": [
      "ku binyabiziga by’ingabo",
      "ibinyabiziga bihinga iyo bigendeshwa mu karere katarenga km 25 uvuye aho ziba",
      "ibinyabiziga bya police",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 1
  },
  {
    "id": 162,
    "pdfNum": 192,
    "prompt": "Imirongo yera iteganye n’umurongo ugabanya umuhanda mo kabiri mu burebure bwawo ugaragaza:",
    "options": [
      "ahanyurwa n’amagare na velomoteri",
      "ahanyurwa n’ingorofani n’ibinyamitende",
      "ahanyurwa n’abanyamaguru",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 2
  },
  {
    "id": 163,
    "pdfNum": 193,
    "prompt": "Iyo harimo indi myanya birabujijwe gutwara ku ntebe y’imbere y’imodoka abana badafite imyaka ikurikira:",
    "options": [
      "imyaka 10",
      "imyaka 12",
      "imyaka 7",
      "nta gisubizocy’ukuri kirimo"
    ],
    "correctIndex": 1
  },
  {
    "id": 164,
    "pdfNum": 194,
    "prompt": "Iyo ikinyabiziga kitagikora cyangwa cyoherejwe mu mahanga burundu ibyapa ndanga bigomba gukurwaho bikoherezwa mu biro by’imisoro, ibyo bikorwa mu gihe kingana gute:",
    "options": [
      "ibyumweru bibiri",
      "amezi abiri",
      "ukwezi kumwe",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 1
  },
  {
    "id": 165,
    "pdfNum": 195,
    "prompt": "Inkombe z’inzira nyabagendwa cyangwa z’umuhanda zishobora kugaragazwa n’ibikoresho ngarurarumuri ibyo bikoresho bigomba gushyirwaho ku buryo abagenzi babibona ku buryo bukurikira:",
    "options": [
      "babona gusa ibumoso bwabo ibyibara ryera",
      "iburyo babona iby’ibara ritukura cyangwa risa n’icunga rihishije gusa",
      "A na B ni ibisubizo by’ukuri",
      "nta gisubizocy’ukuri kirimo"
    ],
    "correctIndex": 2
  },
  {
    "id": 166,
    "pdfNum": 196,
    "prompt": "Iyo kuyobya umuhanda ari ngombwa bigaragazwa kuva aho uhera no kuburebure bwawo n’icyapa gifite ubuso bw’amabara akurikira:",
    "options": [
      "umukara",
      "umweru",
      "umutuku",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 167,
    "pdfNum": 197,
    "prompt": "Ku mihanda yagenwe na minisitiri ubifite mu nshingano ibyapa biburira n’ibyapa byerekana bigomba kugaragazwa kuva bwije kugera bukeye n’urumuri rwihariye cyangwa amatara ku mihanda cyangwa ibintu ngarurarumuri. Igihe ijuru rikeye intera y’ahagaragara igomba kuba nibura:",
    "options": [
      "m50",
      "m120",
      "m150",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 168,
    "pdfNum": 198,
    "prompt": "Ibizirikisho by’iminyururu cyangwa by’insinga kimwe n’ibindi by’ingoboka bikoreshwa gusa igihe nta kundi umuntu yabigenza kandi nta kindi bigiriwe uretse gusa kugirango ikinyabiziga kigere ahokigomba gukorerwa kandi nturenze na rimwe km 20 mu isaha, ibyo bizirikisho bigaragazwa ku buryo bukurikira:",
    "options": [
      "agatambaro gatukura kuri cm 50 z’umuhanda",
      "ikimenyetso cy’itara risa n’icunga rihishije",
      "icyapa cyera cya mpande enye zingana gifite cm 30 kuri buri ruhande",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 2
  },
  {
    "id": 169,
    "pdfNum": 199,
    "prompt": "Uretse mu mijyi, kuyindi mihanda yagenywe na minisiteri ushinzwe gutwara ibintu n’abantu, uburemere ntarengwa bwemewe ku binyabiziga bifatanye bifite imitambiko itatu ni:",
    "options": [
      "toni 12",
      "toni 16",
      "toni 10",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 0
  },
  {
    "id": 170,
    "pdfNum": 200,
    "prompt": "Uretse mu mujyi kuyindi mihanda yajyenwe na minisitiri ushinzwe gutwara abantu n’ibintu, uburemere ntarengwa ku binyabiziga bifite imitambiko itatu cyangwa irenga hatarimo mukuzungu ni :",
    "options": [
      "toni 10",
      "toni 12",
      "toni 15",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 171,
    "pdfNum": 201,
    "prompt": "Iyo nta mategeko awugabanya by’umwihariko umuvuduko ntarengwa ku modoka zidafite ibizibuza kwiceka kuberako ariko zakozwe ni:",
    "options": [
      "km 70 mu isaha",
      "km 40 mu isaha",
      "km 25 mu isaha",
      "km20 mu isaha"
    ],
    "correctIndex": 2
  },
  {
    "id": 172,
    "pdfNum": 202,
    "prompt": "Iyo nta mategeko awugabanya by’umwihariko umuvuduko ntarengwa ku modoka zidafite ibizibuza kwiceka kuberako ariko zakozwe ni:",
    "options": [
      "km 20 mu isaha",
      "km 40 mu isaha",
      "km 35 mu isaha",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 173,
    "pdfNum": 203,
    "prompt": "Ikinyabiziga kibujijwe guhagarara akanya kanini aha hakurikira :",
    "options": [
      "imbere y’ahantu nyabagendwa hinjirwa n’ahasohokerwa n’abantu benshi",
      "mu muhanda aho ugabanyijemo ibisate bigaragazwa n’imirongo icagaguye",
      "A na B ni ibisubizo by’ukuri",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 0
  },
  {
    "id": 174,
    "pdfNum": 204,
    "prompt": "Iyo kuva bwije kugeza bukeye cyangwa bitewe n’uko ibihe bimeze nk’igihe cy’ibihu cyangwa cy’imvura bitagishoboka kubona neza muri m 200, udutsiko twose tw’abanyamaguru nk’imperekerane cyangwa udutsiko tw’abanyeshuri bari ku murongo bayobowe n’umwarimu, iyo bagenda mu muhanda ku isonga hakaba hari abantu barenze umwe bagomba kugaragazwa kuburyo bukurikira:",
    "options": [
      "imbere ni itara ry’umuhondo ritwariwe ibumoso",
      "inyuma ni itara ryumutuku ritwariwe ibumoso n’umuntu uri ku murongo w’inyuma hafi y’umurongo ugabanya umuhanda mo kabiri",
      "A na B ni ibisubizo by’ukuri",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 1
  },
  {
    "id": 175,
    "pdfNum": 205,
    "prompt": "Imburira zimurika zemerewe gukoreshwa kugirango bamenyeshe umuyobozi ko bagiye kumunyuraho aha hakurikira:",
    "options": [
      "mu nsisiro cyangwa ahandi hose",
      "ahegereye inyamaswa zikurura",
      "hafi y’amatungo",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 0
  },
  {
    "id": 176,
    "pdfNum": 206,
    "prompt": "Ibinyabiziga bifite ubugari bufite ibipimo bikurikira bigomba kugira amatara ndangaburumbarare",
    "options": [
      "metero 3",
      "metero 2 na cm 50",
      "metero 1 na cm 10",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 177,
    "pdfNum": 207,
    "prompt": "Nta tara na rimwe cyangwa akagarurarumuri bishobora kuba bifunze kuburyo igice cyabyo cyo hasi cyane kimurika kiba kiri hasi y’ibipimo bikurikira kuva ku butaka igihe ikinyabiziga kidapakiye:",
    "options": [
      "cm 30",
      "cm 20",
      "cm 50",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 178,
    "pdfNum": 208,
    "prompt": "Ahari hejuru cyane y’ubuso bumurika h’amatara ndangambere na ndanganyuma ntihashobora kuba aharenze ibipimo bikurikira hejuru y’ubutaka iyo ikinyabiziga kidapakiye:",
    "options": [
      "m1 na cm 50",
      "m1 na cm 75",
      "m 1 na cm 80",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 179,
    "pdfNum": 209,
    "prompt": "Buri modoka cyangwa buri romoruki ikuruwe n’iyo modoka bishobora kugira itara risa n’icyatsi kibisi bituma umuyobozi yerekana ko yabonye ikimenyetso cy’uwitegura kumunyuraho. Iryo tara rigomba gushyirwa aha hakurikira:",
    "options": [
      "hafi y’inguni y’ibumoso bw’ikinyabiziga",
      "inyuma hafi y’impera y’ibumosobw’ikinyabiziga",
      "inyuma ahegereye inguni y’iburyo",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 1
  },
  {
    "id": 180,
    "pdfNum": 210,
    "prompt": "Ubugari bw’imizigo yikorewe n’ipikipiki ifite akanyabiziga ko kuruhande kimwe n’ubwa romoruki ikuruwe na bene icyo kinyabiziga ntibushobora kurenza ibipimo bikurikira ku bugari bw’icyo kinyabiziga kidapakiye:",
    "options": [
      "m 1.25",
      "cm 30",
      "cm 75",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 1
  },
  {
    "id": 181,
    "pdfNum": 211,
    "prompt": "Mu gihe telefone yawe ihamagawe utwaye imodoka wakora iki?",
    "options": [
      "Kwitaba cyangwa guhagarara ako kanya",
      "kutayitaba",
      "Gushyira imodoka iruhande ukayitaba",
      "B na c ni ibisubizo byukuri"
    ],
    "correctIndex": 2
  },
  {
    "id": 182,
    "pdfNum": 212,
    "prompt": "Mu gihe telefone yawe ihamagawe utwaye imodoka wakora iki?",
    "options": [
      "Kwitaba cyangwa guhagarara ako kanya",
      "kutayitaba",
      "Gushyira imodoka iruhande ukayitaba",
      "B na c ni ibisubizo byukuri"
    ],
    "correctIndex": 2
  },
  {
    "id": 183,
    "pdfNum": 213,
    "prompt": "Niki wakora mbere y’uko uhindura icyerekezo?",
    "options": [
      "Gutanga ikimenyetso cy’ukuboko no gukoresha amatara ndangacyerekezo.",
      "Itegereze neza niba icyapa kikwemerera guhindura icyerekezo.",
      "A na B n’ibisubizo by’ukuri",
      "Nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 2
  },
  {
    "id": 184,
    "pdfNum": 214,
    "prompt": "Niki muribi wakwirinda mugihe ushaka kunyuranaho?",
    "options": [
      "Nyuma y’ikona ugategereza kubona uburyo bwo kunyuranaho.",
      "Mumuhanda w’icyerekezo kimwe",
      "Aho utagomba kurenza ibirometero 30 mu isaha.",
      "Ugeze mumuhanda utaringaniye neza"
    ],
    "correctIndex": 0
  },
  {
    "id": 185,
    "pdfNum": 214,
    "prompt": "Niki wakora mugihe usanze mu bimenyetso bimurika harimo ibara ry’umuhondo.",
    "options": [
      "Kongera umuvuduko",
      "Kugumana umuvuduko wari uriho.",
      "Kwitegura guhagarara.",
      "Gufata feri cyane."
    ],
    "correctIndex": 2,
    "image": "/signs/p85_1.jpg"
  },
  {
    "id": 186,
    "pdfNum": 215,
    "prompt": "Mugihe ukurikiranye na romoruki,n’ukubera iki ugomba gusiga umwanya uhagije hagati yawe nayo?",
    "options": [
      "Bituma ubasha gukata ikorosi vuba.",
      "Bifasha umuyobozi wa romoruki kukurebera mundorerwamo.",
      "Bifasha romoruki guhagarara byoroshye.",
      "Bikurinda umuyaga."
    ],
    "correctIndex": 1
  },
  {
    "id": 187,
    "pdfNum": 216,
    "prompt": "Utegereje gukata iburyo kwiherezo ry’umuhanda. ukingirijwe nimodoka ihagaze.niki wakora?",
    "options": [
      "Guhagarara hanyuma ukagenda gakegake witonze kugezaho ureba neza.",
      "Kwihuta wegera imbere aho ushobora kureba ugafunga ikindi cyerekezo.",
      "Gutegereza abanyamaguru bakakumenyesha ko ntakibazo wakata.",
      "Guhindukiza imodoka vuba kugirango ushake indi nzira wakoresha."
    ],
    "correctIndex": 0
  },
  {
    "id": 188,
    "pdfNum": 217,
    "prompt": "Mugihe uri murugendo rurerure mumuhanda urombereje w’ibice byinshi. niki wakora mugihe wumva utangiye kugira ibitotsi?",
    "options": [
      "Gucuranga umuziki cyane.",
      "Kwihuta cyane kugirango usoze urugendo vuba.",
      "Kuva mumuhanda urombereje w’ibice byinshi, ugahagarara ahantu hatekanye.",
      "Ntagisubizo cy’ukuri kirimo."
    ],
    "correctIndex": 2
  },
  {
    "id": 189,
    "pdfNum": 218,
    "prompt": "Kuki ugomba gucana amatara mugihe hatangiye kwijima?",
    "options": [
      "Kugirango akerekanamuvuduko kagaragare neza.",
      "Kugirango abandi biborohere kukubona.",
      "Kugira ngo ujyane nabandi bayobozi bibinyabiziga.",
      "Kuko amatara yo ku muhanda ari kwaka"
    ],
    "correctIndex": 1
  },
  {
    "id": 190,
    "pdfNum": 219,
    "prompt": "Urimo kugenda munzira nyabagendwa ni gute wanyura k’umuyobozi w’igare?",
    "options": [
      "Kuvuza ihoni mugihe umunyuraho",
      "Kumunyuraho umwegereye",
      "Gusiga umwanya uhagije igihe umunyuraho",
      "Kugabanya umuvuduko mbere y’uko umunyuraho"
    ],
    "correctIndex": 2
  },
  {
    "id": 191,
    "pdfNum": 220,
    "prompt": "Niki wakora igihe utabona neza usubira inyuma?",
    "options": [
      "Kumanura ikirahure cy’imodoka urebe inyuma",
      "Gufungura umuryango w’imodoka ureba inyuma",
      "Gushaka umuntu uri hanze y’ikinyabiziga ukuyobora",
      "Gukoresha akarebanyuma kakwegereye"
    ],
    "correctIndex": 2
  },
  {
    "id": 192,
    "pdfNum": 220,
    "prompt": "Igihe ukurikiwe n’ikinyabiziga gitwara abarwayi gicanye amatara y’intabaza arabagirana.Wakora iki?",
    "options": [
      "Kugihigamira ako kanya ndetse byaba ngombwa ugahagarara",
      "Kongera umuvuduko kugirango ugisige",
      "Kugumana umuvuduko wari ufite",
      "Guhagarara bitunguranye mu muhanda"
    ],
    "correctIndex": 0
  },
  {
    "id": 193,
    "pdfNum": 220,
    "prompt": "Wifuza kugana ibumoso imbere yawe. kubera iki ushaka umwanya mwiza kandi uhagije?",
    "options": [
      "Kwemerera abandi bayobozi b’ibinyabiziga kugutambukaho",
      "Kugirango ubone neza ikindi kerekezo ushaka gufata",
      "Kugirango ufashe abandi bose bakoresha umuhanda icyo ushaka gukora",
      "Kwemerera abandi bayobozi b’ibinyabiziga kukunyura muruhande rw’ibumoso"
    ],
    "correctIndex": 2
  },
  {
    "id": 194,
    "pdfNum": 223,
    "prompt": "Utwaye ikinyabiziga inyuma ya romoruki. umuyobozi wayo akaguha ikimenyetso cyo kumutambukaho iburyo kandi ugana ibumoso, wakora iki ?",
    "options": [
      "Kugabanya umuvuduko ukareka akagenda",
      "Gukomeza iburyo bwawe",
      "Kumunyuraho iburyo bwe",
      "Kugumana umuvuduko wari ufite ukamuvugiriza ihoni"
    ],
    "correctIndex": 0
  },
  {
    "id": 195,
    "pdfNum": 225,
    "prompt": "Wegereye inzira y’abanyamaguru ugasanga bategereje kwambuka. Ugomba gukora iki?",
    "options": [
      "Kureka abakuze n’abafite ubumuga bagatambuka mbere",
      "Kugabanya umuvuduko witegura guhagarara",
      "Gukoresha amatara abamenyesha kwambuka",
      "Gukoresha ibimenyetso byamaboko bibemerera kwambuka"
    ],
    "correctIndex": 1
  },
  {
    "id": 196,
    "pdfNum": 224,
    "prompt": "Uri hafi kunyura k’umuyobozi w’ikinyamitende. Muri ibi byapa bikurikira nikihe wakwitondera?",
    "options": [
      "",
      "",
      "",
      ""
    ],
    "correctIndex": 2,
    "optionImages": [
      "/signs/p90_1.png",
      "/signs/p90_2.jpg",
      "/signs/p90_3.jpg",
      "/signs/p90_4.jpg"
    ]
  },
  {
    "id": 197,
    "pdfNum": 227,
    "prompt": "Kumanywa urumuri rudahagije hatabona neza.Ni ayahe matara y’urugendo ugomba gukoresha.",
    "options": [
      "Amatara yo kubisika na matara kamena-bihu.",
      "Amatara kamena-bihu y’imbere",
      "Amatara yo kubisikana",
      "Amatara kamena-bihu y’inyuma"
    ],
    "correctIndex": 1
  },
  {
    "id": 198,
    "pdfNum": 227,
    "prompt": "Niyihe mpamvu ituma tugomba kugabanya umuvuduko mugihe hari ibihu ?",
    "options": [
      "Igihe feri idakora",
      "Igihe uhumishijwe n’amatara yo kubisikana",
      "Igihe moteri imara ngo izime",
      "Nuko biba bitoroshye kubona ikiri imbere"
    ],
    "correctIndex": 3
  },
  {
    "id": 199,
    "pdfNum": 228,
    "prompt": "Niki ugomba gukora igihe uhagaze ku muhanda igihe cy’ibihu?",
    "options": [
      "Kureka amatara ndanga akaguma yaka",
      "Kureka amatara yo k,ubisikana na kamena-bihu akaguma yaka",
      "Kureka amatara yo kubisikana akaguma yaka",
      "Kureka amatara y’urugendo akaguma yaka"
    ],
    "correctIndex": 0
  },
  {
    "id": 200,
    "pdfNum": 229,
    "prompt": "Iki cyapa cyivuga iki?",
    "options": [
      "Umuvuduko ntarengwa 30 km/h",
      "Iherezo ry’umuvuduko muke ntarengwa utegetswe.",
      "Iherezo ry’Umuvuduko muto utegetswe",
      "Umuvuduko uri hejuru 30 km/h"
    ],
    "correctIndex": 1,
    "image": "/signs/p91_1.png"
  },
  {
    "id": 201,
    "pdfNum": 230,
    "prompt": "Icyapa gikurikira kivuze iki?",
    "options": [
      "Ntihanyurwa",
      "Birabujijwe guhagarara umwanya munini",
      "Umuvuduko utarengeje",
      "Inzira yabanyeshuli"
    ],
    "correctIndex": 1,
    "image": "/signs/p92_1.png"
  },
  {
    "id": 202,
    "pdfNum": 231,
    "prompt": "Inzira nyabagendwa ifite ibyerekezo bibiri, uruhande rw’ibumoso rudufasha iki ?",
    "options": [
      "Kunyuranaho gusa, ntugaruke iburyo bwawe",
      "Kunyuranaho cyangwa ugakatira ibumoso",
      "Hemerewe kugenda imodoka zihuta gusa",
      "Gukatira iburyo gusa utanyuranyeho"
    ],
    "correctIndex": 1,
    "image": "/signs/p93_1.png"
  },
  {
    "id": 203,
    "pdfNum": 232,
    "prompt": "Ni hehe byemewe kunyuranaho munzira y’icyerekezo kimwe?",
    "options": [
      "ku gisate kiri Ibumosobw’umuhanda",
      "Kunyuranaho ntibyemewe",
      "Ku gisate kiri iburyo bw’umuhanda gusa",
      "Ku gisate cy’ibumoso cyangwa iburyo"
    ],
    "correctIndex": 0
  },
  {
    "id": 204,
    "pdfNum": 233,
    "prompt": "N’uwuhe muntu ushobora gusimbura ibimenyetso byo mumuhanda, dutegetswe kubaha?",
    "options": [
      "Umuyobozi w’ikinyamitende",
      "Umunyamaguru",
      "Umukozi ubifitiye ububasha",
      "Umuyobozi wa bisi"
    ],
    "correctIndex": 2
  },
  {
    "id": 205,
    "pdfNum": 234,
    "prompt": "Iki cyapa gisobanura iki ?",
    "options": [
      "Iherezo ry’ibibuzwa byose mu karere ku binyabiziga bigenda",
      "Ntihemerewe kuhahagarara",
      "Umuvuduko ntarengwa wemewe",
      "Nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 0,
    "image": "/signs/p94_1.jpg"
  },
  {
    "id": 206,
    "pdfNum": 235,
    "prompt": "Ibyapa bitegeka bikozwe muyihe shusho?",
    "options": [
      "",
      "",
      "",
      ""
    ],
    "correctIndex": 2,
    "optionImages": [
      "/signs/p95_1.png",
      "/signs/p95_2.png",
      "/signs/p95_4.png",
      "/signs/p95_3.png"
    ]
  },
  {
    "id": 207,
    "pdfNum": 236,
    "prompt": "Nikihe cyapa cyerekena ko nta kinyabiziga gifite moteri cyemerewe kuhanyura?",
    "options": [
      "",
      "",
      "",
      ""
    ],
    "correctIndex": 1,
    "optionImages": [
      "/signs/p95_5.jpg",
      "/signs/p95_6.jpg",
      "/signs/p95_7.jpg",
      "/signs/p95_8.jpg"
    ]
  },
  {
    "id": 208,
    "pdfNum": 237,
    "prompt": "iki cyapa gisobanura iki?",
    "options": [
      "Uburenganzira bwo gutambuka mbere",
      "Nta kinyabiziga kigendeshwa na moteri",
      "ibyerekezo bibiri by’umuhanda",
      "Birabujijwe kunyuranaho"
    ],
    "correctIndex": 3,
    "image": "/signs/p96_1.jpg"
  },
  {
    "id": 209,
    "pdfNum": 238,
    "prompt": "Imbere yawe iki cyapa kikubwiye iki ?",
    "options": [
      "Umuvuduko ntarengwa wemewe",
      "Iherezo ry’ibyo wabuzwaga",
      "Guhagarara umwanya munini n’umwanya muto ntibyemewe",
      "Birabujijwe kuhinjira"
    ],
    "correctIndex": 2,
    "image": "/signs/p97_1.jpg"
  },
  {
    "id": 210,
    "pdfNum": 239,
    "prompt": "Iki cyapa gisobanura iki?",
    "options": [
      "Umuhanda uzenguruka",
      "Igice cy’umuhanda uzenguruka",
      "Aho banyura bazengurutse",
      "Ibisubizo byose nibyo"
    ],
    "correctIndex": 2,
    "image": "/signs/p97_2.jpg"
  },
  {
    "id": 211,
    "pdfNum": 240,
    "prompt": "Iki cyapa gisubanura iki?",
    "options": [
      "Iteme ridahoraho",
      "Umuhanda utaringaniye",
      "Umuhanda w’injira mu kuzimu",
      "Ubutaka bworoshye"
    ],
    "correctIndex": 1,
    "image": "/signs/p97_3.jpg"
  },
  {
    "id": 212,
    "pdfNum": 241,
    "prompt": "Iki cyapa gisobanura iki?",
    "options": [
      "Umuyaga w’intambike",
      "Urusaku rwo mu muhanda",
      "Ikibuga cy’indege",
      "Ibisubizko byose nibyo"
    ],
    "correctIndex": 0,
    "image": "/signs/p98_1.png"
  },
  {
    "id": 213,
    "pdfNum": 242,
    "prompt": "Iki Cyapa Gisobanura Iki?",
    "options": [
      "Iherezo Ry’inzira Y’abanyamaguru",
      "Iherezo Ry’umuhanda Urombereje W’ibice Byinshi",
      "A Na B Ni Ibisubizo By’ukuri",
      "Nta nzira ihari"
    ],
    "correctIndex": 1,
    "image": "/signs/p98_2.jpg"
  },
  {
    "id": 214,
    "pdfNum": 243,
    "prompt": "Iki cyapa gisobanura Iki?",
    "options": [
      "Iherezo Ry’umuhanda Wi Byerekezo Bibiri",
      "Iteme rinini Kandi rirerire",
      "Ifungana Ry’umuhanda",
      "Iherezo ry’iteme rifunganye"
    ],
    "correctIndex": 2,
    "image": "/signs/p99_1.jpg"
  },
  {
    "id": 215,
    "pdfNum": 244,
    "prompt": "Iki cyapa gisobanura iki?",
    "options": [
      "Isangano rifite ishusho ya T",
      "Inzira idakomeza",
      "Aho baterefonera",
      "Nta gisubizo cy’ukuri"
    ],
    "correctIndex": 1,
    "image": "/signs/p99_2.jpg"
  },
  {
    "id": 216,
    "pdfNum": 245,
    "prompt": "Iki cyapa gisobanura iki?",
    "options": [
      "Inzira y’abanyeshuri",
      "Abanyamaguru ntibemerewe",
      "Agace k’abanyamaguru nta kinyabiziga",
      "Hegereye aho abanyamaguru bambukira"
    ],
    "correctIndex": 3,
    "image": "/signs/p100_1.jpg"
  },
  {
    "id": 217,
    "pdfNum": 246,
    "prompt": "wakora iki ubonye icyi cyapa ?",
    "options": [
      "guhagarara gusa igihe ibinyabiziga bikwegereye",
      "guhagarara niyo nta kinyabiziga ubona",
      "Guhagarara gusa niba hari abana bategereje kwambuka",
      "Guhagarara gusa igihe ikimenyetso cyaka ari umutuku"
    ],
    "correctIndex": 1,
    "image": "/signs/p100_2.jpg"
  },
  {
    "id": 218,
    "pdfNum": 247,
    "prompt": "Iki cyapa gisobanura iki?",
    "options": [
      "Uguhinguka ku mwaro cyangwa ku nkombe cyangwa ahegereye icyome",
      "Inzira nyabagendwa iri kumusozi ucuramye",
      "Umuhanda utaringaniye",
      "Umuhanda wangijwe n’isuri"
    ],
    "correctIndex": 0,
    "image": "/signs/p101_1.jpg"
  },
  {
    "id": 219,
    "pdfNum": 248,
    "prompt": "Iki cyapa gisobanura iki?",
    "options": [
      "Hanyurwa na velomoteri gusa",
      "Nta modoka",
      "Hanyurwa nimodoka gusa",
      "Ntihanyurwa n’amapikipiki"
    ],
    "correctIndex": 3,
    "image": "/signs/p101_2.png"
  },
  {
    "id": 220,
    "pdfNum": 249,
    "prompt": "Icyapa gitanga uburenganzira bwo gutambuka mbere kigira iyiheshusho?",
    "options": [
      "",
      "",
      "",
      ""
    ],
    "correctIndex": 3,
    "optionImages": [
      "/signs/p102_1.png",
      "/signs/p102_2.jpg",
      "/signs/p102_3.jpg",
      "/signs/p102_4.png"
    ]
  },
  {
    "id": 221,
    "pdfNum": 250,
    "prompt": "Iki cyapa gisobanura iki?",
    "options": [
      "Ahegereye amasangano y’inzira nyabagendwa n’inzira ya gari ya moshi ibambiye",
      "Inzira ibambiye imbere",
      "Inzira itabambiye itanafunze",
      "Imbere hari ikiraro cy’amatungo"
    ],
    "correctIndex": 0,
    "image": "/signs/p102_5.jpg"
  },
  {
    "id": 222,
    "pdfNum": 251,
    "prompt": "Iki cyapa gisobanura iki?",
    "options": [
      "Umuhanda wubatswe nabi",
      "Agacuri kateza ibyago",
      "Umuhanda utaringaniye",
      "Akazamuko gahanamye"
    ],
    "correctIndex": 1,
    "image": "/signs/p103_1.jpg"
  },
  {
    "id": 223,
    "pdfNum": 252,
    "prompt": "Iki cyapa gisobanura iki?",
    "options": [
      "Guhindura icyerekezo ibumoso ugana aho bahagarara",
      "Umuhanda udakomeza",
      "Nti byemewe guhindura icyerekezo ibumoso",
      "Guhindura ikirekezo ibumoso ugana ku cyome"
    ],
    "correctIndex": 1,
    "image": "/signs/p103_2.jpg"
  },
  {
    "id": 224,
    "pdfNum": 253,
    "prompt": "Mu bimenyetso bimurika itara ritukura rivuga iki ?",
    "options": [
      "Hagarara kereste niba ushaka gukata ibumoso",
      "Hagarara niba ubona ntabyago byaguteza",
      "Birabujijwe kurenga icyo kimenyetso",
      "Wemerewe kugenda niba aho asohokera mu masangano y’umuhanda hafunze"
    ],
    "correctIndex": 2,
    "image": "/signs/p104_1.png"
  },
  {
    "id": 225,
    "pdfNum": 254,
    "prompt": "Mubimenyetso bimurika itara ry’umuhondo risobanura iki ?",
    "options": [
      "Itegure kugenda",
      "Birabujijwe gutambuka umurongo wo guhagarara umwanya muto cg igihe uwo murongo udahari icyo kimenyetso ubwacyo",
      "A na b ni ibisubizo by’ukuri",
      "Nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 1,
    "image": "/signs/p104_2.jpg"
  },
  {
    "id": 226,
    "pdfNum": 255,
    "prompt": "Mubimenyetso bimurika itara ry’icyatsi risobanura iki ?",
    "options": [
      "Kwitegura kugenda",
      "Uburenganzira bwo kurenga icyo kimenyetso",
      "Hagarara niba inzira isohoka mu isangano ry’imihanda ifunze",
      "Ntagisubizo cyukuri kirimo"
    ],
    "correctIndex": 1,
    "image": "/signs/p105_1.png"
  },
  {
    "id": 227,
    "pdfNum": 256,
    "prompt": "Umurongo ucagaguye wera mu muhanda usobanura iki?",
    "options": [
      "Birabujijwe kuwurenga",
      "Birabujijwe kuhahagarara",
      "Wegereye ahaguteza ibyago",
      "Kunyuranaho ntibyemewe"
    ],
    "correctIndex": 0,
    "image": "/signs/p105_2.jpg"
  },
  {
    "id": 228,
    "pdfNum": 257,
    "prompt": "Iki cyapa gisobanura iki?",
    "options": [
      "Ukugendera mu muhanda ubisikanirwamo",
      "Ukugendera mu muhanda ubisikanirwamo ntibyemewe",
      "Cyerekana aho umunyegare agomba kunyura",
      "Nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 0,
    "image": "/signs/p106_1.jpg"
  },
  {
    "id": 229,
    "pdfNum": 258,
    "prompt": "Iki cyapa gisobanura iki?",
    "options": [
      "Ahatangirwa serivisi ni muri metero 30.",
      "Umuvuduko munini ntarengwa utegetswe ni 30 km/h.",
      "Umuvuduko muto ntarengwa utegetswe ni 30 km/h.",
      "Aho ibinyabiziga bihagarara ni imbere mu birometero 30."
    ],
    "correctIndex": 2,
    "image": "/signs/p106_2.jpg"
  },
  {
    "id": 230,
    "pdfNum": 259,
    "prompt": "Iki cyapa gisobanura iki?",
    "options": [
      "Ahegereye umuhanda unyerera.",
      "Imbere ipine ryapfumutse.",
      "Ahegereye icyago kidasobanuye ukundi.",
      "Imbere hari hatangirwa serivisi."
    ],
    "correctIndex": 2,
    "image": "/signs/p106_3.jpg"
  },
  {
    "id": 231,
    "pdfNum": 260,
    "prompt": "Iki cyapa gisobanura iki?",
    "options": [
      "Imbere hari umuyobozi w’amatungo.",
      "Imbere hari inzira ya gari ya moshi.",
      "Ahegereye amasangano y’inzira nyabagendwa n’inzira ya gari ya moshi hatabambiye",
      "Inkomane ibambiye."
    ],
    "correctIndex": 2,
    "image": "/signs/p107_1.png"
  },
  {
    "id": 232,
    "pdfNum": 261,
    "prompt": "Muri iri sangano ry’umuhanda hari icyapa gisobanura “guhagarara” n’umurongo wera urombereje munzira . Niyihe mpamvu hari iki cyapa cyo “guhagarara” hano?",
    "options": [
      "Biragoye kubona neza mu muhanda munini",
      "Umuvuduko mu muhanda munini wavanyweho",
      "Ni mwisangano ry’umuhanda rikoreshwa cyane",
      "Hari imirongo iburira ibyago bitunguranye"
    ],
    "correctIndex": 0,
    "image": "/signs/p108_1.jpg"
  },
  {
    "id": 233,
    "pdfNum": 262,
    "prompt": "Ni iki gikenewe muri ibi bikurikira kugirango ubashe gutwara imodoka mu muhanda biteganywa nitegeko",
    "options": [
      "Uruhushya rwa burundu rwo gutwara ibinyabiziga rugifite agaciro",
      "Ubwishingizi bw’ikinyabizaga bugifite agaciro",
      "Icyemezo cy’iyandikwa ry’ikinyabiziga",
      "Ibisubizo byose nibyo"
    ],
    "correctIndex": 3
  },
  {
    "id": 234,
    "pdfNum": 263,
    "prompt": "Ikinyabiziga gishya gikenerwa gusuzumwa bwambere nyuma y’igihe kingana iki ?",
    "options": [
      "Nyuma y’umwaka umwe",
      "Nyuma y’imyaka ibiri",
      "A na b ni ibisubizo by’ukuri",
      "Nta gisubizo cy’ukuri"
    ],
    "correctIndex": 1
  },
  {
    "id": 235,
    "pdfNum": 264,
    "prompt": "Ni ryari ushobora kwakiriza icyarimwe amatara yose ndangacyerekezo y’ikinyabiziga ?",
    "options": [
      "Mu gihe ushaka kuburira abandi bakoresha umuhanda",
      "Mu gihe ikinyabiziga cyawe gishobora guteza ibyago",
      "A na b ni ibisubizo by’ukuri",
      "Ntagisubizo cy’ukuri"
    ],
    "correctIndex": 2
  },
  {
    "id": 236,
    "pdfNum": 265,
    "prompt": "Ugeze ahabereye impanuka yo mumuhanda bwambere ugasanga abakomeretse bikomeye. wakiriza icyarimwe amatara y’ibyerekezo byombi, niki kindi ushobora gukora?",
    "options": [
      "Kumenya neza niba imbangukiragutabara yahamagawe",
      "Guhagarika ibinyabiziga bindi no kubasaba ubufasha",
      "A na b ni ibisubizo by’ukuri",
      "Nta gisubizo cy’ukuri"
    ],
    "correctIndex": 0
  },
  {
    "id": 237,
    "pdfNum": 266,
    "prompt": "Umuyobozi w’ikinyabizaga cy’ikoreye ibintu bishobora gufata inkongi, n’ikihecyapa cyerekana ko ibyo atwaye biturika by’afata inkongi ?",
    "options": [
      "",
      "",
      "",
      ""
    ],
    "correctIndex": 1,
    "optionImages": [
      "/signs/p110_1.jpg",
      "/signs/p110_2.png",
      "/signs/p110_3.jpg",
      "/signs/p110_4.png"
    ]
  },
  {
    "id": 238,
    "pdfNum": 267,
    "prompt": "Wakoze impanuka yo mu muhanda, ni ikihe cyangombwa polisi ishobora kugusaba kucyerekana ?",
    "options": [
      "Icyemezo cy’iyandikwa ryi ikinyabiziga",
      "Uruhusa rwa burundu rwo gutwara ikinyabiziga",
      "Uruhushya rwagateganyo",
      "Imikorere y’ikinyabiziga"
    ],
    "correctIndex": 1
  },
  {
    "id": 239,
    "pdfNum": 268,
    "prompt": "Uhuye n’ingorane utwaye ikinyabiziga, mu muhanda ufite ibyerekezo bibiri, ufite ikimenyetso kiburira cya mpandeshatu . wagishyira mu ntera ingana iki uvuye aho ikinyabiziga cyahagaze",
    "options": [
      "Metero 5",
      "Metero 25",
      "Metero 45",
      "Metero 100"
    ],
    "correctIndex": 1,
    "image": "/signs/p111_1.jpg"
  },
  {
    "id": 240,
    "pdfNum": 269,
    "prompt": "Umuyobozi usunika ipikipiki agomba gufatwa nka:",
    "options": [
      "Umunyamaguru",
      "Umuyobozi w’ikinyabiziga",
      "Umugenzi",
      "A na b ni ibisubizo by’ukuri"
    ],
    "correctIndex": 1,
    "image": "/signs/p112_1.jpg"
  },
  {
    "id": 241,
    "pdfNum": 270,
    "prompt": "Icyapa gikoze mw’ishusho ya mpandeshatu kimenyesha:",
    "options": [
      "ibyago",
      "ibibujijwe",
      "ibitegetswe",
      "ntagisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 0,
    "image": "/signs/p112_2.jpg"
  },
  {
    "id": 242,
    "pdfNum": 271,
    "prompt": "Iki cyapa gisobanura :",
    "options": [
      "uburenganzira bwo gutambuka mbere",
      "uburenganzira bwo gutambuka mbere mu yandi masangano y’umuhanda akwegereye",
      "ibyago imbere mu masangano y’umuhanda ukwegereye",
      "a na b ni ibisubizo by’ukuri"
    ],
    "correctIndex": 0,
    "image": "/signs/p113_1.png"
  },
  {
    "id": 243,
    "pdfNum": 272,
    "prompt": "Iki cyapa gisobanura:",
    "options": [
      "Ntihanyurwa n’abanyamaguru",
      "Akayira kabanyamaguru",
      "Aho abanayamaguru bambukira",
      "B na c ni ibisubizo by’ukuri"
    ],
    "correctIndex": 0,
    "image": "/signs/p113_2.png"
  },
  {
    "id": 244,
    "pdfNum": 273,
    "prompt": "Urenze munsisiro,ukahasanga ibyapa bibiri iburyo bwawe bimenyesha ko irangira ry’imirimo bitewe nicyo ibyo byapa bemenyesha wagendera kuwuhe muvuduko ?",
    "options": [
      "70 km/h",
      "50 km/h",
      "40 km/h",
      "80 km/h"
    ],
    "correctIndex": 3,
    "image": "/signs/p114_1.jpg"
  },
  {
    "id": 245,
    "pdfNum": 274,
    "prompt": "Iki cyapa gisobanura iki?",
    "options": [
      "Hoteli",
      "Ibitaro",
      "Ahagenewe kugwa kajugujugu",
      "B na c ni ibisubizo by’ukuri"
    ],
    "correctIndex": 1,
    "image": "/signs/p115_1.png"
  },
  {
    "id": 246,
    "pdfNum": 275,
    "prompt": "igice kinzira nyabagendwa gikikijwe n’imirongo ibiri y’umweru iciyemo uduce kandi iteganye:",
    "options": [
      "ahagenewe guhagarara umwanya munini n’umuto",
      "ahagenewe abanayamaguru",
      "ahagenewe inzira y’ibinyamitende",
      "a na b ni ibisubizo by’ukuri"
    ],
    "correctIndex": 2,
    "image": "/signs/p115_2.jpg"
  },
  {
    "id": 247,
    "pdfNum": 276,
    "prompt": "iki cyapa kibuza abayobozi bibinyabiziga kunyuranaho :",
    "options": [
      "iburyo",
      "ibumoso",
      "iburyo n’ibumoso",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 1,
    "image": "/signs/p116_1.png"
  },
  {
    "id": 248,
    "pdfNum": 277,
    "prompt": "Iki cyapa kibuza kunyuranaho ibumoso ku binyabiziga bikurikira :",
    "options": [
      "ku binyabiziga byose",
      "ku binyabiziga byose bifite moteri",
      "kubinyabiziga byose uretse ibinyamitende ibiri n’amapikipiki adafite akanyabiziga ko k’uruhande",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 2,
    "image": "/signs/p116_2.png"
  },
  {
    "id": 249,
    "pdfNum": 278,
    "prompt": "iki kimenyetso cyaka kinyemerera gukomeza:",
    "options": [
      "yego",
      "yego ariko utanga inzira kubanyamaguru",
      "yego utanga inzira kubandi bayobozi b’ibinyabizaga baturutse mukindi cyerekezo",
      "oya"
    ],
    "correctIndex": 3,
    "image": "/signs/p117_1.jpg"
  },
  {
    "id": 250,
    "pdfNum": 279,
    "prompt": "Mu muhanda ufite uruhererekane rw’amakoni, feri y’urugendo ikoreshwa ryari?",
    "options": [
      "Mbere ya buri koni",
      "Muri buri koni",
      "Nyuma ya buri koni",
      "Nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 0,
    "image": "/signs/p117_2.png"
  },
  {
    "id": 251,
    "pdfNum": 280,
    "prompt": "Ni ikihe cyapa muri ibi kintegeka gutanga inzira:",
    "options": [
      "Icyapa A19",
      "Icyapa B5",
      "Icyapa B6",
      "Ntagisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 1,
    "image": "/signs/p118_1.jpg"
  },
  {
    "id": 252,
    "pdfNum": 281,
    "prompt": "Iki cyapa gisobanura :",
    "options": [
      "utubuye dutaruka mu muhanda",
      "umuhanda urimo amazi",
      "umuhanda unyerera",
      "a na b ni bisubizo by’ukuri"
    ],
    "correctIndex": 0,
    "image": "/signs/p118_2.jpg"
  },
  {
    "id": 253,
    "pdfNum": 282,
    "prompt": "Uri umuyobozi wa velomoteri, uhuye n’umwe munshuti zawe agusaba ko wa mutwara ukamusiga ku’wundi muhanda. ufite imyaka 18 ariko nta ngofero yindi yabigenewe ufite. wamutwara?",
    "options": [
      "yego",
      "yego usibye urugendo rurerure",
      "yego usibye urugendo rugufi",
      "Oya"
    ],
    "correctIndex": 3,
    "image": "/signs/p119_1.jpg"
  },
  {
    "id": 254,
    "pdfNum": 283,
    "prompt": "Ni ikihe cyapa cy’inyemerera gutambuka mbere mu masangano y’umuhanda?",
    "options": [
      "Icyapa B3 a",
      "Icyapa A22",
      "Icyapa A 20",
      "Ibisubizo byose ni ukuri"
    ],
    "correctIndex": 0,
    "image": "/signs/p120_1.jpg"
  },
  {
    "id": 255,
    "pdfNum": 284,
    "prompt": "Mbere yo kunyura kumuyobozi w’ikinyabiziga cy’imitende ibiri, ngomba gucana akaranga cyerekezo k’ibumoso?",
    "options": [
      "Yego buri gihe",
      "Yego igihe hari ikinyabiziga kinkurikiye",
      "Yego iyo nkurikiwe nibindi binyabiziga by’imitende ibiri",
      "Oya nta na rimwe kunyura kubinyabiziga by’imitende ibiri"
    ],
    "correctIndex": 0,
    "image": "/signs/p121_1.jpg"
  },
  {
    "id": 256,
    "pdfNum": 285,
    "prompt": "Nshobora kunyuraho umuyobozi w’ikinyabiziga wahagaze imbere y’inzira yabanyamaguru?",
    "options": [
      "yego",
      "yego nyuma yo kuvuza ihoni",
      "yego mu gihe nkurikiwe n’ibindi binyabiziga",
      "Oya"
    ],
    "correctIndex": 3,
    "image": "/signs/p121_2.jpg"
  },
  {
    "id": 257,
    "pdfNum": 286,
    "prompt": "Hejuru y’aka kanunga:",
    "options": [
      "Nshobora kunyura ku kinyabiziga icyo aricyose mu gihe nagabanyije umuvuduko",
      "nshobora kunyura gusa kubinyabiziga by’imitende ibiri",
      "kunyuranaho ibumoso birabujijwe",
      "a na b ni ibisubizo by’ukuri"
    ],
    "correctIndex": 2,
    "image": "/signs/p122_1.png"
  },
  {
    "id": 258,
    "pdfNum": 287,
    "prompt": "Mugihe cy’impanuka mu muhanda n’ubundi bushotoranyi ni yihe nimero ya telefone y’ubutabazi wahamagara :",
    "options": [
      "911",
      "100",
      "112",
      "131"
    ],
    "correctIndex": 2,
    "image": "/signs/p123_1.jpg"
  },
  {
    "id": 259,
    "pdfNum": 288,
    "prompt": "Ugeze bwa mbere ahabereye impanuka yo mu muhanda harimo inkomere wakora iki?",
    "options": [
      "gusohora inkomere mu kinyabiziga",
      "kubaha icyo kunywa",
      "ku menyesha impanuka no guhamagara ubutabazi",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 2,
    "image": "/signs/p123_2.jpg"
  },
  {
    "id": 260,
    "pdfNum": 289,
    "prompt": "Mugihe ikinyabiziga cyacu bakinyuzeho",
    "options": [
      "Tugomba kugabanya umuvuduko",
      "Tugomba kongera umuvuduko",
      "Tugomba kongera umuvuduko n’ubwitonzi",
      "Nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 0
  },
  {
    "id": 261,
    "pdfNum": 290,
    "prompt": "Ntibyemewe gukoresha telephone",
    "options": [
      "Mu biro bya leta",
      "Mu biro bya Polisi",
      "Igihe utwaye ikinyabiziga",
      "Ibisubizo byose ni ukuri"
    ],
    "correctIndex": 2
  },
  {
    "id": 262,
    "pdfNum": 291,
    "prompt": "Mbere yo kunyura ku kindi kinyabiziga, ni ngombwa kumenya ko:",
    "options": [
      "Nta kindi kinyabiziga kinturutse inyuma",
      "Umuhanda ubona neza, no kwitondera kunyuranaho",
      "Ikinyabiziga kinturutse imbere gishaka gukatira I buumoso",
      "Nta gisubizo cy’ukuri"
    ],
    "correctIndex": 1
  },
  {
    "id": 263,
    "pdfNum": 292,
    "prompt": "Ikindi kinyabiziga kiguturutse inyuma kiguterera amatara y’urumuri rumyasa, wakora iki?",
    "options": [
      "Kongera umuvuduko kugira ngo intera iri hagati yawe n’ukuri inyuma igumeho",
      "Fata feri y’urugendo kugira ngo umwereke ko ugiye guhagarara",
      "Emerera icyo kinyabiziga kugutambukaho niba imbere ntacyago gihari",
      "Nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 2
  },
  {
    "id": 264,
    "pdfNum": 293,
    "prompt": "Mu gihe Umuntu ufite ubumuga bwo kutabona yambuka umuhanda yitwaje inkoni yera y’abatabona:",
    "options": [
      "Umuyobozi w’ikinyabiziga agomba gufata iyo nkoni nk’icyapa kimumenyesha ko agomba guhagarara",
      "Vuza ihoni ukomeze",
      "Gabanya nurangiza ukomeze witonze",
      "Ibisubizo byose ni ukuri"
    ],
    "correctIndex": 0
  },
  {
    "id": 265,
    "pdfNum": 294,
    "prompt": "Amatara y’urugendo, mu gihe cy’ibihu:",
    "options": [
      "Ni meza kuko atuma ureba kure",
      "Ni mabi kuko arakugarukira akaguhuma amaso",
      "Akwizeza ko abandi bakubona",
      "Nta gisubizo cy’ukuri"
    ],
    "correctIndex": 1
  },
  {
    "id": 266,
    "pdfNum": 295,
    "prompt": "Gutwara uzungazunga mu muhanda:",
    "options": [
      "Ni bibi ku kinyabiziga cy’imitende ibiri",
      "Ni bibi igihe cyose",
      "Ni bibi ku kinyabiziga cy’imitende ine",
      "Nta gisubizo cy’ukuri"
    ],
    "correctIndex": 1
  },
  {
    "id": 267,
    "pdfNum": 296,
    "prompt": "Telephone ngendanwa ntigomba gukoreshwa:",
    "options": [
      "Ahari ibimenyetso bimurika",
      "Igihe utwaye ikinyabiziga Ku muvuduko wa 20km/h",
      "A na B ni ibisubizo by’ukuri",
      "Nta gisubizo cy’ukuri"
    ],
    "correctIndex": 3
  },
  {
    "id": 268,
    "pdfNum": 297,
    "prompt": "Kunyuranaho bibujijwegusa igihe:",
    "options": [
      "Igihe mu muhanda hagati hashushanyijemo umurongo w’umweru ucagaguye.",
      "Umuhanda ushushanyijwemo umurongo wera udacagaguye",
      "Ikinyabiziga gitwawe ku musozi unyerera",
      "Nta gisubizo cy’ukuri"
    ],
    "correctIndex": 1
  },
  {
    "id": 269,
    "pdfNum": 298,
    "prompt": "Mu gihe utwaye ikinyabiziga ni joro ucanye amatara maremare ugahura n’ikindi kinyabiziga giturutse mu kindi cyerecyezo:",
    "options": [
      "Gukomeza ibumoso",
      "Kuzimya ucana amatara maremare n’amagufi",
      "Kuzimya amatara maremare kugeza ikindi kinyabiziga gitambutse",
      "Nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 2
  },
  {
    "id": 270,
    "pdfNum": 299,
    "prompt": "Igihe umuyobozi w’inyamaswa, afite inyamaswa idatuje, asaba ko ibinyabiziga bihagarara:",
    "options": [
      "Umuyobozi w’ikinyabiziga agomba guhagarara",
      "Umuyobozi w’ikinyabizigaagomba kuvuza ihoni agukomeza",
      "Umuyobozi w’ikinyabiziga agomba kugabanya umuvuduko",
      "Ibisubizo byose ni ukuri"
    ],
    "correctIndex": 0
  },
  {
    "id": 271,
    "pdfNum": 300,
    "prompt": "Iyo mu muhanda hashushanyijemo umurongo wera ucagaguye, ntugomba",
    "options": [
      "Ntugomba kujya mu kindi gice cy’umuhanda",
      "Ushobora kujya mu kindi gice cy’umuhanda bibaye ngombwa",
      "Agomba guhagarika ikinyabiziga",
      "Nta gisubizo cy’ukuri"
    ],
    "correctIndex": 1
  },
  {
    "id": 272,
    "pdfNum": 301,
    "prompt": "Kuvuza ihoni bibujijwe:",
    "options": [
      "Ku musigiti, ku rusengero, ku rutambiro",
      "Hafi y’ibitaro",
      "Hafi y’ubuyobozi bwa polisi",
      "Nta gisubizo cy’ukuri"
    ],
    "correctIndex": 1
  },
  {
    "id": 273,
    "pdfNum": 302,
    "prompt": "Icyemezo cy’Isuzuma ry’ikinyabiziga kimara igihe kingana iki?",
    "options": [
      "Amezi 6 kubinyabiziga bikora ubucuruzi",
      "Amezi 12 ku binyabiziga bidakora ubucuruzi",
      "Imyaka 2",
      "A na B ni ibisubizo by’ukuri"
    ],
    "correctIndex": 3
  },
  {
    "id": 274,
    "pdfNum": 303,
    "prompt": "N’iyihe myifatire myiza wagira ugeze aho abana bari hafi y’inzira nyabagendwa?",
    "options": [
      "Itonde, witegereze ni biba ngongwa ubaburire unitegura kuba wahagarara.",
      "Ihute urenge aho abo bana bari",
      "Komeza ugume ku muvuduko munini",
      "Komeza ugendere kuruhande rw’iburyo"
    ],
    "correctIndex": 0,
    "image": "/signs/p129_1.jpg"
  },
  {
    "id": 275,
    "pdfNum": 304,
    "prompt": "Umuyobozi w’ikinyabiziga yegereye aho umwana w’umuhungu utwaye akagare k’abana asezera ku nshuti ye . N’iyihe myifatire myiza wagira imbere yabo?",
    "options": [
      "Ikomereze nkaho ataragera munzira nyabagendwa",
      "Itegure kureka uwo mwana w’umuhungu atambuke, kuko yajya mu muhanda atitaye ku kinyabiziga cyawe",
      "Gabanya umuvuduko ubwire uwo mwana yambuke ukoresheje ibimenyetso",
      "Komeza nkaho uwo mwana akiri munzira y’abanyamaguru"
    ],
    "correctIndex": 1,
    "image": "/signs/p130_1.jpg"
  },
  {
    "id": 276,
    "pdfNum": 305,
    "prompt": "Nk’umuyoboziw’ikinyabiziga, n’iyihe myitwarire wagira?",
    "options": [
      "Umuyobozi w’ikinyabiziga agomba gukomeza",
      "Umuyobozi w’ikinyabiziga agomba kuguma mu ruhande rw’iburyo kugira ngo ahe inzira umumotari",
      "Umuyobozi w’ikinyabiziga agomba gutegereza",
      "Umuyobozi w’ikinyabiziga agomba gutanga inzira ayiha umu motari"
    ],
    "correctIndex": 0,
    "image": "/signs/p131_1.jpg"
  },
  {
    "id": 277,
    "pdfNum": 306,
    "prompt": "Umuyobozi w’ikinyabiziga ageze hafi y’inzira y’abanyamaguru yakwitwara ate?",
    "options": [
      "Kugabanya umuvuduko mu gihe cyiza, ukitegura guhagarara",
      "Gukomeza agendera ku muvuduko uri hejuru, mu gihe umunyamaguru ategereje",
      "Kuguma ku muvuduko yari afite mu gihe umunyamaguru atarambuka",
      "Kuvuza ihoni akaguma ku muvuduko yahozeho"
    ],
    "correctIndex": 0,
    "image": "/signs/p132_1.jpg"
  },
  {
    "id": 278,
    "pdfNum": 307,
    "prompt": "Umuyobozi w’ikinyabiziga akurikiye ibinyabiziga bibiri, yifuza kubinyuraho. N’iki yashingiraho mbere yo kubanyuraho?",
    "options": [
      "Ugomba kuzinyuraho zombi",
      "Sibyiza ko yazinyuraho atabasha kureba neza imbere ye",
      "Ibyapa by’aho ageze ntibimwemerera kunyuranaho",
      "Imbere har’inzira y’abanyamaguru"
    ],
    "correctIndex": 1,
    "image": "/signs/p132_2.jpg"
  },
  {
    "id": 279,
    "pdfNum": 308,
    "prompt": "N’iki umuyobozi w’ikinyabiziga yakora ashaka gukatira iburyo?",
    "options": [
      "Vuza ihoni umenyesha umunyegare ko ushaka gukatira iburyo",
      "Kata ikoni mbere y’umunyegare",
      "Emerera umunyegare akomeze inzira ye",
      "Ongera umuvuuko kugira ngo umutange gukata mbere ye"
    ],
    "correctIndex": 2,
    "image": "/signs/p133_1.jpg"
  },
  {
    "id": 280,
    "pdfNum": 309,
    "prompt": "N’ayahe matara umuyobozi w’ikinyabiziga agomba gukoresha mugihe cy’ibihu?",
    "options": [
      "Amatara kamena bihu y’imbere n’ay’inyuma hamwe n’amatara magufi",
      "Amatara kamenabihu y’imbere n’ay’inyuma",
      "Amatara magufi",
      "Urumuri rusanzwe"
    ],
    "correctIndex": 0,
    "image": "/signs/p134_1.jpg"
  },
  {
    "id": 281,
    "pdfNum": 310,
    "prompt": "Muri ibi binyabiziga n’ikihe gihagaze nabi?",
    "options": [
      "Ibinyabiziga byombi",
      "Ikinyabiziga cy’icyatsi",
      "Ikinyabiziga cy’umutuku",
      "Nta n’imwe"
    ],
    "correctIndex": 0,
    "image": "/signs/p134_2.jpg"
  },
  {
    "id": 282,
    "pdfNum": 311,
    "prompt": "Ni gute umuyobozi w’ikinyabiziga yanyura kumunyegare hano?",
    "options": [
      "Aha umuyobozi w’ikinyabiziga ntashobora kumunyuraho",
      "Atarenze umurongo wera ucagaguye",
      "Arenze umurongo wera ucagaguye",
      "Nta kurenga iyi mirongo yombi"
    ],
    "correctIndex": 2,
    "image": "/signs/p135_1.jpg"
  },
  {
    "id": 283,
    "pdfNum": 312,
    "prompt": "N’iki umuyobozi w’ikinyabiziga yakora aramutse ahumishijwe n’urumuri rw’amatara yikinyabiziga giturutse mu kindi cyerekezo?",
    "options": [
      "humisha ikinyabiziga giturutse mu kindi cyerekezo ucana amatara maremare.",
      "Egera kunkombe y’iburyo bw’umuhanda nibinashoboka ugabanye umuvuduko.",
      "Canira amatara ikinyabiziga kiva mukindi cyerekezo",
      "Ongera umuvuduko kugira ngo usohoke mururwo rumuri vuba bishoboka"
    ],
    "correctIndex": 1,
    "image": "/signs/p136_1.jpg"
  },
  {
    "id": 284,
    "pdfNum": 313,
    "prompt": "Niki ugomba gukora igihe wegereye ikimenyetso kimurika kiva mucyatsi kijya mumuhondo?",
    "options": [
      "Ongera umuvuduko kugirango usoze ikoni",
      "Komeza kuko itara ry’icyatsi rigiye kwaka.",
      "Hagarara niba utateza ibyago",
      "Komeza ubwitonzi witegura guhagarara mugihe itara rihindutse umutuku"
    ],
    "correctIndex": 2,
    "image": "/signs/p136_2.jpg"
  },
  {
    "id": 285,
    "pdfNum": 314,
    "prompt": "Niki umuyobozi w’ ikinyabiziga akwiriye kumenya mugihe akurikiye umuyobozi wikinyamitende ibiri kandi imodoka y’ umweru iri gusubira inyuma ijya mumuhanda?",
    "options": [
      "Umuyobozi wikinyabiziga gisubira inyuma azahagarara nabona umuyobozi w’ ikinyabimitende ibiri",
      "Umuyobozi w’ ikinyamitende ibiri ashobora gusaba umuyobozi w’ ikinyabiziga gisubira inyuma guhagarara",
      "Amatara yoguhagarara ashobora kuzima ikinyabiziga gikomeza gusubira inyuma",
      "Umuyobozi w’ ikinyamitende ashobora guhagarara bitunguranye"
    ],
    "correctIndex": 3,
    "image": "/signs/p137_1.jpg"
  },
  {
    "id": 286,
    "pdfNum": 315,
    "prompt": "Aha niki umuyobozi w’ ikinyabiziga yakora mugihe ashaka kujya iburyo?",
    "options": [
      "Gukomeza hagati y’ abanyamaguru babiri",
      "kuvuza ihoni akongera umuvuduko",
      "Guhagarara akareka abanyamaguru bakambuka",
      "Reka umunyamaguru umwe atambuke ubone umwanya wogutambuka"
    ],
    "correctIndex": 2,
    "image": "/signs/p138_1.jpg"
  },
  {
    "id": 287,
    "pdfNum": 316,
    "prompt": "Aha umuyobozi w’ ikinyabiziga ashobora kunyura kuri aba abanyamagare?",
    "options": [
      "Oya, umuyobozi ntashobora kureba imbere neza",
      "Yego, kuko umurongo wera ucagaguye udashobora kuba udacagaguye.",
      "Yego, abanyamagare bazumva imodoka bave munzira",
      "Yego, kuko buri kinyabiziga kiva mukindi cyerekezo gishobora kuguha inzira"
    ],
    "correctIndex": 0,
    "image": "/signs/p139_1.jpg"
  },
  {
    "id": 288,
    "pdfNum": 317,
    "prompt": "Aha niki umuyobozi w’ ikinyabiziga yakora?",
    "options": [
      "Kwemerera abanyamaguru kwambuka umuhanda",
      "Kuvuza ihoni agakomeza",
      "Tengereza munzira y’ abanyamaguru kugeza imidoka izimye",
      "Kongera umuvuduko mbere yuko abanyamaguru bambuka"
    ],
    "correctIndex": 0,
    "image": "/signs/p139_2.jpg"
  },
  {
    "id": 289,
    "pdfNum": 318,
    "prompt": "Muri ibi binyabiziga bine ni ikihe kiri mu buryo bwiza bwo gukata ikoni ry’iburyo kiva mu muhanda munini kijya mu muto?",
    "options": [
      "Ikinyabiziga cya mbere kiri mu buryo bwiza bwo gukata ikoni ry’iburyo",
      "Ikinyabiziga cya kabiri kiri mu buryo bwiza bwo gukata ikoni ry’iburyo",
      "Ikinyabiziga cya gatatu kiri mu buryo bwiza bwo gukata ikoni ry’iburyo",
      "Ikinyabiziga cya kane kiri mu buryo bwiza bwo gukata ikoni ry’iburyo"
    ],
    "correctIndex": 0,
    "image": "/signs/p140_1.jpg"
  },
  {
    "id": 290,
    "pdfNum": 319,
    "prompt": "Niki umuyobozi w’ikinyabiziga yakora mu gihe abonye icyapa kiburira cya mpande eshatu gitukura mu muhanda?",
    "options": [
      "Hagarara utegereze amabwiriza",
      "Umuyobozi w’ikinyabiziga agomba kugabanya umuvuduko ateganya icyago imbere ye",
      "Kukireka, ukagumana umuvuduko ufite ugakomeza",
      "Hagarara kuri icyo cyapa cya mpande eshatu mbere yo gukomeza"
    ],
    "correctIndex": 1
  },
  {
    "id": 291,
    "pdfNum": 320,
    "prompt": "Niki umuyobozi w’ikinyabiziga agomba gukora ahuye n’amatungo mu muhanda?",
    "options": [
      "Kuvuza ihoni kugirango zihunge",
      "Umuyobozi w’ikinyabiziga agomba kugabanya umuvuduko zigatambuka",
      "Kwatsa amatara maremare kugirango utambuke wihuta mu buryo bushoboka bwose",
      "Kuvuza ihoni ukanyuraho witonze"
    ],
    "correctIndex": 1
  },
  {
    "id": 292,
    "pdfNum": 321,
    "prompt": "Nikiumuyobozi w’ikinyabiziga yakora abonye otobisi iri kuva aho zagenewe guhagararwamo?",
    "options": [
      "Gukomeza iruhande kuko ufite uburenganzira bwo gukomeza",
      "Gabanya umuvuduko maze ureke ikomeze",
      "Gerageza unyureho kugirango atagutinza",
      "Menyesha umuyobozi wa otobisi aguhe inzira"
    ],
    "correctIndex": 1
  },
  {
    "id": 293,
    "pdfNum": 322,
    "prompt": "Niki umuyobozi w’ikinyabiziga yakora mugihe ahuye n’ikinyabiziga cyakije itara ry’umuhondo rimyatsa?",
    "options": [
      "Mu gihe ikinyabiziga giturutse mu kindi cyerekezo kitagishoboye kugenda",
      "Mu gihe ikinyabiziga ndakumirwa giturutse mu kindi cyerekezo",
      "Mugihe ikinyabiziga giturutse mu cyindi cyerekezo cy’ihuta",
      "Kugabanya umuvuduko witegura guhagarara"
    ],
    "correctIndex": 3
  },
  {
    "id": 294,
    "pdfNum": 323,
    "prompt": "Umuyobozi w’ikinyabiziga yakara iki mu gihe anyuzweho nikindi kinyabiziga?",
    "options": [
      "Gukomezanya umuvuduko warufite",
      "Kujya i buryo",
      "Kujya I bumoso",
      "Kwongeraumuvuduko"
    ],
    "correctIndex": 0
  },
  {
    "id": 295,
    "pdfNum": 324,
    "prompt": "Umurongo w’umweru urombereje uciye hagati mu muhanda uvuze iki?",
    "options": [
      "Umuyobozi wese abujijwe kuwurenga",
      "Abanyamitende wemerewe kunyuranaho",
      "Kuhahagara biremewe",
      "Guhindukira ku manywa"
    ],
    "correctIndex": 0,
    "image": "/signs/p143_1.jpg"
  },
  {
    "id": 296,
    "pdfNum": 325,
    "prompt": "Umuyobozi w’ikinyabiziga ugeze mu isangano ry’umuhanda ugenzurwa ni ibimenyetso by’amatara yaka agasanga ataka (adakora), yakora iki?",
    "options": [
      "Guca mu isangano n’ubwitonzi nkaho ntakimenyetso kikuyobora kirimo, witondera abandi bayobozi b’ibinyabiziga",
      "Gutwara neza ntagutinda mw’isangano",
      "Guhagarara mw’isangano no guhainzira abayobozi b’ibinyabiziga baturuka iburyo bwawe",
      "Gucana amatara yose ndanga cyerekezo ugakomeza"
    ],
    "correctIndex": 0
  },
  {
    "id": 297,
    "pdfNum": 326,
    "prompt": "Ni iki umuyobozi w’ikinyabiziga yakora ahuye n’ishyo ry’amatungo munzira nyabagendwa?",
    "options": [
      "Kuvuza ihoni kugirango ayo matungo atambuke",
      "Umuyobozi w’ikinyabiziga agomba kugabanya umuvuduko no gutambukana ubwitonzi",
      "Kwatsa amatara maremare n’amagufi no gutambuka vuba bishoboka",
      "Kuvuza ihoni no gutambukana ubwitonzi"
    ],
    "correctIndex": 1
  },
  {
    "id": 298,
    "pdfNum": 327,
    "prompt": "Umuyobozi w’ikinyabiziga yakora iki igihe ageze ku kazamuko gashinze cyane ?",
    "options": [
      "Umuyobozi w’ikinyabiziga agomba kugabanya umuvuduko akaguma kuruhande rw’iburyo yirinda ibyago",
      "Gukandagira ikirenge cya amburiyage no kuvuza ihoni ryo kumunyesha",
      "Kugumana umuvuduko n’ikirekezo wari ufite mu muhanda",
      "Guhagarara ku mpera zuwo musozi"
    ],
    "correctIndex": 0
  },
  {
    "id": 299,
    "pdfNum": 328,
    "prompt": "Umuyobozi w’ikinyabiziga yakora iki ahuye n’ikinyabiziga giturutse mukindi kerekezo, gicanye amatara yumuhondo aburira ?",
    "options": [
      "Umuyobozi w’ikinyabiziga agomba kugabanya umuvuduko no gutambukana ubwitonzi",
      "Ikinyabiziga cy’ubutabazi",
      "Yagize ibyago",
      "Umuvudoko urenze"
    ],
    "correctIndex": 0
  },
  {
    "id": 300,
    "pdfNum": 329,
    "prompt": "Niki umuyobozi w’ikinyabiziga yakora ageze hafi y’inzira ifunganye igihe ahuye n’ikindi kinyabiziga giturutse mukindi cyerekezo?",
    "options": [
      "Agomba kuguma mumwanya yarimo agategereza gutambuka kwikindi kinyabiziga",
      "kugabanya umuvuduko no gusiga umwanya uhagije hagati y’ibinyabiziga byombi",
      "gutegereza ko undi muyobozi w’ikinyabiziga ava mu muhanda",
      "gutwarira ikinyabiziga mu muhanda hagati kugirango abandi bayobozi bahagararare"
    ],
    "correctIndex": 1
  },
  {
    "id": 301,
    "pdfNum": 330,
    "prompt": "Umuyobozi w’ ikinyabiziga agendera inyuma y’ikindi kinyabizaga akaba adateganya kukinyuraho yakora iki ?",
    "options": [
      "kuguma yicyo kinyabiziga hagati mu muhanda",
      "kuguma inyuma yacyo kugirango yemerere ibindi binyabiziga gutambuka",
      "gutwarira inyuma ye umwegereye cyane kugirango ureke ibindi binyabiziga bibanyureho",
      "gutanga ibimenyetso kubindi binyabiziga ko byabanyuraho"
    ],
    "correctIndex": 1
  },
  {
    "id": 302,
    "pdfNum": 331,
    "prompt": "Niryari amatara ndanga cyerekezo agomba kugaragazwa kubandi bakoresha umuhanda ?",
    "options": [
      "igihe gusa ari ngombwa amenyesha ibindi binyabiziga bimukurikiye",
      "igihe gusa aringombwa kuburira abandi bayobozi bava mukindi cyerekezo",
      "mugihe gikwiye ushaka kumenyesha abandi bakoresha umuhanda icyo ugiye gukora",
      "keretse ahari ibimenyetso byo mu muhanda byerekana icyerekezo cyawe"
    ],
    "correctIndex": 2
  },
  {
    "id": 303,
    "pdfNum": 332,
    "prompt": "Gutinda gutanga ibimenyetso ku muyobozi w’ikinyabiziga ni gute bibangamira abandi bakoresha umuhanda ?",
    "options": [
      "bigira ingaruka gusa kubaturuka mukindi cyerekezo",
      "bishobora gutuma batabona igihe gihagije cyo gushyira mubikorwa icyo amenyeshejwe",
      "baba bafite igihe gihagije cyo gushyira mubikorwa ibyo bamyeshejwe",
      "ntacy bibabangamiraho"
    ],
    "correctIndex": 1
  },
  {
    "id": 304,
    "pdfNum": 333,
    "prompt": "Ni ubuhe buryo bwiza bwakurikizwa igihe hari umuntu wakomerekeye mu mpanuka yo mu muhanda ?",
    "options": [
      "Ku mushyira kunkengero y’umuhanda",
      "Kutamukuramo keretse mugihe hari ibyago byaterwa n’inkogi y’umuriro cyangwa akaba ashobora kugongwa n’ikindi kinyabiziga no guhamagara ababishinzwe",
      "Gusaba uwakomeretse kunyeganyeza ibice by’umubiri kugirano umenye aho ibikomere bye bigarukira",
      "Guhumuriza uwakometse ukamuha ikinyobwo gikonje"
    ],
    "correctIndex": 1
  },
  {
    "id": 305,
    "pdfNum": 334,
    "prompt": "Niki umuyobozi w’ikinyabiziga yakora igihe agize uruhare mu mpanuka yo mu muhanda , aho ntawakometese ariko ibinyabiziga bikaba byateza icyago cyangwa byafunze umuhanda ?",
    "options": [
      "Gushushanya aho zagonganiye no kuzishyira kuruhande",
      "Gukuramo abagenze ugashyiraho icyapa cya mpandeshatu girukura kumodoka",
      "Gutegereza ko abapolisi bahagera mbere yo gukura ibinyabiziga mu muhanda",
      "Guhagarika ibindi binyabiziga kugeza ikibazo gikemutse mukabona kubikura mu muhanda"
    ],
    "correctIndex": 0
  },
  {
    "id": 306,
    "pdfNum": 335,
    "prompt": "Igihe umuyobozi w’ikinyabiziga agendera munzira y’icyerekezo kimwe akifuza gukata ibumoso yakora iki?",
    "options": [
      "gutwara yegera umurongo wo hagati mu muhanda yerekeza ibumoso",
      "gutwara yegera uruhande rw’iburyo bw’umuhanda",
      "gutwara yegera ku uruhande rw’ibumoso bw’umuhanda",
      "Gutwarira hafi y’umurongo ugabanya umuhanda mo kabili"
    ],
    "correctIndex": 2
  },
  {
    "id": 307,
    "pdfNum": 336,
    "prompt": "Umuyobozi w’ikinyabizaga uri kugendera mu muhanda w’ibyerekezo bibiri nuruhe ruhande rw’umuhanda agomba gukoresha ?",
    "options": [
      "uruhande rw’ibumoso bw’umuhanda uretse igihe atawaye imashini zihinga cyangwa zikoreshwa indi mirimo",
      "Mu gice cy;umuhanda yumva ashaka",
      "Mu gice cy’iburyo bw’umuhanda uretse igihe ashaka kunyuranaho cyangwa gukata ibumoso",
      "Ku ruhande rw’ibumoso bw’umuhanda"
    ],
    "correctIndex": 2
  },
  {
    "id": 308,
    "pdfNum": 337,
    "prompt": "Igihe umuyobozi w’ikinyabiziga atwaye mu muhanda urombereje w’ibice byinshi agomba kugendera mu kihe gice cy’umuhanda ?",
    "options": [
      "Kugendera mugice icyo aricyo cyose kirimo ibinyabiziga bike",
      "Kugendera kugice cy’ibumoso keretse ushaka gusohokera iburyo",
      "Kugendera mu gice cy’iburyo bw’umuhanda keretse ushaka kunyuranaho",
      "Ntagutwarira mu ruhande rw’iburyo bw’umuhanda kuko hagenewe imodoka ziremereye n’imodoka nini zitwara abantu."
    ],
    "correctIndex": 2
  },
  {
    "id": 309,
    "pdfNum": 338,
    "prompt": "Umuyobozi w’ikinyabiziga yakora iki igihe ageze aho banyura bazenguruka?",
    "options": [
      "Tanga inzira ku binyabiziga byamaze kwinjira aho banyura bazunguruka",
      "Tanga inzira kubinyabiziga biremereye gusa",
      "Tanga inzira gusa niba uri munzira ya kabiri niya gatatu isohoka",
      "Komeza kuko abandi bayobozi b’ibinyabiziga bagomba kuguha inzira yo gukomeza"
    ],
    "correctIndex": 0
  },
  {
    "id": 310,
    "pdfNum": 339,
    "prompt": "Ni kihe cyerekezo umuyobozi w’ikinyabiziga yinjiriramo iyo ageze aho banyura bazenguruka ?",
    "options": [
      "ibumoso",
      "ibumoso gusa igihe ayobowe ni kimenyetso kimurika",
      "iburyo cyangwa ibumoso",
      "iburyo"
    ],
    "correctIndex": 3
  },
  {
    "id": 311,
    "pdfNum": 340,
    "prompt": "Mbere yuko umuyobozi w’ikinyabiziga akata ibumoso mu nzira nyabagendwa, nihe ikinyabiziga kigomba kuba kiri ?",
    "options": [
      "Mu ruhande rw’iburyo bw’inzira nyabagendwa",
      "Gusa iburyo bwo hagati y’inzira nyabagendwa",
      "Muruhande urwarirwo rwo hagati mu nzira nyabagendwa",
      "Mu ruhande rw’ibumoso bw’inzira nyabagendwa"
    ],
    "correctIndex": 1,
    "image": "/signs/p152_1.jpg"
  },
  {
    "id": 312,
    "pdfNum": 341,
    "prompt": "Umuyobozi w’ikinyabiziga yakwitondera iki mbere yuko y’injira munzira banyuramo bazengurutse ?",
    "options": [
      "ibinyabiziga bimuturuka inyuma umuvuduko bifite n’uburyo bimwegereye",
      "ibinyabiziga biturutse ibumoso bwe n’umuvuduko bifite n’intera iri hagati ye nabyo",
      "ibinyabiziga biturutse iburyo n’umuvuduko bifite ni intera iri hagati ye nabyo",
      "ibinyabiziga bimututse imbere , umuvuduko bifite n’intera iri hagati ye nabyo"
    ],
    "correctIndex": 1
  },
  {
    "id": 313,
    "pdfNum": 342,
    "prompt": "Umuyobozi w’ikinyabiziga ugendera inyuma y’ikinyabaziga gitwara abagenzi gihagaze gikuramo cyangwa gishyiramo abagenzi agomba :",
    "options": [
      "kunyuranaho ibumoso",
      "gutegereza yihanganye",
      "a na b ni ibisubizo by’ukuri",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 0
  },
  {
    "id": 314,
    "pdfNum": 343,
    "prompt": "Igihe ubonye icyapa kigaragaza ishuli wakora iki?",
    "options": [
      "kugabanya umuvuduko no gukomeza witonze",
      "gukomeza n’umuvuduko uri hejuru kuko umunyeshuli agomba gutegereza",
      "kuvuza ihoni",
      "ibisubizo byose ni ukuri"
    ],
    "correctIndex": 0
  },
  {
    "id": 315,
    "pdfNum": 344,
    "prompt": "Umubare w’abagenzi bemewe gutwarwa mukinyabiziga wanditswe mu :",
    "options": [
      "icyemezo cy’iyandikwa ry’ikinyabiziga",
      "inyemezabwishyu y’umusoro",
      "ubwishingizi",
      "ibisubizo byose ni ukuri"
    ],
    "correctIndex": 2
  },
  {
    "id": 316,
    "pdfNum": 345,
    "prompt": "Gutwara ikinyabiziga wasinze:",
    "options": [
      "biremewe kubinyabiziga byabikorera kugiti cyabo",
      "biremewe nijoro",
      "birabujijwe ku binyabiziga byose bifite moteri",
      "ibisubizo byose nibyo"
    ],
    "correctIndex": 2
  },
  {
    "id": 317,
    "pdfNum": 346,
    "prompt": "Umuyobozi w’ikinyabizaga ashobora kunyuranaho:",
    "options": [
      "ahamanuka",
      "igihe umuhanda ari mugari",
      "igihe umuyobozi w’ikinyabiziga kiri imbere ye amweretse ikimenyetso kimwemerera kunyuranaho",
      "nta gisubizo cy’ukuri"
    ],
    "correctIndex": 2
  },
  {
    "id": 318,
    "pdfNum": 347,
    "prompt": "Ugeze ahari inzira yabanyamaguru barindiriye kwambuka. Ntibatangiye kwambuka , wakora iki?",
    "options": [
      "kuvuza ihoni",
      "kwihangana ugatagereza",
      "gukomeza",
      "nta gisubizo cy’ukuri"
    ],
    "correctIndex": 1
  },
  {
    "id": 319,
    "pdfNum": 348,
    "prompt": "Igihe utwaye umuntu mu kinyabiziga cyawe, akibagirwa kwambara umukandara wo kwirinda ibyago ugomba:",
    "options": [
      "gukuramo umukandara wo kwirinda ibyago wambaye mukawambara mwembi",
      "kubyerengagiza wizeyeko nta mpanuka muri bukore",
      "funga cyane umukandara wo kwirinda ibyago wawe",
      "Kubibutsa kwambara umukandarawo kwirinda ibyago"
    ],
    "correctIndex": 3
  },
  {
    "id": 320,
    "pdfNum": 349,
    "prompt": "Igihe za otobisi zigenewe gutwara banyeshuli zihagaze kugirango zibafate cyangwa bavemo ugomba :",
    "options": [
      "kuvuza ihoni ugakomeza",
      "gukomeza ugabanyije umuvuduko n’ubwitonzi kuko bishoboka ko abanyeshuli bakwambuka bitunguranye",
      "nta bwitonzi budasnzwe bukenewe",
      "ibisubizo byose ni ukuri"
    ],
    "correctIndex": 1
  },
  {
    "id": 321,
    "pdfNum": 350,
    "prompt": "Igihe imodoka iparitse ku nkengero z’umuhanda mugihe cy’ ijoro :",
    "options": [
      "Imodoka igomba kuba ifunze",
      "Umuntu ufite uruhushya rwo gutwara ikinyabiziga agomba kuba yicaye mu mwanya w’umuyobozi",
      "Amatara yo guhagarara umwanya munini aguma yaka",
      "Ibisubizo byose ni ukuri"
    ],
    "correctIndex": 2
  },
  {
    "id": 322,
    "pdfNum": 351,
    "prompt": "Mu gihe hari undi muyobozi w’ikinyabiziga ugukurikiye watangiye kukunyuraho :",
    "options": [
      "Ntugomba kugira undi muyobozi w’ikinyabiziga unyuraho",
      "Ugomba kunyura ku kindi kinyabiziga",
      "Ugomba kunyura kukindi kinyabiziga uvugije ihoni",
      "Nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 0
  },
  {
    "id": 323,
    "pdfNum": 352,
    "prompt": "Utwaye ikinyabiziga mu muhanda ufite ibyerekezo bibiri .ikinyabiziga imbere yawe cyiragenda buhoro, imbere yawe umuhanda nta kibazo kunyuranaho, ugomba :",
    "options": [
      "kucyinyuraho bikorewe ibumoso",
      "kucyinyuraho bikorewe iburyo",
      "kucyinyuraho ukoresheje uruhande urwo arirwo rwose",
      "ibisubizo byose ni ukuri"
    ],
    "correctIndex": 0
  },
  {
    "id": 324,
    "pdfNum": 353,
    "prompt": "Ibice by’umuhanda byera bigari biteganye n’umurongo ugabanya umuhanda mo ,kabiri bisobanura:",
    "options": [
      "guhagara kw’ikinyabiziga",
      "aho abanyamaguru bambukira",
      "guha ubushobozi binyabiziga",
      "ibisubizo byose ni ukuri"
    ],
    "correctIndex": 1
  },
  {
    "id": 325,
    "pdfNum": 354,
    "prompt": "Uturebanyuma dukoreshwa:",
    "options": [
      "kwireba",
      "kugenzura ibigendera mu muhanda inyuma",
      "kureba abicaye inyuma",
      "ntagisubizo cy’ukuri"
    ],
    "correctIndex": 1
  },
  {
    "id": 326,
    "pdfNum": 355,
    "prompt": "Kuki abanyamaguru batemerewe kwambuka umuhanda mw’ikoni cyangwa hafi y’imodoka ihagaze?",
    "options": [
      "ingaruka kubindi binyabiziga",
      "ingaruka kubandi bakoresha umuhanda",
      "Abandi bayobozi bi binyabiziga baza bashobora kutabona abambuka umuhanda",
      "Ibisubizo byose ni ukuri"
    ],
    "correctIndex": 2
  },
  {
    "id": 327,
    "pdfNum": 356,
    "prompt": "Kunyuranaho mw’ikoni :",
    "options": [
      "biremewe",
      "ntibyemewe",
      "biremewe ukoranye ubwitonzi",
      "ibisubizo byose ni ukuri"
    ],
    "correctIndex": 1
  },
  {
    "id": 328,
    "pdfNum": 357,
    "prompt": "Umuyobozi w’ikinyabiziga igihe atwaye ikinyabiziga akagira umunaniro utuma yasinzira yakora iki ?",
    "options": [
      "Gufungura ikirahure cy’ikinyabiziga cyangwa gushyira ubukonje mu modoka kugirango umwuka mwiza winjire mu kinyabiziga",
      "Guhagarara akaruhuka harimo no kugendagenda niba bishoboka",
      "Kunanura amaboko no gufunga amaso mugihe gito",
      "Kongera ubushyuhe mu kinyabiziga"
    ],
    "correctIndex": 1
  },
  {
    "id": 329,
    "pdfNum": 358,
    "prompt": "Niki umuyobozi w’ikinyabiziga yakora igihe atwaye ikinyabiziga mugihe cy’ibihu,imvura nyinshi, umwuzure cyangwa umukungugu mwinshi ?",
    "options": [
      "Kugendera mu tuyira turi kumpande zu muhanda, ucunga ibimenyetso bigarura urumuri",
      "Kugabanya umuvuduko hanyuma ugakoresha amatara magufi",
      "Gucana amatara maremare hanyuma ukagenda gahoro",
      "Kugendera mu murongo ugabanya umuhanda mo kabiri unareba ibimenyestso by’umuhanda bigarura urumuri"
    ],
    "correctIndex": 1
  },
  {
    "id": 330,
    "pdfNum": 359,
    "prompt": "Muri ibi byapa ni ubuhe bwoko bw’ibyapa bitegeka byo mu muhanda?",
    "options": [
      "ibiri mw’ishusho y’urukiramende n’umuzenguruko w’umuhondo",
      "ibiri mw’ishusho ya mpande eshatu mu n’uzenguruko mw’ibara ry’ubururu",
      "ibiri mw’ishusho y’uruziga n’umuzenguruko mw’ibara ry’umutuku",
      "ibiri mw’ishusho ya mpande enye zingana mubuso bw’umukara"
    ],
    "correctIndex": 2
  },
  {
    "id": 331,
    "pdfNum": 360,
    "prompt": "Ugeze mu masangano y’umuhanda aho usanga ibimenyetso bimurika bidakora, wakora iki igihe umukozi ubifiye ububasha aguhaye iki kimenyesto ?",
    "options": [
      "gukata ibumoso gusa",
      "gukata iburyo gusa ugakomeza imbere",
      "Guhagarara kumurongo wo guhagarara umwanya moto",
      "komeza imbere gusa"
    ],
    "correctIndex": 2,
    "image": "/signs/p162_1.jpg"
  },
  {
    "id": 332,
    "pdfNum": 361,
    "prompt": "Amatara ndangacyerekezo agomba kugaragara nijoro igihe ijuru rikeye mu ntera nibura ya:",
    "options": [
      "m 100",
      "m 200",
      "m150",
      "m250"
    ],
    "correctIndex": 2
  },
  {
    "id": 333,
    "pdfNum": 362,
    "prompt": "Umurongo ucagaguye uvuga ko buri muyobozi abujijwe kuwurenga uretse mu gihe:",
    "options": [
      "Agomba kunyura ku kindi kinyabiziga",
      "Gukatira ibumoso",
      "Guhindukira cyangwa kujya mukindi gice cy’umuhanda",
      "Ibi bisubizo byose nibyo"
    ],
    "correctIndex": 3
  },
  {
    "id": 334,
    "pdfNum": 363,
    "prompt": "Igice cy’inzira nyabagendwa kigarukira kumirongo ibiri yera icagaguye ibangikanye kandi gifite ubugari budahagije kugirango imodoka zitambuke neza kiba ari:",
    "options": [
      "Inzira y’abanyamaguru",
      "Agahanda k’amagare",
      "a na b byose ni ukuri",
      "Nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 1
  },
  {
    "id": 335,
    "pdfNum": 364,
    "prompt": "Icyapa kimenyesha kugendera mu muhanda ubisikanirwamo gifite:",
    "options": [
      "Ishusho y’uruziga mw’ibara ritukura, ubuso bwera n’ikirango cy’umukara",
      "Ishusho ya mpandeshatu mw’ibara ritukura, ubuso bwera n’ikirango cy’umukara",
      "Ishusho ya mpandeshatu mw’ibara ritukura, ubuso bw’ubururu n’ikirango cy’umukara",
      "Ishusho y’uruziga mw’ibara ritukura, ubuso bw’ubururu n’ikirango cy’umukara"
    ],
    "correctIndex": 1
  },
  {
    "id": 336,
    "pdfNum": 365,
    "prompt": "Ikinyabiziga kigendeshwa na moteri n’ikinyabiziga gikururwa n’inyamaswa ntibishobora gukurura :",
    "options": [
      "Ibinyabiziga birenze kimwe",
      "Ibinyabiziga bipakiye birenze bibiri",
      "Ibinyabiziga birenze bibiri",
      "b na c ni byo"
    ],
    "correctIndex": 2
  },
  {
    "id": 337,
    "pdfNum": 366,
    "prompt": "Iki cyapa kivuga:",
    "options": [
      "Aho imihanda ihurira",
      "inkomane y’aho umuhanda umwe urasukira iburyo",
      "a na b ni ibisubizo by’ukuri",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3,
    "image": "/signs/p164_1.png"
  },
  {
    "id": 338,
    "pdfNum": 367,
    "prompt": "Iki cyapa gisobanura ibi bikurikira:",
    "options": [
      "birabujijwe kunyura ku kindi kinyabiziga",
      "gutambuka mbere kw’ibinyabiziga bituruka aho ujya",
      "a na b ni ibisubizo by’ukuri",
      "nta gisubizo cyukuri kirimo"
    ],
    "correctIndex": 1,
    "image": "/signs/p165_1.png"
  },
  {
    "id": 339,
    "pdfNum": 368,
    "prompt": "Utugarurarumuri turi ku ruhande rw’imbere rw’ikinyabiziga tugomba gusa:",
    "options": [
      "n’umuhondo",
      "n’umutuku",
      "n’umweru",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 2
  },
  {
    "id": 340,
    "pdfNum": 369,
    "prompt": "Iki cyapa kivuga:",
    "options": [
      "iherezo ryo gutambuka mbere",
      "gutambuka mbere kw’ibinyabiziga biturutse imbere aho ujya",
      "gutambuka mbere y’ibinyabiziga biturutse imbere",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 2,
    "image": "/signs/p166_1.png"
  },
  {
    "id": 341,
    "pdfNum": 370,
    "prompt": "Iki cyapa kigizwe:",
    "options": [
      "ishusho mpandeshatu ,ubuso ubururu",
      "ishusho mpandeshatu,ubuso umukara",
      "ishusho mpandeshatu,ubuso umweru",
      "nta gisubizo cy’ukuri"
    ],
    "correctIndex": 2,
    "image": "/signs/p167_1.png"
  },
  {
    "id": 342,
    "pdfNum": 371,
    "prompt": "Iki cyapa kivuga:",
    "options": [
      "ifungana ry’umuhanda iburyo",
      "ifungana ry’umuhanda w’akayira gasatira umuhanda ibumoso",
      "akayira gato",
      "nta gisubizo cy’ukuri"
    ],
    "correctIndex": 1,
    "image": "/signs/p168_1.png"
  },
  {
    "id": 343,
    "pdfNum": 372,
    "prompt": "Umuyobozi ubonye ko hari undi umukurikiye ashaka kumunyuraho agomba kubahiriza ibi bikurikira:",
    "options": [
      "kwegera i ruhande rw’iburyo bw’umuhanda",
      "kongera umuvuduko",
      "guhagarara",
      "a na c ni byo bisubizo by’ukuri"
    ],
    "correctIndex": 0
  },
  {
    "id": 344,
    "pdfNum": 373,
    "prompt": "Iki cyapa cyerekana:",
    "options": [
      "ifungana ry’umuhanda",
      "ifungana ry’umuhanda n’akayira gasatira umuhanda i bumoso",
      "umuhanda utaringaniye",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3,
    "image": "/signs/p169_1.png"
  },
  {
    "id": 345,
    "pdfNum": 374,
    "prompt": "Icyi cyapa gisobanura :",
    "options": [
      "ntihanyurwa mu byerekezo byombi",
      "ntihanyurwa n’abandi uretse abahatuye",
      "hanyurwa mu cyerekezo kimwe gusa",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 0,
    "image": "/signs/p170_1.png"
  },
  {
    "id": 346,
    "pdfNum": 375,
    "prompt": "Icyi cyapa cyerekana:",
    "options": [
      "Ifungana ry’umuhanda",
      "umuhanda unyerera",
      "umuhanda utaringaniye",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3,
    "image": "/signs/p171_1.png"
  },
  {
    "id": 347,
    "pdfNum": 376,
    "prompt": "Iki cyapa kivuga:",
    "options": [
      "ikoni iburyo",
      "akazamuko gashinze cyane",
      "akamanuko gashobora gutera ibyago",
      "b na c byose ni ukuri"
    ],
    "correctIndex": 0,
    "image": "/signs/p171_2.png"
  },
  {
    "id": 348,
    "pdfNum": 377,
    "prompt": "Iyo umuhanda ugabanijemo ibisate bibiri kandi ugendwamo mu byerekezo byombi umuyobozi abujijwe:",
    "options": [
      "kugendera mu gisate cy’iburyo",
      "kunyuranaho",
      "kugendera mu gisate cy’ibumoso",
      "ibisubizo byose ni byo"
    ],
    "correctIndex": 2
  },
  {
    "id": 349,
    "pdfNum": 378,
    "prompt": "Icyapa kimenyesha kugendera mu muhanda ubisikanirwamo gifite:",
    "options": [
      "Ishusho y’uruziga mw’ibara ritukura, ubuso bwera n’ikirango cy’umukara",
      "Ishusho ya mpandeshatu mw’ibara ritukura, ubuso bwera n’ikirango cy’umukara",
      "I shusho ya mpandeshatu mw’ibara ritukura, ubuso bw’ubururu n’ikirango cy’umukara",
      "Ishusho y’uruziga mw’ibara ritukura, ubuso bw’ubururu n’ikirango cy’umukara"
    ],
    "correctIndex": 1
  },
  {
    "id": 350,
    "pdfNum": 379,
    "prompt": "Icyapa cyerekana inzira y’amatungo itegetswe giteye:",
    "options": [
      "Uruziga mubuso bw’ubururu, ishusho y’inka mu ibara ry’umukara",
      "Uruziga mu ibara ryera, ishusho y’inka mwibara ry’ubururu",
      "Uruziga mu buso bw’ibara ry’ubururu, ishusho y’inka mu ibara ryera n’ikirango cy’umukara",
      "mpande eshatu mu buso bw’ibara ry’umweru n’ishusho y’inka mu ibara ry’umukara"
    ],
    "correctIndex": 3
  },
  {
    "id": 351,
    "pdfNum": 380,
    "prompt": "Icyapa cyerekana ko bibujijwe kuvuza amahoni kirangwa na:",
    "options": [
      "ishusho y’uruziga, ubuso bw’ubururu, ikiranga cy’umukara",
      "ishusho y’uruziga, ubuso bw’ubururu, ikiranga cy’umweru",
      "ishusho y’uruziga, ubuso bw’umweru, ikiranga cy’umukara",
      "ntagisubizi cy’ukuri kirimo"
    ],
    "correctIndex": 2
  },
  {
    "id": 352,
    "pdfNum": 381,
    "prompt": "Ibyapa biburira nibyo gutambuka mbere birangwa:",
    "options": [
      ".ishusho mpandeshatu mw’ibara ritukura , ubuso bwera n’ ikiranga mu ibara ry’umukara",
      "ishusho mpandeshatu mw’ibara ritukura,ubuso bw’ubururu n’ikiranga mu ibara ry’umukara",
      "ishusho y’uruziga mw’ibara ritukura,ubuso bw’ubururu n’ikiranga mu ibara ry’umukara",
      "ishusho y’uruziga mw’ibara ritukura,ubuso bwera n’ikiranga mu ibara ry’umukara"
    ],
    "correctIndex": 0
  },
  {
    "id": 353,
    "pdfNum": 382,
    "prompt": "Ibyapa bibuza n’ibitegeka bikurikizwa gusa :",
    "options": [
      "Mumasangano",
      "mu bimenyetso bimurika",
      "a na b ni ibisubizo by’ukuri",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 3
  },
  {
    "id": 354,
    "pdfNum": 383,
    "prompt": "Ibyapa biburira bibereyeho kumenyesha umugenzi :",
    "options": [
      "ko hari icyago",
      "icyago kidasobanuye ukundi",
      "imiterere y’icyago gitunguranye",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 0
  },
  {
    "id": 355,
    "pdfNum": 384,
    "prompt": "Ibyapa by’inyongera bishobora kumenyesha.",
    "options": [
      "ibitegetswe byihariye gusa",
      "ubugerure cyangwa amarengamategeko rusange cyangwa ibibujijwe ndetse n’ibitegetswe byihariye",
      "a na b ni ibisubizo by’ukuri",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 1
  },
  {
    "id": 356,
    "pdfNum": 385,
    "prompt": "Ishusho y’icyapa kivuga’’ugukikira”bitegetswe ni:",
    "options": [
      "mpandeshatu",
      "uruziga",
      "urukiramende",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 1
  },
  {
    "id": 357,
    "pdfNum": 386,
    "prompt": "Icyapa kivuga “icyerekezo gitegetswe”kigizwe n’ikirango cy’ibara:",
    "options": [
      "umweru",
      "umutuku",
      "ubururu n’ikirango cy’umweru",
      "umukara"
    ],
    "correctIndex": 2
  },
  {
    "id": 358,
    "pdfNum": 387,
    "prompt": "Iki kimenyetso gitanzwe n’umukozi ubifitiye ububasha cyo guhagarara:",
    "options": [
      "ku bakoresha umuhanda ba muturutse imbere",
      "ku bakoresha umuhanda bose bamuturutse imbere n’inyuma",
      "kubakoresha umuhanda bose bamuturutse inyuma",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 1,
    "image": "/signs/p177_1.jpg"
  },
  {
    "id": 359,
    "pdfNum": 388,
    "prompt": "Ibi byapa byo mu muhanda birambuza kunyuranaho ibumoso?",
    "options": [
      "yego",
      "yego, iyo ufite umuvuduo wa 90km/h",
      "oya",
      "ntagisubizo cy’ukuri"
    ],
    "correctIndex": 0,
    "image": "/signs/p178_1.jpg"
  },
  {
    "id": 360,
    "pdfNum": 390,
    "prompt": "Umuhanda urombereje w’ibice byinshi. Ndashaka kunyura kuri izi kamyo ibyiri mugihe gito ibumoso icyarimwe , biremewe?",
    "options": [
      "yego,",
      "oya",
      "yego bikorewe ibumoso",
      "ntagisubizo cy’ukuri"
    ],
    "correctIndex": 0,
    "image": "/signs/p179_1.jpg"
  },
  {
    "id": 361,
    "pdfNum": 391,
    "prompt": "K’umuyobozi w’ivatiri, iki cyapa kivuze iki?",
    "options": [
      "kirambuza gutwara ku muvuduko utarengeje 5km/h",
      "ntaburenganzira kimpa, mugihe gikurikizwa ku binyabiziga bifite hejuru y atoni 5",
      "ntacyo bindebaho mugihe bireba gusa zipima tone 5 no kurengaho.",
      "Ntagisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 2,
    "image": "/signs/p181_1.jpg"
  },
  {
    "id": 362,
    "pdfNum": 392,
    "prompt": "Ndashaka gukata iburyo. Biremewe?",
    "options": [
      "yego",
      "yego, ariko nyuma yo guhagarara",
      "ntabwo byemewe",
      "ntagisubizo cyukuri kirimo"
    ],
    "correctIndex": 2,
    "image": "/signs/p182_1.jpg"
  },
  {
    "id": 363,
    "pdfNum": 393,
    "prompt": "Umuhanda wambukiranya inzira ya gariyamoshi",
    "options": [
      "nshobora gukomeza nkambuka umuhanda kubera ko uruzitiro rufunguye",
      "ngomba guhagarara munsi yitara ry’umutuku rimyatsa",
      "ntabwo nakomeza urugendo rwanjye. Ngomba gihita mpagarara",
      "ntagisubizo cy’ukuri"
    ],
    "correctIndex": 1,
    "image": "/signs/p183_1.jpg"
  },
  {
    "id": 364,
    "pdfNum": 394,
    "prompt": "Kuri iki cyapa cyo mu muhanda cyambere kintegeka ?",
    "options": [
      "Kugendera k’umuvuduko uri hejuru ya 30km/h",
      "kutarenza umuvuduko wa 30km/h",
      "birabujijwe kugendera kumuvuduko uri hejuru ya 30km/h",
      "nta gisubizo cyukuri"
    ],
    "correctIndex": 2,
    "image": "/signs/p184_1.jpg"
  },
  {
    "id": 365,
    "pdfNum": 395,
    "prompt": "Mpagaze mu murongo wo guhagarara umwanya muto",
    "options": [
      "Nshobora gukata iburyo",
      "Nshobora gukata ibumoso",
      "Nshobora gukata ibumoso cyangwa iburyo",
      "Ntagisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 1,
    "image": "/signs/p184_2.jpg"
  },
  {
    "id": 366,
    "pdfNum": 396,
    "prompt": "Ngomba :",
    "options": [
      "guhagarara igihe gito kuri icyi cyapa cy’umuhanda",
      "guhagarara ngatanga inzira kuri metero 100 ntaragera kuri icyi cyapa",
      "gutanga inzira nkanahagarara iyo ari ngombwa muri m100 ntaragera kuri icyi cyapa",
      "ntagisubizo cy’ukuri"
    ],
    "correctIndex": 1,
    "image": "/signs/p185_1.jpg"
  },
  {
    "id": 367,
    "pdfNum": 397,
    "prompt": "Ndashaka gukata ibumoso. Imodoka y’icyatsi yaje irahagarara. Ninde ufite uburenganzira bwo gutambuka mbere?",
    "options": [
      "mfite uburenganzira bwo gutambuka mbere",
      "imodoka y’icyatsi ifite uburenganzira bwo gutambuka mbere",
      "twembi ntaburenganzira bwo gutambuka mbere gusa tugomba gutambukana ubwitonzi",
      "ntagisubizo nakimwe kirimo"
    ],
    "correctIndex": 1,
    "image": "/signs/p185_2.jpg"
  },
  {
    "id": 368,
    "pdfNum": 398,
    "prompt": "Mfite uburenganzira bwo gutambuka muri iri sangano ?",
    "options": [
      "yego, niba ukata ibumoso",
      "Oya niba ukata iburyo",
      "yego , bitewe noho ngana",
      "ntagisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 2,
    "image": "/signs/p186_1.jpg"
  },
  {
    "id": 369,
    "pdfNum": 399,
    "prompt": "Ndi kumuvuduko wa 20km/h. nshobora gukomeza muri iri sangano ry’umuhanda?",
    "options": [
      "oya",
      "yago, nshobora gukata iburyo",
      "yego, nshobora guta ibumoso cyangwa iburyo",
      "yego, nshobora gukata ibumoso gusa"
    ],
    "correctIndex": 0,
    "image": "/signs/p187_1.jpg"
  },
  {
    "id": 370,
    "pdfNum": 400,
    "prompt": "Umuyobozi wikinyabiziga aritegura kunyuraho ibumoso :",
    "options": [
      "nshobora kumunyuraho nyuze iburyo",
      "sinshobora kumunyura",
      "nshobora kumunyura nciye ibumoso ariko mbonye ko mfite umwanya uhagije",
      "Ntagisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 2,
    "image": "/signs/p187_2.jpg"
  },
  {
    "id": 371,
    "pdfNum": 401,
    "prompt": "Uhereye kuri ibi byapa habujijwe:",
    "options": [
      "Kunyuranaho kubinyabiziga bikururwa nibinyabiziga birengeje imitende ibiri ibumoso no kugendera kumuvuduko urengeje 70 km/h",
      "Kunyuranaho kubinyabiziga bikururwa cyangwa ibinyabiziga birengeje imitende ibiri ibumoso",
      "kugendera hejuru ya 70 km/h",
      "ntagisubizo cy’ukuri"
    ],
    "correctIndex": 0,
    "image": "/signs/p188_1.jpg"
  },
  {
    "id": 372,
    "pdfNum": 402,
    "prompt": "Ndashaka gupariki ikinyabiga iburyo kunzira y’abanyamaguru",
    "options": [
      "biremewe munsi yicyi cyapa",
      "biremewe imbere y’icyi cyapa",
      "birabujijweimbere n’inyuma yicyi cyapa",
      "nta gisubizo cy’ukuri kirimo"
    ],
    "correctIndex": 0,
    "image": "/signs/p189_1.jpg"
  },
  {
    "id": 373,
    "pdfNum": 403,
    "prompt": "Iki cyapa gisobanura iki?",
    "options": [
      "Guhagarara, aho abanyeshuri bambukira",
      "Hagarara akanya gato",
      "Ibindi binyabiziga bigomba kuguha inzira",
      "Gutanga umwanya ku bindi binyabiziga i buryo bwawe"
    ],
    "correctIndex": 1,
    "image": "/signs/p189_2.png"
  },
  {
    "id": 374,
    "pdfNum": 404,
    "prompt": "Iki cyapa gisobanura iki mu nkomane?",
    "options": [
      "Tanga inzira ku binyabiziga binini",
      "Gabanya umuvuduko uhe inzira abanyamaguru.",
      "Tanga inzira ku binyabiziga bigenda mu muhanda munini wegera",
      "Tanga inzira ku ibinyabiziga biturutse iburyo bwawe"
    ],
    "correctIndex": 2,
    "image": "/signs/p189_3.png"
  },
  {
    "id": 375,
    "pdfNum": 405,
    "prompt": "Iki cyapa gisobanura iki aho banyura bazengurutse?",
    "options": [
      "Tanga inzira ku binyabiziga biri mu muhanda munini",
      "Tanga inzira ku binyabiziga biturutse i bumoso",
      "Tanga inzira ku ma kamyo na za otobisi",
      "Ibinyabiziga byose uretse amapikipiki bigomba gutanga inzira."
    ],
    "correctIndex": 1,
    "image": "/signs/p190_1.png"
  },
  {
    "id": 376,
    "pdfNum": 406,
    "prompt": "Iki cyapa gisobanura iki?",
    "options": [
      "Komeza imbere gusa",
      "Aho kunyuranaho imbere",
      "Aho guhagarara umwanya munini",
      "Inzira y’ icyerekezo kimwe"
    ],
    "correctIndex": 0,
    "image": "/signs/p191_1.jpg"
  },
  {
    "id": 377,
    "pdfNum": 407,
    "prompt": "Iki cyapa gisobanura iki?",
    "options": [
      "Umuhanda urombereje w’ibice byinshi ibumoso",
      "Umuhanda uyoborejwe i bumoso",
      "Ibinyabiziga biturutse iburyo bifite uburenganzira bwo gutambuka mbere",
      "Kata i bumoso gusa"
    ],
    "correctIndex": 3,
    "image": "/signs/p191_2.jpg"
  },
  {
    "id": 378,
    "pdfNum": 408,
    "prompt": "Iki cyapa gisobanura iki?",
    "options": [
      "Kunyuranaho bikorerwa i buryo gusa",
      "Umuhanda uyoborejwe i buryo",
      "Kata i buryo gusa",
      "Umuhanda munini urasukira i bumoso"
    ],
    "correctIndex": 2,
    "image": "/signs/p192_1.jpg"
  },
  {
    "id": 379,
    "pdfNum": 409,
    "prompt": "Iki cyapa gisobanura iki?",
    "options": [
      "Birabujijwe gukata i buryo",
      "Tanga inzira ku bindi binyabiziga bigenda mu gihe ugiye gukatira iburyo",
      "Kata i buryo mu gihe nta bindi binyabiziga biturutse mu kindi cyerekezo",
      "Nta nkengero y’umuhanda yegutse iri i buryo"
    ],
    "correctIndex": 0,
    "image": "/signs/p192_2.jpg"
  },
  {
    "id": 380,
    "pdfNum": 8,
    "prompt": "Iki cyapa gisobanura iki?",
    "options": [
      "Ntihasohokerwa i bumoso mu nzira banyuramo bazengurutse",
      "Umuhanda udakomeza ibumoso",
      "Nta nkengero y’umuhanda yegutse iri ibumoso",
      "Birabujijwe gukata ibumoso"
    ],
    "correctIndex": 3,
    "image": "/signs/p193_1.jpg"
  },
  {
    "id": 381,
    "pdfNum": 410,
    "prompt": "Iki cyapa gisobanura iki ?",
    "options": [
      "Birabujijwe guhindukira",
      "Birabijijwe gusubira inyuma",
      "Umuhanda unyerera imbere",
      "Ntibyemewe kugendera mu byerekezo byombi"
    ],
    "correctIndex": 0,
    "image": "/signs/p193_2.jpg"
  },
  {
    "id": 382,
    "pdfNum": 411,
    "prompt": "Iki cyapa gisobanura iki ?",
    "options": [
      "Umuhanda urombereje w’ibice byinshi ku birometero 50",
      "Intera nto ntarengwa ya metero 50 hagati y’ibinyabiziga",
      "Umuvuduko urenga ibirometero 50 mu isaha",
      "Umuvuduko ntarengwa ugarukira ku birometero 50 mu isaha"
    ],
    "correctIndex": 3,
    "image": "/signs/p194_1.jpg"
  },
  {
    "id": 383,
    "pdfNum": 412,
    "prompt": "Iki cyapa gisobanura iki ?",
    "options": [
      "Birabujijwe ku binyabiziga bitwara abakozi ba leta",
      "Birabujijwe guhagara umwanya munini",
      "Birabujijwe ku binyabiziga by’abikorera ki giti cyabo",
      "Parikingi"
    ],
    "correctIndex": 1,
    "image": "/signs/p194_2.png"
  },
  {
    "id": 384,
    "pdfNum": 413,
    "prompt": "Iki cyapa gisobanura iki ?",
    "options": [
      "Aho guhagararwamo n’abanyamagare imbere",
      "Aho abana bagenewe kwiga gutwara amagare",
      "Inzira y’iminyamitende n’abanyamaguru itegetswe",
      "Abanyamagare bagomba kuva ku igare bakagendesha amaguru"
    ],
    "correctIndex": 2,
    "image": "/signs/p195_1.jpg"
  },
  {
    "id": 385,
    "pdfNum": 414,
    "prompt": "Iki cyapa gisobanura iki ?",
    "options": [
      "Uburemere ntarengwa bwemewe bwa toni 3",
      "Ntihanyurwa n’ibinyabiziga bigenewe gutwara ibicuruzwa",
      "Ntihanyurwa n’ibinyabiziga bifite imitambiko itatu",
      "Hanyurwa n’ibinyabiziga bifite imitambiko itatu gusa"
    ],
    "correctIndex": 1,
    "image": "/signs/p195_2.png"
  },
  {
    "id": 386,
    "pdfNum": 415,
    "prompt": "Iki cyapa gisobanura iki ?",
    "options": [
      "Inkomane banyuramo bazengurutse",
      "Biremewe guhindukira",
      "Inzira y’icyerekezo kimwe imbere",
      "Birabujijwe guhindukira"
    ],
    "correctIndex": 0,
    "image": "/signs/p196_1.png"
  },
  {
    "id": 387,
    "pdfNum": 416,
    "prompt": "Iki cyapa gisobanura iki ?",
    "options": [
      "Umuhanda ugabanijwemo ibisate bibiri",
      "Umuhanda ugabanijwemo ibisate bine",
      "Inzira y’icyerekezo kimwe",
      "Ukugendera mu muhanda ubisikanirwamo"
    ],
    "correctIndex": 3,
    "image": "/signs/p196_2.png"
  },
  {
    "id": 388,
    "pdfNum": 417,
    "prompt": "Iki cyapa gisobanura iki ?",
    "options": [
      "Umuhanda utaringaniye i buryo",
      "Akamanuko gashobora gutera ibyago",
      "Ahantu umuhanda umeze nabi",
      "Uguhinguka ku mwaro cyangwa ku nkombe"
    ],
    "correctIndex": 1,
    "image": "/signs/p197_1.png"
  },
  {
    "id": 389,
    "pdfNum": 418,
    "prompt": "Iki cyapa gisobanura iki ?",
    "options": [
      "Akazamuko gashinze cyane",
      "Umuhanda utaringaniye i bumoso",
      "Ahantu umuhanda umeze nabi",
      "Ahegereye utununga"
    ],
    "correctIndex": 0,
    "image": "/signs/p197_2.png"
  },
  {
    "id": 390,
    "pdfNum": 419,
    "prompt": "Iki cyapa gisobanura iki ?",
    "options": [
      "Akazamuko gashinze cyane",
      "Umuyaga w’intambike",
      "Uruhererekane rw’amakoni",
      "Umuhanda unyerera"
    ],
    "correctIndex": 3,
    "image": "/signs/p198_1.png"
  },
  {
    "id": 391,
    "pdfNum": 420,
    "prompt": "Iki cyapa gisobanura iki ?",
    "options": [
      "Abana",
      "Inzira y’abanyamaguru –Itegure guhagarara",
      "Ikibuga cy’imikinocy’abana",
      "Ikibuga cy’ imyidagaduro"
    ],
    "correctIndex": 0,
    "image": "/signs/p198_2.png"
  },
  {
    "id": 392,
    "pdfNum": 421,
    "prompt": "Iki cyapa gisobanura iki ?",
    "options": [
      "Isoko ry’amatungo",
      "Ivuriro ry’amatungo",
      "Uruzitiro rw’amatungo",
      "Akayira k’amatungo"
    ],
    "correctIndex": 3,
    "image": "/signs/p198_3.png"
  },
  {
    "id": 393,
    "pdfNum": 422,
    "prompt": "Mu byapa bikurikira , ni ikihe cyerekana umuhanda udakomeza:",
    "options": [
      "Icyapa C1",
      "Icyapa E14",
      "Icyapa C2a",
      "Icyapa B2a"
    ],
    "correctIndex": 1,
    "image": "/signs/p199_1.jpg"
  },
  {
    "id": 394,
    "pdfNum": 423,
    "prompt": "Iki cyapa gisobanura iki?",
    "options": [
      "Tanga inzira",
      "Icyago",
      "Icyerekezo kimwe",
      "Ntihanyurwa"
    ],
    "correctIndex": 0,
    "image": "/signs/p199_2.png"
  },
  {
    "id": 395,
    "pdfNum": 424,
    "prompt": "Muri ibi byapa bikurikira ni ikihe cyerekana ko umuyobozi ukibonye yemerewe gutambuka mbere y'abaturutse aho agana mu nzira ifunganye:",
    "options": [
      "Icyapa B6",
      "Icyapa A19",
      "Icyapa B3",
      "Icyapa A22a"
    ],
    "correctIndex": 0,
    "image": "/signs/p200_1.jpg"
  },
  {
    "id": 396,
    "pdfNum": 425,
    "prompt": "Iki cyapa:",
    "options": [
      "Aho banyura bazengurutse",
      "Cyerekana umuhanda w'ibisate bitatu",
      "Cyerekana ahegereye inkomane",
      "Ntagisuzo cy’ukuri kirimo"
    ],
    "correctIndex": 0,
    "image": "/signs/p201_1.png"
  },
  {
    "id": 397,
    "pdfNum": 426,
    "prompt": "Iki cyapa gisobanura iki?",
    "options": [
      "Hanyurwa mu cyerekezo kimwe",
      "Ntihanyurwa",
      "Umuhanda udakomeza",
      "Ntagisuzo cy’ukuri kirimo"
    ],
    "correctIndex": 1,
    "image": "/signs/p201_2.png"
  },
  {
    "id": 398,
    "pdfNum": 427,
    "prompt": "Ni ikihe icyapa gisobanura umuhanda w'icyerekezo kimwe:",
    "options": [
      "Icyapa D1a",
      "Icyapa E13a",
      "Icyapa C19",
      "Icyapa C1"
    ],
    "correctIndex": 1,
    "image": "/signs/p202_1.jpg"
  },
  {
    "id": 399,
    "pdfNum": 428,
    "prompt": "Iki cyapa gisobanura iki?",
    "options": [
      "Aho imihanda ihurira",
      "Inkomane y’aho umuhanda umwe urasukira iburyo",
      "Umuhanda udakomeza",
      "Nta gisubizo kirimo"
    ],
    "correctIndex": 3,
    "image": "/signs/p202_2.png"
  },
  {
    "id": 400,
    "pdfNum": 429,
    "prompt": "Iki cyapa gisobanura iki ?",
    "options": [
      "Iherezo ry’ umuhanda urombeje w’ibice byinshi",
      "Birabujijwe kunyura mu mu muhanda w’ ikindi cyerekezo",
      "Birabujijwe kunyuranaho",
      "Birabujijwe guhagara ku iteme"
    ],
    "correctIndex": 0,
    "image": "/signs/p203_1.png"
  },
  {
    "id": 401,
    "pdfNum": 430,
    "prompt": "Iki kimenyetso kiri mu muhanda kivuze iki?",
    "options": [
      "Biremewe kunyuranaho",
      "Umuyobozi abujijwe kukirenga",
      "Wegereye icyapa cyo guhagarara umwanya muto",
      "Umuhanda ufunganye"
    ],
    "correctIndex": 1,
    "image": "/signs/p203_2.jpg"
  },
  {
    "id": 402,
    "pdfNum": 431,
    "prompt": "Iki kimenyetso kiri mu muhanda kivuze iki ?",
    "options": [
      "Umuyobozi abujijwe kurenga umurongo wera ucagaguye cyeretse mugihe bitateza icyago",
      "Birabujijwe kunyuranaho",
      "Biremewe kunyuranaho ariko nturenge umurongo wera ucagaguye",
      "Birabujijwe gusubira inyuma"
    ],
    "correctIndex": 0,
    "image": "/signs/p204_1.jpg"
  },
  {
    "id": 403,
    "pdfNum": 432,
    "prompt": "Mu gihe utwaye ikinyabiziga uva kuri A ugana kuri B, Iki kimenyetso kiri mu muhanda kivuze iki ?",
    "options": [
      "Umuyobozi ashobora kurenga umurongo wera udacagaguye mugihe cyo guhindukira gusa",
      "Umuyobozi w’ikinyabiziga abujijwe kunyuranaho, uretse gusa abayobozi b’ibinyamitende nibo bashobora kurenga umurongo wera udacagaguye",
      "Umuyobozi w’ikinyabiziga abujijwe kunyuranaho arenze umurongo wera udacagaguye",
      "Umuyobozi w’ikinyabiziga ashobora kunyuranaho mu gihe bitateza icyago"
    ],
    "correctIndex": 3,
    "image": "/signs/p204_2.jpg"
  },
  {
    "id": 404,
    "pdfNum": 433,
    "prompt": "Mu gihe utwaye ikinyabiziga uva kuri A ugana kuri B, Iki kimenyetso kiri mu muhanda kivuze iki ?",
    "options": [
      "Umuyobozi w’ikinyabiziga ashobora kunyuranaho arenze umurongo wera udacagaguye",
      "Umuyobozi w’ikinyabiziga abujijwe kunyuranaho arenze imirongo yera",
      "Umuyobozi w’ikinyabiziga yemerewe kunyuranaho",
      "Abayobozi b’ibinyamitende gusa bemerewe kunyuranaho barenze umurongo wera udacagaguye"
    ],
    "correctIndex": 1,
    "image": "/signs/p205_1.jpg"
  }
];

export const QUESTIONS_BY_ID: Record<number, Question> = Object.fromEntries(
  QUESTIONS.map((q) => [q.id, q])
);

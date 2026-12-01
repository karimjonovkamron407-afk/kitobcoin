function buildSchools(maxNum, extra = []) {
  const out = [];
  for (let i = 1; i <= maxNum; i++) out.push(`${i}-maktab`);
  return out.concat(extra);
}

export const TASHKENT_REGION_DB = {
  'nurafshon shahri': {
    cities: ['Nurafshon', 'To‘ytepa', 'Oybek', 'Chig‘atoy', 'Kuchluk'],
    mahallas: [
      'Birlik MFY', 'Do‘stlik MFY', 'Mustaqillik MFY', 'Navro‘z MFY', 'Nurafshon MFY',
      'Obod MFY', 'Oybek MFY', 'Tinchlik MFY', 'Yangiobod MFY', 'Chig‘atoy MFY',
      'Kuchluk MFY', 'Muqimiy MFY', 'Qumariq MFY', 'Xalqobod MFY', 'Istiqlol MFY',
    ],
    streets: [
      'Toshkent yo‘li shoh ko‘chasi', 'Amir Temur ko‘chasi', 'Mustaqillik ko‘chasi', 'Oybek ko‘chasi',
      'Alisher Navoiy ko‘chasi', 'Bobur ko‘chasi', 'Yoshlik ko‘chasi', 'Nurafshon ko‘chasi',
      'Chig‘atoy ko‘chasi', 'Do‘stlik ko‘chasi',
    ],
    schools: buildSchools(22, [
      'Nurafshon shahridagi Prezident maktabi',
      'Nurafshon shahar ixtisoslashtirilgan maktab-internati (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      '14-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (14-IDUM)',
      'Nurafshon bolalar musiqa va san’at maktabi',
    ]),
  },
  'angren shahri': {
    cities: ['Angren', 'Yangiobod', 'Nurobod', 'Krasnogorsk', 'Jigariston', 'Dukent', 'Lashkarak'],
    mahallas: [
      '2/1-daha', '3/4-daha', '4/2-daha', '5/1-daha', '5/2-daha', '5/3-daha', '6/4-daha',
      'Bog‘i surx MFY', 'Dukent MFY', 'Geolog MFY', 'Grum MFY', 'Istiqlol MFY', 'Jigariston MFY',
      'Maydon MFY', 'Navgarzan MFY', 'Nurobod MFY', 'O‘zbekiston MFY', 'Qorabog‘ MFY',
      'Teshiktosh MFY', 'Yangiobod MFY', 'Krasnogorsk MFY', 'Lashkarak MFY', 'Baxtiyorlik MFY',
      'Samarchuk MFY', 'Mustaqillik MFY', 'Do‘stlik MFY', 'Obod MFY', 'Turkiston MFY',
    ],
    streets: [
      'Mustaqillik ko‘chasi', 'Chicherin ko‘chasi', 'Alisher Navoiy ko‘chasi', 'Bobur ko‘chasi',
      'Amir Temur ko‘chasi', 'Ibn Sino ko‘chasi', 'Beruniy ko‘chasi', 'Ohangaron yo‘li',
      'Geologlar ko‘chasi', 'Konchilar ko‘chasi', 'Yoshlik ko‘chasi', 'Dukent ko‘chasi',
    ],
    schools: buildSchools(44, [
      'Angren shahar ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      '21-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (21-IDUM)',
      '33-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (33-IDUM)',
      'Angren akademik litseyi',
      'Angren bolalar musiqa va san’at maktabi',
    ]),
  },
  'chirchiq shahri': {
    cities: ['Chirchiq', 'Troitsk'],
    mahallas: [
      '1-mikrorayon', '2-mikrorayon', '3-mikrorayon', '4-mikrorayon', '8-mikrorayon',
      '9-mikrorayon', '10-mikrorayon', 'Adolat MFY', 'Alisher Navoiy MFY', 'Azadbash MFY',
      'Bahor MFY', 'Bobur MFY', 'Do‘stlik MFY', 'Guliston MFY', 'Hamza MFY', 'Iftixor MFY',
      'Kimyogarlar MFY', 'Madaniyat MFY', 'Navro‘z MFY', 'Shodlik MFY', 'Tinchlik MFY',
      'Turon MFY', 'Yubileyniy MFY', 'Kibernetiklar MFY', 'Istiqlol MFY', 'Lomonosov MFY',
    ],
    streets: [
      'Amir Temur shoh ko‘chasi', 'Alisher Navoiy shoh ko‘chasi', 'Zakovat ko‘chasi',
      'Bobur ko‘chasi', 'B. Xmelnitskiy ko‘chasi', 'G‘alaba shoh ko‘chasi', 'Toshkent ko‘chasi',
      'Kimyogarlar ko‘chasi', 'Sportchilar ko‘chasi', 'Troitsk ko‘chasi', 'P. Mahmud ko‘chasi',
    ],
    schools: buildSchools(28, [
      'Chirchiq shahar ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      '8-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (8-IDUM)',
      '14-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (14-IDUM)',
      'Chirchiq olimpiya va paralimpiya sport maktab-internati',
      'ChDPU qoshidagi akademik litsey',
      'Chirchiq bolalar musiqa va san’at maktabi',
    ]),
  },
  'olmaliq shahri': {
    cities: ['Olmaliq'],
    mahallas: [
      '5/2-daha', '5/1-daha', 'Abbos MFY', 'Abdurahmon Jomiy MFY', 'Al-Xorazmiy MFY',
      'Beruniy MFY', 'Bo‘ston MFY', 'Do‘stlik MFY', 'Farhod MFY', 'Furqat MFY', 'Guliston MFY',
      'Ibn Sino MFY', 'Kamolot MFY', 'Metallurg MFY', 'Mustaqillik MFY', 'Navbahor MFY',
      'Navro‘z MFY', 'Oybek MFY', 'Tinchlik MFY', 'Ulug‘bek MFY', 'Yoshlik MFY', 'Ziyolilar MFY',
    ],
    streets: [
      'Amir Temur shoh ko‘chasi', 'Mirzo Ulug‘bek ko‘chasi', 'Mustaqillik ko‘chasi',
      'Alisher Navoiy ko‘chasi', 'Bobur ko‘chasi', 'Ibn Sino ko‘chasi', 'Metallurglar ko‘chasi',
      'Ehtirom ko‘chasi', 'Piskent yo‘li', 'Yoshlik ko‘chasi',
    ],
    schools: buildSchools(23, [
      'Olmaliq shahar ixtisoslashtirilgan maktabi (PIIMA)',
      '5-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (5-IDUM)',
      '16-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (16-IDUM)',
      '20-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (20-IDUM)',
      'MISiS Olmaliq filiali qoshidagi akademik litsey',
      'Olmaliq bolalar musiqa va san’at maktabi',
    ]),
  },
  'bekobod shahri': {
    cities: ['Bekobod'],
    mahallas: [
      '12-daha', '13-daha', '14-daha', '15-daha', 'Bobur MFY', 'Do‘stlik MFY', 'Farhod MFY',
      'Guliston MFY', 'Istiqlol MFY', 'Metallurg MFY', 'Mustaqillik MFY', 'Navro‘z MFY',
      'Paxtakor MFY', 'Sirdaryo MFY', 'Turon MFY', 'Shodlik MFY', 'Baxtli MFY',
    ],
    streets: [
      'Mustaqillik shoh ko‘chasi', 'Metallurglar ko‘chasi', 'Turon ko‘chasi', 'Ibn Sino ko‘chasi',
      'Sirdaryo ko‘chasi', 'Bobur ko‘chasi', 'Alisher Navoiy ko‘chasi', 'O‘zbekiston ko‘chasi',
    ],
    schools: buildSchools(18, [
      'Bekobod shahar ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      '5-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (5-IDUM)',
      '16-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (16-IDUM)',
      'Bekobod bolalar musiqa va san’at maktabi',
    ]),
  },
  'bekobod': {
    cities: ['Zafar', 'Dalvarzin', 'Turkiston', 'Bekobod tumani', 'Qiyot', 'Chanoq', 'Bobur'],
    mahallas: [
      'Dalvarzin MFY', 'Zafar MFY', 'Turkiston MFY', 'Qiyot MFY', 'Chanoq MFY', 'Jumali MFY',
      'Madaniyat MFY', 'O‘zbekiston MFY', 'Gulzor MFY', 'Paxtaobod MFY', 'Qorako‘z MFY', 'Yangi hayot MFY',
    ],
    streets: [
      'Zafar ko‘chasi', 'Dalvarzin ko‘chasi', 'Mustaqillik ko‘chasi', 'Amir Temur ko‘chasi',
      'Do‘stlik ko‘chasi', 'Navro‘z ko‘chasi', 'Turkiston ko‘chasi',
    ],
    schools: buildSchools(58, [
      'Bekobod tuman ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      '27-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (27-IDUM)',
    ]),
  },
  'yangiyol shahri': {
    cities: ['Yangiyo‘l'],
    mahallas: [
      'Baxt MFY', 'Bunyodkor MFY', 'Do‘stlik MFY', 'Fayzobod MFY', 'Ishonch MFY',
      'Kamolot MFY', 'Mustaqillik MFY', 'Navro‘z MFY', 'Olmaota MFY', 'Oltinobod MFY',
      'Ramadon MFY', 'Samarqand MFY', 'Turkiston MFY', 'Yangiobod MFY', 'Mezon MFY', 'Sabo MFY',
    ],
    streets: [
      'Samarqand ko‘chasi', 'Mustaqillik ko‘chasi', 'Toshkent shoh ko‘chasi', 'Amir Temur ko‘chasi',
      'Alisher Navoiy ko‘chasi', 'Charxpalak ko‘chasi', 'Yoshlik ko‘chasi', 'Fayzobod ko‘chasi',
    ],
    schools: buildSchools(13, [
      'Yangiyo‘l shahar ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      '10-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (10-IDUM)',
      'Yangiyo‘l bolalar musiqa va san’at maktabi',
    ]),
  },
  'yangiyol': {
    cities: ['Gulbahor', 'Niyozbosh', 'Xalqobod', 'Sho‘ralisoy', 'Qovunchi', 'Eski Qovunchi'],
    mahallas: [
      'Gulbahor MFY', 'Niyozbosh MFY', 'Xalqobod MFY', 'Sho‘ralisoy MFY', 'Qovunchi MFY',
      'Eski Qovunchi MFY', 'Madaniyat MFY', 'Mirishkor MFY', 'Navbahor MFY', 'Tinchlik MFY', 'Yuksalish MFY',
    ],
    streets: [
      'Gulbahor shoh ko‘chasi', 'M-39 Toshkent-Termiz yo‘li', 'Niyozbosh ko‘chasi',
      'Mustaqillik ko‘chasi', 'Do‘stlik ko‘chasi', 'Xalqobod ko‘chasi',
    ],
    schools: buildSchools(55, [
      'Yangiyo‘l tuman ixtisoslashtirilgan maktabi (PIIMA)',
      '1-IDUM (Gulbahor)',
      '23-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (23-IDUM)',
    ]),
  },
  'ohangaron shahri': {
    cities: ['Ohangaron'],
    mahallas: [
      '1-mikrorayon', '2-mikrorayon', '3-mikrorayon', 'Birlik MFY', 'Do‘stlik MFY',
      'Mustaqillik MFY', 'Navro‘z MFY', 'Nurobod MFY', 'Ohangaron MFY', 'Yangiobod MFY', 'Adolat MFY',
    ],
    streets: [
      'Amir Temur shoh ko‘chasi', 'Mustaqillik ko‘chasi', 'Ohangaron shoh ko‘chasi',
      'Alisher Navoiy ko‘chasi', 'Bobur ko‘chasi', 'O‘zbekiston ko‘chasi',
    ],
    schools: buildSchools(10, [
      'Ohangaron shahar ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      'Ohangaron bolalar musiqa va san’at maktabi',
    ]),
  },
  'ohangaron': {
    cities: ['Telov', 'Eyvalak', 'Qurama', 'O‘zbekiston', 'Nurobod', 'Susam', 'Ovjazsoy'],
    mahallas: [
      'Telov MFY', 'Eyvalak MFY', 'Qurama MFY', 'Susam MFY', 'Ovjazsoy MFY',
      'Ubaydulla MFY', 'G‘allaquduq MFY', 'Qoraqalpoq MFY', 'Yangi hayot MFY', 'Shodmalik MFY',
    ],
    streets: [
      'Qurama ko‘chasi', 'Telov ko‘chasi', 'Ohangaron-Olmaliq yo‘li', 'Do‘stlik ko‘chasi', 'Navro‘z ko‘chasi',
    ],
    schools: buildSchools(52, [
      'Ohangaron tuman ixtisoslashtirilgan maktabi (PIIMA)',
      '15-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (15-IDUM)',
    ]),
  },
  'bostonliq': {
    cities: ['G‘azalkent', 'Chorvoq', 'Xo‘jakent', 'Burchmulla', 'Sijjak', 'Nanay', 'Chimyon', 'Iskandar', 'Qoronqul', 'Soyliq', 'Qizilsuv'],
    mahallas: [
      'Bog‘iston MFY', 'Burchmulla MFY', 'Chorvoq MFY', 'Do‘stlik MFY', 'G‘azalkent MFY',
      'Iskandar MFY', 'Nanay MFY', 'Oqtosh MFY', 'Qoronqul MFY', 'Sijjak MFY', 'Soyliq MFY',
      'Xo‘jakent MFY', 'Yangiobod MFY', 'Chimyon MFY', 'Qizilsuv MFY', 'Pargos MFY', 'Xondayliq MFY',
    ],
    streets: [
      'Ibn Sino ko‘chasi', 'Mustaqillik ko‘chasi', 'Amir Temur ko‘chasi', 'Chorvoq ko‘chasi',
      'Chimyon yo‘li', 'Xo‘jakent ko‘chasi', 'Burchmulla ko‘chasi', 'Oqtosh ko‘chasi', 'Bobur ko‘chasi',
    ],
    schools: buildSchools(54, [
      'Bo‘stonliq tuman ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      '18-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (18-IDUM)',
      'G‘azalkent bolalar musiqa va san’at maktabi',
    ]),
  },
  'qibray': {
    cities: ['Qibray', 'Salar', 'Tuzel', 'Unqo‘rg‘on', 'Baytqo‘rg‘on', 'Arg‘in', 'Do‘rmon', 'Madaniyat', 'Chinobod', 'Geofizika', 'Yangiobod'],
    mahallas: [
      'Alisher Navoiy MFY', 'Arg‘in MFY', 'Baytqo‘rg‘on MFY', 'Bobur MFY', 'Chinobod MFY',
      'Do‘rmon MFY', 'Guliston MFY', 'Qipchoq MFY', 'Madaniyat MFY', 'Navro‘z MFY',
      'Nurafshon MFY', 'Salar MFY', 'Tuzel MFY', 'Unqo‘rg‘on MFY', 'Yangiobod MFY',
      'O‘ngqo‘rg‘on MFY', 'Geofizika MFY', 'Toshkent MFY', 'May MFY',
    ],
    streets: [
      'Alisher Navoiy ko‘chasi', 'Mustaqillik ko‘chasi', 'Universitet ko‘chasi', 'Salar ko‘chasi',
      'Do‘rmon yo‘li', 'Baytqo‘rg‘on ko‘chasi', 'Arg‘in ko‘chasi', 'Bobur ko‘chasi', 'Tuzel ko‘chasi',
    ],
    schools: buildSchools(48, [
      'Qibray tuman ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      '27-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (27-IDUM)',
      'Toshkent davlat agrar universiteti akademik litseyi',
      'Qibray bolalar musiqa va san’at maktabi',
    ]),
  },
  'parkent': {
    cities: ['Parkent', 'Zarkent', 'So‘qoq', 'Kumushkon', 'Nomdanak', 'Boshqizilsoy', 'Changi', 'Qoraqalpoq', 'Hisorak', 'Nevich'],
    mahallas: [
      'Boshqizilsoy MFY', 'Changi MFY', 'Do‘stlik MFY', 'Kumushkon MFY', 'Markaziy MFY',
      'Nomdanak MFY', 'Qizilto‘g‘ MFY', 'Qoraqalpoq MFY', 'So‘qoq MFY', 'Zarkent MFY',
      'Hisorak MFY', 'Nevich MFY', 'Oydin MFY', 'Gulbog‘ MFY', 'Soylbo‘yi MFY',
    ],
    streets: [
      'Alisher Navoiy ko‘chasi', 'Mustaqillik ko‘chasi', 'Amir Temur ko‘chasi', 'So‘qoq ko‘chasi',
      'Zarkent ko‘chasi', 'Kumushkon ko‘chasi', 'Boshqizilsoy ko‘chasi', 'Nomdanak ko‘chasi',
    ],
    schools: buildSchools(54, [
      'Parkent tuman ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      '5-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (5-IDUM)',
      'Parkent bolalar musiqa va san’at maktabi',
    ]),
  },
  'zangiota': {
    cities: ['Eshonguzar', 'Zangiota', 'Nazarbek', 'Erkin', 'Xonobod', 'O‘rtaovul', 'Turkiston', 'Bo‘zsuv', 'Tarnov', 'Quyoshli'],
    mahallas: [
      'Bog‘zor MFY', 'Bunyodkor MFY', 'Chig‘atoy MFY', 'Erkin MFY', 'Eshonguzar MFY',
      'Harakat MFY', 'Nazarbek MFY', 'O‘rtaovul MFY', 'Quyoshli MFY', 'Tarnov MFY',
      'Turkiston MFY', 'Xonobod MFY', 'Zangiota MFY', 'O‘zgarish MFY', 'Qatortol MFY', 'Ittifoq MFY',
    ],
    streets: [
      'Mustaqillik ko‘chasi', 'Zangiota ko‘chasi', 'Nazarbek ko‘chasi', 'Eshonguzar ko‘chasi',
      'Toshkent halqa avtomobil yo‘li (THAY)', 'M-39 yo‘li', 'Turkiston ko‘chasi', 'Erkin ko‘chasi',
    ],
    schools: buildSchools(44, [
      'Zangiota tuman ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      '14-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (14-IDUM)',
      'Zangiota bolalar musiqa va san’at maktabi',
    ]),
  },
  'toshkent': {
    cities: ['Keles', 'Ko‘ksaroy', 'Qorasaroy', 'Kenes', 'Hasanboy', 'Choshtepa', 'Sabzavot', 'Uch Qahramon', 'Diydor', 'Qizg‘aldoq'],
    mahallas: [
      'Ahillik MFY', 'Chig‘atoy MFY', 'Do‘stlik MFY', 'Hasanboy MFY', 'Keles MFY',
      'Ko‘ksaroy MFY', 'Navro‘z MFY', 'Sabzavot MFY', 'Tinchlik MFY', 'Uch Qahramon MFY',
      'Yangiobod MFY', 'Kenes MFY', 'Qorasaroy MFY', 'Oltintepa MFY', 'G‘ishtko‘prik MFY',
    ],
    streets: [
      'Keles yo‘li', 'Amir Temur ko‘chasi', 'Alisher Navoiy ko‘chasi', 'Mustaqillik ko‘chasi',
      'Ko‘ksaroy ko‘chasi', 'Hasanboy ko‘chasi', 'Uch Qahramon ko‘chasi', 'Sabzavot ko‘chasi',
    ],
    schools: buildSchools(34, [
      'Toshkent tuman ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      '18-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (18-IDUM)',
      'Keles bolalar musiqa va san’at maktabi',
    ]),
  },
  'chinoz': {
    cities: ['Chinoz', 'Olmazor', 'Yallama', 'Eski Toshkent', 'Paxta', 'Sutbuloq', 'Afg‘on'],
    mahallas: [
      'Birlik MFY', 'Chinoz MFY', 'Do‘stlik MFY', 'Eski Toshkent MFY', 'Olmazor MFY',
      'Paxta MFY', 'Sirdaryo MFY', 'Yallama MFY', 'Sutbuloq MFY', 'Birlik-2 MFY', 'Guliston MFY',
    ],
    streets: [
      'Shofayzi ko‘chasi', 'Mustaqillik ko‘chasi', 'Amir Temur ko‘chasi', 'M-39 Toshkent-Termiz yo‘li',
      'Yallama ko‘chasi', 'Olmazor ko‘chasi', 'Sirdaryo ko‘chasi',
    ],
    schools: buildSchools(46, [
      'Chinoz tuman ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      '40-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (40-IDUM)',
    ]),
  },
  'boka': {
    cities: ['Bo‘ka', 'Chig‘atoy', 'Qorako‘yli', 'Ko‘ko‘rol', 'Ravat', 'Samarqand'],
    mahallas: [
      'Bo‘ka MFY', 'Chig‘atoy MFY', 'Do‘stlik MFY', 'Ko‘ko‘rol MFY', 'Navro‘z MFY',
      'Qorako‘yli MFY', 'Ravat MFY', 'Samarqand MFY', 'Yangiqo‘rg‘on MFY', 'Bog‘iston MFY',
    ],
    streets: [
      'O‘zbekiston ko‘chasi', 'Amir Temur ko‘chasi', 'Mustaqillik ko‘chasi', 'Bobur ko‘chasi',
      'Bo‘ka-Bekobod yo‘li', 'Navoiy ko‘chasi',
    ],
    schools: buildSchools(54, [
      'Bo‘ka tuman ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      '22-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (22-IDUM)',
    ]),
  },
  'piskent': {
    cities: ['Piskent', 'Murodali', 'Oqtom', 'Said', 'Kirov', 'Mo‘minobod'],
    mahallas: [
      'Birlik MFY', 'Do‘stlik MFY', 'Lolaariq MFY', 'Murodali MFY', 'Oqtom MFY',
      'Piskent MFY', 'Said MFY', 'Mo‘minobod MFY', 'Guliston MFY', 'Navro‘z MFY',
    ],
    streets: [
      'Amir Temur ko‘chasi', 'Mustaqillik ko‘chasi', 'Piskent-Nurafshon yo‘li',
      'Alisher Navoiy ko‘chasi', 'Lolaariq ko‘chasi', 'Do‘stlik ko‘chasi',
    ],
    schools: buildSchools(42, [
      'Piskent tuman ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      '7-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (7-IDUM)',
    ]),
  },
  'oqqorgon': {
    cities: ['Oqqo‘rg‘on', 'Alimkent', 'Hosildor', 'Hamzaobod', 'Qahramon', 'Oytamg‘ali'],
    mahallas: [
      'Alimkent MFY', 'Do‘stlik MFY', 'Hamzaobod MFY', 'Hosildor MFY', 'Oqqo‘rg‘on MFY',
      'Qahramon MFY', 'Oytamg‘ali MFY', 'Zarbdor MFY', 'Sultonobod MFY', 'Tinchlik MFY',
    ],
    streets: [
      'O‘zbekiston ko‘chasi', 'Mustaqillik ko‘chasi', 'Amir Temur ko‘chasi', 'Alimkent ko‘chasi',
      'Bobur ko‘chasi', 'Navro‘z ko‘chasi',
    ],
    schools: buildSchools(49, [
      'Oqqo‘rg‘on tuman ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      '19-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (19-IDUM)',
    ]),
  },
  'orta chirchiq': {
    cities: ['Qorasuv', 'Tuyabo‘g‘iz', 'Kuchluk', 'Yangi hayot', 'Uyshun', 'Qumovul', 'Navoiy'],
    mahallas: [
      'Do‘stlik MFY', 'Kuchluk MFY', 'Navro‘z MFY', 'Qorasuv MFY', 'Tuyabo‘g‘iz MFY',
      'Uyshun MFY', 'Qumovul MFY', 'Yangi hayot MFY', 'Paxtaobod MFY', 'Mustaqillik MFY',
    ],
    streets: [
      'Nurafshon-Toshkent yo‘li', 'Qorasuv ko‘chasi', 'Mustaqillik ko‘chasi',
      'Tuyabo‘g‘iz ko‘chasi', 'Do‘stlik ko‘chasi', 'Uyshun ko‘chasi',
    ],
    schools: buildSchools(72, [
      'O‘rta Chirchiq tuman ixtisoslashtirilgan maktabi (PIIMA)',
      '3-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (3-IDUM)',
      '34-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (34-IDUM)',
    ]),
  },
  'yuqori chirchiq': {
    cities: ['Yangibozor', 'Bordonko‘l', 'Jumabozor', 'Kavardon', 'Saksonota', 'Surankent'],
    mahallas: [
      'Bordonko‘l MFY', 'Jumabozor MFY', 'Kavardon MFY', 'Saksonota MFY', 'Yangibozor MFY',
      'Surankent MFY', 'Iykota MFY', 'Do‘stlik MFY', 'Guliston MFY', 'Tinchlik MFY',
    ],
    streets: [
      'Mustaqillik ko‘chasi', 'Yangibozor ko‘chasi', 'Amir Temur ko‘chasi',
      'Jumabozor ko‘chasi', 'Kavardon ko‘chasi', 'Parkent yo‘li',
    ],
    schools: buildSchools(41, [
      'Yuqori Chirchiq tuman ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      '20-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (20-IDUM)',
    ]),
  },
  'quyi chirchiq': {
    cities: ['Do‘stobod', 'Surum', 'Beruniy', 'Paxtakor', 'Oydinobod', 'Qo‘rg‘oncha'],
    mahallas: [
      'Beruniy MFY', 'Do‘stobod MFY', 'Oydinobod MFY', 'Paxtakor MFY', 'Surum MFY',
      'Qo‘rg‘oncha MFY', 'Toshloq MFY', 'Gulzor MFY', 'Istiqlol MFY', 'Navro‘z MFY',
    ],
    streets: [
      'Mustaqillik ko‘chasi', 'Do‘stobod ko‘chasi', 'Beruniy ko‘chasi',
      'Alisher Navoiy ko‘chasi', 'Paxtakor ko‘chasi',
    ],
    schools: buildSchools(50, [
      'Quyi Chirchiq tuman ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      '25-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (25-IDUM)',
    ]),
  },
};

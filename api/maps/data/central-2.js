function buildSchools(maxNum, extra = []) {
  const out = [];
  for (let i = 1; i <= maxNum; i++) out.push(`${i}-maktab`);
  return out.concat(extra);
}

export const CENTRAL_EAST_DB = {
  // ==================== JIZZAX VILOYATI (13) ====================
  'jizzax shahri': {
    cities: ['Jizzax', 'Ravalliq', 'Sangzor'],
    mahallas: [
      'Alisher Navoiy MFY', 'Bobur MFY', 'Do‘stlik MFY', 'Hamid Olimjon MFY', 'Ittifoq MFY',
      'Jizzaxlik MFY', 'Kimyogar MFY', 'Madaniyat MFY', 'O‘ratepalik MFY', 'Olmazor MFY',
      'Sangzor MFY', 'Shodlik MFY', 'Toshloq MFY', 'Zargarlik MFY', 'Zilol MFY',
      'Xalqobod MFY', 'Qaliya MFY', 'Sayiljoyi MFY', 'Ravalliq MFY',
    ],
    streets: [
      'Sharof Rashidov shoh ko‘chasi', 'Islom Karimov ko‘chasi', 'Mustaqillik ko‘chasi',
      'Hamid Olimjon ko‘chasi', 'Toshkent ko‘chasi', 'O‘zbekiston ko‘chasi', 'Zilol ko‘chasi',
    ],
    schools: buildSchools(31, [
      'Jizzax shahridagi Prezident maktabi',
      'Hamid Olimjon va Zulfiya nomidagi ijod maktabi',
      'Jizzax shahar 1-sonli ixtisoslashtirilgan maktab-internati (PIIMA)',
      'Jizzax shahar 2-sonli ixtisoslashtirilgan maktab (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      '22-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (22-IDUM)',
      '29-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (29-IDUM)',
      'JDPU qoshidagi akademik litsey',
      'JizPI qoshidagi akademik litsey',
      'Jizzax olimpiya va paralimpiya sport maktab-internati',
      'Jizzax bolalar musiqa va san’at maktabi',
    ]),
  },
  'arnasoy': {
    cities: ['G‘oliblar', 'Chinoz', 'Bo‘ston', 'Oltin Vodiy', 'Do‘stlik'],
    mahallas: ['Bo‘ston MFY', 'G‘oliblar MFY', 'Oltin Vodiy MFY', 'Do‘stlik MFY', 'Zarafshon MFY'],
    streets: ['G‘oliblar ko‘chasi', 'Mustaqillik ko‘chasi', 'Navoiy ko‘chasi'],
    schools: buildSchools(22, [
      'Arnasoy tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'baxmal': {
    cities: ['O‘smat', 'Baxmal', 'Mo‘g‘ol', 'Novqa', 'Tongotar', 'Barlos'],
    mahallas: ['Baxmal MFY', 'Mo‘g‘ol MFY', 'Novqa MFY', 'O‘smat MFY', 'Tongotar MFY', 'Barlos MFY', 'Alamli MFY'],
    streets: ['O‘smat ko‘chasi', 'Mustaqillik ko‘chasi', 'Navoiy ko‘chasi', 'Baxmal yo‘li'],
    schools: buildSchools(78, [
      'Baxmal tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'dostlik': {
    cities: ['Do‘stlik', 'Manas', 'Navro‘z', 'Qahramon', 'Saritepa'],
    mahallas: ['Do‘stlik MFY', 'Manas MFY', 'Navro‘z MFY', 'Qahramon MFY', 'Saritepa MFY'],
    streets: ['Do‘stlik shoh ko‘chasi', 'Mustaqillik ko‘chasi', 'Navoiy ko‘chasi'],
    schools: buildSchools(20, [
      'Do‘stlik tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'forish': {
    cities: ['Yangiqishloq', 'Bog‘don', 'Uchma', 'Osmonsoy', 'Garasha', 'Uxum'],
    mahallas: ['Bog‘don MFY', 'Garasha MFY', 'Osmonsoy MFY', 'Uchma MFY', 'Yangiqishloq MFY', 'Uxum MFY', 'Qizilqum MFY'],
    streets: ['Bog‘don ko‘chasi', 'Mustaqillik ko‘chasi', 'Yangiqishloq ko‘chasi'],
    schools: buildSchools(62, [
      'Forish tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'gallaorol': {
    cities: ['G‘allaorol', 'Marjonbuloq', 'Koytosh', 'Buloqboshi', 'Lalmikor', 'Baxmalsoy'],
    mahallas: ['Buloqboshi MFY', 'G‘allaorol MFY', 'Koytosh MFY', 'Lalmikor MFY', 'Marjonbuloq MFY', 'Olimlar MFY'],
    streets: ['Mustaqillik ko‘chasi', 'G‘allaorol ko‘chasi', 'Samarqand yo‘li', 'Navoiy ko‘chasi'],
    schools: buildSchools(90, [
      'G‘allaorol tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      'G‘allaorol bolalar musiqa va san’at maktabi',
    ]),
  },
  'mirzachol': {
    cities: ['Gagarin', 'Paxtakor', 'Bog‘bon', 'G‘alaba', 'Toshkent'],
    mahallas: ['Bog‘bon MFY', 'G‘alaba MFY', 'Gagarin MFY', 'Mustaqillik MFY', 'Toshkent MFY'],
    streets: ['O‘zbekiston ko‘chasi', 'Gagarin ko‘chasi', 'Mustaqillik ko‘chasi'],
    schools: buildSchools(20, [
      'Mirzacho‘l tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'paxtakor': {
    cities: ['Paxtakor', 'Mingchinor', 'Buyuk Ipak Yo‘li', 'Chamanzor', 'Olmazor'],
    mahallas: ['Buyuk Ipak Yo‘li MFY', 'Chamanzor MFY', 'Mingchinor MFY', 'Paxtakor MFY', 'Olmazor MFY'],
    streets: ['Paxtakor ko‘chasi', 'Mustaqillik ko‘chasi', 'Navoiy ko‘chasi'],
    schools: buildSchools(22, [
      'Paxtakor tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'sharof rashidov': {
    cities: ['Uchtepa', 'Kuyovboshi', 'Qangli', 'Sovungarlik', 'Mulkanlik', 'Kultepa'],
    mahallas: ['Kuyovboshi MFY', 'Mulkanlik MFY', 'Qangli MFY', 'Sovungarlik MFY', 'Uchtepa MFY', 'Kultepa MFY', 'Paxtaobod MFY'],
    streets: ['Sharof Rashidov ko‘chasi', 'Uchtepa ko‘chasi', 'Mustaqillik ko‘chasi', 'Jizzax yo‘li'],
    schools: buildSchools(55, [
      'Sharof Rashidov tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'yangiobod': {
    cities: ['Balandchaqir', 'Sarmich', 'Xovos', 'Sovot', 'Havotog‘'],
    mahallas: ['Balandchaqir MFY', 'Sarmich MFY', 'Sovot MFY', 'Havotog‘ MFY'],
    streets: ['Balandchaqir ko‘chasi', 'Mustaqillik ko‘chasi', 'Navoiy ko‘chasi'],
    schools: buildSchools(18, [
      'Yangiobod tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'zafarobod': {
    cities: ['Zafarobod', 'Chimqo‘rg‘on', 'Pistalikent', 'Yorug‘lik', 'Birlik'],
    mahallas: ['Chimqo‘rg‘on MFY', 'Pistalikent MFY', 'Yorug‘lik MFY', 'Zafarobod MFY', 'Birlik MFY'],
    streets: ['Zafarobod ko‘chasi', 'Mustaqillik ko‘chasi', 'Do‘stlik ko‘chasi'],
    schools: buildSchools(20, [
      'Zafarobod tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'zarbdor': {
    cities: ['Zarbdor', 'Bo‘ston', 'Andijon', 'Oqar', 'Lalmikor', 'Sharq Yulduzi'],
    mahallas: ['Andijon MFY', 'Bo‘ston MFY', 'Oqar MFY', 'Zarbdor MFY', 'Sharq Yulduzi MFY'],
    streets: ['Zarbdor ko‘chasi', 'Mustaqillik ko‘chasi', 'Bo‘ston ko‘chasi'],
    schools: buildSchools(34, [
      'Zarbdor tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'zomin': {
    cities: ['Zomin', 'Dashtobod', 'Duoba', 'Pshag‘or', 'Yettikechuv', 'Qizilcha', 'Laylakuya'],
    mahallas: ['Dashtobod MFY', 'Duoba MFY', 'Pshag‘or MFY', 'Qizilcha MFY', 'Yettikechuv MFY', 'Zomin MFY', 'Laylakuya MFY'],
    streets: ['Mustaqillik ko‘chasi', 'Zomin shoh ko‘chasi', 'Dashtobod ko‘chasi', 'Duoba yo‘li'],
    schools: buildSchools(68, [
      'Zomin tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      'Zomin bolalar musiqa va san’at maktabi',
    ]),
  },

  // ==================== SIRDARYO VILOYATI (11) ====================
  'guliston shahri': {
    cities: ['Guliston', 'Ulug‘obod'],
    mahallas: [
      '1-mavze', '2-mavze', '3-mavze', '4-mavze', 'Bahor MFY', 'Bo‘ston MFY',
      'Do‘stlik MFY', 'Madaniyat MFY', 'Namuna MFY', 'Shodlik MFY', 'Taraqqiyot MFY',
      'Ulug‘obod MFY', 'Sayqal MFY', 'Navbahor MFY', 'Bog‘ishamol MFY',
    ],
    streets: [
      'O‘zbekiston shoh ko‘chasi', 'Sayxun ko‘chasi', 'Islom Karimov ko‘chasi',
      'Alisher Navoiy ko‘chasi', 'Do‘stlik ko‘chasi', 'Mustaqillik ko‘chasi', 'Xondamir ko‘chasi',
    ],
    schools: buildSchools(18, [
      'Guliston shahridagi Prezident maktabi',
      'Halima Xudoyberdiyeva nomidagi ijod maktabi',
      'Guliston shahar ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      '8-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (8-IDUM)',
      'GulDU qoshidagi akademik litsey',
      'Guliston olimpiya va paralimpiya sport maktab-internati',
      'Guliston bolalar musiqa va san’at maktabi',
    ]),
  },
  'shirin shahri': {
    cities: ['Shirin', 'Farhod', 'Bunyodkor', 'Nurobod'],
    mahallas: ['Amir Temur MFY', 'Bunyodkor MFY', 'Do‘stlik MFY', 'Farhod MFY', 'Nurobod MFY', 'Vatanparvar MFY'],
    streets: ['Energetiklar ko‘chasi', 'Amir Temur ko‘chasi', 'Mustaqillik ko‘chasi', 'Farhod ko‘chasi'],
    schools: buildSchools(6, [
      'Shirin shahar ixtisoslashtirilgan maktabi (PIIMA)',
      'Shirin bolalar musiqa va san’at maktabi',
    ]),
  },
  'yangiyer shahri': {
    cities: ['Yangiyer', 'Shodlik', 'Navro‘zobod'],
    mahallas: ['Abdurahmon Jomiy MFY', 'Bobur MFY', 'Ma’rifat MFY', 'Navro‘zobod MFY', 'Shodlik MFY', 'Tinchlik MFY', 'Binokor MFY'],
    streets: ['Mustaqillik ko‘chasi', 'Toshkent ko‘chasi', 'Abdurahmon Jomiy ko‘chasi', 'Bobur ko‘chasi'],
    schools: buildSchools(12, [
      'Yangiyer shahar ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      'Yangiyer bolalar musiqa va san’at maktabi',
    ]),
  },
  'boyovut': {
    cities: ['Boyovut', 'Do‘stlik', 'Sarmich', 'Alisher Navoiy', 'Mirzacho‘l', 'Dehqonobod'],
    mahallas: ['Boyovut MFY', 'Do‘stlik MFY', 'Mirzacho‘l MFY', 'Sarmich MFY', 'Dehqonobod MFY', 'Madaniyat MFY'],
    streets: ['Boyovut ko‘chasi', 'Mustaqillik ko‘chasi', 'Alisher Navoiy ko‘chasi'],
    schools: buildSchools(55, [
      'Boyovut tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'guliston': {
    cities: ['Dehqonobod', 'Beshbuloq', 'Chortoq', 'Sohibkor', 'Zarbdor'],
    mahallas: ['Dehqonobod MFY', 'Beshbuloq MFY', 'Chortoq MFY', 'Sohibkor MFY', 'Zarbdor MFY', 'Oltintepa MFY'],
    streets: ['Dehqonobod ko‘chasi', 'Mustaqillik ko‘chasi', 'Do‘stlik ko‘chasi'],
    schools: buildSchools(33, [
      'Guliston tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'mirzaobod': {
    cities: ['Navro‘z', 'Toshkent', 'Mehnatobod', 'Oqoltin', 'Bog‘iston'],
    mahallas: ['Mehnatobod MFY', 'Navro‘z MFY', 'Oqoltin MFY', 'Toshkent MFY', 'Bog‘iston MFY'],
    streets: ['Navro‘z ko‘chasi', 'Mustaqillik ko‘chasi', 'Toshkent ko‘chasi'],
    schools: buildSchools(35, [
      'Mirzaobod tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'oqoltin': {
    cities: ['Sardoba', 'Farg‘ona', 'Andijon', 'Shodlik', 'Ko‘rkam diyor'],
    mahallas: ['Andijon MFY', 'Farg‘ona MFY', 'Sardoba MFY', 'Shodlik MFY', 'Ko‘rkam diyor MFY'],
    streets: ['Sardoba ko‘chasi', 'Mustaqillik ko‘chasi', 'Farg‘ona ko‘chasi'],
    schools: buildSchools(18, [
      'Oqoltin tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'sardoba': {
    cities: ['Paxtaobod', 'Qo‘rg‘ontepa', 'Do‘stlik', 'Yurtdosh', 'Birlik'],
    mahallas: ['Do‘stlik MFY', 'Paxtaobod MFY', 'Qo‘rg‘ontepa MFY', 'Yurtdosh MFY', 'Birlik MFY'],
    streets: ['Paxtaobod ko‘chasi', 'Mustaqillik ko‘chasi', 'Do‘stlik ko‘chasi'],
    schools: buildSchools(22, [
      'Sardoba tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'sayxunobod': {
    cities: ['Sayxun', 'Paxtaobod', 'Nurota', 'Baxmal', 'Shodlik'],
    mahallas: ['Baxmal MFY', 'Nurota MFY', 'Paxtaobod MFY', 'Sayxun MFY', 'Shodlik MFY'],
    streets: ['Sayxun ko‘chasi', 'Mustaqillik ko‘chasi', 'Navoiy ko‘chasi'],
    schools: buildSchools(42, [
      'Sayxunobod tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'sirdaryo': {
    cities: ['Sirdaryo', 'Baxt', 'Malik', 'Sindorobod', 'Sholikor', 'Ziyokor'],
    mahallas: ['Baxt MFY', 'Malik MFY', 'Sholikor MFY', 'Sindorobod MFY', 'Sirdaryo MFY', 'Ziyokor MFY'],
    streets: ['O‘zbekiston ko‘chasi', 'Sirdaryo ko‘chasi', 'Baxt ko‘chasi', 'Mustaqillik ko‘chasi'],
    schools: buildSchools(45, [
      'Sirdaryo tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      'Sirdaryo bolalar musiqa va san’at maktabi',
    ]),
  },
  'xovos': {
    cities: ['Xovos', 'Farhod', 'Gulbahor', 'Binokor', 'Zamin', 'Qahramon'],
    mahallas: ['Binokor MFY', 'Farhod MFY', 'Gulbahor MFY', 'Xovos MFY', 'Zamin MFY', 'Qahramon MFY'],
    streets: ['Xovos ko‘chasi', 'Temiryo‘lchilar ko‘chasi', 'Mustaqillik ko‘chasi', 'Gulbahor ko‘chasi'],
    schools: buildSchools(31, [
      'Xovos tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
};

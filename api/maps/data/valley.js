function buildSchools(maxNum, extra = []) {
  const out = [];
  for (let i = 1; i <= maxNum; i++) out.push(`${i}-maktab`);
  return out.concat(extra);
}

export const VALLEY_DB = {
  // ==================== FARG'ONA VILOYATI (19) ====================
  'fargona shahri': {
    cities: ['Farg‘ona', 'Kirguli', 'Jo‘ydam', 'Aeroport', 'Yangi asr'],
    mahallas: [
      'Aeroport MFY', 'Al-Farg‘oniy MFY', 'Beshbola MFY', 'Bobur MFY', 'Do‘stlik MFY',
      'Gulzor MFY', 'Iftixor MFY', 'Istiqlol MFY', 'Jo‘ydam MFY', 'Kirguli MFY',
      'Ma’rifat MFY', 'Mustaqillik MFY', 'Navro‘z MFY', 'Oybek MFY', 'Qirguli MFY',
      'Shodiyona MFY', 'Tinchlik MFY', 'Yangi asr MFY', 'Yoshlik MFY', 'Ziyolilar MFY',
      'Sovutgich MFY', 'Kuklam MFY', 'Soy bo‘yi MFY', 'O‘zbekiston MFY', 'Mash’al MFY',
    ],
    streets: [
      'Al-Farg‘oniy ko‘chasi', 'Mustaqillik ko‘chasi', 'Sayilgoh ko‘chasi', 'B. Marg‘inoniy ko‘chasi',
      'Alisher Navoiy ko‘chasi', 'Abdulla Qodiriy ko‘chasi', 'Amir Temur ko‘chasi', 'Ma’rifat ko‘chasi',
      'Murabbiylar ko‘chasi', 'O‘zbekiston ovozi ko‘chasi', 'Yuksalish ko‘chasi', 'Qirguli ko‘chasi',
    ],
    schools: buildSchools(47, [
      'Farg‘ona shahridagi Prezident maktabi',
      'Erkin Vohidov nomidagi ijod maktabi',
      'Farg‘ona shahar 1-sonli ixtisoslashtirilgan maktab-internati (PIIMA)',
      'Farg‘ona shahar 2-sonli ixtisoslashtirilgan maktab (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      '2-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (2-IDUM)',
      '10-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (10-IDUM)',
      '24-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (24-IDUM)',
      'FarDU qoshidagi akademik litsey',
      'FarPI qoshidagi akademik litsey',
      'Farg‘ona olimpiya va paralimpiya sport maktab-internati',
      'Farg‘ona bolalar musiqa va san’at maktabi',
    ]),
  },
  'margilon shahri': {
    cities: ['Marg‘ilon', 'Yangi Marg‘ilon', 'O‘rda tagi', 'Beshariq'],
    mahallas: [
      'Burhoniddin Marg‘inoniy MFY', 'Chilonzor MFY', 'Do‘stlik MFY', 'G‘oyibon MFY',
      'Katta Toshloq MFY', 'Mashhad MFY', 'O‘rda tagi MFY', 'Toshloqtepa MFY',
      'Xonaqa MFY', 'Yangi Marg‘ilon MFY', 'Pichoqchi MFY', 'Zuhro MFY',
      'Ahmad Yassaviy MFY', 'Navro‘z MFY', 'Baxtiyorlik MFY', 'Turon MFY', 'Go‘ro‘g‘li MFY',
    ],
    streets: [
      'Mustaqillik ko‘chasi', 'B. Marg‘inoniy ko‘chasi', 'Alisher Navoiy ko‘chasi',
      'Turkiston ko‘chasi', 'Xonaqa ko‘chasi', 'Yangi Marg‘ilon ko‘chasi', 'O‘rda tagi ko‘chasi',
      'Toshloqtepa ko‘chasi', 'Ipakchilar ko‘chasi',
    ],
    schools: buildSchools(34, [
      'Erkin Vohidov nomidagi ixtisoslashtirilgan maktab-internat',
      'Marg‘ilon shahar ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      '8-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (8-IDUM)',
      '15-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (15-IDUM)',
      'Marg‘ilon akademik litseyi',
      'Marg‘ilon bolalar musiqa va san’at maktabi',
    ]),
  },
  'qoqon shahri': {
    cities: ['Qo‘qon', 'G‘ishtko‘prik', 'Qaymoqli', 'Muqimiy'],
    mahallas: [
      '4-mikrorayon', '5-mikrorayon', '6-mikrorayon', 'Chorsu MFY', 'Degrezlik MFY',
      'Do‘stlik MFY', 'G‘ishtko‘prik MFY', 'Ho‘qand MFY', 'Kalvakguzar MFY', 'Muqimiy MFY',
      'Nonvoylik guzari MFY', 'Shayxon MFY', 'Tolmozor MFY', 'Yangi Chorsu MFY',
      'Furqat MFY', 'Nodira MFY', 'Turon MFY', 'Zilol MFY', 'Miskin MFY', 'Qaymoqli guzari MFY',
    ],
    streets: [
      'Turkiston ko‘chasi', 'Istiqlol ko‘chasi', 'Amir Temur ko‘chasi', 'Shoxruxobod ko‘chasi',
      'Alisher Navoiy ko‘chasi', 'Furqat ko‘chasi', 'Muqimiy ko‘chasi', 'Movarounnahr ko‘chasi',
      'Hamza ko‘chasi', 'Marg‘ilon ko‘chasi',
    ],
    schools: buildSchools(42, [
      'Qo‘qon shahar ixtisoslashtirilgan maktab-internati (PIIMA)',
      '3-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (3-IDUM)',
      '12-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (12-IDUM)',
      '32-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (32-IDUM)',
      'Qo‘qon DPI qoshidagi akademik litsey',
      'Qo‘qon bolalar musiqa va san’at maktabi',
    ]),
  },
  'quvasoy shahri': {
    cities: ['Quvasoy', 'Arsif', 'Muyan', 'Valik', 'So‘fon', 'Isfayram'],
    mahallas: [
      'Arsif MFY', 'Do‘stlik MFY', 'Muyan MFY', 'Quvasoy MFY', 'So‘fon MFY', 'Valik MFY',
      'Isfayram MFY', 'Sementchi MFY', 'Bo‘ston MFY', 'Qalacha MFY', 'Yangiobod MFY',
    ],
    streets: [
      'Mustaqillik ko‘chasi', 'Alisher Navoiy ko‘chasi', 'Do‘stlik ko‘chasi', 'Arsif yo‘li',
      'Sementchilar ko‘chasi', 'Yoshlik ko‘chasi', 'Isfayram ko‘chasi',
    ],
    schools: buildSchools(30, [
      'Quvasoy shahar ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      'Quvasoy bolalar musiqa va san’at maktabi',
    ]),
  },
  'bagdod': {
    cities: ['Bag‘dod', 'Samarqand', 'Muruvvat', 'Chubchiroq', 'Ultarma', 'Mirzaobod'],
    mahallas: [
      'Bag‘dod MFY', 'Chubchiroq MFY', 'Do‘stlik MFY', 'Muruvvat MFY', 'Ultarma MFY',
      'Mirzaobod MFY', 'Samarqand MFY', 'Qorako‘l MFY', 'Cho‘rindi MFY', 'Qatag‘on MFY',
    ],
    streets: ['Mustaqillik ko‘chasi', 'Furqat ko‘chasi', 'Amir Temur ko‘chasi', 'Alisher Navoiy ko‘chasi', 'Do‘stlik ko‘chasi'],
    schools: buildSchools(63, [
      'Bag‘dod tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      'Bag‘dod bolalar musiqa va san’at maktabi',
    ]),
  },
  'beshariq': {
    cities: ['Beshariq', 'Rapqon', 'Tovul', 'Yakkatut', 'Vorux Dasht', 'Qashqar'],
    mahallas: [
      'Beshariq MFY', 'Rapqon MFY', 'Tovul MFY', 'Vorux Dasht MFY', 'Yakkatut MFY',
      'Qashqar MFY', 'Uzun ko‘cha MFY', 'Chorbog‘ MFY', 'Andarxon MFY', 'Do‘stlik MFY',
    ],
    streets: ['O‘zbekiston ko‘chasi', 'Amir Temur ko‘chasi', 'Navoiy ko‘chasi', 'Rapqon ko‘chasi', 'Mustaqillik ko‘chasi'],
    schools: buildSchools(62, [
      'Beshariq tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      'Beshariq bolalar musiqa va san’at maktabi',
    ]),
  },
  'buvayda': {
    cities: ['Ibrat', 'Yangiqo‘rg‘on', 'Buvayda', 'Jalayer', 'Bachqir', 'Begobod'],
    mahallas: [
      'Bachqir MFY', 'Buvayda MFY', 'Ibrat MFY', 'Jalayer MFY', 'Yangiqo‘rg‘on MFY',
      'Begobod MFY', 'Dehqonobod MFY', 'Alqor MFY', 'Qo‘ng‘irot MFY', 'Chirkay MFY',
    ],
    streets: ['Mustaqillik ko‘chasi', 'Ibrat ko‘chasi', 'Navoiy ko‘chasi', 'Bobur ko‘chasi', 'Do‘stlik ko‘chasi'],
    schools: buildSchools(55, [
      'Buvayda tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      'Buvayda bolalar musiqa va san’at maktabi',
    ]),
  },
  'dangara': {
    cities: ['Dang‘ara', 'Qiyali', 'Pishqaron', 'Do‘stlik', 'Telman', 'Toptiqsaroy'],
    mahallas: [
      'Dang‘ara MFY', 'Do‘stlik MFY', 'Pishqaron MFY', 'Qiyali MFY', 'Toptiqsaroy MFY',
      'Katta Turk MFY', 'Kichik Turk MFY', 'Tumon MFY', 'Urganji MFY',
    ],
    streets: ['Toshkent ko‘chasi', 'Mustaqillik ko‘chasi', 'Navoiy ko‘chasi', 'Qo‘qon yo‘li', 'Yoshlik ko‘chasi'],
    schools: buildSchools(41, [
      'Dang‘ara tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      'Dang‘ara bolalar musiqa va san’at maktabi',
    ]),
  },
  'fargona': {
    cities: ['Vodil', 'Mindon', 'Chimyon', 'Shohimardon', 'Yordon', 'Avval', 'Satkak', 'Mindonobod'],
    mahallas: [
      'Vodil MFY', 'Mindon MFY', 'Chimyon MFY', 'Shohimardon MFY', 'Yordon MFY', 'Avval MFY',
      'Satkak MFY', 'Mindonobod MFY', 'Xonqiz MFY', 'Damko‘l MFY', 'Log‘on MFY', 'Novkent MFY',
    ],
    streets: ['Farg‘ona ko‘chasi', 'Vodil ko‘chasi', 'Shohimardon ko‘chasi', 'Mustaqillik ko‘chasi', 'Navoiy ko‘chasi'],
    schools: buildSchools(65, [
      'Farg‘ona tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '2-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (2-IDUM)',
      '18-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (18-IDUM)',
      'Vodil bolalar musiqa va san’at maktabi',
    ]),
  },
  'furqat': {
    cities: ['Navbahor', 'Shoyimbek', 'Eshon', 'Tomosha', 'Bekobod'],
    mahallas: ['Eshon MFY', 'Navbahor MFY', 'Shoyimbek MFY', 'Tomosha MFY', 'Bekobod MFY', 'Qushchi MFY', 'Kalduz MFY'],
    streets: ['Furqat ko‘chasi', 'Mustaqillik ko‘chasi', 'Navoiy ko‘chasi', 'Do‘stlik ko‘chasi'],
    schools: buildSchools(36, [
      'Furqat tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'oltiariq': {
    cities: ['Oltiariq', 'Tinchlik', 'Poloson', 'Oqbo‘yra', 'Qapchug‘ay', 'Fayzobod', 'Povulg‘on'],
    mahallas: [
      'Fayzobod MFY', 'Oltiariq MFY', 'Oqbo‘yra MFY', 'Poloson MFY', 'Qapchug‘ay MFY',
      'Tinchlik MFY', 'Povulg‘on MFY', 'Azimobod MFY', 'Bo‘rbaliq MFY', 'Zilxa MFY',
    ],
    streets: ['Mustaqillik ko‘chasi', 'O‘zbekiston ko‘chasi', 'Tinchlik ko‘chasi', 'Poloson ko‘chasi', 'Navoiy ko‘chasi'],
    schools: buildSchools(46, [
      'Oltiariq tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      'Oltiariq bolalar musiqa va san’at maktabi',
    ]),
  },
  'ozbekiston': {
    cities: ['Yaypan', 'Sho‘rsuv', 'Kudash', 'Nursux', 'O‘qchi', 'Dashtcho‘lpon'],
    mahallas: [
      'Kudash MFY', 'Nursux MFY', 'O‘qchi MFY', 'Sho‘rsuv MFY', 'Yaypan MFY',
      'Dashtcho‘lpon MFY', 'Katta Tagob MFY', 'Kichik Tagob MFY', 'Qayqubod MFY', 'Isfara MFY',
    ],
    streets: ['Turon ko‘chasi', 'Mustaqillik ko‘chasi', 'Alisher Navoiy ko‘chasi', 'Yaypan ko‘chasi', 'Do‘stlik ko‘chasi'],
    schools: buildSchools(67, [
      'O‘zbekiston tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      '65-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (65-IDUM)',
      'Yaypan bolalar musiqa va san’at maktabi',
    ]),
  },
  'qoshtepa': {
    cities: ['Langar', 'Qorakaltak', 'Loyson', 'Shahartepa', 'Sarmozor', 'Qumtepa'],
    mahallas: [
      'Langar MFY', 'Loyson MFY', 'Qorakaltak MFY', 'Sarmozor MFY', 'Shahartepa MFY',
      'Qumtepa MFY', 'Baland Masjid MFY', 'Katta Beshkapa MFY', 'G‘ishtmon MFY',
    ],
    streets: ['Marg‘ilon yo‘li', 'Mustaqillik ko‘chasi', 'Langar ko‘chasi', 'Navoiy ko‘chasi', 'Do‘stlik ko‘chasi'],
    schools: buildSchools(50, [
      'Qo‘shtepa tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'quva': {
    cities: ['Quva', 'Tolmozor', 'Qayirma', 'Qorashox', 'Akbarobod', 'Karkidon'],
    mahallas: [
      'Akbarobod MFY', 'Qayirma MFY', 'Qorashox MFY', 'Quva MFY', 'Tolmozor MFY',
      'Karkidon MFY', 'Soykeldi MFY', 'Toshhovuz MFY', 'Baynalminal MFY', 'Turk MFY',
    ],
    streets: ['Al-Farg‘oniy ko‘chasi', 'Mustaqillik ko‘chasi', 'Qayirma ko‘chasi', 'Navoiy ko‘chasi', 'Karkidon ko‘chasi'],
    schools: buildSchools(68, [
      'Quva tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      'Quva bolalar musiqa va san’at maktabi',
    ]),
  },
  'rishton': {
    cities: ['Rishton', 'Zoxidon', 'Beshkapa', 'Oqyer', 'To‘da', 'Pandigon', 'Qayrag‘och'],
    mahallas: [
      'Beshkapa MFY', 'Oqyer MFY', 'Pandigon MFY', 'Rishton MFY', 'To‘da MFY',
      'Zoxidon MFY', 'Qayrag‘och MFY', 'Bo‘ston MFY', 'Chinor MFY', 'Kulollar MFY',
    ],
    streets: ['Farg‘ona ko‘chasi', 'Rishton ko‘chasi', 'Kulollar ko‘chasi', 'Mustaqillik ko‘chasi', 'Navoiy ko‘chasi'],
    schools: buildSchools(64, [
      'Rishton tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      '27-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (27-IDUM)',
      'Rishton bolalar musiqa va san’at maktabi',
    ]),
  },
  'sox': {
    cities: ['Ravon', 'Chashma', 'Hazrati Ali', 'Lenbur', 'Sarikanda', 'Tul', 'Qal’a'],
    mahallas: [
      'Chashma MFY', 'Hazrati Ali MFY', 'Lenbur MFY', 'Ravon MFY', 'Sarikanda MFY',
      'Tul MFY', 'Qal’a MFY', 'Demursad MFY', 'Hushyor MFY', 'Sohibkor MFY',
    ],
    streets: ['Ravon ko‘chasi', 'Mustaqillik ko‘chasi', 'So‘x ko‘chasi', 'Chashma ko‘chasi'],
    schools: buildSchools(30, [
      'So‘x tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'toshloq': {
    cities: ['Toshloq', 'Zarkent', 'Sadda', 'Yakkatut', 'Qumariq', 'Varzak'],
    mahallas: [
      'Qumariq MFY', 'Sadda MFY', 'Toshloq MFY', 'Yakkatut MFY', 'Zarkent MFY',
      'Varzak MFY', 'Beshkapa MFY', 'Axshak MFY', 'Turvat MFY',
    ],
    streets: ['Mustaqillik ko‘chasi', 'Navoiy ko‘chasi', 'Marg‘ilon ko‘chasi', 'Zarkent ko‘chasi', 'Do‘stlik ko‘chasi'],
    schools: buildSchools(52, [
      'Toshloq tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'uchkoprik': {
    cities: ['Uchko‘prik', 'Kenagas', 'Bog‘ibo‘ston', 'Mehnatobod', 'Sariqo‘rg‘on', 'G‘ozig‘ijdon'],
    mahallas: [
      'Bog‘ibo‘ston MFY', 'Kenagas MFY', 'Mehnatobod MFY', 'Sariqo‘rg‘on MFY', 'Uchko‘prik MFY',
      'G‘ozig‘ijdon MFY', 'Qumariq MFY', 'Yangibozor MFY', 'Palaxon MFY',
    ],
    streets: ['Navro‘z shoh ko‘chasi', 'Mustaqillik ko‘chasi', 'Qo‘qon yo‘li', 'Navoiy ko‘chasi', 'Bobur ko‘chasi'],
    schools: buildSchools(56, [
      'Uchko‘prik tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      'Uchko‘prik bolalar musiqa va san’at maktabi',
    ]),
  },
  'yozyovon': {
    cities: ['Yozyovon', 'Toshhovuz', 'Qoratepa', 'Ishtirxon', 'Xonobod', 'Qatortol'],
    mahallas: [
      'Ishtirxon MFY', 'Qoratepa MFY', 'Toshhovuz MFY', 'Xonobod MFY', 'Yozyovon MFY',
      'Qatortol MFY', 'Bahor MFY', 'Guliston MFY', 'Do‘stlik MFY',
    ],
    streets: ['Mustaqillik ko‘chasi', 'Marg‘ilon yo‘li', 'Toshhovuz ko‘chasi', 'Navoiy ko‘chasi'],
    schools: buildSchools(42, [
      'Yozyovon tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },

  // ==================== ANDIJON VILOYATI (16) ====================
  'andijon shahri': {
    cities: ['Andijon', 'Eski Shahar', 'Yangi Bozor', 'Klub', 'Bo‘ston'],
    mahallas: [
      '1-mikrorayon', '2-mikrorayon', '3-mikrorayon', '4-mikrorayon', 'Bobur MFY',
      'Bo‘ston MFY', 'Chorsu MFY', 'Do‘stlik MFY', 'Eski Shahar MFY', 'Guliston MFY',
      'Klub MFY', 'Mustaqillik MFY', 'Navro‘z MFY', 'Sanoatchilar MFY', 'Yangi Bozor MFY',
      'Bog‘i shamol MFY', 'O‘zbekiston MFY', 'Sho‘rbuloq MFY', 'Mirzo Ulug‘bek MFY', 'Barkamol MFY',
    ],
    streets: [
      'Amir Temur shoh ko‘chasi', 'Bobur shoh ko‘chasi', 'Alisher Navoiy shoh ko‘chasi',
      'Milliy tiklanish ko‘chasi', 'Mustaqillik ko‘chasi', 'O‘zbekiston ko‘chasi',
      'Mashrab ko‘chasi', 'Cho‘lpon shoh ko‘chasi', 'Fitrat ko‘chasi', 'Universitet ko‘chasi',
    ],
    schools: buildSchools(55, [
      'Andijon shahridagi Prezident maktabi',
      'Muhammad Yusuf nomidagi ijod maktabi',
      'Andijon shahar 1-sonli ixtisoslashtirilgan maktab-internati (PIIMA)',
      'Andijon shahar 2-sonli ixtisoslashtirilgan maktab (PIIMA)',
      '4-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (4-IDUM)',
      '11-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (11-IDUM)',
      '30-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (30-IDUM)',
      'ADU qoshidagi akademik litsey',
      'Andijon olimpiya va paralimpiya sport maktab-internati',
      'Andijon bolalar musiqa va san’at maktabi',
    ]),
  },
  'xonobod shahri': {
    cities: ['Xonobod', 'Teyit', 'Kampirovot', 'Xidirsha'],
    mahallas: [
      'Alisher Navoiy MFY', 'Anhor MFY', 'Bunyodkor MFY', 'Fozilmon MFY', 'Istiqlol MFY',
      'Kampirovot MFY', 'Mustaqillik MFY', 'Teyit MFY', 'Xidirsha MFY', 'Yuksalish MFY',
    ],
    streets: ['Mustaqillik ko‘chasi', 'Alisher Navoiy ko‘chasi', 'Qoradaryo ko‘chasi', 'Yoshlik ko‘chasi'],
    schools: buildSchools(10, [
      'Xonobod shahar ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      'Xonobod bolalar musiqa va san’at maktabi',
    ]),
  },
  'andijon': {
    cities: ['Kuyganyor', 'Oqtosh', 'Xartum', 'Nayman', 'Bo‘taqora', 'Oqyor', 'Zavrok'],
    mahallas: [
      'Kuyganyor MFY', 'Oqtosh MFY', 'Xartum MFY', 'Nayman MFY', 'Bo‘taqora MFY',
      'Oqyor MFY', 'Zavrok MFY', 'Qo‘shariq MFY', 'Xrabek MFY', 'Ayrilish MFY',
    ],
    streets: ['Kuyganyor ko‘chasi', 'Oqtosh ko‘chasi', 'Bobur ko‘chasi', 'Mustaqillik ko‘chasi', 'Andijon yo‘li'],
    schools: buildSchools(58, [
      'Andijon tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '2-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (2-IDUM)',
      'Andijon qishloq xo‘jaligi instituti qoshidagi akademik litsey',
    ]),
  },
  'asaka': {
    cities: ['Asaka', 'Niyozbotir', 'Qadim', 'Kujgan', 'Arg‘in', 'Fayziobod'],
    mahallas: [
      'Arg‘in MFY', 'Avtozavod MFY', 'Do‘stlik MFY', 'Fayziobod MFY', 'Kujgan MFY',
      'Niyozbotir MFY', 'O‘zbekiston MFY', 'Qadim MFY', 'Umid MFY', 'Yangi Asaka MFY',
    ],
    streets: ['Imom Buxoriy ko‘chasi', 'Bobur ko‘chasi', 'Umid ko‘chasi', 'Mustaqillik ko‘chasi', 'Avtozavodchilar ko‘chasi'],
    schools: buildSchools(62, [
      'Asaka tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      '16-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (16-IDUM)',
      'Asaka bolalar musiqa va san’at maktabi',
    ]),
  },
  'baliqchi': {
    cities: ['Baliqchi', 'Chinobod', 'Eskihaqqulobod', 'Olimbek', 'Alisher Navoiy', 'Siza'],
    mahallas: ['Baliqchi MFY', 'Chinobod MFY', 'Eskihaqqulobod MFY', 'Olimbek MFY', 'Siza MFY', 'Xo‘jaobod MFY', 'Go‘ravon MFY'],
    streets: ['Mustaqillik ko‘chasi', 'Chinobod ko‘chasi', 'Navoiy ko‘chasi', 'Bobur ko‘chasi'],
    schools: buildSchools(54, [
      'Baliqchi tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'boston': {
    cities: ['Bo‘z', 'Xovos', 'M. Jalolov', 'Yangi Bo‘ston', 'Qoraqalpoq'],
    mahallas: ['Bo‘z MFY', 'Do‘stlik MFY', 'Xovos MFY', 'Yangi Bo‘ston MFY', 'Qoraqalpoq MFY', 'Guliston MFY'],
    streets: ['Mustaqillik ko‘chasi', 'Bo‘ston ko‘chasi', 'Navoiy ko‘chasi', 'Do‘stlik ko‘chasi'],
    schools: buildSchools(28, [
      'Bo‘ston tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'buloqboshi': {
    cities: ['Buloqboshi', 'Uchtepa', 'Shirmonbuloq', 'Nayman', 'Andijon', 'Kulla'],
    mahallas: ['Buloqboshi MFY', 'Nayman MFY', 'Shirmonbuloq MFY', 'Uchtepa MFY', 'Kulla MFY', 'Mayariq MFY'],
    streets: ['Mustaqillik ko‘chasi', 'Shirmonbuloq ko‘chasi', 'Navoiy ko‘chasi', 'Do‘stlik ko‘chasi'],
    schools: buildSchools(36, [
      'Buloqboshi tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'izboskan': {
    cities: ['Poytug‘', 'To‘rtko‘l', 'Lug‘umbek', 'Maygir', 'Yangiqishloq', 'Chuvama'],
    mahallas: ['Lug‘umbek MFY', 'Maygir MFY', 'Poytug‘ MFY', 'To‘rtko‘l MFY', 'Yangiqishloq MFY', 'Chuvama MFY', 'Urganji MFY'],
    streets: ['Poytug‘ ko‘chasi', 'Mustaqillik ko‘chasi', 'Navoiy ko‘chasi', 'Bobur ko‘chasi', 'Do‘stlik ko‘chasi'],
    schools: buildSchools(51, [
      'Izboskan tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      'Izboskan bolalar musiqa va san’at maktabi',
    ]),
  },
  'jalaquduq': {
    cities: ['Jalaquduq', 'Yorqishloq', 'Oyim', 'Beshtol', 'Abdullabiy', 'Janubiy Olamushuk'],
    mahallas: ['Abdullabiy MFY', 'Beshtol MFY', 'Jalaquduq MFY', 'Oyim MFY', 'Yorqishloq MFY', 'Janubiy Olamushuk MFY', 'Qutchi MFY'],
    streets: ['Mustaqillik ko‘chasi', 'Bobur ko‘chasi', 'Oyim ko‘chasi', 'Navoiy ko‘chasi'],
    schools: buildSchools(55, [
      'Jalaquduq tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'marhamat': {
    cities: ['Marhamat', 'Polvontosh', 'Qoramo‘yin', 'Qorabog‘ish', 'Shukurmergan', 'Mingtepa'],
    mahallas: ['Marhamat MFY', 'Polvontosh MFY', 'Qorabog‘ish MFY', 'Shukurmergan MFY', 'Mingtepa MFY', 'Qoramo‘yin MFY', 'Rovot MFY'],
    streets: ['Mustaqillik ko‘chasi', 'Bobur ko‘chasi', 'Mingtepa ko‘chasi', 'Navoiy ko‘chasi'],
    schools: buildSchools(46, [
      'Muhammad Yusuf nomidagi ixtisoslashtirilgan maktab',
      'Marhamat tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'oltinkol': {
    cities: ['Oltinko‘l', 'Jalabek', 'Qo‘shtepasaroy', 'Maslahat', 'Oraziy', 'Suvyulduz'],
    mahallas: ['Jalabek MFY', 'Maslahat MFY', 'Oltinko‘l MFY', 'Oraziy MFY', 'Qo‘shtepasaroy MFY', 'Suvyulduz MFY', 'Qumtepa MFY'],
    streets: ['Mustaqillik ko‘chasi', 'Andijon yo‘li', 'Navoiy ko‘chasi', 'Do‘stlik ko‘chasi'],
    schools: buildSchools(48, [
      'Oltinko‘l tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'paxtaobod': {
    cities: ['Paxtaobod', 'Madaniyat', 'Uyg‘ur', 'Bo‘ston', 'Ittifoq', 'Pushmon'],
    mahallas: ['Bo‘ston MFY', 'Ittifoq MFY', 'Madaniyat MFY', 'Paxtaobod MFY', 'Uyg‘ur MFY', 'Pushmon MFY', 'Qorashox MFY'],
    streets: ['Mustaqillik ko‘chasi', 'Amir Temur ko‘chasi', 'Navoiy ko‘chasi', 'Uyg‘ur ko‘chasi'],
    schools: buildSchools(44, [
      'Paxtaobod tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'qorgontepa': {
    cities: ['Qo‘rg‘ontepa', 'Qorasuv', 'Dardoq', 'Sultonobod', 'Savay', 'Xonobod'],
    mahallas: ['Dardoq MFY', 'Qorasuv MFY', 'Qo‘rg‘ontepa MFY', 'Savay MFY', 'Sultonobod MFY', 'Chimyon MFY', 'Ma’murobod MFY'],
    streets: ['Mustaqillik ko‘chasi', 'Qorasuv ko‘chasi', 'Navoiy ko‘chasi', 'Bobur ko‘chasi'],
    schools: buildSchools(56, [
      'Qo‘rg‘ontepa tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      'Qo‘rg‘ontepa bolalar musiqa va san’at maktabi',
    ]),
  },
  'shahrixon': {
    cities: ['Shahrixon', 'Vaxim', 'Nazarmaxram', 'Naynavo', 'O‘rta Shahrixon', 'Segaza'],
    mahallas: ['Naynavo MFY', 'Nazarmaxram MFY', 'O‘rta Shahrixon MFY', 'Shahrixon MFY', 'Vaxim MFY', 'Segaza MFY', 'Cho‘ja MFY'],
    streets: ['Mustaqillik shoh ko‘chasi', 'Alisher Navoiy ko‘chasi', 'Bobur ko‘chasi', 'Shahrixonsoy ko‘chasi'],
    schools: buildSchools(69, [
      'Shahrixon tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      '10-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (10-IDUM)',
      'Shahrixon bolalar musiqa va san’at maktabi',
    ]),
  },
  'ulugnor': {
    cities: ['Oqoltin', 'Sariqsuv', 'Mingbuloq', 'Navoiy', 'Ovchi'],
    mahallas: ['Mingbuloq MFY', 'Navoiy MFY', 'Oqoltin MFY', 'Sariqsuv MFY', 'Ovchi MFY'],
    streets: ['Mustaqillik ko‘chasi', 'Oqoltin ko‘chasi', 'Navoiy ko‘chasi'],
    schools: buildSchools(22, [
      'Ulug‘nor tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'xojaobod': {
    cities: ['Xo‘jaobod', 'Manak', 'Birlashgan', 'Xidirsha', 'Imom ota', 'Dilkushod'],
    mahallas: ['Birlashgan MFY', 'Imom ota MFY', 'Manak MFY', 'Xidirsha MFY', 'Xo‘jaobod MFY', 'Dilkushod MFY'],
    streets: ['Mustaqillik ko‘chasi', 'O‘sh yo‘li', 'Imom ota ko‘chasi', 'Navoiy ko‘chasi'],
    schools: buildSchools(34, [
      'Xo‘jaobod tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },

  // ==================== NAMANGAN VILOYATI (14) ====================
  'namangan shahri': {
    cities: ['Namangan', 'Chorsu', 'Oromgoh', 'Dashtbog‘'],
    mahallas: [
      '1-mikrorayon', '2-mikrorayon', '3-mikrorayon', '4-mikrorayon', '5-mikrorayon', '6-mikrorayon',
      'Chorsu MFY', 'Dashtbog‘ MFY', 'Do‘stlik MFY', 'G‘ishtko‘prik MFY', 'Gulbog‘ MFY',
      'Lolazor MFY', 'Mashad MFY', 'Oromgoh MFY', 'Yangi Hayot MFY', 'Zarbdor MFY',
      'Sardoba MFY', 'Bobur MFY', 'Barkamol avlod MFY', 'Marg‘ilon MFY',
    ],
    streets: [
      'Alisher Navoiy ko‘chasi', 'Amir Temur ko‘chasi', 'Boburshoh ko‘chasi', 'Chorsu ko‘chasi',
      'Do‘stlik shoh ko‘chasi', 'Islom Karimov ko‘chasi', 'Nodira ko‘chasi', 'Uychi ko‘chasi',
      'Lutfiy ko‘chasi', 'Hamid Olimjon ko‘chasi', 'Toshkent ko‘chasi',
    ],
    schools: buildSchools(86, [
      'Namangan shahridagi Prezident maktabi',
      'Is’hoqxon Ibrat nomidagi ijod maktabi',
      'Namangan shahar 1-sonli ixtisoslashtirilgan maktab-internati (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      '15-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (15-IDUM)',
      '31-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (31-IDUM)',
      'NamDU qoshidagi akademik litsey',
      'NamMQI qoshidagi akademik litsey',
      'Namangan olimpiya va paralimpiya sport maktab-internati',
      'Namangan bolalar musiqa va san’at maktabi',
    ]),
  },
  'davlatobod': {
    cities: ['Namangan (Davlatobod)', 'Yuksalish', 'Orzu', 'G‘irvon', 'Porloq'],
    mahallas: [
      'Davlatobod MFY', 'G‘irvon MFY', 'Nurobod MFY', 'Orzu MFY', 'Porloq MFY',
      'Yuksalish MFY', 'Mustaqillik MFY', 'Yangi tong MFY', 'Elobod MFY', 'To‘quvchi MFY',
    ],
    streets: ['Islom Karimov ko‘chasi', 'Ququmboy shoh ko‘chasi', 'Orzu ko‘chasi', 'Yuksalish ko‘chasi', 'Davlatobod ko‘chasi'],
    schools: buildSchools(58, [
      'Davlatobod tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '58-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (58-IDUM)',
    ]),
  },
  'yangi namangan': {
    cities: ['Namangan (Yangi Namangan)', 'Bunyodkor', 'Istiqlol', 'Oromgoh', 'Mingterak'],
    mahallas: [
      'Bunyodkor MFY', 'Go‘zal MFY', 'Istiqlol MFY', 'Mehnatobod MFY', 'Mingterak MFY',
      'Oromgoh MFY', 'Ma’naviyat MFY', 'Tinchlik MFY', 'Sohibkor MFY', 'Sherbuloq MFY',
    ],
    streets: ['Chortoq yo‘li', 'Kosonsoy ko‘chasi', 'Bunyodkor ko‘chasi', 'Istiqlol ko‘chasi', 'Boburshoh ko‘chasi'],
    schools: buildSchools(65, [
      'Yangi Namangan tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'chortoq': {
    cities: ['Chortoq', 'Alixon', 'Baland Adir', 'Koroskon', 'Peshqo‘rg‘on', 'Oromgoh'],
    mahallas: ['Alixon MFY', 'Baland Adir MFY', 'Chortoq MFY', 'Koroskon MFY', 'Peshqo‘rg‘on MFY', 'Oyqiron MFY', 'Beshko‘l MFY'],
    streets: ['Mustaqillik ko‘chasi', 'Alisher Navoiy ko‘chasi', 'Istiqlol ko‘chasi', 'Chortoqsoy ko‘chasi'],
    schools: buildSchools(55, [
      'Chortoq tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      'Chortoq bolalar musiqa va san’at maktabi',
    ]),
  },
  'chust': {
    cities: ['Chust', 'Varzik', 'Olmos', 'G‘ova', 'Karkidon', 'Axcha', 'Shoyon'],
    mahallas: ['Axcha MFY', 'Chust MFY', 'G‘ova MFY', 'Karkidon MFY', 'Olmos MFY', 'Varzik MFY', 'Shoyon MFY', 'Zarafshon MFY'],
    streets: ['Chust ko‘chasi', 'Mustaqillik ko‘chasi', 'Alisher Navoiy ko‘chasi', 'Bibiona ko‘chasi', 'Pansada ko‘chasi'],
    schools: buildSchools(72, [
      'Chust tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      '7-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (7-IDUM)',
      'Chust bolalar musiqa va san’at maktabi',
    ]),
  },
  'kosonsoy': {
    cities: ['Kosonsoy', 'Chindovul', 'Kushon', 'Qorasuv', 'Tergachi', 'Yangi shahar'],
    mahallas: ['Chindovul MFY', 'Kosonsoy MFY', 'Kushon MFY', 'Qorasuv MFY', 'Tergachi MFY', 'Bog‘ishamol MFY', 'Jarkishloq MFY'],
    streets: ['Mustaqillik ko‘chasi', 'Alisher Navoiy ko‘chasi', 'Kosonsoy ko‘chasi', 'Tergachi ko‘chasi'],
    schools: buildSchools(56, [
      'Kosonsoy tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      'Kosonsoy bolalar musiqa va san’at maktabi',
    ]),
  },
  'mingbuloq': {
    cities: ['Jomasho‘y', 'G‘alaba', 'Gultepa', 'Mehnatobod', 'Oqoltin', 'Mulkobod'],
    mahallas: ['G‘alaba MFY', 'Gultepa MFY', 'Jomasho‘y MFY', 'Mehnatobod MFY', 'Oqoltin MFY', 'Mulkobod MFY', 'Qo‘g‘oliko‘l MFY'],
    streets: ['Mustaqillik ko‘chasi', 'Jomasho‘y ko‘chasi', 'Sirdaryo ko‘chasi', 'Navoiy ko‘chasi'],
    schools: buildSchools(46, [
      'Mingbuloq tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'namangan': {
    cities: ['Toshbuloq', 'Sho‘rqo‘rg‘on', 'Tepaqo‘rg‘on', 'Rovuston', 'Qumqo‘rg‘on'],
    mahallas: ['Toshbuloq MFY', 'Sho‘rqo‘rg‘on MFY', 'Tepaqo‘rg‘on MFY', 'Rovuston MFY', 'Qumqo‘rg‘on MFY', 'Mirishkor MFY', 'Xonobod MFY'],
    streets: ['Toshbuloq ko‘chasi', 'Mustaqillik ko‘chasi', 'Rovuston ko‘chasi', 'Navoiy ko‘chasi'],
    schools: buildSchools(44, [
      'Namangan tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'norin': {
    cities: ['Haqqulobod', 'Norinkapa', 'Toshloq', 'Uchtepa', 'Sho‘ra', 'Marg‘uzor'],
    mahallas: ['Haqqulobod MFY', 'Norinkapa MFY', 'Sho‘ra MFY', 'Toshloq MFY', 'Uchtepa MFY', 'Marg‘uzor MFY', 'Xojiobod MFY'],
    streets: ['Mustaqillik ko‘chasi', 'Haqqulobod ko‘chasi', 'Norin ko‘chasi', 'Navoiy ko‘chasi'],
    schools: buildSchools(46, [
      'Norin tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'pop': {
    cities: ['Pop', 'Chorkesar', 'Uyg‘ur', 'Sang', 'Xalqobod', 'Pungon', 'G‘urumsaroy'],
    mahallas: ['Chorkesar MFY', 'G‘urumsaroy MFY', 'Pop MFY', 'Pungon MFY', 'Sang MFY', 'Uyg‘ur MFY', 'Xalqobod MFY', 'Chodak MFY'],
    streets: ['Mustaqillik ko‘chasi', 'Hazrati Bob ko‘chasi', 'Toshkent yo‘li', 'Navoiy ko‘chasi', 'Chodak ko‘chasi'],
    schools: buildSchools(69, [
      'Pop tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      '11-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (11-IDUM)',
      'Pop bolalar musiqa va san’at maktabi',
    ]),
  },
  'toraqorgon': {
    cities: ['To‘raqo‘rg‘on', 'Axsikent', 'Shahand', 'Yortepa', 'Buramatut', 'Kujaron'],
    mahallas: ['Axsikent MFY', 'Buramatut MFY', 'Shahand MFY', 'To‘raqo‘rg‘on MFY', 'Yortepa MFY', 'Kujaron MFY', 'Isfandiyor MFY'],
    streets: ['To‘raqo‘rg‘on ko‘chasi', 'Is’hoqxon Ibrat ko‘chasi', 'Mustaqillik ko‘chasi', 'Shahand ko‘chasi'],
    schools: buildSchools(62, [
      'Is’hoqxon Ibrat nomidagi ixtisoslashtirilgan maktab-internat',
      'To‘raqo‘rg‘on tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      'To‘raqo‘rg‘on bolalar musiqa va san’at maktabi',
    ]),
  },
  'uchqorgon': {
    cities: ['Uchqo‘rg‘on', 'Qayqi', 'Qo‘g‘ay', 'Yangiobod', 'Yashiq', 'Norin'],
    mahallas: ['Qayqi MFY', 'Qo‘g‘ay MFY', 'Uchqo‘rg‘on MFY', 'Yangiobod MFY', 'Yashiq MFY', 'Baxrin MFY', 'Bog‘ko‘cha MFY'],
    streets: ['Mustaqillik ko‘chasi', 'Do‘stlik ko‘chasi', 'Uchqo‘rg‘on ko‘chasi', 'Navoiy ko‘chasi'],
    schools: buildSchools(46, [
      'Uchqo‘rg‘on tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      'Uchqo‘rg‘on bolalar musiqa va san’at maktabi',
    ]),
  },
  'uychi': {
    cities: ['Uychi', 'Jiydakapa', 'Yorkatay', 'Mashad', 'O‘nhayat', 'Fayziobod'],
    mahallas: ['Jiydakapa MFY', 'Mashad MFY', 'O‘nhayat MFY', 'Uychi MFY', 'Yorkatay MFY', 'Fayziobod MFY', 'Qizilravot MFY'],
    streets: ['Mustaqillik ko‘chasi', 'Uychi ko‘chasi', 'Jiydakapa ko‘chasi', 'Navoiy ko‘chasi'],
    schools: buildSchools(48, [
      'Uychi tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'yangiqorgon': {
    cities: ['Yangiqo‘rg‘on', 'Nanay', 'Zarkent', 'Bekobod', 'Iskavot', 'Navkent', 'Birlashgan'],
    mahallas: ['Bekobod MFY', 'Iskavot MFY', 'Nanay MFY', 'Navkent MFY', 'Yangiqo‘rg‘on MFY', 'Zarkent MFY', 'Birlashgan MFY', 'Poramon MFY'],
    streets: ['Mustaqillik ko‘chasi', 'Nanay ko‘chasi', 'Navoiy ko‘chasi', 'Zarkent ko‘chasi'],
    schools: buildSchools(63, [
      'Yangiqo‘rg‘on tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
};

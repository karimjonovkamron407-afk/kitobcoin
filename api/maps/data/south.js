function buildSchools(maxNum, extra = []) {
  const out = [];
  for (let i = 1; i <= maxNum; i++) out.push(`${i}-maktab`);
  return out.concat(extra);
}

export const SOUTH_DB = {
  // ==================== QASHQADARYO VILOYATI (16) ====================
  'qarshi shahri': {
    cities: ['Qarshi', 'Qavali', 'Xonobod', 'Geolog'],
    mahallas: [
      '1-mikrorayon', '2-mikrorayon', '3-mikrorayon', '4-mikrorayon', '5-mikrorayon',
      'Alisher Navoiy MFY', 'Arabxona MFY', 'Chaqar MFY', 'Geolog MFY', 'Gulshan MFY',
      'Kunchiqar MFY', 'Mustaqillik MFY', 'Nasaf MFY', 'Navo MFY', 'Qavali MFY',
      'Rovot MFY', 'Xonobod MFY', 'Bog‘ishamol MFY', 'Oydin MFY', 'Shayxali MFY',
    ],
    streets: [
      'Islom Karimov ko‘chasi', 'Mustaqillik ko‘chasi', 'Nasaf ko‘chasi', 'Alisher Navoiy ko‘chasi',
      'Jayhun ko‘chasi', 'Xonobod ko‘chasi', 'Amir Temur ko‘chasi', 'O‘zbekiston ko‘chasi',
    ],
    schools: buildSchools(47, [
      'Qarshi shahridagi Prezident maktabi',
      'Abdulla Oripov nomidagi ijod maktabi',
      'Qarshi shahar 1-sonli ixtisoslashtirilgan maktab-internati (PIIMA)',
      'Qarshi shahar 2-sonli ixtisoslashtirilgan maktab (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      '5-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (5-IDUM)',
      '23-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (23-IDUM)',
      'QarDU qoshidagi akademik litsey',
      'QarMII qoshidagi akademik litsey',
      'Qarshi olimpiya va paralimpiya sport maktab-internati',
      'Qarshi bolalar musiqa va san’at maktabi',
    ]),
  },
  'shahrisabz shahri': {
    cities: ['Shahrisabz', 'Oqsaroy'],
    mahallas: [
      'Chorshanbe MFY', 'Oqsaroy MFY', 'Qoziguzar MFY', 'Shahrisabz MFY', 'Zargarlik MFY',
      'Ipak Yo‘li MFY', 'Tutzor MFY', 'Namaton MFY', 'Kunchiqar MFY', 'G‘alaba MFY',
    ],
    streets: ['Ipak Yo‘li ko‘chasi', 'Amir Temur ko‘chasi', 'Mustaqillik ko‘chasi', 'Oqsaroy ko‘chasi'],
    schools: buildSchools(22, [
      'Shahrisabz shahar ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      '10-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (10-IDUM)',
      'Shahrisabz bolalar musiqa va san’at maktabi',
    ]),
  },
  'chiroqchi': {
    cities: ['Chiroqchi', 'Ayritom', 'Jar', 'Langar', 'Qalqama', 'Umakay'],
    mahallas: ['Ayritom MFY', 'Chiroqchi MFY', 'Jar MFY', 'Langar MFY', 'Qalqama MFY', 'Umakay MFY', 'Pakandi MFY'],
    streets: ['Mustaqillik ko‘chasi', 'Chiroqchi ko‘chasi', 'Amir Temur ko‘chasi', 'Navoiy ko‘chasi'],
    schools: buildSchools(140, [
      'Chiroqchi tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      'Chiroqchi bolalar musiqa va san’at maktabi',
    ]),
  },
  'dehqonobod': {
    cities: ['Karashina', 'Dehqonobod', 'Beshbuloq', 'Oqrabot', 'Duob', 'Bozortepa'],
    mahallas: ['Beshbuloq MFY', 'Dehqonobod MFY', 'Duob MFY', 'Karashina MFY', 'Oqrabot MFY', 'Bozortepa MFY'],
    streets: ['Karashina ko‘chasi', 'Mustaqillik ko‘chasi', 'M-39 yo‘li', 'Navoiy ko‘chasi'],
    schools: buildSchools(96, [
      'Dehqonobod tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'guzor': {
    cities: ['G‘uzor', 'Sho‘rtan', 'Pachkamar', 'Qorako‘l', 'Batosh', 'Chugurtma'],
    mahallas: ['Batosh MFY', 'G‘uzor MFY', 'Pachkamar MFY', 'Qorako‘l MFY', 'Sho‘rtan MFY', 'Chugurtma MFY'],
    streets: ['Mustaqillik ko‘chasi', 'G‘uzor ko‘chasi', 'Sho‘rtan ko‘chasi', 'Navoiy ko‘chasi'],
    schools: buildSchools(78, [
      'G‘uzor tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      '68-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (68-IDUM)',
    ]),
  },
  'kasbi': {
    cities: ['Mug‘lon', 'Kasbi', 'Qamashi', 'Fazli', 'Maymanoq', 'Denov'],
    mahallas: ['Fazli MFY', 'Kasbi MFY', 'Maymanoq MFY', 'Mug‘lon MFY', 'Qamashi MFY', 'Denov MFY'],
    streets: ['Mug‘lon ko‘chasi', 'Mustaqillik ko‘chasi', 'Kasbi ko‘chasi', 'Navoiy ko‘chasi'],
    schools: buildSchools(61, [
      'Kasbi tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'kitob': {
    cities: ['Kitob', 'Varganza', 'Bashir', 'Qaynar', 'Jilisuv', 'Sevaz', 'Denovbola'],
    mahallas: ['Bashir MFY', 'Jilisuv MFY', 'Kitob MFY', 'Qaynar MFY', 'Sevaz MFY', 'Varganza MFY', 'Denovbola MFY'],
    streets: ['Buyuk Ipak Yo‘li ko‘chasi', 'Mustaqillik ko‘chasi', 'Amir Temur ko‘chasi', 'Kitob ko‘chasi'],
    schools: buildSchools(96, [
      'Kitob tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      '3-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (3-IDUM)',
      'Kitob bolalar musiqa va san’at maktabi',
    ]),
  },
  'kokdala': {
    cities: ['Yettitom', 'Ko‘kdala', 'Ayritom', 'Chiyal', 'Umakay', 'Toshli'],
    mahallas: ['Ayritom MFY', 'Chiyal MFY', 'Ko‘kdala MFY', 'Umakay MFY', 'Yettitom MFY', 'Toshli MFY'],
    streets: ['Yettitom ko‘chasi', 'Ko‘kdala ko‘chasi', 'Mustaqillik ko‘chasi'],
    schools: buildSchools(90, [
      'Ko‘kdala tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'koson': {
    cities: ['Koson', 'Pudina', 'Guvalak', 'Po‘lati', 'Esaboy', 'Arabxona'],
    mahallas: ['Esaboy MFY', 'Guvalak MFY', 'Koson MFY', 'Po‘lati MFY', 'Pudina MFY', 'Arabxona MFY', 'Do‘stlik MFY'],
    streets: ['Mustaqillik ko‘chasi', 'Koson ko‘chasi', 'Navoiy ko‘chasi', 'Amir Temur ko‘chasi'],
    schools: buildSchools(101, [
      'Koson tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      'Koson bolalar musiqa va san’at maktabi',
    ]),
  },
  'mirishkor': {
    cities: ['Yangi Mirishkor', 'Pomuq', 'Jeynov', 'Chandir', 'Guliston', 'O‘zbekiston'],
    mahallas: ['Chandir MFY', 'Guliston MFY', 'Jeynov MFY', 'Pomuq MFY', 'Yangi Mirishkor MFY', 'O‘zbekiston MFY'],
    streets: ['Yangi Mirishkor ko‘chasi', 'Pomuq ko‘chasi', 'Mustaqillik ko‘chasi'],
    schools: buildSchools(44, [
      'Mirishkor tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'muborak': {
    cities: ['Muborak', 'Qarliq', 'Sariq', 'Shayx', 'Yangiqo‘rg‘on', 'Geolog'],
    mahallas: ['Muborak MFY', 'Qarliq MFY', 'Sariq MFY', 'Shayx MFY', 'Yangiqo‘rg‘on MFY', 'Geolog MFY'],
    streets: ['Mustaqillik ko‘chasi', 'Gazchilar ko‘chasi', 'Muborak ko‘chasi', 'Navoiy ko‘chasi'],
    schools: buildSchools(33, [
      'Muborak tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      'Muborak bolalar musiqa va san’at maktabi',
    ]),
  },
  'nishon': {
    cities: ['Yangi Nishon', 'Talimarjon', 'Nuriston', 'Paxtaobod', 'Oydin', 'Nishon'],
    mahallas: ['Nuriston MFY', 'Oydin MFY', 'Paxtaobod MFY', 'Talimarjon MFY', 'Yangi Nishon MFY', 'Nishon MFY'],
    streets: ['Yangi Nishon ko‘chasi', 'Talimarjon ko‘chasi', 'Mustaqillik ko‘chasi'],
    schools: buildSchools(42, [
      'Nishon tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'qamashi': {
    cities: ['Qamashi', 'Qiziltepa', 'Sarbozor', 'Loyqasoy', 'Badaxshon', 'Chim'],
    mahallas: ['Badaxshon MFY', 'Loyqasoy MFY', 'Qamashi MFY', 'Qiziltepa MFY', 'Sarbozor MFY', 'Chim MFY'],
    streets: ['Qamashi ko‘chasi', 'Mustaqillik ko‘chasi', 'Amir Temur ko‘chasi', 'Navoiy ko‘chasi'],
    schools: buildSchools(93, [
      'Qamashi tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      'Qamashi bolalar musiqa va san’at maktabi',
    ]),
  },
  'qarshi': {
    cities: ['Beshkent', 'Dasht', 'Qoratepa', 'Yertepa', 'Chorsu', 'Saroy'],
    mahallas: ['Beshkent MFY', 'Dasht MFY', 'Qoratepa MFY', 'Yertepa MFY', 'Chorsu MFY', 'Saroy MFY', 'Ko‘chkak MFY'],
    streets: ['Beshkent ko‘chasi', 'Mustaqillik ko‘chasi', 'Qarshi yo‘li', 'Navoiy ko‘chasi'],
    schools: buildSchools(71, [
      'Qarshi tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'shahrisabz': {
    cities: ['Hisorak', 'Keldixayot', 'Miraki', 'Chorshanbe', 'Gelon', 'Shamaton', 'Qutchi'],
    mahallas: ['Hisorak MFY', 'Keldixayot MFY', 'Miraki MFY', 'Gelon MFY', 'Shamaton MFY', 'Qutchi MFY', 'Ommog‘on MFY'],
    streets: ['Miraki ko‘chasi', 'Hisorak yo‘li', 'Mustaqillik ko‘chasi', 'Shahrisabz yo‘li'],
    schools: buildSchools(83, [
      'Shahrisabz tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'yakkabog': {
    cities: ['Yakkabog‘', 'Esat', 'Tatar', 'Qishliq', 'Samak', 'Alatun'],
    mahallas: ['Esat MFY', 'Qishliq MFY', 'Samak MFY', 'Tatar MFY', 'Yakkabog‘ MFY', 'Alatun MFY', 'No‘g‘ayli MFY'],
    streets: ['Mustaqillik ko‘chasi', 'Yakkabog‘ ko‘chasi', 'Amir Temur ko‘chasi', 'Navoiy ko‘chasi'],
    schools: buildSchools(104, [
      'Yakkabog‘ tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      'Yakkabog‘ bolalar musiqa va san’at maktabi',
    ]),
  },

  // ==================== SURXONDARYO VILOYATI (15) ====================
  'termiz shahri': {
    cities: ['Termiz', 'Pattakesar', 'Namuna'],
    mahallas: [
      'Al-Hakim at-Termiziy MFY', 'Bog‘ishamol MFY', 'Do‘stlik MFY', 'Guliston MFY',
      'Jayxun MFY', 'Kattabog‘ MFY', 'Namuna MFY', 'Nurli Diyor MFY', 'Pattakesar MFY',
      'Tinchlik MFY', 'Tuproqqo‘rg‘on MFY', 'Shukrona MFY', 'Ma’rifat MFY',
    ],
    streets: [
      'At-Termiziy shoh ko‘chasi', 'Islom Karimov ko‘chasi', 'Barkamol Avlod ko‘chasi',
      'Navbahor ko‘chasi', 'Shukrona ko‘chasi', 'Alisher Navoiy ko‘chasi', 'Fayzulla Xo‘jayev ko‘chasi',
    ],
    schools: buildSchools(26, [
      'Termiz shahridagi Prezident maktabi',
      'Ro‘zi Choriev nomidagi ijod va tasviriy san’at maktab-internati',
      'Termiz shahar 1-sonli ixtisoslashtirilgan maktab-internati (PIIMA)',
      '4-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (4-IDUM)',
      '11-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (11-IDUM)',
      'TerDU qoshidagi akademik litsey',
      'Termiz olimpiya va paralimpiya sport maktab-internati',
      'Termiz bolalar musiqa va san’at maktabi',
    ]),
  },
  'angor': {
    cities: ['Angor', 'Katta Qum', 'Zang', 'Tallashqon', 'Qoraqir', 'Navshahar'],
    mahallas: ['Angor MFY', 'Katta Qum MFY', 'Qoraqir MFY', 'Tallashqon MFY', 'Zang MFY', 'Navshahar MFY'],
    streets: ['Mustaqillik ko‘chasi', 'Angor ko‘chasi', 'Termiz yo‘li', 'Navoiy ko‘chasi'],
    schools: buildSchools(41, [
      'Angor tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'bandixon': {
    cities: ['Bandixon', 'Bektepa', 'Obikor', 'Chinor', 'Qiziriq'],
    mahallas: ['Bandixon MFY', 'Bektepa MFY', 'Obikor MFY', 'Chinor MFY'],
    streets: ['Bandixon ko‘chasi', 'Mustaqillik ko‘chasi', 'Navoiy ko‘chasi'],
    schools: buildSchools(36, [
      'Bandixon tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'boysun': {
    cities: ['Boysun', 'Darband', 'Rabot', 'Machay', 'Sayrob', 'Sino', 'Kofirun'],
    mahallas: ['Boysun MFY', 'Darband MFY', 'Kofirun MFY', 'Machay MFY', 'Rabot MFY', 'Sayrob MFY', 'Sino MFY'],
    streets: ['Mustaqillik ko‘chasi', 'Boysun ko‘chasi', 'Darband ko‘chasi', 'Navoiy ko‘chasi'],
    schools: buildSchools(58, [
      'Boysun tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      'Boysun bolalar musiqa va san’at maktabi',
    ]),
  },
  'denov': {
    cities: ['Denov', 'Sino', 'Xayrobod', 'Dahana', 'Qiziljar', 'Hazorbog‘', 'Buyuk Kelajak'],
    mahallas: ['Bobur MFY', 'Dahana MFY', 'Denov MFY', 'Hazorbog‘ MFY', 'Qiziljar MFY', 'Sino MFY', 'Xayrobod MFY', 'Buyuk Kelajak MFY'],
    streets: ['Sharof Rashidov ko‘chasi', 'Mustaqillik ko‘chasi', 'Bobur ko‘chasi', 'Alisher Navoiy ko‘chasi'],
    schools: buildSchools(104, [
      'Denov tumani 1-sonli ixtisoslashtirilgan maktab-internati (PIIMA)',
      'Denov tumani 2-sonli ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      '75-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (75-IDUM)',
      'Denov bolalar musiqa va san’at maktabi',
    ]),
  },
  'jarqorgon': {
    cities: ['Jarqo‘rg‘on', 'Kakaydi', 'Minor', 'Surxon', 'Markaziy'],
    mahallas: ['Jarqo‘rg‘on MFY', 'Kakaydi MFY', 'Minor MFY', 'Surxon MFY', 'Markaziy MFY'],
    streets: ['O‘zbekiston ko‘chasi', 'Jarqo‘rg‘on ko‘chasi', 'Mustaqillik ko‘chasi'],
    schools: buildSchools(66, [
      'Jarqo‘rg‘on tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'muzrabot': {
    cities: ['Xalqobod', 'Muzrabot', 'Beshqo‘ton', 'Obinazir', 'Sopollitepa'],
    mahallas: ['Beshqo‘ton MFY', 'Muzrabot MFY', 'Obinazir MFY', 'Sopollitepa MFY', 'Xalqobod MFY'],
    streets: ['Xalqobod ko‘chasi', 'Mustaqillik ko‘chasi', 'Amudaryo ko‘chasi'],
    schools: buildSchools(58, [
      'Muzrabot tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'oltinsoy': {
    cities: ['Qorluq', 'Oltinsoy', 'Vaxshivor', 'Mirshodi', 'Bibizaynab'],
    mahallas: ['Bibizaynab MFY', 'Mirshodi MFY', 'Oltinsoy MFY', 'Qorluq MFY', 'Vaxshivor MFY'],
    streets: ['Qorluq ko‘chasi', 'Oltinsoy ko‘chasi', 'Mustaqillik ko‘chasi'],
    schools: buildSchools(69, [
      'Oltinsoy tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'qiziriq': {
    cities: ['Sariq', 'Qiziriq', 'Karmaki', 'Istara', 'Paxtakor'],
    mahallas: ['Istara MFY', 'Karmaki MFY', 'Paxtakor MFY', 'Qiziriq MFY', 'Sariq MFY'],
    streets: ['Sariq ko‘chasi', 'Mustaqillik ko‘chasi', 'Navoiy ko‘chasi'],
    schools: buildSchools(43, [
      'Qiziriq tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'qumqorgon': {
    cities: ['Qumqo‘rg‘on', 'Elbayon', 'Oqjar', 'Arpapoya', 'Jaloyir', 'Beshqahramon'],
    mahallas: ['Arpapoya MFY', 'Elbayon MFY', 'Jaloyir MFY', 'Oqjar MFY', 'Qumqo‘rg‘on MFY', 'Beshqahramon MFY'],
    streets: ['Mustaqillik ko‘chasi', 'Qumqo‘rg‘on ko‘chasi', 'O‘zbekiston ko‘chasi'],
    schools: buildSchools(83, [
      'Qumqo‘rg‘on tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'sariosiyo': {
    cities: ['Sariosiyo', 'Sharg‘un', 'Sangardak', 'Dashnobod', 'Toqchiyon'],
    mahallas: ['Dashnobod MFY', 'Sangardak MFY', 'Sariosiyo MFY', 'Sharg‘un MFY', 'Toqchiyon MFY'],
    streets: ['Sariosiyo ko‘chasi', 'Sharg‘un ko‘chasi', 'Mustaqillik ko‘chasi'],
    schools: buildSchools(87, [
      'Sariosiyo tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'sherobod': {
    cities: ['Sherobod', 'Pashxurt', 'Zarbag', 'Tallashqon', 'Seplon'],
    mahallas: ['Pashxurt MFY', 'Seplon MFY', 'Sherobod MFY', 'Tallashqon MFY', 'Zarbag MFY'],
    streets: ['Mustaqillik ko‘chasi', 'Sherobod ko‘chasi', 'Al-Termiziy ko‘chasi'],
    schools: buildSchools(75, [
      'Sherobod tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'shorchi': {
    cities: ['Sho‘rchi', 'Elobod', 'Dalvarzin', 'Baxtlitepa', 'Jaloyir', 'Olatemir'],
    mahallas: ['Baxtlitepa MFY', 'Dalvarzin MFY', 'Elobod MFY', 'Jaloyir MFY', 'Sho‘rchi MFY', 'Olatemir MFY'],
    streets: ['Mustaqillik ko‘chasi', 'Sho‘rchi ko‘chasi', 'Bobur ko‘chasi'],
    schools: buildSchools(71, [
      'Sho‘rchi tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'termiz': {
    cities: ['Uchqizil', 'Qoraxon', 'Yangibod', 'Solihobod', 'Limonchi'],
    mahallas: ['Uchqizil MFY', 'Qoraxon MFY', 'Yangibod MFY', 'Solihobod MFY', 'Limonchi MFY'],
    streets: ['Uchqizil ko‘chasi', 'Termiz yo‘li', 'Mustaqillik ko‘chasi'],
    schools: buildSchools(38, [
      'Termiz tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'uzun': {
    cities: ['Uzun', 'Bobotog‘', 'Jonchekka', 'Yangi Ro‘zg‘or', 'Fayzobod'],
    mahallas: ['Bobotog‘ MFY', 'Fayzobod MFY', 'Jonchekka MFY', 'Uzun MFY', 'Yangi Ro‘zg‘or MFY'],
    streets: ['Mustaqillik ko‘chasi', 'Uzun ko‘chasi', 'Bobotog‘ ko‘chasi'],
    schools: buildSchools(69, [
      'Uzun tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
};

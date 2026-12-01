function buildSchools(maxNum, extra = []) {
  const out = [];
  for (let i = 1; i <= maxNum; i++) out.push(`${i}-maktab`);
  return out.concat(extra);
}

export const WEST_DB = {
  // ==================== XORAZM VILOYATI (13) ====================
  'urganch shahri': {
    cities: ['Urganch', 'Jannatmakon'],
    mahallas: [
      'Al-Xorazmiy MFY', 'Avesto MFY', 'Beruniy MFY', 'Do‘stlik MFY', 'Jaloliddin Manguberdi MFY',
      'Navro‘z MFY', 'Olimpiya MFY', 'Temiryo‘lchilar MFY', 'Ashxobod MFY', 'Beshmergan MFY',
      'Gulshan MFY', 'Islomobod MFY', 'Jannatmakon MFY', 'Ma’rifat MFY', 'Mustaqillik MFY',
    ],
    streets: [
      'Al-Xorazmiy ko‘chasi', 'Pahlavon Mahmud ko‘chasi', 'Amir Temur ko‘chasi', 'Tinchlik ko‘chasi',
      'Gurlan ko‘chasi', 'Islom Karimov ko‘chasi', 'Jaloliddin Manguberdi ko‘chasi', 'Mustaqillik ko‘chasi',
    ],
    schools: buildSchools(33, [
      'Al-Xorazmiy nomidagi xalqaro fizika va matematika maktab-internati',
      'Urganch shahar 1-sonli ixtisoslashtirilgan maktab-internati (PIIMA)',
      'Urganch shahar 2-sonli ixtisoslashtirilgan maktab (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      '5-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (5-IDUM)',
      '17-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (17-IDUM)',
      'UrDU qoshidagi akademik litsey',
      'Urganch olimpiya va paralimpiya sport maktab-internati',
      'Urganch bolalar musiqa va san’at maktabi',
    ]),
  },
  'xiva shahri': {
    cities: ['Xiva', 'Ichan Qal‘a', 'Dishan Qal‘a'],
    mahallas: [
      'Dishan Qal‘a MFY', 'Ichan Qal‘a MFY', 'Kaltaminor MFY', 'Meveston MFY',
      'Sangardak MFY', 'Gulshan MFY', 'Lolazor MFY', 'Shixlar MFY', 'Tozabog‘ MFY',
    ],
    streets: [
      'Pahlavon Mahmud ko‘chasi', 'Amir Temur ko‘chasi', 'Mustaqillik ko‘chasi',
      'Feruz ko‘chasi', 'Islom Xo‘ja ko‘chasi', 'Najmiddin Kubro ko‘chasi',
    ],
    schools: buildSchools(21, [
      'Xiva shahridagi Prezident maktabi',
      'Muhammad Rizo Ogahiy nomidagi ijod maktabi',
      'Xiva shahar ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      'Xiva bolalar musiqa va san’at maktabi',
    ]),
  },
  'bogot': {
    cities: ['Bog‘ot', 'Qipchoq', 'Nayman', 'O‘zbekiston', 'Qulonqorabog‘', 'Dehqonbozor'],
    mahallas: ['Bog‘ot MFY', 'Nayman MFY', 'O‘zbekiston MFY', 'Qipchoq MFY', 'Qulonqorabog‘ MFY', 'Dehqonbozor MFY'],
    streets: ['O‘zbekiston ko‘chasi', 'Bog‘ot ko‘chasi', 'Mustaqillik ko‘chasi'],
    schools: buildSchools(49, [
      'Bog‘ot tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      'Bog‘ot bolalar musiqa va san’at maktabi',
    ]),
  },
  'gurlan': {
    cities: ['Gurlan', 'Vazir', 'Eshimjiron', 'Birlashgan', 'Saxtiyon', 'Do‘simbiy'],
    mahallas: ['Birlashgan MFY', 'Eshimjiron MFY', 'Gurlan MFY', 'Saxtiyon MFY', 'Vazir MFY', 'Do‘simbiy MFY'],
    streets: ['Mustaqillik ko‘chasi', 'Gurlan ko‘chasi', 'Pahlavon Mahmud ko‘chasi'],
    schools: buildSchools(45, [
      'Gurlan tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      'Gurlan bolalar musiqa va san’at maktabi',
    ]),
  },
  'hazorasp': {
    cities: ['Hazorasp', 'Karvak', 'Beshta', 'Pichoqchi', 'Ovshar', 'Muxomon'],
    mahallas: ['Beshta MFY', 'Hazorasp MFY', 'Karvak MFY', 'Ovshar MFY', 'Pichoqchi MFY', 'Muxomon MFY'],
    streets: ['Sulaymonov ko‘chasi', 'Mustaqillik ko‘chasi', 'Hazorasp ko‘chasi'],
    schools: buildSchools(55, [
      'Hazorasp tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      'Hazorasp bolalar musiqa va san’at maktabi',
    ]),
  },
  'qoshkopir': {
    cities: ['Qo‘shko‘pir', 'Xadra', 'O‘zbekyop', 'Qotog‘on', 'Shixmashhad', 'G‘azovot'],
    mahallas: ['O‘zbekyop MFY', 'Qo‘shko‘pir MFY', 'Qotog‘on MFY', 'Shixmashhad MFY', 'Xadra MFY', 'G‘azovot MFY'],
    streets: ['Mustaqillik ko‘chasi', 'Qo‘shko‘pir ko‘chasi', 'Al-Xorazmiy ko‘chasi'],
    schools: buildSchools(54, [
      'Qo‘shko‘pir tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'shovot': {
    cities: ['Shovot', 'Chig‘atoyqal‘a', 'Katqal‘a', 'Bo‘yrachi', 'Izboskan', 'Qiyot'],
    mahallas: ['Bo‘yrachi MFY', 'Chig‘atoyqal‘a MFY', 'Izboskan MFY', 'Katqal‘a MFY', 'Shovot MFY', 'Qiyot MFY'],
    streets: ['Mustaqillik ko‘chasi', 'Shovot ko‘chasi', 'Turkiston ko‘chasi'],
    schools: buildSchools(54, [
      'Al-Xorazmiy nomidagi ixtisoslashtirilgan maktab-internat (Shovot)',
      'Shovot tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'tuproqqala': {
    cities: ['Pitnak', 'Tuproqqal‘a', 'Sarimoy', 'Muhabbat', 'Nukusyop', 'Shexlar'],
    mahallas: ['Muhabbat MFY', 'Nukusyop MFY', 'Pitnak MFY', 'Sarimoy MFY', 'Tuproqqal‘a MFY', 'Shexlar MFY'],
    streets: ['Pitnak ko‘chasi', 'Mustaqillik ko‘chasi', 'Avtozavod ko‘chasi'],
    schools: buildSchools(22, [
      'Tuproqqal‘a tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'urganch': {
    cities: ['Qorovul', 'Chakkasholikor', 'Yuqori bog‘', 'G‘oybu', 'Chondirqi', 'Cholish'],
    mahallas: ['Qorovul MFY', 'Chakkasholikor MFY', 'Yuqori bog‘ MFY', 'G‘oybu MFY', 'Chondirqi MFY', 'Cholish MFY'],
    streets: ['Qorovul ko‘chasi', 'G‘oybu ko‘chasi', 'Urganch yo‘li', 'Mustaqillik ko‘chasi'],
    schools: buildSchools(49, [
      'Urganch tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'xiva': {
    cities: ['Qosmaobod', 'Gandimiyon', 'Chinobod', 'Soyot', 'Juryon'],
    mahallas: ['Qosmaobod MFY', 'Gandimiyon MFY', 'Chinobod MFY', 'Soyot MFY', 'Juryon MFY', 'Oqyor MFY'],
    streets: ['Gandimiyon ko‘chasi', 'Qosmaobod ko‘chasi', 'Mustaqillik ko‘chasi'],
    schools: buildSchools(46, [
      'Xiva tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'xonqa': {
    cities: ['Xonqa', 'Madir', 'Qoraqosh', 'Sarapoyon', 'Tomadurgadik', 'Olaja'],
    mahallas: ['Madir MFY', 'Qoraqosh MFY', 'Sarapoyon MFY', 'Tomadurgadik MFY', 'Xonqa MFY', 'Olaja MFY'],
    streets: ['Xonqa ko‘chasi', 'Mustaqillik ko‘chasi', 'Navoiy ko‘chasi'],
    schools: buildSchools(52, [
      'Xonqa tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      'Xonqa bolalar musiqa va san’at maktabi',
    ]),
  },
  'yangiariq': {
    cities: ['Yangiariq', 'Ostona', 'Tagan', 'Kattabog‘', 'Chiqqirchi', 'Gullanbog‘'],
    mahallas: ['Chiqqirchi MFY', 'Kattabog‘ MFY', 'Ostona MFY', 'Tagan MFY', 'Yangiariq MFY', 'Gullanbog‘ MFY'],
    streets: ['Yangiariq ko‘chasi', 'Mustaqillik ko‘chasi', 'Ostona ko‘chasi'],
    schools: buildSchools(42, [
      'Yangiariq tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'yangibozor': {
    cities: ['Yangibozor', 'Bo‘zqal‘a', 'Bog‘olon', 'Shirinkungirot', 'Uyg‘ur'],
    mahallas: ['Bog‘olon MFY', 'Bo‘zqal‘a MFY', 'Shirinkungirot MFY', 'Yangibozor MFY', 'Uyg‘ur MFY'],
    streets: ['Yangibozor ko‘chasi', 'Mustaqillik ko‘chasi', 'Navoiy ko‘chasi'],
    schools: buildSchools(34, [
      'Yangibozor tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },

  // ==================== QORAQALPOG'ISTON RESPUBLIKASI (17) ====================
  'nukus shahri': {
    cities: ['Nukus', 'Qaratau', 'Bestobe'],
    mahallas: [
      '21-mikrorayon', '22-mikrorayon', '23-mikrorayon', '24-mikrorayon', '25-mikrorayon',
      'Allaniyaz Qaharman MFY', 'Altinkol MFY', 'Berdax MFY', 'Doslik MFY', 'G‘arezsizlik MFY',
      'Jeke Terek MFY', 'Kok Ozek MFY', 'Nauriz MFY', 'Qoskol MFY', 'Shig‘is MFY',
      'Teleorayon MFY', 'Turon MFY', 'Aq Jag‘is MFY', 'G‘olibiyat MFY',
    ],
    streets: [
      'Qaraqalpaqstan ko‘chasi', 'Doslik guzari', 'Berdax shoh ko‘chasi',
      'A. Dosnazarov ko‘chasi', 'E. Alako‘z ko‘chasi', 'Turtkul guzari', 'M. Jumanazarov ko‘chasi',
    ],
    schools: buildSchools(53, [
      'Nukus shahridagi Prezident maktabi',
      'Ibroyim Yusupov nomidagi ijod maktabi',
      'Nukus shahar 1-sonli ixtisoslashtirilgan maktab-internati (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      '22-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (22-IDUM)',
      '31-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (31-IDUM)',
      'QDU (Berdax) qoshidagi akademik litsey',
      'Nukus olimpiya va paralimpiya sport maktab-internati',
      'Nukus bolalar musiqa va san’at maktabi',
    ]),
  },
  'amudaryo': {
    cities: ['Mang‘it', 'Qipchoq', 'Xitoy', 'Qilichboy', 'Nazarxon', 'Jumurtov'],
    mahallas: ['Mang‘it MFY', 'Nazarxon MFY', 'Qilichboy MFY', 'Qipchoq MFY', 'Xitoy MFY', 'Jumurtov MFY'],
    streets: ['Mang‘it ko‘chasi', 'Amudaryo ko‘chasi', 'Mustaqillik ko‘chasi'],
    schools: buildSchools(84, [
      'Amudaryo tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      'Mang‘it bolalar musiqa va san’at maktabi',
    ]),
  },
  'beruniy': {
    cities: ['Beruniy', 'Biybozor', 'Shabboz', 'Do‘stlik', 'Navoiy', 'Qizilqal‘a'],
    mahallas: ['Beruniy MFY', 'Biybozor MFY', 'Do‘stlik MFY', 'Navoiy MFY', 'Shabboz MFY', 'Qizilqal‘a MFY'],
    streets: ['Xalqlar do‘stligi ko‘chasi', 'Beruniy ko‘chasi', 'Mustaqillik ko‘chasi'],
    schools: buildSchools(71, [
      'Beruniy tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      'Beruniy bolalar musiqa va san’at maktabi',
    ]),
  },
  'bozatov': {
    cities: ['Qazanketken', 'Erkindarya', 'Aspantay', 'Kusxanatov'],
    mahallas: ['Aspantay MFY', 'Erkindarya MFY', 'Kusxanatov MFY', 'Qazanketken MFY'],
    streets: ['Qazanketken ko‘chasi', 'Mustaqillik ko‘chasi'],
    schools: buildSchools(16, [
      'Bo‘zatov tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'chimboy': {
    cities: ['Chimboy', 'Baxitli', 'Qizilozek', 'Tazgara', 'Keneges'],
    mahallas: ['Baxitli MFY', 'Chimboy MFY', 'Qizilozek MFY', 'Tazgara MFY', 'Keneges MFY'],
    streets: ['Berdax ko‘chasi', 'Chimboy ko‘chasi', 'Mustaqillik ko‘chasi'],
    schools: buildSchools(58, [
      'Chimboy tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'ellikqala': {
    cities: ['Bo‘ston', 'Tozabog‘', 'Saribiy', 'Qilchinoq', 'Qizilqum', 'Ellikqal‘a'],
    mahallas: ['Bo‘ston MFY', 'Qilchinoq MFY', 'Qizilqum MFY', 'Saribiy MFY', 'Tozabog‘ MFY', 'Ellikqal‘a MFY'],
    streets: ['Bo‘ston ko‘chasi', 'Mustaqillik ko‘chasi', 'Navoiy ko‘chasi'],
    schools: buildSchools(75, [
      'Ellikqal‘a tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      'Bo‘ston bolalar musiqa va san’at maktabi',
    ]),
  },
  'kegeyli': {
    cities: ['Kegeyli', 'Xalqobod', 'Abat', 'Juzimbag‘', 'Qumshungil'],
    mahallas: ['Abat MFY', 'Juzimbag‘ MFY', 'Kegeyli MFY', 'Qumshungil MFY', 'Xalqobod MFY'],
    streets: ['Kegeyli ko‘chasi', 'Xalqobod ko‘chasi', 'Mustaqillik ko‘chasi'],
    schools: buildSchools(57, [
      'Kegeyli tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'moynoq': {
    cities: ['Mo‘ynoq', 'Qozoqdaryo', 'Uchsay', 'Hakimota', 'Bozatau'],
    mahallas: ['Bozatau MFY', 'Hakimota MFY', 'Mo‘ynoq MFY', 'Qozoqdaryo MFY', 'Uchsay MFY'],
    streets: ['Ajiniyoz ko‘chasi', 'Mo‘ynoq ko‘chasi', 'Mustaqillik ko‘chasi'],
    schools: buildSchools(16, [
      'Mo‘ynoq tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'nukus': {
    cities: ['Oqmang‘it', 'Qirantov', 'Kerder', 'Samanbay', 'Baqanshaqli'],
    mahallas: ['Oqmang‘it MFY', 'Qirantov MFY', 'Kerder MFY', 'Samanbay MFY', 'Baqanshaqli MFY'],
    streets: ['Oqmang‘it ko‘chasi', 'Mustaqillik ko‘chasi', 'Berdax ko‘chasi'],
    schools: buildSchools(34, [
      'Nukus tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'qanlikol': {
    cities: ['Qanliko‘l', 'Altinkol', 'Navro‘z', 'Bostan', 'Qosjap'],
    mahallas: ['Altinkol MFY', 'Bostan MFY', 'Navro‘z MFY', 'Qanliko‘l MFY', 'Qosjap MFY'],
    streets: ['Qanliko‘l ko‘chasi', 'Mustaqillik ko‘chasi', 'Navoiy ko‘chasi'],
    schools: buildSchools(25, [
      'Qanliko‘l tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'qongirot': {
    cities: ['Qo‘ng‘irot', 'Oltinko‘l', 'Jasliq', 'Elobod', 'Qoraqalpog‘iston', 'Raushan'],
    mahallas: ['Elobod MFY', 'Jasliq MFY', 'Oltinko‘l MFY', 'Qo‘ng‘irot MFY', 'Raushan MFY', 'Qoraqalpog‘iston MFY'],
    streets: ['Qo‘ng‘irot ko‘chasi', 'Mustaqillik ko‘chasi', 'G‘arezsizlik ko‘chasi'],
    schools: buildSchools(61, [
      'Qo‘ng‘irot tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      'Qo‘ng‘irot bolalar musiqa va san’at maktabi',
    ]),
  },
  'qoraozak': {
    cities: ['Qorao‘zak', 'Qoybaq', 'Madaniyat', 'Berdaq', 'Qarako‘l'],
    mahallas: ['Berdaq MFY', 'Madaniyat MFY', 'Qorao‘zak MFY', 'Qoybaq MFY', 'Qarako‘l MFY'],
    streets: ['Qorao‘zak ko‘chasi', 'Mustaqillik ko‘chasi', 'Berdaq ko‘chasi'],
    schools: buildSchools(34, [
      'Qorao‘zak tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'shumanay': {
    cities: ['Shumanay', 'Birleshik', 'Diyxanabad', 'Mamiy', 'Sarmantay'],
    mahallas: ['Birleshik MFY', 'Diyxanabad MFY', 'Mamiy MFY', 'Shumanay MFY', 'Sarmantay MFY'],
    streets: ['Shumanay ko‘chasi', 'Mustaqillik ko‘chasi'],
    schools: buildSchools(34, [
      'Shumanay tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'taxiatosh': {
    cities: ['Taxiatosh', 'Naymanko‘l', 'Sarayko‘l', 'Keneges'],
    mahallas: ['Keneges MFY', 'Naymanko‘l MFY', 'Sarayko‘l MFY', 'Taxiatosh MFY', 'Do‘stlik MFY'],
    streets: ['Taxiatosh ko‘chasi', 'Mustaqillik ko‘chasi', 'Energetiklar ko‘chasi'],
    schools: buildSchools(24, [
      'Taxiatosh tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'taxtakopir': {
    cities: ['Taxtako‘pir', 'Beltau', 'Qaraoy', 'Mulik', 'Atako‘l'],
    mahallas: ['Beltau MFY', 'Mulik MFY', 'Qaraoy MFY', 'Taxtako‘pir MFY', 'Atako‘l MFY'],
    streets: ['Taxtako‘pir ko‘chasi', 'Mustaqillik ko‘chasi'],
    schools: buildSchools(31, [
      'Taxtako‘pir tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
    ]),
  },
  'tortkol': {
    cities: ['To‘rtko‘l', 'O‘zbekiston', 'Sho‘raxon', 'Otauba', 'Kaltaminor', 'Jambasqal‘a'],
    mahallas: ['Jambasqal‘a MFY', 'Kaltaminor MFY', 'Otauba MFY', 'Sho‘raxon MFY', 'To‘rtko‘l MFY', 'O‘zbekiston MFY'],
    streets: ['To‘rtko‘l shoh ko‘chasi', 'Mustaqillik ko‘chasi', 'Alisher Navoiy ko‘chasi'],
    schools: buildSchools(71, [
      'To‘rtko‘l tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      'To‘rtko‘l bolalar musiqa va san’at maktabi',
    ]),
  },
  'xojayli': {
    cities: ['Xo‘jayli', 'Vodnik', 'Sarichuqur', 'Kulab', 'Kenes', 'Mustaqillik'],
    mahallas: ['Kenes MFY', 'Kulab MFY', 'Sarichuqur MFY', 'Vodnik MFY', 'Xo‘jayli MFY', 'Mustaqillik MFY'],
    streets: ['Xo‘jayli ko‘chasi', 'Mustaqillik ko‘chasi', 'Berdax ko‘chasi'],
    schools: buildSchools(74, [
      'Xo‘jayli tumani ixtisoslashtirilgan maktabi (PIIMA)',
      '1-sonli ixtisoslashtirilgan davlat umumta’lim maktabi (1-IDUM)',
      'Xo‘jayli bolalar musiqa va san’at maktabi',
    ]),
  },
};

/* DATA: motor, sparepart, tahap kedai, upgrade, pekerja, acara.
   Nama motor semuanya rekaan. Kod, saiz dan piawaian (C7HSA, 428, YTZ5S, JASO MA2...) ikut jenis yang ada di pasaran.
   Harga ialah harga borong anggaran dalam RM. */

const VER='1.4',BINA='1.4';
const MOTOR={
 k100:{n:'Kancil 100',j:'Kapcai klasik, 97cc karburetor',lv:1,rangka:'kapcai',enjin:'kecil',warna:['#b3171f','#1d4fa3','#1b1c20','#0f6b45']},
 a110:{n:'Angin 110 Fi',j:'Kapcai, 110cc fuel injection',lv:1,rangka:'kapcai',enjin:'kecil',disk:1,sport:1,warna:['#1d5fc4','#c4232a','#dfe1e4','#25272c']},
 s125:{n:'Lipas 125',j:'Skuter automatik CVT, 125cc',lv:2,rangka:'skuter',enjin:'skuter',disk:1,sport:1,warna:['#dfe1e4','#b8202a','#2b2d33','#3a8fb7']},
 v125:{n:'Tebuan 125',j:'Skuter retro badan besi, 125cc',lv:2,rangka:'retro',enjin:'skuter',warna:['#8fc0b0','#e3d6b4','#b5342c','#d9a23a']},
 h135:{n:'Helang 135',j:'Supercub 4 klep, 135cc, clutch tangan',lv:2,rangka:'cub',enjin:'laju',disk:2,sport:1,warna:['#1747a8','#b81f27','#1c1d21','#d4571c']},
 j150:{n:'Jebat 150',j:'Supercub Fi, 150cc, 5 gear',lv:3,rangka:'cub',enjin:'laju',disk:2,sport:1,warna:['#1b57c9','#c4232a','#17181c','#1f8f9f']},
 d125:{n:'Tedung 125',j:'Kapcai dua lejang (2T), 125cc, 6 gear',lv:3,rangka:'lejang',enjin:'dua',disk:1,sport:1,warna:['#e8b417','#1f5fb5','#b81f27','#1b1c20']},
 x150:{n:'Belukar 150',j:'Motor trail, 150cc, tayar kotak',lv:3,rangka:'trail',enjin:'sport',disk:1,warna:['#2f8f3a','#e06a17','#e6e7e9']},
 m155:{n:'Badak 155',j:'Maxi scooter, 155cc, badan besar',lv:3,rangka:'maxi',enjin:'skuter',disk:2,sport:1,warna:['#3a3f47','#17335f','#d7dade','#8c1d24']},
 b135:{n:'Belalang 135',j:'Dua lejang (2T) klasik, 6 gear',lv:4,rangka:'klasik',enjin:'dua',warna:['#17181c','#a51d25','#254a9c']},
 t150:{n:'Taring 150R',j:'Supercub DOHC, 150cc, 6 gear',lv:4,rangka:'cub',enjin:'laju',disk:2,sport:1,warna:['#c21f27','#d96b12','#20222a','#e6e7ea']},
 g155:{n:'Garuda 155',j:'Supercub generasi baru, 155cc, 6 gear',lv:4,rangka:'helang',enjin:'sport',disk:2,sport:1,warna:['#0f7f86','#20242c','#c4232a','#d9dce0']},
 n150:{n:'Harimau 150N',j:'Naked sport, 155cc, fork terbalik',lv:4,rangka:'naked',enjin:'sport',disk:2,sport:1,warna:['#23262c','#1b57c9','#8f959b']},
 c250:{n:'Badang 250',j:'Cruiser rendah, 250cc, tayar besar',lv:5,rangka:'cruiser',enjin:'besar',disk:2,sport:1,warna:['#5a1420','#1b1c20','#24452f']},
 r250:{n:'Kilat 250RR',j:'Sport fairing penuh, 250cc',lv:5,rangka:'sport',enjin:'kembar',disk:2,sport:1,warna:['#1b57c9','#c4232a','#2f9a3c','#17181c']},
};

const KAT=[['enjin','Enjin & minyak'],['brek','Brek & tayar'],['rantai','Rantai & CVT'],['elektrik','Elektrik'],['luar','Handle & body']];
const GRED=['Local','Ori'];

/* v: [nombor id, kod, kos borong local, 'motor motor', {spec}, {parameter model}]   r = ringkas, u = upah pasang */
const SP={
 plug:{n:'Plug',r:'Percikan api enjin',k:'enjin',lv:1,w:9,u:5,fn:'Hasilkan percikan api untuk bakar campuran minyak dan udara.',alat:'Spana plug',x:[1,1.6],
  t:['Pagi pagi susah nak hidup, bila hidup dia macam batuk batuk.','Dah tekan start banyak kali baru menyala, minyak ada je.'],
  v:[[0,'C7HSA',6,'k100',{'Bebenang':'10 mm','Reach':'12.7 mm','Saiz hex':'16 mm','Gap':'0.6 – 0.7 mm'},{r:1.27}],
     [2,'CPR8EA-9',9,'a110 h135 s125 v125 m155',{'Bebenang':'10 mm','Reach':'19 mm','Saiz hex':'16 mm','Gap':'0.8 – 0.9 mm'},{r:1.9}],
     [3,'CR8E',10,'j150 t150 n150 x150 r250 g155 c250',{'Bebenang':'10 mm','Reach':'19 mm','Saiz hex':'16 mm','Gap':'0.7 – 0.8 mm'},{r:1.9}],
     [5,'BR8ES',7,'b135 d125',{'Bebenang':'14 mm','Reach':'19 mm','Saiz hex':'20.8 mm','Gap':'0.7 – 0.8 mm'},{r:1.9,w:1.35}]]},
 oil:{n:'Minyak hitam',r:'Lincirkan enjin',k:'enjin',lv:1,w:13,u:5,fn:'Lincirkan dan sejukkan bahagian dalam enjin. Tukar setiap 2,000 – 3,000 km.',alat:'Spana 17 mm, corong dan talam',x:[1,1.9],gn:['Mineral','Fully synthetic'],
  t:['Dah 3,000 km tak servis, bunyi enjin makin kasar.','Bila tengok kat cermin minyak, warna dia dah macam kopi O.'],
  v:[[0,'20W-50',13,'k100 a110 b135 d125',{'Kelikatan':'SAE 20W-50','Piawaian':'JASO MA','Isi':'0.8 L'},{c:'#b3171f',l:'20W-50'}],
     [1,'10W-40',17,'h135 j150 t150 n150 x150 r250 g155 c250',{'Kelikatan':'SAE 10W-40','Piawaian':'JASO MA2','Isi':'1.0 L'},{c:'#1b4fae',l:'10W-40'}],
     [2,'10W-40 skuter',16,'s125 v125 m155',{'Kelikatan':'SAE 10W-40','Piawaian':'JASO MB','Isi':'0.8 L'},{c:'#0f7a6e',l:'SKUTER'}]]},
 airfil:{n:'Air filter',r:'Tapis udara masuk',k:'enjin',lv:2,w:6,u:5,fn:'Tapis habuk sebelum udara masuk ke enjin.',alat:'Skrudriver Philips',x:[1,1.8],
  t:['Motor berat nak lari, minyak pun kuat makan. Macam tak cukup nafas.'],
  v:[[0,'Span bulat',7,'k100 b135 d125',{'Jenis':'Span basah','Saiz':'95 x 70 mm'},{span:1}],
     [2,'Panel kapcai',12,'a110 h135 j150 t150 g155',{'Jenis':'Kertas viscous','Saiz':'175 x 100 mm'},{w:17.5,h:10}],
     [4,'Panel skuter',13,'s125 v125 m155',{'Jenis':'Kertas viscous','Saiz':'200 x 110 mm'},{w:19,h:11}],
     [6,'Panel sport',16,'n150 x150 r250 c250',{'Jenis':'Kertas viscous','Saiz':'165 x 120 mm'},{w:16.5,h:12}]]},
 clutch:{n:'Plat clutch',r:'Sambung kuasa ke gear',k:'enjin',lv:3,w:5,u:25,fn:'Sambung dan lepaskan kuasa enjin ke gearbox.',alat:'T 8 mm',x:[1,1.9],
  t:['Rpm naik tapi motor tak laju, terasa licin bila naik bukit.'],
  v:[[0,'3 keping',22,'k100 a110',{'Garis pusat':'100 mm','Bilangan':'3 keping'},{n:3}],
     [2,'5 keping',38,'h135 j150 t150 n150 x150 r250 b135 d125 g155 c250',{'Garis pusat':'118 mm','Bilangan':'5 keping'},{n:5}]]},
 karb:{n:'Karburetor / throttle body',r:'Campur minyak dan udara',k:'enjin',lv:4,w:4,u:18,fn:'Campur minyak dengan udara ikut kadar yang betul.',alat:'Spana 10 mm',x:[1,2],
  t:['Rpm turun naik sendiri masa berhenti kat lampu isyarat. Plug dah baru pun sama.'],
  v:[[0,'Karb 20 mm',60,'k100 v125 b135 h135 d125',{'Venturi':'20 mm','Main jet':'82'},{}],
     [4,'Throttle body 28 mm',140,'a110 s125 m155 j150 t150 n150 x150 r250 g155 c250',{'Lubang':'28 mm','Sensor':'TPS + IAT'},{fi:1}]]},
 blok:{n:'Blok + piston',r:'Jantung enjin',k:'enjin',lv:4,w:3,u:80,fn:'Silinder dan piston, jantung kepada enjin.',alat:'Soket 10 mm',x:[1,2],
  t:['Keluar asap putih berkepul, minyak hitam cepat sangat kering. Kuasa pun dah hilang.'],
  v:[[0,'Std 50 mm',88,'k100 a110',{'Bore':'50.0 mm','Pin piston':'13 mm'},{R:2.5}],
     [2,'Std 52.4 mm',110,'s125 v125 m155',{'Bore':'52.4 mm','Pin piston':'14 mm'},{R:2.62}],
     [4,'Std 57 mm',150,'h135 j150 t150 n150 x150 g155',{'Bore':'57.0 mm','Pin piston':'14 mm'},{R:2.85}],
     [5,'Std 58 mm 2T',140,'b135 d125',{'Bore':'58.0 mm','Pin piston':'16 mm'},{R:2.9}],
     [6,'Std 72 mm',240,'r250 c250',{'Bore':'72.0 mm','Pin piston':'17 mm'},{R:3.4}]]},
 shoe:{n:'Brake shoe',r:'Brek drum belakang',k:'brek',lv:1,w:9,u:8,fn:'Tekan dinding drum dari dalam untuk perlahankan roda.',alat:'Spana 17 mm',x:[1,1.9],
  t:['Brek belakang tekan sampai habis pun jalan lagi. Bunyi besi bergesel pun ada.'],
  v:[[0,'Drum 110 mm',8,'k100 a110',{'Garis pusat':'110 mm','Lebar':'25 mm'},{R:5.5,w:2.5}],
     [1,'Drum 130 mm',11,'s125 v125 b135 x150 d125',{'Garis pusat':'130 mm','Lebar':'28 mm'},{R:6.5,w:2.8}]]},
 padf:{n:'Brake pad',r:'Brek disc depan',k:'brek',lv:2,w:10,u:6,fn:'Kepit disc untuk berhenti. Tukar bila tebal kurang 1.5 mm.',alat:'Allen 5 mm',x:[1,2.1],
  t:['Bila tekan brek depan bunyi ngiiik panjang, satu simpang toleh.','Disc depan dah bergaris, brek pun dah tak makan.'],
  v:[[0,'Pad 1 piston',8,'a110 s125 m155 x150 d125',{'Saiz':'77 x 42 mm','Caliper':'1 piston'},{w:7.7,h:4.2}],
     [1,'Pad 2 piston',12,'h135 j150 t150 n150 r250 g155 c250',{'Saiz':'83 x 44 mm','Caliper':'2 piston'},{w:8.3,h:4.4}]]},
 disc:{n:'Disc brek',r:'Piring brek depan',k:'brek',lv:3,w:4,u:12,fn:'Piring keluli yang dikepit oleh brake pad.',alat:'Allen 5 mm',x:[1,2],
  t:['Bila brek, handle bergetar. Piring depan dah tak rata.'],
  v:[[0,'220 mm',38,'a110 s125 m155 x150 d125',{'Garis pusat':'220 mm','Tebal':'3.5 mm'},{R:11,n:4}],
     [1,'245 mm',52,'h135 j150 g155',{'Garis pusat':'245 mm','Tebal':'4.0 mm'},{R:12.2,n:4}],
     [2,'276 mm',68,'t150 n150 r250 c250',{'Garis pusat':'276 mm','Tebal':'4.0 mm'},{R:13.8,n:5}]]},
 tiub:{n:'Tiub tayar',r:'Belon angin dalam tayar',k:'brek',lv:1,w:9,u:10,fn:'Belon getah yang simpan angin dalam tayar bertiub.',alat:'Spana 17 mm, umpil tayar',x:[1,1.6],
  t:['Tayar belakang pam pagi, petang dah kempis balik. Dah tampal lima enam tempat.'],
  v:[[0,'2.50-17',7,'k100',{'Saiz':'2.25/2.50-17','Pentil':'TR4'},{R:21,r:2.6}],
     [1,'3.00-18',9,'b135 x150',{'Saiz':'2.75/3.00-18','Pentil':'TR4'},{R:22.5,r:3}]]},
 tayar:{n:'Tayar belakang',r:'Bunga dah botak',k:'brek',lv:2,w:11,u:12,fn:'Satu satunya bahagian yang sentuh jalan. Tukar bila bunga kurang 1.5 mm.',alat:'Spana 17 mm, mesin tayar',x:[1,1.7],
  t:['Tayar belakang dah botak licin macam kepala lutut. Hujan sikit terus melayang.'],
  v:[[1,'2.50-17',34,'k100',{'Saiz':'2.50-17','Jenis':'Bertiub','Angin':'33 psi'},{R:28.5,w:6.5}],
     [3,'80/90-17',50,'a110 h135 d125',{'Saiz':'80/90-17','Jenis':'Tubeless','Angin':'33 psi'},{R:28.8,w:8}],
     [5,'120/70-17',98,'j150 t150 g155',{'Saiz':'120/70-17','Jenis':'Tubeless','Angin':'33 psi'},{R:30,w:12}],
     [8,'100/80-14',58,'s125 m155',{'Saiz':'100/80-14','Jenis':'Tubeless','Angin':'33 psi'},{R:25,w:10}],
     [10,'3.00-18 kotak',55,'b135 x150',{'Saiz':'3.00-18','Jenis':'Bertiub','Angin':'29 psi'},{R:30.6,w:8.5}],
     [12,'140/70-17',150,'n150 r250 c250',{'Saiz':'140/70-17','Jenis':'Tubeless','Angin':'36 psi'},{R:31,w:14}],
     [13,'3.50-10',46,'v125',{'Saiz':'3.50-10','Jenis':'Tubeless','Angin':'33 psi'},{R:21,w:9}]]},
 rantai:{n:'Rantai',r:'Tarik roda belakang',k:'rantai',lv:2,w:7,u:10,fn:'Hantar kuasa dari sprocket enjin ke roda belakang.',alat:'Playar klip rantai',x:[1,1.9],
  t:['Rantai dah kendur melendut, asyik terkeluar bila langgar bonggol.'],
  v:[[0,'420-104L',22,'k100 a110',{'Pitch':'12.70 mm','Lebar':'6.35 mm','Mata':'104L'},{n:34,w:.6}],
     [3,'428-118L',31,'h135 j150 t150 n150 x150 b135 d125 g155',{'Pitch':'12.70 mm','Lebar':'7.75 mm','Mata':'118L'},{n:40,w:.8}],
     [5,'520-112L',62,'r250 c250',{'Pitch':'15.88 mm','Lebar':'6.35 mm','Mata':'112L'},{n:34,w:.9}]]},
 sproket:{n:'Sprocket belakang',r:'Gear roda belakang',k:'rantai',lv:3,w:6,u:15,fn:'Gear yang ditarik rantai. Nisbah gigi tentukan pick up dan top speed.',alat:'Spana 12 mm',x:[1,1.9],
  t:['Gigi gear belakang dah tajam macam mata pancing, rantai baru pun cepat rosak.'],
  v:[[0,'420 36T',24,'k100 a110',{'Siri':'420','Gigi':'36T'},{a:14,b:36}],
     [3,'428 42T',34,'h135 j150 t150 n150 x150 b135 d125 g155',{'Siri':'428','Gigi':'42T'},{a:14,b:42}],
     [6,'520 41T',58,'r250 c250',{'Siri':'520','Gigi':'41T'},{a:14,b:41}]]},
 belt:{n:'Belting CVT',r:'Pengganti rantai skuter',k:'rantai',lv:2,w:7,u:20,fn:'Skuter automatik guna belting, bukan rantai. Tukar setiap 20,000 km.',alat:'T 8 mm',x:[1,2],
  t:['Bila pulas minyak, enjin meraung tapi skuter lambat jalan.'],
  v:[[0,'782 mm',28,'s125 v125',{'Panjang':'782 mm','Lebar':'19 mm'},{}],
     [1,'835 mm',42,'m155',{'Panjang':'835 mm','Lebar':'22 mm'},{}]]},
 bateri:{n:'Bateri',r:'Simpan elektrik',k:'elektrik',lv:2,w:8,u:5,fn:'Simpan elektrik untuk starter, lampu dan hon.',alat:'Skrudriver Philips',x:[1,1.7],
  t:['Tekan starter bunyi tek tek tek je. Hon pun serak.'],
  v:[[0,'YB5L-B 5Ah',30,'k100 v125 b135 d125',{'Voltan':'12 V','Kapasiti':'5 Ah'},{w:12,d:6,h:11}],
     [1,'YTZ5S 3.5Ah',28,'a110 h135 s125 j150 x150',{'Voltan':'12 V','Kapasiti':'3.5 Ah'},{w:11.3,d:7,h:8.5}],
     [2,'YTZ7S 6Ah',52,'t150 m155 n150 r250 g155 c250',{'Voltan':'12 V','Kapasiti':'6 Ah'},{w:11.3,d:7,h:10.5}]]},
 mentol:{n:'Mentol lampu',r:'Lampu depan',k:'elektrik',lv:1,w:7,u:3,fn:'Lampu utama untuk nampak jalan dan elak kena saman.',alat:'Skrudriver Philips',x:[1,1.8],
  t:['Semalam kena tahan polis, lampu depan tak menyala.'],
  v:[[0,'T19 35/35W',4,'k100 a110 h135 b135 d125',{'Soket':'P15D','Kuasa':'35/35 W'},{t:1}],
     [1,'HS1 35/35W',7,'s125 v125 x150',{'Soket':'PX43t','Kuasa':'35/35 W'},{t:2}],
     [2,'H4 60/55W',9,'j150 t150 m155 n150 r250 g155 c250',{'Soket':'P43t','Kuasa':'60/55 W'},{t:3}]]},
 hon:{n:'Hon',r:'Bunyi amaran',k:'elektrik',lv:2,w:4,u:4,fn:'Bunyi amaran 12 volt.',alat:'Spana 10 mm',x:[1,1.7],
  t:['Tekan hon bunyi macam ayam tercekik.'],
  v:[[0,'12V 70 mm',7,'k100 a110 s125 v125 h135 j150 x150 m155 b135 t150 n150 r250 d125 g155 c250',{'Voltan':'12 V','Garis pusat':'70 mm','Bunyi':'105 dB'},{}]]},
 kabelm:{n:'Kabel minyak',r:'Tali dari handle ke enjin',k:'luar',lv:3,w:5,u:8,fn:'Tarik injap minyak bila handle dipulas.',alat:'Spana 10 mm',x:[1,1.7],
  t:['Pulas minyak rasa sangkut, lepas pun tak balik sendiri. Bahaya betul.'],
  v:[[0,'860 mm',8,'k100 a110',{'Panjang':'860 mm'},{}],
     [1,'940 mm',11,'h135 j150 t150 b135 n150 x150 r250 d125 g155 c250',{'Panjang':'940 mm'},{}],
     [2,'1,780 mm',14,'s125 v125 m155',{'Panjang':'1,780 mm'},{}]]},
 lever:{n:'Lever brek',r:'Tangkai brek kanan',k:'luar',lv:1,w:6,u:4,fn:'Tangkai yang jari kita tekan.',alat:'Spana 10 mm',x:[1,1.9],
  t:['Motor jatuh masa parking, tangkai kanan patah separuh.'],
  v:[[0,'Lever drum',6,'k100 v125 b135',{'Jenis':'Tarik kabel'},{}],
     [1,'Lever disc',8,'a110 s125 h135 j150 x150 m155 t150 n150 r250 d125 g155 c250',{'Jenis':'Hidraulik'},{}]]},
 grip:{n:'Handle grip',r:'Getah pemegang',k:'luar',lv:1,w:5,u:3,fn:'Getah pemegang supaya tangan tak licin.',alat:'Penyembur angin',x:[1,1.7],
  t:['Getah pemegang dah melekit, habis hitam tapak tangan.'],
  v:[[0,'22/24 mm',6,'k100 a110 s125 v125 h135 j150 x150 m155 b135 t150 n150 r250 d125 g155 c250',{'Lubang':'22 / 24 mm','Panjang':'120 mm'},{}]]},
 cermin:{n:'Cermin sisi',r:'Tengok belakang',k:'luar',lv:1,w:6,u:3,fn:'Tengok belakang. Tak ada cermin, boleh kena saman.',alat:'Spana 14 mm',x:[1,1.8],
  t:['Kena langgar kat parking, cermin kanan dah retak.'],
  v:[[0,'M10 biasa',9,'k100 a110 h135 j150 x150 b135 t150 n150 r250 d125 g155 c250',{'Bebenang':'M10 x 1.25'},{}],
     [1,'M8 skuter',9,'s125 v125 m155',{'Bebenang':'M8 x 1.25'},{q:1}]]},
 absorber:{n:'Absorber belakang',r:'Serap hentakan',k:'luar',lv:3,w:5,u:15,fn:'Spring dan minyak yang serap hentakan jalan.',alat:'Spana 14 mm',x:[1,2],
  t:['Belakang dah melantun macam kuda, bonceng orang rasa terhentak.'],
  v:[[0,'Dual 325 mm',55,'k100 a110 b135 c250',{'Panjang':'325 mm','Jenis':'Dua batang'},{L:32.5,n:2}],
     [1,'Mono 205 mm',80,'h135 j150 t150 n150 x150 r250 d125 g155',{'Panjang':'205 mm','Jenis':'Monoshock'},{L:20.5,n:1}],
     [3,'Skuter 330 mm',58,'s125 v125 m155',{'Panjang':'330 mm','Jenis':'Sebelah kiri'},{L:33,n:1}]]},
 ekzos:{n:'Ekzos',r:'Paip asap',k:'luar',lv:3,w:4,u:15,fn:'Buang asap dan kawal bunyi enjin.',alat:'Soket 12 mm',x:[1,1.9],
  t:['Paip asap dah reput berlubang, bunyi macam traktor. Jiran dah mula jeling.'],
  v:[[0,'Kapcai',60,'k100 a110',{'Paip':'22 mm','Bahan':'Keluli krom'},{}],
     [1,'Skuter',85,'s125 v125 m155',{'Paip':'25 mm','Bahan':'Keluli hitam'},{p:1}],
     [2,'Supercub',115,'h135 j150 t150 g155',{'Paip':'28 mm','Bahan':'Keluli hitam'},{b:1}],
     [4,'Chamber 2T',120,'b135 d125',{'Paip':'Perut chamber','Bahan':'Keluli 1.0 mm'},{c:1}],
     [5,'Sport',160,'n150 x150 r250 c250',{'Paip':'38 mm','Bahan':'Stainless'},{b:1,s:1}]]},
 cover:{n:'Coverset',r:'Set plastik badan',k:'luar',lv:4,w:4,u:45,fn:'Set penuh plastik luar motor. Warna baru!',alat:'Skrudriver Philips',x:[1,2],
  t:['Badan motor dah pecah sana sini lepas jatuh, nak bagi nampak macam baru balik.'],
  v:[[0,'Set kapcai',115,'k100 a110',{'Isi':'12 keping','Bahan':'Plastik PP'},{r:'kapcai'}],
     [3,'Set supercub',180,'h135 j150 t150 d125 g155',{'Isi':'16 keping','Bahan':'Plastik ABS'},{r:'cub'}],
     [5,'Set skuter',170,'s125 v125 m155',{'Isi':'14 keping','Bahan':'Plastik ABS'},{r:'kapcai'}],
     [6,'Set sport',260,'b135 x150 n150 r250 c250',{'Isi':'11 keping','Bahan':'Plastik ABS'},{r:'cub'}]]},
};

/* Bentangkan jadi senarai SKU rata */
const SKU={};const JENIS=Object.keys(SP);
for(const id of JENIS){const T=SP[id];T.id=id;T.gn=T.gn||GRED;
 T.sku=T.v.map(a=>{const s={id:id+a[0],t:id,kod:a[1],kos:a[2],muat:a[3].split(' '),spec:a[4],p:a[5]};SKU[s.id]=s;return s})}
const bundar=x=>x<20?Math.round(x*2)/2:Math.round(x);
const kosSku=(s,g)=>bundar(s.kos*SP[s.t].x[g]);
const muatkah=(s,m)=>s.muat.includes(m);
const skuMotor=(t,m)=>SP[t].sku.find(s=>muatkah(s,m));

/* Simpanan versi lama: barang digabung ke kod baru, yang dah tak dijual dipulangkan duitnya */
const TUKAR_ID={plug1:'plug2',plug4:'plug3',airfil1:'airfil2',airfil3:'airfil2',airfil5:'airfil0',clutch1:'clutch2',clutch3:'clutch2',karb1:'karb0',karb2:'karb0',karb3:'karb4',blok1:'blok0',blok3:'blok4',padf2:'padf1',padr0:'padf1',padr1:'padf1',tayar0:'tayar1',tayar2:'tayar3',tayar4:'tayar3',tayar6:'tayar5',tayar7:'tayar8',tayar9:'tayar10',rantai1:'rantai0',rantai2:'rantai3',rantai4:'rantai3',sproket1:'sproket0',sproket2:'sproket3',sproket4:'sproket3',sproket5:'sproket3',mentol3:'mentol0',absorber2:'absorber1',absorber4:'absorber0',ekzos3:'ekzos2',cover1:'cover0',cover2:'cover3',cover4:'cover3',kabelc0:'kabelm1',kabelc1:'kabelm1'};
const PULANG={oil2t:14,coolant:10,bfluid:8,oilfil:7,patch:2,rim:110,caliper:92,roller:12,signal:3,cdi:80,rect:23,seal:8,keteng:15,gasket:17,bearing:6};

const TAHAP=[
 {n:'Bawah Pokok',d:'Meja kayu, kanvas biru, tiub tergantung.',kos:0,rep:0,sewa:0,q:3,muat:70,jarak:7,pk:1,gred:1,u:2.4,mh:.35},
 {n:'Bangsal Zink',d:'Bumbung sendiri, rak papan, barang Ori mula masuk.',kos:500,rep:3,sewa:5,q:4,muat:160,jarak:6.4,pk:2,gred:2,u:1.8,mh:.2},
 {n:'Kedai Kampung',d:'Kedai batu dengan kaunter kaca dan bay baiki.',kos:1400,rep:3.5,sewa:15,q:6,muat:340,jarak:5.4,pk:4,gred:2,u:1.3,mh:.08},
 {n:'Kedai Dua Pintu',d:'Dua lot, dua tingkat, motor klasik dan naked mula datang.',kos:3200,rep:3.8,sewa:45,q:8,muat:800,jarak:4,pk:6,gred:2,u:1,mh:0},
 {n:'Pasaraya Moto',d:'Showroom besar, papan LED, tiga bay baiki, motor 250cc.',kos:7500,rep:4.1,sewa:120,q:9,muat:2000,jarak:2.7,pk:8,gred:2,u:1,mh:0},
];

const NAIK=[
 {id:'bangku',n:'Bangku menunggu',d:'Pelanggan sabar 25% lebih lama.',kos:60,lv:1},
 {id:'lampu',n:'Lampu mentol',d:'Kedai tutup lambat sikit, hari jadi 12% lebih panjang.',kos:75,lv:1},
 {id:'papan',n:'Papan tanda tepi jalan',d:'Pelanggan 15% lebih ramai.',kos:90,lv:1},
 {id:'spana',n:'Papan spana lengkap',d:'Zon hijau masa baiki jadi lebih besar.',kos:110,lv:1},
 {id:'angin',n:'Compressor angin',d:'Tukar spanar kepada impact gun, buka skru lagi laju, upah naik 25%.',kos:160,lv:1},
 {id:'kipas',n:'Kipas industri',d:'Pelanggan sabar 20% lebih lama.',kos:200,lv:2},
 {id:'radio',n:'Radio kedai',d:'Kedai ada lagu, pelanggan sabar 10% lebih lama.',kos:50,lv:1},
 {id:'rak',n:'Rak besi tambahan',d:'Ruang stok tambah 40%.',kos:320,lv:2},
 {id:'komputer',n:'Komputer stok',d:'Tanda hijau pada barang yang betul.',kos:800,lv:3},
 {id:'mtayar',n:'Mesin buka tayar',d:'Upah tayar dan tiub dua kali ganda.',kos:950,lv:3},
 {id:'lift',n:'Lift motor',d:'Upah pasang naik 30%.',kos:1400,lv:3},
 {id:'mesinair',n:'Mesin air tin',d:'Untung RM60 setiap hari.',kos:1500,lv:4},
 {id:'aircond',n:'Penghawa dingin',d:'Pelanggan sabar 30% lebih lama.',kos:2600,lv:4},
 {id:'van',n:'Van borong sendiri',d:'Harga borong turun 10%.',kos:3600,lv:4},
 {id:'scanner',n:'Mesin diagnostik',d:'Upah pasang naik 40%.',kos:4800,lv:4},
 {id:'led',n:'Papan LED gergasi',d:'Pelanggan 25% lebih ramai.',kos:7000,lv:5},
];

/* Pekerja: r = tugas, g = gaji sehari, s = kelajuan asas */
const TUGAS={jual:['Jurujual','Layan pelanggan, tolong baiki bila lapang'],mek:['Mekanik','Baiki motor pelanggan paling laju'],stor:['Budak stor','Ganti stok yang terjual tanpa habiskan simpanan kau']};
const PEKERJA=[
 {id:'din',lv:1,n:'Din',r:'jual',g:16,s:1,o:{k:'#c08a5f',s:'#26282d',t:'pacak'}},
 {id:'syafiq',lv:2,n:'Syafiq',r:'mek',g:20,s:1,o:{k:'#a9714b',s:'#3b3f46',t:'topi',c:'#e0a51f',jang:1}},
 {id:'aman',lv:2,n:'Aman',r:'stor',g:14,s:1,o:{k:'#8d5a3a',s:'#38424f',t:'kerinting'}},
 {id:'ina',lv:3,n:'Ina',r:'jual',g:26,s:1.3,o:{k:'#b98058',s:'#2c2c33',t:'tudung',c:'#22568c',pj:1,j:'p'}},
 {id:'lim',lv:3,n:'Lim',r:'mek',g:34,s:1.35,o:{k:'#e2b48b',s:'#3b3f46',t:'pacak',sepet:1,cermin:'#1b1d21'}},
 {id:'kumar',lv:4,n:'Kumar',r:'jual',g:38,s:1.7,o:{k:'#7a4c31',s:'#26282d',t:'rambut',c:'#120f10',mis:1}},
 {id:'boy',lv:4,n:'Boy',r:'mek',g:50,s:1.75,o:{k:'#b67d53',s:'#3b3f46',t:'topi',c:'#b3171f',jaring:1,tembam:1,perut:.7}},
 {id:'mei',lv:3,n:'Mei',r:'stor',g:24,s:1.4,o:{k:'#e2b48b',s:'#2c2c33',t:'panjang',c:'#1a1412',j:'p',sepet:1}},
 {id:'raju',lv:5,n:'Raju',r:'mek',g:65,s:2.2,o:{k:'#7a4c31',s:'#3b3f46',t:'botak',c:'#8f8f8f',tua:1,mis:1,muda:0}},
];

/* cuaca harian: s barang yang laku, m kadar pelanggan, b sanggup bayar, gl gelap langit (0..1) */
const CUACA=[
 {id:'cerah',n:'Cerah',d:'Cuaca elok, ramai orang keluar.',m:1.08,gl:0,p:.36},
 {id:'panas',n:'Panas terik',d:'Enjin cepat panas. Minyak hitam, plug, bateri dan air filter laku.',s:{oil:2.6,plug:2.2,bateri:2.2,airfil:1.8},gl:0,panas:1,p:.22},
 {id:'mendung',n:'Mendung',d:'Orang tunggu hujan dulu, pelanggan kurang sikit.',m:.93,gl:.5,p:.18},
 {id:'hujan',n:'Hujan',d:'Ramai cari tayar, tiub, brek dan rantai.',s:{tayar:3,tiub:2.6,shoe:2.6,padf:2.6,rantai:1.7},m:.86,gl:1,hujan:1,p:.17},
 {id:'ribut',n:'Ribut petir',d:'Jalan sepi, tapi yang datang memang terdesak dan bayar lebih.',s:{tayar:3,mentol:3,bateri:2.2,cermin:2.2,tiub:2},m:.62,b:1.15,gl:1,hujan:1,ribut:1,p:.07}];
const ACARA=[
 {t:'Hujan lebat hari ni',d:'Ramai cari tayar dan brek.',s:{tayar:4,shoe:3,padf:3},m:.85,hujan:1},
 {t:'Konvoi lalu depan kedai',d:'Pelanggan lebih ramai dari biasa.',m:1.45},
 {t:'Sekatan jalan malam tadi',d:'Lampu, cermin dan hon laku keras.',s:{mentol:5,cermin:5,hon:4},m:1.1},
 {t:'Hari gaji',d:'Orang tak berkira sangat pasal harga.',b:1.18,m:1.1},
 {t:'Hujung bulan, poket kering',d:'Semua orang nak murah.',b:.88},
 {t:'Cuti sekolah baru mula',d:'Ramai nak servis sebelum berjalan jauh.',s:{oil:4,tayar:2,rantai:2,plug:3},m:1.3},
 {t:'Pemborong buat jualan murah',d:'Harga borong turun 15% hari ni.',k:.85},
];

/* nama perempuan dan nama orang lama, supaya sepadan dengan rupa */
const NP=new Set(['Kak Nor','Mei Ling','Farah','Siti','Makcik Senah','Priya','Adik Lan','Kak Yah','Aisyah','Shanti']),TUA=new Set(['Pak Mail','Uncle Raju','Pak Cik Halim','Tok Wan','Cikgu Azman']);
const NAMA=['Kak Yah','Aisyah','Shanti','Pak Mail','Abang Long','Haziq','Kak Nor','Ah Seng','Muthu','Uncle Raju','Aiman','Mei Ling','Pak Cik Halim','Farah','Danish','Tok Wan','Siti','Ravi','Izzat','Cikgu Azman','Makcik Senah','Jeff','Wei Jie','Amir','Priya','Bang Chik','Adik Lan'];

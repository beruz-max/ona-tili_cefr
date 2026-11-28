/* Badiiy va ilmiy matnlar + savollar (o‘quv maqsadida yozilgan) */
const TEXTS = {
  badiiy: [
    {
      id: "b1",
      title: "Bahor tongi",
      author: "O‘quv matni",
      level: "O‘rta",
      text: `Bahor tongi qishloq ustidan sekin yoyilib borardi. Havo hali salqin edi, lekin quyosh nurlari daraxtlarning yosh barglariga tushib, ularni yaltiratib turardi. Daryo bo‘yida qamishlar shovullar, uzoqdan xo‘roz ovozi eshitilardi.

Keksa dehqon Yusuf aka ertalabdan dalaga chiqqan edi. U yerga qaradi, tuproqni ovora qilib, uning namligini sezdi. «Yaxshi yomg‘ir yog‘gan ekan», — deb o‘yladi u. Yillar davomida yer bilan ishlagan odam uchun har bir tomchi, har bir shamol muhim edi.

Uning yonida nabirasi Kamol yugurib yurardi. Bola daraxtlar orasidan o‘tib, gullarni terib yurardi. «Bobom, bu gul nima?» — deb so‘radi. Yusuf aka jilmayib: «Bu lola, bolam. Bahorning eng go‘zal mehmoni», — dedi.

Qishloqda hayot sekin oqardi. Odallar ertalab ishga chiqar, kechqurun esa o‘zaro suhbatlashib, choy ichib o‘tirishardi. Hozirgi shahar hayotidan farqli o‘laroq, bu yerda vaqt boshqacha o‘tardi — tinchroq, chuqurroq.

Yusuf aka yoshligida shaharga ketishni orzu qilgan edi. Lekin yer uni ushlab qoldi. Endi u tushunadiki, go‘zallik faqat shahar binolarida emas, balki bahor tongida, daryo shovqinida, nabirasining kulgusida ham bor.

Kun o‘rtalab issiqlashdi. Dalada ishchilar paydo bo‘ldi. Ular bir-biriga salom berib, ishga kirishdilar. Yusuf aka ham o‘z ishini davom ettirdi. U bilardiki, yer mehnatni sevadi, mehnat esa odamni yerga bog‘laydi.

Kechqurun oila stol atrofida yig‘ildi. Non, choy, yangi sabzavotlar. Suhbatlar oson, yurakdan edi. Kamol bobosiga bugungi kun haqida gapirib berdi. Yusuf aka esa jim tinglardi — bu jimlikning o‘zida ham mehr bor edi.

Shu qishloq, shu odamlar, shu bahor — bularning barchasi bitta katta hikoyaning qismlari edi. Hikoya esa hali davom etmoqda.`,
      questions: [
        { q: "Matn qaysi fasl haqida?", options: ["Bahor", "Kuz", "Qish", "Yoz"], answer: 0 },
        { q: "Yusuf aka kim?", options: ["Keksa dehqon", "O‘qituvchi", "Shofyor", "Shifokor"], answer: 0 },
        { q: "Nabiraning ismi?", options: ["Kamol", "Jasur", "Ali", "Sardor"], answer: 0 },
        { q: "Yusuf aka yoshligida nima orzu qilgan?", options: ["Shaharga ketish", "Uchish", "Savdo", "Sport"], answer: 0 },
        { q: "Matnda qanday gul tilga olinadi?", options: ["Lola", "Atirgul", "Chinnigul", "Nilufar"], answer: 0 },
        { q: "Matnning asosiy g‘oyasi nima?", options: ["Yer va mehnatning qadri, oddiy hayot go‘zalligi", "Shaharning ustunligi", "Texnologiya", "Urush"], answer: 0 },
        { q: "Qishloq hayoti qanday tavsiflanadi?", options: ["Tinch, sekin, chuqur", "Shovqinli", "Tez", "Sovuq"], answer: 0 }
      ]
    },
    {
      id: "b2",
      title: "Kutubxona eshigi",
      author: "O‘quv matni",
      level: "O‘rta",
      text: `Shaharning eski mahallasida kichik kutubxona bor edi. Uning eshigi har kuni ertalab ochilardi. Ichkarida kitoblar hidi, jimlik va yorug‘lik hukmron edi.

Kutubxonachi Nodira opa yigirma yildan beri shu yerda ishlardi. U har bir kitobni bilardi, har bir o‘quvchini eslardi. Bolalar unga «kitob onasi» deb murojaat qilishardi.

Bir kuni yosh yigit kirib keldi. U noaniq nazar bilan javonlarga qaradi. «Menga ... o‘zimni o‘zgartiradigan kitob kerak», — dedi u. Nodira opa jilmayib, javondan bir jildni oldi: «Boshlash uchun shu».

Yigit kitobni olib, deraza yonidagi stolda o‘tirdi. Sahifalar ochildi. So‘zlar uning ichiga kirib bordi. Vaqt o‘tdi — soatlar, balki kunlar. U o‘zini boshqa odamdek his qila boshladi.

Kutubxona faqat kitoblar ombori emas edi. U yerda suhbatlar, bahslar, ba’zan esa jimlikning o‘zi dars berardi. Yoshlar imtihonga tayyorlanardi, keksalar esa xotiralarini yangilardi.

Nodira opa bilardiki, har bir ochilgan kitob — yangi eshik. Ba’zi eshiklar orqasida sarguzasht, ba’zilarida ilm, ba’zilarida esa o‘zini topish yotardi.

Yigit kitobni qaytarib, minnatdorchilik bildirdi. «Yana kelaman», — dedi. Nodira opa bosh irg‘adi. Eshik yana ochildi — bu safar yangi o‘quvchi uchun.`,
      questions: [
        { q: "Kutubxonachi ismi?", options: ["Nodira opa", "Gulnora", "Malika", "Zarina"], answer: 0 },
        { q: "Yigit nima so‘radi?", options: ["O‘zini o‘zgartiradigan kitob", "Pul", "Ish", "Telefon"], answer: 0 },
        { q: "Matnda kutubxona qanday joy?", options: ["Kitoblar, jimlik va yorug‘lik maskani", "Shovqinli do‘kon", "Sport zali", "Kafe"], answer: 0 },
        { q: "«Har bir ochilgan kitob — yangi eshik» nimani anglatadi?", options: ["Kitob orqali yangi dunyo/ilm ochiladi", "Haqiqiy eshik", "Binoning eshigi", "Faqat sarguzasht"], answer: 0 },
        { q: "Nodira opa necha yildan beri ishlaydi?", options: ["Yigirma", "Besh", "O‘n", "Uch"], answer: 0 },
        { q: "Matn uslubi qanday?", options: ["Badiiy", "Ilmiy", "Rasmiy", "Reklama"], answer: 0 }
      ]
    },
    {
      id: "b3",
      title: "Daraxt va shamol",
      author: "O‘quv matni",
      level: "Oson",
      text: `Tog‘ bag‘rida yakka-yu yolg‘iz daraxt o‘sardi. U yillar davomida shamollarga, qor va yomg‘irga dosh bergan edi. Ildizlari toshlar orasiga chuqur kirib borgan, shoxlari esa osmonga cho‘zilgan edi.

Bir kuni kuchli shamol esdi. Yosh butalar egildi, ba’zilari sindi. Daraxt esa tebranardi, lekin yiqilmadi. Shamol so‘ngach, u yana tik turdi.

Odamlar o‘tib, daraxtga qarab: «Qanday mustahkam!» — deyishardi. Daraxt esa jim edi. Uning mustahkamligi shovqin-suron emas, balki yillar davomida to‘plangan sabr va ildizlarning chuqurligida edi.

Bahorda daraxt gulladi. Yozda soyasida yo‘lovchilar dam oldi. Kuzda barglar sarg‘aydi, lekin ildizlar o‘z ishini davom ettirdi. Qishda ham u o‘z o‘rnida qoldi.

Bu daraxt haqida doston yozish mumkin edi. Lekin eng muhim doston — uning jimligi va chidamliligi edi.`,
      questions: [
        { q: "Daraxt qayerda o‘sardi?", options: ["Tog‘ bag‘rida", "Daryo bo‘yida", "Shaharda", "Cho‘lda"], answer: 0 },
        { q: "Shamol kelganda daraxt nima qildi?", options: ["Tebranardi, lekin yiqilmadi", "Sindі", "Yiqildi", "Uchib ketdi"], answer: 0 },
        { q: "Mustahkamlik nimada edi?", options: ["Sabr va ildizlar chuqurligi", "Shovqin", "Balandlik", "Rang"], answer: 0 },
        { q: "Matn nima haqida allegoriya?", options: ["Chidamlilik va sabr", "Tezlik", "Boylik", "Urush"], answer: 0 },
        { q: "Bahorda daraxt nima qildi?", options: ["Gulladi", "Quridi", "Kesildi", "Ko‘chdi"], answer: 0 }
      ]
    },
    {
      id: "b4",
      title: "Ona xati",
      author: "O‘quv matni",
      level: "O‘rta",
      text: `Uzoq shaharda o‘qiyotgan qiz har hafta onasidan xat kutardi. Xatlar oddiy qog‘ozda, odatiy qalam bilan yozilgan bo‘lardi. Lekin har bir satrda mehr bor edi.

«Qizim, salomatmisan? Ovqatlanishni unutma. Darsingni o‘qi. Biz seni sog‘indik», — deb yozardi ona. Ba’zan xatga quritilgan gul bargi qo‘shib yuborardi.

Qiz javob yozardi. U shahar hayati, do‘stlari, imtihonlari haqida gapirardi. Lekin eng muhimi — «Seni ham sog‘indim, ona» degan satr edi.

Bir kuni xat kechikdi. Qiz bezovta bo‘ldi. Keyin pochta orqali uzun xat keldi. Ona yozgan edi: «Kechikkanim uchun uzr. Otang kasal edi, endi yaxshi. Sen o‘qishni davom ettir. Bizning g‘ururimiz sensan».

Qiz ko‘zlarini artib, xatni yana o‘qidi. Shaharning shovqini orasida ona ovozi eshitilgandek bo‘ldi. U tushundi: masofa mehrni kamaytirmaydi, balki ba’zan uni yanada qadrli qiladi.

Shu kundan boshlab qiz har xatni saqlardi. Ular oddiy qog‘oz edi, lekin oila tarixining bir qismi edi.`,
      questions: [
        { q: "Qiz qayerda o‘qiydi?", options: ["Uzoq shaharda", "Qishloqda", "Chet elda emas, shaharda", "Uyda"], answer: 0 },
        { q: "Ona xatga ba’zan nima qo‘shardi?", options: ["Quritilgan gul bargi", "Pul", "Oziq-ovqat", "Rasm"], answer: 0 },
        { q: "Xat nima uchun kechikdi?", options: ["Ota kasal edi", "Pochta yo‘qoldi", "Ona unutdi", "Qiz manzilni berdi"], answer: 0 },
        { q: "Matnning asosiy mavzusi?", options: ["Ona-bola mehri, masofa", "Sport", "Texnologiya", "Sayohat"], answer: 0 },
        { q: "Qiz xatlarni nima qildi?", options: ["Saqladi", "Yoqib yubordi", "Sotdi", "Yo‘qotdi"], answer: 0 }
      ]
    },
    {
      id: "b5",
      title: "Yomg‘ir ostida",
      author: "O‘quv matni",
      level: "Oson",
      text: `Shahar ko‘chalarini to‘satdan yomg‘ir bosdi. Odamlar yugurib, soyabon ochib, bekatlarga yashirindi. Avtobuslar sekinlashdi, oynalar bug‘landi.

Yosh rassom esa yomg‘irdan qochmadi. U daftarni ochib, tezkor chizmalar chiza boshladi: suv tomchilari, odamlarning siluetlari, yorug‘likning asfaltdagi aksi. Yomg‘ir uning uchun to‘siq emas, ilhom edi.

Bir kishi yonidan o‘tib: «Ho‘l bo‘lib qolasiz!» — dedi. Rassom jilmayib javob berdi: «Bu ham manzara».

Yomg‘ir to‘xtagach, shahar yana odatdagi holiga qaytdi. Lekin rassomning daftarida o‘sha daqiqalar abadiy qoldi — qog‘ozdagi chiziqlar orqali.

San’at ba’zan qulaylikdan emas, noqulaylikdan tug‘iladi. Yomg‘ir ostida turib chizish — shunday tanlovlardan biri edi.`,
      questions: [
        { q: "Rassom yomg‘irdan nima qildi?", options: ["Qochmadi, chizdi", "Yugurib ketdi", "Uyga kirdi", "Soyabon oldi"], answer: 0 },
        { q: "Yomg‘ir rassom uchun nima edi?", options: ["Ilhom", "To‘siq", "Muammo", "Dushman"], answer: 0 },
        { q: "Matn g‘oyasi?", options: ["San’at noqulaylikdan ham tug‘iladi", "Yomg‘ir yomon", "Shaharda yashash qiyin", "Avtobus sekin"], answer: 0 },
        { q: "Odamlar yomg‘irda nima qildi?", options: ["Yashirindi", "Raqsga tushdi", "Cho‘milishdi", "Hech narsa"], answer: 0 },
        { q: "Rassom nima chizdi?", options: ["Tomchilar, siluetlar, yorug‘lik aksi", "Faqat uy", "Faqat odam", "Faqat daraxt"], answer: 0 }
      ]
    },
    {
      id: "b6",
      title: "Qishki oqshom",
      author: "O‘quv matni",
      level: "O‘rta",
      text: `Qishki oqshom qishloqni oq qoplam bilan o‘rab oldi. Daraxtlar oq, tomlar oq, hatto havo ham oqdek tuyulardi. Tashqarida sovuq, ichkarida esa pech yonib, issiqlik taratardi.

Oilalar uylarida yig‘ilgan edi. Keksa buvi ertak aytardi, bolalar esa nafasini ichiga yutib tinglardi. Otasi esa kitob o‘qirdi — ba’zan ovoz chiqarib, ba’zan jim.

Tashqarida shamol esardi. Deraza oynasiga qor engil urilardi. Bu ovoz bolalarga sirli tuyulardi. Ular derazaga yaqinlashib, qor parchalari raqsga tushayotganini kuzatardi.

Shu oqshom oddiy edi. Lekin oddiy oqshomlarning o‘zida oila, mehr va xotiralar yotardi. Yillar o‘tib, bolalar shu qishki oqshomlarni eslaydi — issiq pech, buvi ovozi, oyna orqasidagi oq dunyo.

Ba’zan eng katta boylik — shu jimlik va birgalikdir.`,
      questions: [
        { q: "Fasli?", options: ["Qish", "Bahor", "Yoz", "Kuz"], answer: 0 },
        { q: "Buvi nima qilardi?", options: ["Ertak aytardi", "Ashula aytardi", "Ovqat pishirdi", "Uxlar edi"], answer: 0 },
        { q: "Bolalar nima kuzatardi?", options: ["Qor parchalari", "Yulduzlar", "Mashinalar", "Qushlar"], answer: 0 },
        { q: "Matn nima ta’kidlaydi?", options: ["Oddiy oilaviy lahzalarning qadri", "Boylik", "Sayohat", "Sport"], answer: 0 },
        { q: "Tashqarida nima bor edi?", options: ["Sovuq va qor", "Issiqlik", "Yomg‘ir", "Quyosh"], answer: 0 }
      ]
    },
    {
      id: "b7",
      title: "Yo‘l va yo‘lovchi",
      author: "O‘quv matni",
      level: "Qiyin",
      text: `Uzun yo‘l cho‘l orqali o‘tardi. Yo‘lovchi ertalabdan yo‘lga chiqqan edi. Orqasida shahar, oldida esa noaniq ufq. U bilmas edi — manzilga yetadimi, yo‘qmi. Lekin yurishni to‘xtatmadi.

Yo‘lda uchragan odamlar turli xil edi. Ba’zilari yo‘nalish ko‘rsatdi, ba’zilari ogohlantirdi, ba’zilari esa shunchaki salom berib o‘tdi. Har bir uchrashuv — kichik dars.

Kechqurun yo‘lovchi o‘tloqda dam oldi. Osmonda yulduzlar yonardi. U o‘ylardi: yo‘l faqat masofa emas, balki o‘zini topish jarayoni. Har qadam — tanlov, har to‘xtash — o‘zini tinglash.

Ertasi kuni u yo‘lni davom ettirdi. Ufq yaqinlashgandek tuyulardi, lekin har doim bir oz uzoqroqda qolardi. Shu ufqning o‘zi — maqsad emas, balki harakatning sababi edi.

Yo‘lovchi tushundi: muhimi yetib borish emas, balki yo‘lda o‘zini yo‘qotmaslikdir.`,
      questions: [
        { q: "Yo‘l qayerdan o‘tardi?", options: ["Cho‘l orqali", "Tog‘", "Dengiz", "O‘rmon"], answer: 0 },
        { q: "Yo‘lovchi nima tushundi?", options: ["Muhimi yetib borish emas, yo‘lda o‘zini yo‘qotmaslik", "Faqat tez yugurish", "Orqaga qaytish", "Shaharda qolish"], answer: 0 },
        { q: "Ufq nima sifatida talqin qilinadi?", options: ["Harakat sababi, maqsad emas", "Haqiqiy shahar", "Uy", "Do‘kon"], answer: 0 },
        { q: "Matn uslubi?", options: ["Badiiy-falsafiy", "Ilmiy", "Rasmiy", "Reklama"], answer: 0 },
        { q: "Uchrashuvlar nima edi?", options: ["Kichik dars", "Tasodif", "Muammo", "Yo‘qotish"], answer: 0 }
      ]
    },
    {
      id: "b8",
      title: "Maktab hovlisi",
      author: "O‘quv matni",
      level: "Oson",
      text: `Maktab hovlisi ertalab shovqin-suronga to‘lardi. Bolalar yugurardi, kulardi, ba’zan esa bahslashardi. O‘qituvchilar eshik oldida turib, salomlashardi.

Dars jarrasi chalinganda hovli bo‘shardi. Faqat barglar shovullardi va bayroq shamolda hilpirardi. Tushlikda yana hayot qaytardi — nonushta sumkalari, suv idishlari, do‘stlarning suhbatlari.

Bitta skameykada odatda jim o‘tiradigan bola bor edi. U kitob o‘qirdi yoki osmonni kuzatardi. Boshqalar uni «g‘alati» deb atashardi. Lekin o‘qituvchilardan biri bilardi: bu bola yozadi, chizadi, o‘ylaydi.

Yillar o‘tib, o‘sha bola yozuvchi bo‘ldi. U o‘z kitobida maktab hovlisini, jarrani, skameykani esladi. O‘sha jimlik — uning birinchi darsi edi.

Hovli hali ham shovqinli. Yangi bolalar yuguradi. Lekin ba’zi skameykalar hali ham jim o‘tirishni sevuvchilarni kutadi.`,
      questions: [
        { q: "Matn qayerda kechadi?", options: ["Maktab hovlisi", "Bozor", "Stadion", "Kutubxona"], answer: 0 },
        { q: "Jim bola keyinchalik kim bo‘ldi?", options: ["Yozuvchi", "Sportchi", "Shifokor", "Haydovchi"], answer: 0 },
        { q: "Uning birinchi darsi nima edi?", options: ["Jimlik", "Yugurish", "Bahslashish", "Ovqatlanish"], answer: 0 },
        { q: "Dars jarrasi chalinganda nima bo‘ladi?", options: ["Hovli bo‘shaydi", "Hovli to‘ladi", "O‘yin boshlanadi", "Maktab yopiladi"], answer: 0 },
        { q: "Matn g‘oyasi?", options: ["Har xil bolalar bor, jimlik ham qadriyat", "Faqat shovqin yaxshi", "Maktab yomon", "O‘qituvchilar qattiq"], answer: 0 }
      ]
    },
    {
      id: "b9",
      title: "Daryo kechasi",
      author: "O‘quv matni",
      level: "O‘rta",
      text: `Daryo kechasi boshqacha ovoz chiqarardi. Kunduzi u shovqinli, kechasi esa yumshoqroq, deyarli pichirlashdek edi. Oy nuri suv yuzida tebranardi.

Baliqchi qayiqda o‘tirardi. U tarmoqni tashlamagan edi — shunchaki daryoni tinglardi. Yillar davomida u daryoning tilini o‘rgangan: qachon toshqin, qachon tinch, qachon baliq ko‘p.

Yonida o‘g‘li bor edi. Bola hali yosh, lekin otasining jimligini tushunardi. Ular birga soatlab o‘tirishardi — gapirish shart emas edi.

«Daryo bizga nima deydi?» — deb so‘radi bola bir kuni. Otasi javob berdi: «U aytadi: sabr qil, oqim bilan kurashma, lekin ildizlaringni unutma».

Bola bu so‘zlarni keyinroq tushundi. Hayotda ham oqim bor, sabr bor, ildiz bor. Daryo esa eng yaxshi ustozlardan biri edi.`,
      questions: [
        { q: "Baliqchi nima qilardi?", options: ["Daryoni tinglardi", "Faqat baliq tutardi", "Uxlar edi", "Qo‘shiq aytardi"], answer: 0 },
        { q: "Otasining maslahati?", options: ["Sabr qil, oqim bilan kurashma, ildizni unutma", "Tez yugur", "Shaharga ket", "Hech narsa qilma"], answer: 0 },
        { q: "Daryo kechasi qanday?", options: ["Yumshoqroq, pichirlashdek", "Juda shovqinli", "Quruq", "Yo‘q"], answer: 0 },
        { q: "Kim yonida edi?", options: ["O‘g‘li", "Do‘sti", "Xotini", "Qo‘shnisi"], answer: 0 },
        { q: "Daryo nima sifatida ko‘rsatiladi?", options: ["Ustoz", "Dushman", "Do‘kon", "Yo‘l"], answer: 0 }
      ]
    },
    {
      id: "b10",
      title: "So‘nggi dars",
      author: "O‘quv matni",
      level: "O‘rta",
      text: `O‘qituvchi sinfga oxirgi marta kirdi. Yoz yaqinlashgan, o‘quv yili tugayotgan edi. Doskada odatdagidek reja yo‘zilmagan edi — bugun boshqa dars bor edi.

U o‘quvchilarga qaradi. Ba’zilarini birinchi sinfdan bilardi, ba’zilarini keyinroq. Har biri — alohida hikoya.

«Bugun formulalar emas, hayot haqida gaplashamiz», — dedi u. «Bilim muhim. Lekin bilishdan muhimroq narsa — inson bo‘lish».

Sinf jim qoldi. Keyin savollar, fikrlar, ba’zan kulgi. O‘qituvchi tinglardi. U bilardiki, eng yaxshi dars — o‘quvchi o‘zini tinglagan dars.

Dars oxirida u dedi: «Maktab eshigidan chiqqach ham o‘qishni to‘xtatmang. Kitob, odam, tabiat — hammasi ustoz».

O‘quvchilar tarqaldi. O‘qituvchi bo‘sh sinfda biroz o‘tirdi. Doska, partalar, deraza — bular yillar davomida uning hayoti edi. Endi yangi avlod keladi. Ular ham o‘z so‘nggi darsini bir kun eslaydi.`,
      questions: [
        { q: "Dars nima haqida edi?", options: ["Hayot, inson bo‘lish", "Faqat formula", "Imtihon", "Sport"], answer: 0 },
        { q: "O‘qituvchi nima dedi?", options: ["Bilishdan muhimroq — inson bo‘lish", "Faqat baholar", "Uyga ket", "Jim bo‘ling"], answer: 0 },
        { q: "Maktabdan keyin nima qilish kerak?", options: ["O‘qishni to‘xtatmaslik", "Hech narsa o‘qimaslik", "Faqat ishlash", "Faqat o‘ynash"], answer: 0 },
        { q: "Matn qachon kechadi?", options: ["O‘quv yili oxiri", "Boshida", "Qishda", "Tushlikda"], answer: 0 },
        { q: "Eng yaxshi dars qanday?", options: ["O‘quvchi o‘zini tinglagan", "Faqat yozma", "Faqat og‘zaki", "Bahosiz"], answer: 0 }
      ]
    }
  ],
  ilmiy: [
    {
      id: "i1",
      title: "Suvning ahamiyati",
      author: "O‘quv matni",
      level: "Oson",
      text: `Suv — Yer yuzidagi hayot uchun eng muhim moddalardan biridir. Inson tanasining katta qismi suvdan iborat. O‘simliklar va hayvonlar ham suvsiz yashay olmaydi.

Suv uch holatda bo‘ladi: suyuq, qattiq (muz) va gaz (bug‘). Tabiatda suv aylanma harakat qiladi: dengiz va ko‘llardan bug‘lanadi, bulut hosil qiladi, yomg‘ir yoki qor sifatida qaytadi.

Toza ichimlik suvi cheklangan resursdir. Shuning uchun uni tejash, ifloslanishdan saqlash zarur. Daryo va ko‘llarni ifloslantirish nafaqat baliqlar, balki butun ekotizimga zarar beradi.

Olimlar suvning fizik va kimyoviy xossalarini o‘rganadi. Suvning qaynash nuqtasi oddiy sharoitda 100°C, muzlash nuqtasi 0°C atrofida. Bu xossalar hayot uchun qulay muhit yaratadi.

Xulosa qilib aytganda, suv — hayot manbai. Uni asrash — har bir insonning burchidir.`,
      questions: [
        { q: "Suv necha holatda bo‘ladi?", options: ["Uch", "Ikki", "To‘rt", "Bir"], answer: 0 },
        { q: "Ichimlik suvi qanday resurs?", options: ["Cheklangan", "Cheksiz", "Keraksiz", "Faqat dengiz"], answer: 0 },
        { q: "Suvning qaynash nuqtasi (oddiy)?", options: ["100°C", "0°C", "50°C", "200°C"], answer: 0 },
        { q: "Matn uslubi?", options: ["Ilmiy", "Badiiy", "She’riy", "Reklama"], answer: 0 },
        { q: "Suv aylanmasi nima?", options: ["Bug‘lanish, bulut, yog‘in", "Faqat dengiz", "Faqat daryo", "Faqat muz"], answer: 0 }
      ]
    },
    {
      id: "i2",
      title: "Fotosintez",
      author: "O‘quv matni",
      level: "O‘rta",
      text: `Fotosintez — o‘simliklarning quyosh nuri yordamida organik moddalar hosil qilish jarayonidir. Bu jarayon asosan barglarda, xlorofill pigmenti ishtirokida kechadi.

O‘simliklar havodan karbonat angidrid (CO₂) va ildiz orqali suv (H₂O) oladi. Quyosh energiyasi ta’sirida ular shakar (glyukoza) va kislorod (O₂) hosil qiladi. Kislorod atmosferaga chiqariladi.

Fotosintez sayyoramizdagi deyarli barcha oziq zanjirlarining asosidir. O‘simliklar ishlab chiqargan organik moddalar hayvonlar va odamlar uchun oziq manbai hisoblanadi. Shu bilan birga, atmosferadagi kislorodning katta qismi fotosintez mahsulidir.

Fotosintez tezligiga yorug‘lik miqdori, harorat, CO₂ koncentratsiyasi ta’sir qiladi. Qishda yorug‘lik kamayganda jarayon sekinlashadi.

Ilmiy tadqiqotlar fotosintezni yanada samarali qilish, qishloq xo‘jaligi hosildorligini oshirish uchun muhimdir.`,
      questions: [
        { q: "Fotosintez nima?", options: ["Quyosh nuri yordamida organik modda hosil qilish", "Faqat nafas olish", "Suv bug‘lanishi", "Tuproq hosil bo‘lishi"], answer: 0 },
        { q: "Asosiy pigment?", options: ["Xlorofill", "Melanin", "Gemoglobin", "Keratin"], answer: 0 },
        { q: "Fotosintez mahsulotlari?", options: ["Glyukoza va kislorod", "Faqat CO₂", "Faqat suv", "Azot"], answer: 0 },
        { q: "Nima ta’sir qiladi?", options: ["Yorug‘lik, harorat, CO₂", "Faqat rang", "Faqat shakl", "Faqat hid"], answer: 0 },
        { q: "Kislorod qayerga chiqadi?", options: ["Atmosferaga", "Tuproqqa", "Faqat ildizga", "Yo‘qoladi"], answer: 0 }
      ]
    },
    {
      id: "i3",
      title: "Yer qobig‘i va zilzila",
      author: "O‘quv matni",
      level: "O‘rta",
      text: `Yer qattiq qobiq (litosfera), mantiya va yadro qismlaridan iborat. Litosfera bir necha yirik va mayda plitalarga bo‘lingan. Bu plitalar sekin harakat qiladi.

Plitalar to‘qnashganda yoki siljiganda zilzila yuzaga kelishi mumkin. Zilzila — Yer qobig‘idagi to‘satdan silkinish. Uning kuchi Rixter shkalasi bilan o‘lchanadi.

Zilzila o‘chog‘i chuqurlikda bo‘ladi, epitsentr esa yer yuzasidagi eng kuchli tebranish nuqtasidir. Tog‘li hududlar va okean chetlari ko‘pincha zilzila xavfi yuqori zonalar hisoblanadi.

Zilziladan himoyalanish uchun binolarni mustahkam qurish, erta ogohlantirish tizimlari va aholini tayyorlash muhim. Olimlar seysmik faollikni kuzatadi, lekin aniq vaqtni oldindan aytish hali qiyin.

Tabiiy ofatlar oldida bilim va tayyorgarlik — eng yaxshi himoya vositasidir.`,
      questions: [
        { q: "Litosfera nima?", options: ["Yer qattiq qobig‘i", "Atmosfera", "Okean", "Bulut"], answer: 0 },
        { q: "Zilzila kuchi qanday o‘lchanadi?", options: ["Rixter shkalasi", "Selsiy", "Metr", "Kilogramm"], answer: 0 },
        { q: "Epitsentr nima?", options: ["Yer yuzasidagi eng kuchli tebranish nuqtasi", "Yer markazi", "Okean", "Bulut"], answer: 0 },
        { q: "Zilzila nima sabab?", options: ["Plitalar harakati/to‘qnashuvi", "Yomg‘ir", "Shamol", "Quyosh"], answer: 0 },
        { q: "Himoya uchun nima muhim?", options: ["Mustahkam qurilish va tayyorgarlik", "Faqat yugurish", "Hech narsa", "Faqat ibodat"], answer: 0 }
      ]
    },
    {
      id: "i4",
      title: "Qon aylanish tizimi",
      author: "O‘quv matni",
      level: "O‘rta",
      text: `Inson organizmida qon aylanish tizimi hayotiy muhim vazifani bajaradi. U yurak, qon tomirlari va qondan iborat.

Yurak — mushak organ. U qonni tomirlar orqali haydaydi. Arteriyalar qonni yurakdan organlarga olib boradi, venalar esa qonni yurakka qaytaradi. Kapillyarlar — eng mayda tomirlar, ular orqali gaz va oziq almashinuvi kechadi.

Qon kislorod va oziq moddalarni to‘qimalarga yetkazadi, karbonat angidrid va chiqindi mahsulotlarni olib ketadi. Qonning suyuq qismi plazma, qattiq qismi esa qon hujayralari (eritrosit, leykosit, trombotsit) dan iborat.

Yurak urish tezligi yosh, jismoniy faollik va salomatlikka bog‘liq. Muntazam jismoniy mashqlar yurak-qon tomir tizimini mustahkamlaydi.

Sog‘lom turmush tarzi — bu tizimning uzoq va samarali ishlashi uchun asosiy shart.`,
      questions: [
        { q: "Qonni haydaydigan organ?", options: ["Yurak", "O‘pka", "Jigar", "Buyrak"], answer: 0 },
        { q: "Arteriyalar nima qiladi?", options: ["Qonni yurakdan organlarga olib boradi", "Faqat qaytaradi", "Faqat suv", "Hech narsa"], answer: 0 },
        { q: "Kapillyarlar nima?", options: ["Eng mayda tomirlar", "Yirik arteriya", "Yurak qismi", "Suyak"], answer: 0 },
        { q: "Eritrosit nima bilan bog‘liq?", options: ["Qon hujayralari", "Suyak", "Nerv", "Teri"], answer: 0 },
        { q: "Yurak uchun nima foydali?", options: ["Muntazam jismoniy mashq", "Faqat o‘tirish", "Chekish", "Uyqusizlik"], answer: 0 }
      ]
    },
    {
      id: "i5",
      title: "Quyosh tizimi",
      author: "O‘quv matni",
      level: "Oson",
      text: `Quyosh tizimi Quyosh va uning atrofida aylanuvchi sayyoralar, yo‘ldoshlar, asteroidlar va kometalardan iborat. Quyosh — markazdagi yulduz. U issiqlik va yorug‘lik beradi.

Sakkizta yirik sayyora mavjud: Merkuriy, Venera, Yer, Mars, Yupitter, Saturn, Uran, Neptun. Yer — hayot mavjudligi ma’lum bo‘lgan yagona sayyora.

Yerning yo‘ldoshi — Oy. Oy Yer atrofida aylanadi va dengiz to‘lqinlariga ta’sir qiladi. Boshqa sayyoralarning ham yo‘ldoshlari bor; masalan, Yupitterda ko‘plab yo‘ldoshlar aniqlangan.

Quyosh tizimini o‘rganish kosmik apparatlar, teleskoplar va ilmiy missiyalar orqali olib boriladi. Bu tadqiqotlar Yer tarixi va hayotning kelib chiqishi haqidagi bilimlarni kengaytiradi.

Koinotni bilish — insoniyatning eng katta qiziqishlaridan biri bo‘lib qolmoqda.`,
      questions: [
        { q: "Quyosh tizimida nechta yirik sayyora?", options: ["Sakkiz", "To‘qqiz", "Yetti", "O‘n"], answer: 0 },
        { q: "Markazdagi yulduz?", options: ["Quyosh", "Oy", "Mars", "Sirius"], answer: 0 },
        { q: "Yerning yo‘ldoshi?", options: ["Oy", "Mars", "Venera", "Phobos"], answer: 0 },
        { q: "Hayot ma’lum bo‘lgan sayyora?", options: ["Yer", "Mars", "Venera", "Merkuriy"], answer: 0 },
        { q: "Oy nima ta’sir qiladi?", options: ["Dengiz to‘lqinlariga", "Faqat shamolga", "Faqat yomg‘irga", "Hech narsa"], answer: 0 }
      ]
    },
    {
      id: "i6",
      title: "Ekologiya asoslari",
      author: "O‘quv matni",
      level: "O‘rta",
      text: `Ekologiya — organizmlar va ularning muhiti o‘rtasidagi o‘zaro munosabatlarni o‘rganuvchi fan. Ekotizim — tirik organizmlar (biotik) va notirik muhit (abiotik) birligi.

Oziq zanjiri: ishlab chiqaruvchilar (o‘simliklar) → iste’molchilar (o‘txo‘r, yirtqich) → parchalovchilar (bakteriya, zamburug‘). Energiya quyoshdan boshlanib, zanjir bo‘ylab o‘tadi.

Inson faoliyati ekotizimlarga kuchli ta’sir qiladi: o‘rmonlarning kesilishi, ifloslanish, iqlim o‘zgarishi. Biologik xilma-xillikning kamayishi — global muammo.

Barqaror rivojlanish g‘oyasi — hozirgi ehtiyojlarni kelajak avlod imkoniyatlarini yo‘qotmasdan qondirish. Qayta ishlash, toza energiya, tabiatni muhofaza qilish — amaliy qadamlar.

Har bir inson ekologik mas’uliyatni tushunishi kerak: kichik odatlar ham katta o‘zgarishga olib kelishi mumkin.`,
      questions: [
        { q: "Ekologiya nima o‘rganadi?", options: ["Organizm va muhit munosabati", "Faqat yulduzlar", "Faqat matematik", "Faqat til"], answer: 0 },
        { q: "Ishlab chiqaruvchilar kim?", options: ["O‘simliklar", "Yirtqichlar", "Bakteriya faqat", "Odam"], answer: 0 },
        { q: "Barqaror rivojlanish?", options: ["Kelajakni yo‘qotmasdan ehtiyojni qondirish", "Faqat iste’mol", "Faqat sanoat", "Tabiatni yo‘q qilish"], answer: 0 },
        { q: "Oziq zanjiri boshi?", options: ["Quyosh energiyasi / o‘simliklar", "Faqat yirtqich", "Faqat odam", "Tosh"], answer: 0 },
        { q: "Global muammo misoli?", options: ["Biologik xilma-xillik kamayishi", "Faqat sport", "Faqat musiqa", "Faqat moda"], answer: 0 }
      ]
    },
    {
      id: "i7",
      title: "Elektr energiyasi",
      author: "O‘quv matni",
      level: "Oson",
      text: `Elektr energiyasi zamonaviy hayotning asosiy manbalaridan biridir. U uy, maktab, kasalxona, transport va sanoatda ishlatiladi.

Elektr toki — zaryadlangan zarralarning tartibli harakati. Uni generatorlar hosil qiladi: issiqlik, gidro, shamol yoki quyosh stansiyalarida. Keyin tok uzatish tarmoqlari orqali iste’molchilarga yetkaziladi.

Elektr xavfsizligi muhim. Ho‘l qo‘l bilan rozetkaga tegmaslik, nosoz jihozlarni ishlatmaslik, bolalarni nazorat qilish kerak. Qisqa tutashuv yong‘inga olib kelishi mumkin.

Qayta tiklanuvchi manbalar (quyosh, shamol, suv) atrof-muhit uchun foydaliroq. Ular chiqindi gazlarni kamaytirishga yordam beradi.

Elektrni tejash — oddiy chora: keraksiz chiroqlarni o‘chirish, energiya tejamkor qurilmalar ishlatish.`,
      questions: [
        { q: "Elektr toki nima?", options: ["Zaryadlangan zarralar tartibli harakati", "Faqat suv", "Faqat shamol", "Tosh"], answer: 0 },
        { q: "Qayta tiklanuvchi manba misoli?", options: ["Quyosh, shamol, suv", "Faqat ko‘mir", "Faqat neft", "Faqat gaz"], answer: 0 },
        { q: "Xavfsizlik qoidasi?", options: ["Ho‘l qo‘l bilan rozetkaga tegmaslik", "Har doim ho‘l qo‘l", "Bolalarga berish", "Nosoz jihoz ishlatish"], answer: 0 },
        { q: "Elektr qayerda ishlatiladi?", options: ["Uy, maktab, sanoat…", "Faqat o‘rmonda", "Faqat cho‘lda", "Hech qayerda"], answer: 0 },
        { q: "Tejash usuli?", options: ["Keraksiz chiroqni o‘chirish", "Har doim yoqib qo‘yish", "Faqat kunduzi yoqish", "Hech narsa"], answer: 0 }
      ]
    },
    {
      id: "i8",
      title: "Mikroorganizmlar",
      author: "O‘quv matni",
      level: "O‘rta",
      text: `Mikroorganizmlar — ko‘zga ko‘rinmaydigan mayda tirik mavjudotlar: bakteriyalar, viruslar, zamburug‘lar va boshqalar. Ular tuproq, suv, havo va organizmlarda yashaydi.

Ba’zi bakteriyalar foydali: ovqat hazm qilishda ishtirok etadi, vitamin ishlab chiqaradi, tuproq unumdorligini oshiradi. Boshqalari esa kasallik qo‘zg‘atadi.

Viruslar mustaqil yashamaydi; ular hujayra ichida ko‘payadi. Grip, shamollash kabi kasalliklar viruslar bilan bog‘liq. Gigiyena, emlash va sog‘lom turmush — himoya choralaridir.

Mikrobiologiya fani mikroorganizmlarni o‘rganadi. Antibiotiklar, vaksinalar, oziq-ovqat sanoati (non, yogurt) shu bilimlarga asoslanadi.

Mikroolamni tushunish — sog‘liqni saqlash va bioteknologiya uchun muhim.`,
      questions: [
        { q: "Mikroorganizmlar qanday?", options: ["Ko‘zga ko‘rinmaydigan mayda mavjudotlar", "Faqat katta hayvonlar", "Faqat daraxtlar", "Faqat toshlar"], answer: 0 },
        { q: "Foydali bakteriya vazifasi?", options: ["Hazm, vitamin, tuproq", "Faqat kasallik", "Faqat yong‘in", "Hech narsa"], answer: 0 },
        { q: "Viruslar qayerda ko‘payadi?", options: ["Hujayra ichida", "Faqat havoda", "Faqat toshda", "Mustaqil doimo"], answer: 0 },
        { q: "Himoya choralari?", options: ["Gigiyena, emlash, sog‘lom turmush", "Faqat sovuq suv", "Hech narsa", "Faqat shirinlik"], answer: 0 },
        { q: "Mikrobiologiya nima?", options: ["Mikroorganizmlarni o‘rganuvchi fan", "Yulduzlar fani", "Til fani", "Tarix"], answer: 0 }
      ]
    },
    {
      id: "i9",
      title: "Iqlim va ob-havo",
      author: "O‘quv matni",
      level: "Oson",
      text: `Ob-havo — ma’lum joyda qisqa muddatdagi atmosfera holati: harorat, yog‘ingarchilik, shamol, bulutlilik. Iqlim esa uzoq yillik o‘rtacha ob-havo rejimidir.

Iqlimga geografik kenglik, dengizdan masofa, balandlik, okean oqimlari ta’sir qiladi. O‘zbekiston iqlimi asosan keskin kontinental: yoz issiq, qish sovuq, yog‘in kamroq.

Iqlim o‘zgarishi — global muammo. Atmosferadagi issiqxona gazlari ko‘payishi Yer o‘rtacha haroratining oshishiga olib keladi. Bu muzliklarning erishi, dengiz sathi ko‘tarilishi, ekstremal ob-havo hodisalari bilan bog‘liq.

Ob-havo bashorati meteorologiya stansiyalari va sun’iy yo‘ldoshlar ma’lumotlariga asoslanadi. Qishloq xo‘jaligi, transport va kundalik hayot uchun bu ma’lumotlar muhim.

Tabiatni asrash va energiya tejamkorligi iqlim muammolarini yumshatishga yordam beradi.`,
      questions: [
        { q: "Ob-havo nima?", options: ["Qisqa muddatli atmosfera holati", "Uzoq yillik rejim", "Faqat yomg‘ir", "Faqat quyosh"], answer: 0 },
        { q: "Iqlim nima?", options: ["Uzoq yillik o‘rtacha ob-havo", "Bir kunlik", "Faqat shamol", "Faqat qor"], answer: 0 },
        { q: "O‘zbekiston iqlimi?", options: ["Keskin kontinental", "Tropik", "Ekvatorial", "Arktik"], answer: 0 },
        { q: "Issiqxona gazlari nima qiladi?", options: ["O‘rtacha haroratni oshiradi", "Sovutadi", "Hech narsa", "Faqat yomg‘ir"], answer: 0 },
        { q: "Bashorat nima asosida?", options: ["Stansiyalar va yo‘ldoshlar", "Faqat taxmin", "Faqat ertak", "Faqat orzu"], answer: 0 }
      ]
    },
    {
      id: "i10",
      title: "Kompyuter va axborot",
      author: "O‘quv matni",
      level: "Oson",
      text: `Kompyuter — ma’lumotlarni qabul qilish, qayta ishlash, saqlash va chiqarish qurilmasi. U apparat (hardware) va dastur (software) qismlaridan iborat.

Asosiy qismlar: protsessor (hisoblash), xotira (vaqtincha va doimiy), kiritish-chiqarish qurilmalari (klaviatura, monitor). Internet kompyuterlarni global tarmoqqa ulaydi.

Axborot xavfsizligi muhim: parollar, antivirus, shaxsiy ma’lumotlarni himoya qilish. Noto‘g‘ri havolalar va shubhali fayllar zarar yetkazishi mumkin.

Ta’limda kompyuter — dars materiallari, testlar, tadqiqot uchun vosita. Lekin uni ongli ishlatish kerak: vaqtni boshqarish, ishonchli manbalarni tanlash.

Raqamli savodxonlik — zamonaviy inson uchun zarur ko‘nikma. U faqat tugmalarni bosish emas, balki ma’lumotni tahlil qilish va xavfsiz foydalanishni ham o‘z ichiga oladi.`,
      questions: [
        { q: "Kompyuter nima qiladi?", options: ["Qabul, qayta ishlash, saqlash, chiqarish", "Faqat o‘yin", "Faqat musiqa", "Faqat telefon"], answer: 0 },
        { q: "Hardware nima?", options: ["Apparat qism", "Faqat dastur", "Faqat internet", "Faqat rasm"], answer: 0 },
        { q: "Protsessor vazifasi?", options: ["Hisoblash", "Faqat ekran", "Faqat ovoz", "Faqat klaviatura"], answer: 0 },
        { q: "Axborot xavfsizligi?", options: ["Parol, antivirus, himoya", "Hech narsa", "Faqat o‘yin", "Faqat ochiq parol"], answer: 0 },
        { q: "Raqamli savodxonlik?", options: ["Tahlil va xavfsiz foydalanish ham", "Faqat tugma bosish", "Faqat o‘yin", "Keraksiz"], answer: 0 }
      ]
    }
  ]
};

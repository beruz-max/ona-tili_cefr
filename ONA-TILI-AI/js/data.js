const TOPICS = [
  { id: "imlo", title: "Imlo qoidalari", icon: "✍️", desc: "Orfografiya, bosh harflar, qo‘shib-ajratib yozish", color: "#3b82f6" },
  { id: "leksika", title: "Leksikologiya", icon: "📖", desc: "Sinonim, antonim, omonim, frazeologizmlar", color: "#22d3ee" },
  { id: "morfologiya", title: "Morfologiya", icon: "🔤", desc: "So‘z turkumlari, ot, sifat, fe’l", color: "#a78bfa" },
  { id: "sintaksis", title: "Sintaksis", icon: "📝", desc: "Gap bo‘laklari, sodda va qo‘shma gap", color: "#f472b6" },
  { id: "punktuatsiya", title: "Punktuatsiya", icon: "✒️", desc: "Tinish belgilari qoidalari", color: "#fb923c" },
  { id: "adabiyot", title: "Adabiyot nazariyasi", icon: "🎭", desc: "She’riy san’atlar, janrlar, g‘azal", color: "#34d399" },
  { id: "matn", title: "Matn tahlili", icon: "📄", desc: "Badiiy va ilmiy matn, uslubiyat", color: "#60a5fa" },
  { id: "umumiy", title: "Umumiy test", icon: "🎯", desc: "Aralash savollar — imtihon format", color: "#fbbf24" }
];

const THEORY = {
  imlo: { title: "Imlo qoidalari", html: `
    <h2>Imlo (orfografiya) qoidalari</h2>
    <p>Imlo — so‘zlarni adabiy til me’yorlariga mos yozish qoidalari majmuasidir. Milliy sertifikatda imloviy savollar muhim o‘rin tutadi.</p>
    <h3>1. Unli va undosh harflar</h3>
    <ul>
      <li>So‘z o‘zagidagi tovushlar to‘g‘ri ifodalanishi kerak.</li>
      <li>Masalan: <em>qobiliyat</em> (qobilyat emas), <em>boryapti</em>, <em>ta’minlash</em>.</li>
    </ul>
    <h3>2. Bosh harflar</h3>
    <ul>
      <li>Geografik nomlar: Toshkent, Samarqand, O‘zbekiston.</li>
      <li>Tashkilot nomlari: odatda birinchi so‘z (yoki maxsus qoida).</li>
      <li>Shaxs ism-shariflari, asar nomlari.</li>
    </ul>
    <h3>3. Qo‘shib va ajratib yozish</h3>
    <ul>
      <li>Qo‘shma so‘zlar, predlog/ko‘makchilar, yuklamalar qoidaga rioya qiladi.</li>
      <li><em>birga</em>, <em>qayta ishlamoq</em> kabi misollarga e’tibor bering.</li>
    </ul>
    <h3>4. Chiziqcha va apostrof</h3>
    <ul>
      <li>Juft so‘zlar: ota-ona, ko‘z-ko‘z.</li>
      <li>Apostrof: tushib qolgan tovush o‘rnida (mas'uliyat, ta'minlash).</li>
    </ul>
    <h3>5. Paronimlar</h3>
    <ul>
      <li><strong>abzal</strong> — egar-jabduq; <strong>afzal</strong> — yaxshi, ustun.</li>
      <li><strong>abro‘</strong> / <strong>obro‘</strong> — ma’no farqi.</li>
    </ul>
    <p><strong>Maslahat:</strong> Imlo lug‘atidan foydalaning, shubhali so‘zlarni tekshiring.</p>
  ` },
  leksika: { title: "Leksikologiya", html: `
    <h2>Leksikologiya va frazeologiya</h2>
    <p>Leksikologiya so‘z boyligi, so‘z ma’nolari va ularning munosabatlarini o‘rganadi.</p>
    <h3>Asosiy tushunchalar</h3>
    <ul>
      <li><strong>Sinonim</strong> — yaqin yoki bir xil ma’noli so‘zlar (katta — ulkan, yaxshi — zo‘r).</li>
      <li><strong>Antonм</strong> — qarama-qarshi ma’no (yaxshi — yomon, issiq — sovuq).</li>
      <li><strong>Omonim</strong> — bir xil shakl, turli ma’no (ot — hayvon / fe’l).</li>
      <li><strong>Paronim</strong> — shaklan o‘xshash, ma’nosi farq qiladigan so‘zlar.</li>
      <li><strong>Ko‘p ma’nolilik</strong> — bir so‘zning bir necha ma’nosi (bosh, qo‘l).</li>
      <li><strong>Frazeologizm</strong> — barqaror birikma; ma’nosi so‘zlar yig‘indisidan farq qiladi (qo‘l qovushtirib o‘tirmoq).</li>
    </ul>
    <h3>Lug‘at turlari</h3>
    <ul>
      <li>Izohli — ma’nolarni tushuntiradi.</li>
      <li>Imlo — to‘g‘ri yozilish.</li>
      <li>Tarjima — bir tildan boshqasiga.</li>
      <li>Etimologik — so‘z kelib chiqishi.</li>
      <li>Sinonimlar lug‘ati.</li>
    </ul>
    <h3>Atama va tarixiy so‘zlar</h3>
    <p>Atama — fan yoki sohaga oid maxsus so‘z. Tarixiy so‘zlar hozir kam ishlatiladi, lekin matnlarda uchraydi.</p>
  ` },
  morfologiya: { title: "Morfologiya", html: `
    <h2>Morfologiya</h2>
    <p>So‘z turkumlari va ularning grammatik xususiyatlarini o‘rganadi.</p>
    <h3>Asosiy so‘z turkumlari</h3>
    <ul>
      <li><strong>Ot</strong> — Kim? Nima? (kitob, o‘quvchi). Kelishiklar: 6 ta.</li>
      <li><strong>Sifat</strong> — Qanday? Darajalar: oddiy, qiyosiy, orttirma.</li>
      <li><strong>Son</strong> — Nechta? Qancha? (miqdor, tartib, kasr).</li>
      <li><strong>Olmosh</strong> — ot o‘rnida (men, bu, kim, o‘zi).</li>
      <li><strong>Fe’l</strong> — Nima qilmoq? Zamonlar: o‘tgan, hozirgi, kelasi. Mayllar: xabar, buyruq-istak, shart, maqsad.</li>
      <li><strong>Ravish</strong> — harakat/holat belgisi (tez, sekin).</li>
      <li><strong>Yordamchi so‘zlar</strong> — bog‘lovchi, ko‘makchi, yuklama.</li>
    </ul>
    <h3>Ot turlari</h3>
    <ul>
      <li>Sodda, yasama, qo‘shma, juft (ota-ona).</li>
      <li>Egalik qo‘shimchalari, ko‘plik.</li>
    </ul>
    <h3>Fe’l shakllari</h3>
    <p>Zamon, mayl, nisbat (faol/majhul), sifatdosh va ravishdosh shakllari imtihonda tez-tez uchraydi.</p>
  ` },
  sintaksis: { title: "Sintaksis", html: `
    <h2>Sintaksis</h2>
    <p>Gap tuzilishi va so‘zlarning bog‘lanishini o‘rganadi.</p>
    <h3>Gap bo‘laklari</h3>
    <ul>
      <li><strong>Ega</strong> va <strong>kesim</strong> — bosh bo‘laklar (predikativ markaz).</li>
      <li><strong>Aniqlovchi</strong> — Qanday? Qaysi?</li>
      <li><strong>To‘ldiruvchi</strong> — Kimni? Nimani?</li>
      <li><strong>Hol</strong> — Qanday? Qayerda? Qachon?</li>
    </ul>
    <h3>Gap turlari</h3>
    <ul>
      <li><strong>Sodda</strong> — bitta predikativ markaz.</li>
      <li><strong>Qo‘shma</strong> — ikki yoki undan ortiq markaz:
        <ul>
          <li>bog‘langan (teng bog‘lovchilar: va, lekin, yoki);</li>
          <li>ergashgan (ergashtiruvchi: chunki, agar, shuning uchun);</li>
          <li>bog‘lovchisiz (ohang va tartib).</li>
        </ul>
      </li>
    </ul>
    <h3>Ko‘chirma va o‘zlashtirma gap</h3>
    <p>Ko‘chirma — o‘zgarishsiz keltiriladi (qo‘shtirnoq). O‘zlashtirma — o‘zgartirib bayon qilinadi.</p>
  ` },
  punktuatsiya: { title: "Punktuatsiya", html: `
    <h2>Punktuatsiya (tinish belgilari)</h2>
    <ul>
      <li><strong>Nuqta</strong> — darag gap oxiri.</li>
      <li><strong>So‘roq belgisi</strong> — so‘roq gap.</li>
      <li><strong>Undov belgisi</strong> — undov gap.</li>
      <li><strong>Vergul</strong> — bir jinsli bo‘laklar, kirish so‘z, murojaat, murakkab gap qismlari.</li>
      <li><strong>Tire</strong> — ega-kesim (ba’zan), ko‘chirma, zidlov.</li>
      <li><strong>Qo‘shtirnoq</strong> — ko‘chirma gap, asar nomlari.</li>
      <li><strong>Ikki nuqta</strong> — tushuntirish yoki ro‘yxat oldidan.</li>
      <li><strong>Qavs</strong> — qo‘shimcha ma’lumot.</li>
      <li><strong>Nuqtali vergul</strong> — murakkab ro‘yxat, bog‘lovchisiz qismlar.</li>
      <li><strong>Ko‘p nuqta</strong> — tugallanmagan fikr, tanaffus.</li>
    </ul>
    <p><strong>Eslatma:</strong> “va” dan oldin vergul odatda qo‘yilmaydi (bir jinsli bo‘laklarda).</p>
  ` },
  adabiyot: { title: "Adabiyot nazariyasi", html: `
    <h2>Adabiyot nazariyasi va she’riy san’atlar</h2>
    <h3>Janrlar</h3>
    <ul>
      <li><strong>She’riy:</strong> g‘azal, ruboiy, masnaviy, qasida.</li>
      <li><strong>Nasriy:</strong> hikoya, qissa, roman.</li>
      <li><strong>Drama</strong> — sahna asari.</li>
    </ul>
    <h3>She’riy san’atlar</h3>
    <ul>
      <li><strong>Tashbeh</strong> — o‘xshatish (ko‘zlaring yulduzdek).</li>
      <li><strong>Istiora</strong> — ko‘chim (sher yurakli).</li>
      <li><strong>Mubolag‘a</strong> — orttirish (ming yil kutdim).</li>
      <li><strong>Tazod</strong> — qarama-qarshilik (qish va yoz).</li>
      <li><strong>Takror, talmeh, husni ta’lil, tanosub</strong> va boshqalar.</li>
    </ul>
    <h3>G‘azal tuzilishi</h3>
    <ul>
      <li>Bayt (ikki misra), qofiya, raviy, radif.</li>
      <li>Matla’ (birinchi bayt), maqta’ (oxirgi bayt, taxallus).</li>
    </ul>
    <h3>Muhim asarlar</h3>
    <ul>
      <li>Abdulla Qodiriy — “O‘tkan kunlar”.</li>
      <li>Cho‘lpon — “Kecha va kunduz”.</li>
      <li>O‘tkir Hoshimov — “Tushda kechgan umrlar”.</li>
      <li>Alisher Navoiy — “Xamsa”, XV asr.</li>
    </ul>
  ` },
  matn: { title: "Matn tahlili", html: `
    <h2>Matn tahlili va uslubiyat</h2>
    <h3>Uslublar</h3>
    <ul>
      <li><strong>Badiiy</strong> — obrazlilik, emotsionallik.</li>
      <li><strong>Ilmiy</strong> — aniqlik, mantiq, atamalar.</li>
      <li><strong>Rasmiy</strong> — standartlik, rasmiylik.</li>
      <li><strong>So‘zlashuv</strong> — erkinlik, soddalik.</li>
      <li><strong>Publitsistik</strong> — jamiyatga ta’sir.</li>
    </ul>
    <h3>Matn tuzilishi</h3>
    <ul>
      <li><strong>Kirish</strong> — mavzuni tanishtirish.</li>
      <li><strong>Asosiy qism</strong> — fikrlarni bayon, dalillar.</li>
      <li><strong>Xulosa</strong> — yakuniy fikr.</li>
    </ul>
    <h3>Esse</h3>
    <p>Esse — muallif fikrini erkin va asosli bayon etuvchi yozma ish. Baholashda: mavzuning ochilishi, mantiq, dalillar, til boyligi, imlo va punktuatsiya.</p>
    <p><strong>Tavsiya:</strong> 180–350 so‘z, aniq tuzilma, mantiqiy bog‘lovchilar (shuning uchun, binobarin, ammo…).</p>
  ` },
  umumiy: { title: "Umumiy tayyorgarlik", html: `
    <h2>Umumiy tayyorgarlik maslahatlari</h2>
    <ul>
      <li>Har bir mavzuni alohida o‘rganing, keyin aralash test ishlang.</li>
      <li>Esse uchun 180–350 so‘z oralig‘ida yozishga o‘rganing.</li>
      <li>Tuzilmaga e’tibor: kirish, asosiy qism, xulosa.</li>
      <li>Mantiqiy bog‘lovchilardan foydalaning.</li>
      <li>Mock-imtihon orqali vaqtni boshqarishni mashq qiling.</li>
      <li>Zaif mavzularni Dashboard orqali aniqlang va qayta ishlang.</li>
    </ul>
    <p>Bu platforma o‘quv maqsadida. Rasmiy imtihon mezonlari Bilimni baholash agentligi tomonidan belgilanadi.</p>
  ` }
};

const QUESTIONS = {
  imlo: [
    { q: "Qaysi so‘z to‘g‘ri yozilgan?", options: ["qobiliyat", "qobilyat", "qobiliyot", "qobiliyyat"], answer: 0 },
    { q: "“Ota-ona” qanday yoziladi?", options: ["Ota ona", "Ota-ona", "Otaona", "Ota_ona"], answer: 1 },
    { q: "Bosh harf bilan yoziladigan so‘z?", options: ["toshkent", "Toshkent", "toshKent", "TOSHKENT"], answer: 1 },
    { q: "“Borayapti”ning to‘g‘ri shakli?", options: ["borayapti", "boryapti", "borayotir", "borayotibdi"], answer: 1 },
    { q: "Qaysi qatorda imlo to‘g‘ri?", options: ["mas'uliyat, ta'minlash", "masuliyat, taminlash", "mas'uliyat, taminlash", "masuliyat, ta'minlash"], answer: 0 },
    { q: "“Afzal” ma’nosi?", options: ["yaxshi, ustun", "egar-jabduq", "qosh", "mavqe"], answer: 0 },
    { q: "“Abzal” nima?", options: ["egar-jabduq", "yaxshi", "qosh", "obro‘"], answer: 0 },
    { q: "“Obro‘” to‘g‘ri yozilishi?", options: ["abro‘", "obro‘", "obru", "abru"], answer: 1 },
    { q: "Qo‘shib yoziladigan so‘z?", options: ["birga", "bir ga", "bir-ga", "bir_ga"], answer: 0 },
    { q: "“Yigirma-besh”dagi chiziqcha?", options: ["to‘g‘ri", "noto‘g‘ri — ajratib", "faqat so‘zlashuvda", "hech qachon"], answer: 0 },
    { q: "Apostrof nima uchun?", options: ["tushib qolgan tovush o‘rnida", "urg‘u uchun", "bosh harf uchun", "faqat she’rda"], answer: 0 },
    { q: "“Xato” to‘g‘ri varianti?", options: ["hato", "xato", "xatto", "hatto"], answer: 1 },
    { q: "Tashkilot nomida odatda?", options: ["birinchi so‘z bosh harf", "hammasi bosh harf", "hech qaysi", "faqat oxirgi"], answer: 0 },
    { q: "“Tabiiy”da nechta “i”?", options: ["1", "2", "3", "4"], answer: 2 },
    { q: "“Muomala” to‘g‘rimi?", options: ["ha", "muomila", "muomola", "muomalla"], answer: 0 },
    { q: "“Instinkt”da bo‘g‘in?", options: ["in-stinkt", "ins-tinkt", "inst-inkt", "i-nstinkt"], answer: 0 },
    { q: "“Qayta ishlamoq”?", options: ["qaytaishlamoq", "qayta ishlamoq", "qayta-ishlamoq", "qayta_ishlamoq"], answer: 1 },
    { q: "Geografik nom?", options: ["samarqand", "Samarqand", "SamarQand", "SAMARQAND"], answer: 1 },
    { q: "“Hozir” to‘g‘ri?", options: ["xozir", "hozir", "hozirr", "hozer"], answer: 1 },
    { q: "“Svetofor” o‘zbekcha?", options: ["yo‘lchiroq", "chiroq", "signal", "svet"], answer: 0 },
    { q: "“Negativ” sinonimi?", options: ["salbiy", "ijobiy", "neytral", "musbat"], answer: 0 },
    { q: "Qo‘shma otda chiziqcha?", options: ["ba’zan (juft so‘zlar)", "har doim", "hech qachon", "faqat sondan keyin"], answer: 0 },
    { q: "“Mas'uliyat”dagi apostrof?", options: ["to‘g‘ri", "ortiqcha", "faqat og‘zaki", "xato"], answer: 0 },
    { q: "“Xususida” to‘g‘ri?", options: ["xususida", "xususiyda", "xususida emas", "xususan"], answer: 0 },
    { q: "Bosh harfsiz so‘z?", options: ["daryo", "O‘zbekiston", "Toshkent", "Navoiy"], answer: 0 },
    { q: "“Ko‘z-ko‘z qilmoq”?", options: ["ko‘z-ko‘z", "ko‘z ko‘z", "ko‘zko‘z", "ko‘z_ko‘z"], answer: 0 },
    { q: "“Qobiliyat” undoshlari?", options: ["ketma-ket 2+ undosh bor", "faqat unli", "xato so‘z", "3 unli"], answer: 0 },
    { q: "Imlo lug‘ati nima beradi?", options: ["to‘g‘ri yozilish", "ma’no", "tarjima", "etimologiya"], answer: 0 },
    { q: "“Yozuvchi” qanday so‘z?", options: ["yasama ot", "sodda ot", "fe’l", "sifat"], answer: 0 },
    { q: "Paronim juftlik?", options: ["abzal — afzal", "katta — kichik", "yaxshi — zo‘r", "ot — ot"], answer: 0 },
    { q: "“Ta’minlash”?", options: ["ta'minlash", "taminlash", "ta minlash", "təminlash"], answer: 0 },
    { q: "“Samarqand viloyati”?", options: ["Samarqand viloyati", "Samarqand Viloyati", "samarqand viloyati", "SAMARQAND VILOYATI"], answer: 0 },
    { q: "Chiziqcha qo‘yiladigan?", options: ["yigirma-besh", "yigirma besh (har doim)", "yigirmabesh", "faqat og‘zaki"], answer: 0 },
    { q: "“Qayta”dagi “y”?", options: ["to‘g‘ri yoziladi", "i bilan", "tushib qoladi", "ikkita y"], answer: 0 },
    { q: "“Geologiya”?", options: ["geologiya", "gealogiya", "gealogia", "geologiya emas"], answer: 0 },
    { q: "“O‘zbek tili” bosh harf?", options: ["O‘zbek tili", "o‘zbek tili", "O‘ZBEK TILI", "o‘Zbek tili"], answer: 0 },
    { q: "“Kommentariya” o‘rniga?", options: ["izoh (tavsiya)", "faqat kommentariya", "gap", "matn"], answer: 0 },
    { q: "Imloviy xato qayerda?", options: ["qobilyat", "qobiliyat", "boryapti", "ota-ona"], answer: 0 },
    { q: "“Hato” xato, to‘g‘risi?", options: ["xato", "hatto", "xatto", "hato ham to‘g‘ri"], answer: 0 },
    { q: "Bosh harflar qachon?", options: ["nomlar, tashkilotlar, asar sarlavhalari", "har so‘z", "faqat gap boshida", "hech qachon"], answer: 0 }
  ],
  leksika: [
    { q: "Sinonim nima?", options: ["yaqin ma’noli so‘zlar", "qarama-qarshi", "bir shaklli", "yangi so‘z"], answer: 0 },
    { q: "Antonм nima?", options: ["qarama-qarshi ma’no", "yaqin ma’no", "bir shakl", "frazeologizm"], answer: 0 },
    { q: "Omonim nima?", options: ["bir shakl, turli ma’no", "yaqin ma’no", "qarama-qarshi", "paronim"], answer: 0 },
    { q: "“Katta” antonimi?", options: ["kichik", "ulkan", "baland", "uzun"], answer: 0 },
    { q: "“Yaxshi” sinonimi?", options: ["zo‘r / a’lo", "yomon", "qattiq", "past"], answer: 0 },
    { q: "Frazeologizm?", options: ["barqaror so‘z birikmasi", "oddiy gap", "yangi so‘z", "qisqartma"], answer: 0 },
    { q: "“Ko‘z-ko‘z qilmoq”?", options: ["mahtamoq, ko‘rsatmoq", "ko‘rmoq", "yashirmoq", "yopmoq"], answer: 0 },
    { q: "“Ot” (hayvon) va “ot” (fe’l)?", options: ["omonim", "sinonim", "antonм", "paronim"], answer: 0 },
    { q: "“Abzal / afzal”?", options: ["paronim", "sinonim", "antonм", "omonim"], answer: 0 },
    { q: "“Qal’a” sinonimi?", options: ["qo‘rg‘on", "uy", "maktab", "daryo"], answer: 0 },
    { q: "“Salbiy” sinonimi?", options: ["negativ", "positiv", "neytral", "ijobiy"], answer: 0 },
    { q: "“Salbiy” antonimi?", options: ["ijobiy", "negativ", "yomon", "qattiq"], answer: 0 },
    { q: "Ko‘p ma’noli so‘z?", options: ["bosh", "kitob (asosiy)", "qalam", "daftar"], answer: 0 },
    { q: "“Qo‘l qovushtirib o‘tirmoq”?", options: ["hech narsa qilmaslik", "ishlamoq", "yordam", "yugurish"], answer: 0 },
    { q: "Izohli lug‘at?", options: ["ma’nolarni tushuntiradi", "imlo", "tarjima", "etimologiya"], answer: 0 },
    { q: "Tarjima lug‘ati?", options: ["bir tildan boshqasiga", "imlo", "izoh", "sinonim"], answer: 0 },
    { q: "“Tez” sinonimi?", options: ["shoshilinch / tezlikda", "sekin", "asta", "kech"], answer: 0 },
    { q: "“Sekin” sinonimi?", options: ["asta", "tez", "shoshilib", "yugurib"], answer: 0 },
    { q: "“Chiroyli” antonimi?", options: ["xunuk", "go‘zal", "yaxshi", "zor"], answer: 0 },
    { q: "“Issiq” antonimi?", options: ["sovuq", "iliq", "qaynoq", "issiqroq"], answer: 0 },
    { q: "“Yangi” antonimi?", options: ["eski", "zamonaviy", "hozirgi", "yangiroq"], answer: 0 },
    { q: "“Qimmat” antonimi?", options: ["arzon", "baholi", "qimmatroq", "qimmatbaho"], answer: 0 },
    { q: "“Og‘ir” antonimi?", options: ["yengil", "qattiq", "yumshoq", "og‘irroq"], answer: 0 },
    { q: "“Chuqur” antonimi?", options: ["sayoz", "baland", "past", "uzun"], answer: 0 },
    { q: "“Keng” antonimi?", options: ["tor", "uzun", "qisqa", "kengroq"], answer: 0 },
    { q: "“Yorug‘” antonimi?", options: ["qorong‘u", "yorqin", "ochiq", "toza"], answer: 0 },
    { q: "“Uzun” antonimi?", options: ["qisqa", "baland", "past", "uzunroq"], answer: 0 },
    { q: "Atama nima?", options: ["fan/soha maxsus so‘zi", "oddiy so‘z", "frazeologizm", "sinonim"], answer: 0 },
    { q: "Tarixiy so‘z?", options: ["hozir kam ishlatiladigan, tarixga oid", "yangi so‘z", "jargon", "atama emas"], answer: 0 },
    { q: "“Yetkazish” sinonimi?", options: ["dostavka / yetkazib berish", "olish", "sotish", "yashirish"], answer: 0 },
    { q: "Frazeologizm xususiyati?", options: ["ma’nosi so‘zlar yig‘indisidan farq qiladi", "oddiy gap", "faqat she’rda", "imlo qoidasi"], answer: 0 },
    { q: "“Yuqori” antonimi?", options: ["past", "baland", "uzun", "qisqa"], answer: 0 },
    { q: "“Qattiq” antonimi?", options: ["yumshoq", "mustahkam", "zor", "qattiqroq"], answer: 0 },
    { q: "“Zamonaviy” sinonimi?", options: ["hozirgi", "eski", "qadimiy", "o‘tmish"], answer: 0 },
    { q: "“Qadimiy” antonimi?", options: ["zamonaviy", "eski", "tarixiy", "qadim"], answer: 0 },
    { q: "Etimologik lug‘at?", options: ["so‘z kelib chiqishi", "imlo", "tarjima", "sinonim"], answer: 0 },
    { q: "“Chiroyli” sinonimi?", options: ["go‘zal", "xunuk", "yomon", "qattiq"], answer: 0 },
    { q: "Leksikologiya o‘rganadi?", options: ["so‘z boyligi va ma’nolar", "gap tuzilishi", "imlo", "tinish belgilari"], answer: 0 },
    { q: "“Bosh” so‘zi?", options: ["ko‘p ma’noli", "faqat bir ma’no", "omonim emas", "frazeologizm"], answer: 0 },
    { q: "“Abro‘ / obro‘”?", options: ["paronim", "sinonim", "antonм", "omonim"], answer: 0 }
  ],
  morfologiya: [
    { q: "“Kitob” so‘z turkumi?", options: ["ot", "sifat", "fe’l", "ravish"], answer: 0 },
    { q: "“Chiroyli” turkumi?", options: ["sifat", "ot", "fe’l", "son"], answer: 0 },
    { q: "“Yugurmoq” turkumi?", options: ["fe’l", "ot", "sifat", "ravish"], answer: 0 },
    { q: "“Besh” turkumi?", options: ["son", "ot", "sifat", "fe’l"], answer: 0 },
    { q: "“Men” turkumi?", options: ["olmosh", "ot", "sifat", "fe’l"], answer: 0 },
    { q: "“Tez” (harakat) turkumi?", options: ["ravish", "sifat", "ot", "fe’l"], answer: 0 },
    { q: "“Va” turkumi?", options: ["bog‘lovchi", "ot", "sifat", "fe’l"], answer: 0 },
    { q: "Ot savoli?", options: ["Kim? Nima?", "Qanday?", "Nima qilmoq?", "Nechta?"], answer: 0 },
    { q: "Sifat savoli?", options: ["Qanday?", "Kim?", "Nima qilmoq?", "Nechta?"], answer: 0 },
    { q: "Fe’l savoli?", options: ["Nima qilmoq?", "Kim?", "Qanday?", "Nechta?"], answer: 0 },
    { q: "“Beshinchi” qanday son?", options: ["tartib", "miqdor", "kasr", "to‘plam"], answer: 0 },
    { q: "“Besh” qanday son?", options: ["miqdor", "tartib", "kasr", "to‘plam"], answer: 0 },
    { q: "“Bu” olmoshi?", options: ["ko‘rsatish", "shaxs", "so‘roq", "o‘zlik"], answer: 0 },
    { q: "“Kim” olmoshi?", options: ["so‘roq", "shaxs", "ko‘rsatish", "o‘zlik"], answer: 0 },
    { q: "“Yozdi” zamoni?", options: ["o‘tgan", "hozirgi", "kelasi", "buyruq"], answer: 0 },
    { q: "“Yozyapti” zamoni?", options: ["hozirgi", "o‘tgan", "kelasi", "buyruq"], answer: 0 },
    { q: "“Yoz!” mayli?", options: ["buyruq-istak", "xabar", "shart", "maqsad"], answer: 0 },
    { q: "“Yozsam” mayli?", options: ["shart", "xabar", "buyruq", "maqsad"], answer: 0 },
    { q: "“Kitobning” kelishigi?", options: ["qaratqich", "bosh", "tushum", "jo‘nalish"], answer: 0 },
    { q: "“Kitobni” kelishigi?", options: ["tushum", "bosh", "qaratqich", "jo‘nalish"], answer: 0 },
    { q: "“Kitobga” kelishigi?", options: ["jo‘nalish", "bosh", "qaratqich", "tushum"], answer: 0 },
    { q: "“Kitobda” kelishigi?", options: ["o‘rin-payt", "bosh", "qaratqich", "tushum"], answer: 0 },
    { q: "“Kitobdan” kelishigi?", options: ["chiqish", "bosh", "qaratqich", "tushum"], answer: 0 },
    { q: "“Chiroyliroq” darajasi?", options: ["qiyosiy", "oddiy", "orttirma", "kamaytirma"], answer: 0 },
    { q: "“Eng chiroyli” darajasi?", options: ["orttirma", "oddiy", "qiyosiy", "kamaytirma"], answer: 0 },
    { q: "“Yozuvchi” qanday ot?", options: ["yasama", "sodda", "qo‘shma", "juft"], answer: 0 },
    { q: "“Ota-ona” qanday ot?", options: ["juft/qo‘shma", "sodda", "yasama", "son"], answer: 0 },
    { q: "Ot kelishiklari soni?", options: ["olti", "besh", "to‘rt", "uch"], answer: 0 },
    { q: "“Men” olmoshi turi?", options: ["shaxs", "ko‘rsatish", "so‘roq", "o‘zlik"], answer: 0 },
    { q: "“O‘zi” olmoshi?", options: ["o‘zlik", "shaxs", "ko‘rsatish", "so‘roq"], answer: 0 },
    { q: "Fe’l zamonlari?", options: ["o‘tgan, hozirgi, kelasi", "faqat ikki", "to‘rt", "bir"], answer: 0 },
    { q: "“Yozmoqchi” mayli?", options: ["maqsad", "xabar", "buyruq", "shart"], answer: 0 },
    { q: "“Bilan” qanday so‘z?", options: ["ko‘makchi", "bog‘lovchi", "yuklama", "undov"], answer: 0 },
    { q: "Yordamchi so‘zlar vazifasi?", options: ["bog‘lash / ma’no qo‘shish", "predmet", "harakat", "belgi"], answer: 0 },
    { q: "“Kitob” qanday ot?", options: ["sodda", "yasama", "qo‘shma", "juft"], answer: 0 },
    { q: "Sifat darajalari?", options: ["oddiy, qiyosiy, orttirma", "ikki", "to‘rt", "bir"], answer: 0 },
    { q: "Olmosh nima o‘rnida?", options: ["ot o‘rnida", "faqat sifat", "faqat fe’l", "hech narsa"], answer: 0 },
    { q: "Ravish bildiradi?", options: ["harakat/holat belgisi", "predmet", "belgi (sifat)", "son"], answer: 0 },
    { q: "“Yozuvchi” yasalishi?", options: ["fe’ldan ot qo‘shimchasi", "otdan", "sifatdan", "sondan"], answer: 0 },
    { q: "Son savoli?", options: ["Nechta? Qancha?", "Kim?", "Qanday?", "Nima qilmoq?"], answer: 0 }
  ],
  sintaksis: [
    { q: "Gap bosh bo‘laklari?", options: ["ega va kesim", "aniqlovchi", "to‘ldiruvchi", "hol"], answer: 0 },
    { q: "Kesim bildiradi?", options: ["eganing harakati/holati", "predmet", "belgi", "son"], answer: 0 },
    { q: "Aniqlovchi savoli?", options: ["Qanday? Qaysi?", "Kim?", "Nima qilmoq?", "Qayerda?"], answer: 0 },
    { q: "To‘ldiruvchi savoli?", options: ["Kimni? Nimani?", "Qanday?", "Qayerda?", "Qachon?"], answer: 0 },
    { q: "Hol savoli?", options: ["Qanday? Qayerda? Qachon?", "Kim?", "Nima?", "Nechta?"], answer: 0 },
    { q: "Sodda gap?", options: ["bitta predikativ markaz", "ikki ega", "uch kesim", "bog‘lovchisiz"], answer: 0 },
    { q: "Qo‘shma gap?", options: ["ikki+ predikativ markaz", "bitta ega", "bitta kesim", "faqat ot"], answer: 0 },
    { q: "“Va” bog‘lovchi turi?", options: ["teng", "ergashtiruvchi", "yordamchi", "yuklama"], answer: 0 },
    { q: "“Chunki” turi?", options: ["ergashtiruvchi", "teng", "yordamchi", "yuklama"], answer: 0 },
    { q: "“Lekin” turi?", options: ["teng (zidlov)", "ergashtiruvchi", "yordamchi", "yuklama"], answer: 0 },
    { q: "Bog‘langan qo‘shma gap?", options: ["teng bog‘lovchilar bilan", "faqat ohang", "ergashtiruvchi", "hech narsa"], answer: 0 },
    { q: "Ergashgan qo‘shma gap?", options: ["ergashtiruvchi bog‘lovchi/nisbiy so‘z", "teng bog‘lovchi", "faqat ohang", "yo‘q"], answer: 0 },
    { q: "Bog‘lovchisiz qo‘shma?", options: ["ohang va tartib", "bog‘lovchi", "ko‘makchi", "yuklama"], answer: 0 },
    { q: "Ko‘chirma gap?", options: ["o‘zgarishsiz keltirilgan so‘z", "o‘zgartirilgan", "qisqartma", "frazeologizm"], answer: 0 },
    { q: "“Chiroyli kitob”da “chiroyli”?", options: ["aniqlovchi", "ega", "kesim", "hol"], answer: 0 },
    { q: "“Kitobni o‘qidim”da “kitobni”?", options: ["to‘ldiruvchi", "ega", "kesim", "hol"], answer: 0 },
    { q: "“Tez yugurdi”da “tez”?", options: ["hol", "ega", "kesim", "aniqlovchi"], answer: 0 },
    { q: "“Stol ustida” ko‘pincha?", options: ["hol (o‘rin)", "ega", "kesim", "aniqlovchi"], answer: 0 },
    { q: "Bir bosh bo‘lakli gap?", options: ["faqat ega yoki kesim", "ega+kesim", "qo‘shma", "to‘liq"], answer: 0 },
    { q: "Ikki bosh bo‘lakli?", options: ["ega va kesim", "faqat ega", "faqat kesim", "holsiz"], answer: 0 },
    { q: "“Kel!” da nima bor?", options: ["kesim (buyruq)", "ega+kesim", "aniqlovchi", "hol"], answer: 0 },
    { q: "“U keldi va men ketdim”?", options: ["bog‘langan qo‘shma", "ergashgan", "bog‘lovchisiz", "sodda"], answer: 0 },
    { q: "“U kelgani uchun men ketdim”?", options: ["ergashgan qo‘shma", "bog‘langan", "bog‘lovchisiz", "sodda"], answer: 0 },
    { q: "“U keldi, men ketdim”?", options: ["bog‘lovchisiz qo‘shma", "bog‘langan", "ergashgan", "sodda"], answer: 0 },
    { q: "Gap bo‘laklari asosiy?", options: ["5 ta (ega, kesim, aniqlovchi, to‘ldiruvchi, hol)", "3", "4", "6"], answer: 0 },
    { q: "Predikativ markaz?", options: ["ega + kesim", "faqat ega", "faqat kesim", "aniqlovchi"], answer: 0 },
    { q: "“Yoki” bog‘lovchi?", options: ["teng (ayiruv)", "ergashtiruvchi", "yordamchi", "yuklama"], answer: 0 },
    { q: "“Shuning uchun”?", options: ["ergashtiruvchi", "teng", "yordamchi", "yuklama"], answer: 0 },
    { q: "“Agar” bog‘lovchi?", options: ["ergashtiruvchi (shart)", "teng", "yordamchi", "yuklama"], answer: 0 },
    { q: "So‘z tartibi ahamiyati?", options: ["ma’no va uslub", "hech qanday", "faqat imlo", "faqat punktuatsiya"], answer: 0 },
    { q: "Ega qanday ifodalanadi?", options: ["ot, olmosh, otlashgan so‘z", "faqat fe’l", "faqat sifat", "faqat son"], answer: 0 },
    { q: "Kesim qanday?", options: ["fe’l yoki ot+fe’l", "faqat ot", "faqat sifat", "faqat son"], answer: 0 },
    { q: "“Uyg‘oq bola”da “uyg‘oq”?", options: ["aniqlovchi", "ega", "kesim", "hol"], answer: 0 },
    { q: "“Maktabda o‘qiyapti”da “maktabda”?", options: ["hol", "ega", "kesim", "to‘ldiruvchi"], answer: 0 },
    { q: "Sodda gapda markaz?", options: ["bitta", "ikki", "uch", "nol"], answer: 0 },
    { q: "Qo‘shma gapda markaz?", options: ["ikki yoki undan ortiq", "bitta", "nol", "faqat bir"], answer: 0 },
    { q: "Teng bog‘lovchi bog‘laydi?", options: ["teng huquqli qismlarni", "asosiy-ergash", "faqat egani", "faqat kesimni"], answer: 0 },
    { q: "Ergashtiruvchi bog‘laydi?", options: ["asosiy va ergash qism", "teng qismlar", "faqat ega", "faqat kesim"], answer: 0 },
    { q: "O‘zlashtirma gap?", options: ["o‘zgartirib keltirilgan so‘z", "o‘zgarishsiz", "qisqartma", "frazeologizm"], answer: 0 },
    { q: "“Yomg‘ir yog‘yapti”da ega?", options: ["yomg‘ir", "yo‘q", "faqat kesim", "aniqlovchi"], answer: 0 }
  ],
  punktuatsiya: [
    { q: "Vergul qachon?", options: ["bir jinsli bo‘laklar orasida", "har doim oxirida", "faqat so‘roqda", "hech qachon"], answer: 0 },
    { q: "Nuqta qachon?", options: ["darag gap oxiri", "so‘roq gap", "undov gap", "bir jinsli"], answer: 0 },
    { q: "So‘roq belgisi?", options: ["so‘roq gap oxiri", "darag", "undov", "bir jinsli"], answer: 0 },
    { q: "Undov belgisi?", options: ["undov gap oxiri", "darag", "so‘roq", "bir jinsli"], answer: 0 },
    { q: "Tire qachon?", options: ["ega-kesim (ba’zan), ko‘chirma", "har doim", "faqat so‘roq", "hech qachon"], answer: 0 },
    { q: "Qo‘shtirnoq?", options: ["ko‘chirma gap, asar nomlari", "har doim", "faqat so‘roq", "hech qachon"], answer: 0 },
    { q: "Ikki nuqta?", options: ["tushuntirish/ro‘yxat oldidan", "har doim oxirida", "hech qachon", "faqat so‘roq"], answer: 0 },
    { q: "Qavs?", options: ["qo‘shimcha ma’lumot", "har doim", "faqat so‘roq", "hech qachon"], answer: 0 },
    { q: "Kirish so‘z?", options: ["vergul bilan ajratiladi", "nuqta", "so‘roq", "undov"], answer: 0 },
    { q: "Murojaat?", options: ["vergul bilan", "nuqta", "so‘roq", "undov"], answer: 0 },
    { q: "“Albatta, u keladi”?", options: ["Albatta, u", "Albatta u", "Albatta u,", "Albatta; u"], answer: 0 },
    { q: "“O‘g‘lim, kel”?", options: ["O‘g‘lim, kel", "O‘g‘lim kel", "O‘g‘lim kel,", "O‘g‘lim; kel"], answer: 0 },
    { q: "“U dedi: “Men kelaman.””?", options: ["to‘g‘ri format", "faqat nuqta", "faqat vergul", "tire shart emas"], answer: 0 },
    { q: "“Kitob — bilimmiz manbai”?", options: ["tire to‘g‘ri", "vergul", "nuqta", "so‘roq"], answer: 0 },
    { q: "Bir jinsli + “va”?", options: ["“va”dan oldin vergul odatda qo‘yilmaydi", "har doim vergul", "hech qachon", "faqat oxirida"], answer: 0 },
    { q: "“Qizil, sariq va ko‘k”?", options: ["Qizil, sariq va ko‘k", "Qizil sariq va ko‘k", "Qizil, sariq, va ko‘k", "Qizil sariq, va ko‘k"], answer: 0 },
    { q: "Ajratilgan aniqlovchi?", options: ["vergul", "nuqta", "so‘roq", "undov"], answer: 0 },
    { q: "Nuqtali vergul?", options: ["murakkab ro‘yxat / bog‘lovchisiz", "har doim", "hech qachon", "faqat so‘roq"], answer: 0 },
    { q: "Ko‘p nuqta?", options: ["tugallanmagan fikr / tanaffus", "har doim", "hech qachon", "faqat so‘roq"], answer: 0 },
    { q: "Gap oxiri belgilari?", options: ["nuqta, so‘roq yoki undov", "faqat vergul", "faqat tire", "hech narsa"], answer: 0 },
    { q: "“Qanday chiroyli!”?", options: ["undov", "so‘roq", "nuqta", "vergul"], answer: 0 },
    { q: "“Qayerga ketyapsan?”?", options: ["so‘roq", "undov", "nuqta", "vergul"], answer: 0 },
    { q: "“U keldi.”?", options: ["nuqta", "so‘roq", "undov", "vergul"], answer: 0 },
    { q: "Tinish belgilari vazifasi?", options: ["ma’noni aniq ifodalash", "faqat go‘zallik", "hech narsa", "faqat imlo"], answer: 0 },
    { q: "Vergul asosiy vazifasi?", options: ["bo‘laklarni ajratish", "gapni tugatish", "so‘roq", "undov"], answer: 0 },
    { q: "Nuqta asosiy vazifasi?", options: ["gapni tugatish", "bo‘lak ajratish", "so‘roq", "undov"], answer: 0 },
    { q: "“U keldi, lekin men ketdim”?", options: ["keldi, lekin", "keldi lekin", "keldi lekin,", "keldi; lekin"], answer: 0 },
    { q: "Ajratilgan hol?", options: ["vergul bilan", "nuqta", "so‘roq", "undov"], answer: 0 },
    { q: "“Tez yugurib, u yetib keldi”?", options: ["yugurib, u", "yugurib u", "yugurib u,", "yugurib; u"], answer: 0 },
    { q: "“Men, sen va u”?", options: ["Men, sen va u", "Men sen va u", "Men, sen, va u", "Men sen, va u"], answer: 0 },
    { q: "Ko‘chirma gap oldidan?", options: ["ikki nuqta yoki vergul (qoida)", "faqat nuqta", "faqat so‘roq", "hech narsa"], answer: 0 },
    { q: "Ega va kesim (ot+ot) orasida?", options: ["ba’zan tire", "har doim vergul", "hech qachon", "faqat nuqta"], answer: 0 },
    { q: "“U (“Salom”) dedi”?", options: ["mumkin", "noto‘g‘ri", "faqat tashqarida", "hech qachon"], answer: 0 },
    { q: "Sanashda vergul?", options: ["elementlar orasida", "faqat oxirida", "hech qachon", "faqat boshida"], answer: 0 },
    { q: "“Bir, ikki, uch”?", options: ["vergul bor", "vergul yo‘q", "faqat oxirida", "faqat boshida"], answer: 0 },
    { q: "Murakkab gapda vergul?", options: ["qismlar orasida (qoida)", "har doim oxirida", "hech qachon", "faqat so‘roq"], answer: 0 },
    { q: "“U shunday dedi: men kelaman” kamchiligi?", options: ["qo‘shtirnoq yo‘q", "ikki nuqta yo‘q", "vergul yo‘q", "nuqta yo‘q"], answer: 0 },
    { q: "Qavs ichidagi gap?", options: ["qo‘shimcha, asosiy emas", "asosiy gap", "so‘roq", "undov"], answer: 0 },
    { q: "“U (men bilaman) keladi”?", options: ["qavs — qo‘shimcha", "asosiy", "so‘roq", "undov"], answer: 0 },
    { q: "Punktuatsiya nima?", options: ["tinish belgilari tizimi", "imlo", "grammatika", "leksika"], answer: 0 }
  ],
  adabiyot: [
    { q: "G‘azal nima?", options: ["lirik she’r janri", "roman", "hikoya", "drama"], answer: 0 },
    { q: "Qofiya nima?", options: ["misra oxiri ohangdoshlik", "janr", "mavzu", "syujet"], answer: 0 },
    { q: "Raviy nima?", options: ["qofiya asosiy undoshi", "janr", "mavzu", "syujet"], answer: 0 },
    { q: "Tashbeh nima?", options: ["o‘xshatish", "ko‘chim", "takror", "orttirish"], answer: 0 },
    { q: "Istiora nima?", options: ["ko‘chim (o‘xshatish asosida)", "takror", "qarama-qarshi", "son"], answer: 0 },
    { q: "Mubolag‘a nima?", options: ["orttirish", "kamaytirish", "o‘xshatish", "takror"], answer: 0 },
    { q: "Tazod nima?", options: ["qarama-qarshi tushunchalar", "o‘xshatish", "takror", "orttirish"], answer: 0 },
    { q: "Takror nima?", options: ["so‘z/ibora qaytarilishi", "o‘xshatish", "ko‘chim", "orttirish"], answer: 0 },
    { q: "Ruboiy nima?", options: ["to‘rt misralik she’r", "g‘azal", "masnaviy", "qasida"], answer: 0 },
    { q: "Masnaviy nima?", options: ["juft-juft qofiyalashgan she’r", "g‘azal", "ruboiy", "qasida"], answer: 0 },
    { q: "Bayt nima?", options: ["ikki misra", "to‘rt misra", "bitta misra", "butun she’r"], answer: 0 },
    { q: "Misra nima?", options: ["she’r qatori", "bayt", "band", "butun she’r"], answer: 0 },
    { q: "Matla’ nima?", options: ["g‘azal birinchi bayti", "oxirgi bayt", "o‘rta", "butun g‘azal"], answer: 0 },
    { q: "Maqta’ nima?", options: ["oxirgi bayt (taxallus)", "birinchi bayt", "o‘rta", "butun"], answer: 0 },
    { q: "Taxallus nima?", options: ["shoir adabiy ismi", "haqiqiy ism", "asar nomi", "janr"], answer: 0 },
    { q: "Radif nima?", options: ["qofiyadan keyin takror", "qofiya", "raviy", "bayt"], answer: 0 },
    { q: "Hikoya nima?", options: ["qisqa nasriy asar", "roman", "qissa", "drama"], answer: 0 },
    { q: "Qissa nima?", options: ["o‘rta hajm nasr", "hikoya", "roman", "drama"], answer: 0 },
    { q: "Roman nima?", options: ["katta hajm nasr", "hikoya", "qissa", "drama"], answer: 0 },
    { q: "Drama nima?", options: ["sahna asari", "hikoya", "qissa", "roman"], answer: 0 },
    { q: "Syujet nima?", options: ["voqealar zanjiri", "mavzu", "g‘oya", "qahramon"], answer: 0 },
    { q: "Mavzu nima?", options: ["tasvirlangan hayotiy material", "syujet", "g‘oya", "qahramon"], answer: 0 },
    { q: "G‘oya nima?", options: ["asosiy fikr", "syujet", "mavzu", "qahramon"], answer: 0 },
    { q: "“O‘tkan kunlar” muallifi?", options: ["Abdulla Qodiriy", "Cho‘lpon", "Hoshimov", "Aytmatov"], answer: 0 },
    { q: "“Kecha va kunduz”?", options: ["Cho‘lpon", "Qodiriy", "Hoshimov", "Aytmatov"], answer: 0 },
    { q: "“Tushda kechgan umrlar”?", options: ["O‘tkir Hoshimov", "Qodiriy", "Cho‘lpon", "Aytmatov"], answer: 0 },
    { q: "“Asror bobo”?", options: ["Abdulla Qahhor", "Qodiriy", "Cho‘lpon", "Hoshimov"], answer: 0 },
    { q: "Navoiy davri?", options: ["XV asr", "XX asr", "XIX asr", "XVIII asr"], answer: 0 },
    { q: "“Ko‘zlaring yulduzdek” san’at?", options: ["tashbeh", "istiora", "mubolag‘a", "tazod"], answer: 0 },
    { q: "“U sher yurakli”?", options: ["istiora", "tashbeh", "mubolag‘a", "tazod"], answer: 0 },
    { q: "“Ming yil kutdim”?", options: ["mubolag‘a", "tashbeh", "istiora", "tazod"], answer: 0 },
    { q: "“Qish va yoz” yonma-yon?", options: ["tazod", "tashbeh", "istiora", "mubolag‘a"], answer: 0 },
    { q: "Lirika nima?", options: ["hissiyot she’riyati", "nasr", "drama", "roman"], answer: 0 },
    { q: "Epik asar?", options: ["voqea hikoya qiluvchi", "lirik", "dramatik", "faqat she’r"], answer: 0 },
    { q: "Kompozitsiya?", options: ["asar tuzilishi", "syujet", "mavzu", "g‘oya"], answer: 0 },
    { q: "Qahramon nima?", options: ["obraz", "syujet", "mavzu", "g‘oya"], answer: 0 },
    { q: "Talmeh nima?", options: ["tarixiy/adabiy ishora", "o‘xshatish", "takror", "orttirish"], answer: 0 },
    { q: "Husni ta’lil?", options: ["go‘zal sabab keltirish", "o‘xshatish", "takror", "orttirish"], answer: 0 },
    { q: "Tanosub nima?", options: ["mos tushunchalar yonma-yon", "qarama-qarshi", "o‘xshatish", "takror"], answer: 0 },
    { q: "“O‘tkan kunlar” janri?", options: ["roman", "hikoya", "qissa", "drama"], answer: 0 }
  ],
  matn: [
    { q: "Badiiy matn?", options: ["obraz va hissiyot", "faqat fakt", "rasmiy hujjat", "reklama"], answer: 0 },
    { q: "Ilmiy matn?", options: ["fakt va mantiq", "hissiyot", "she’r", "reklama"], answer: 0 },
    { q: "Badiiy uslub?", options: ["obrazlilik, emotsiya", "aniqlik, atama", "rasmiylik", "qisqalik"], answer: 0 },
    { q: "Ilmiy uslub?", options: ["aniqlik, mantiq, atama", "obraz", "emotsiya", "she’r"], answer: 0 },
    { q: "Rasmiy uslub?", options: ["standartlik, rasmiylik", "obraz", "emotsiya", "she’r"], answer: 0 },
    { q: "So‘zlashuv uslubi?", options: ["erkinlik, soddalik", "rasmiylik", "aniqlik", "atama"], answer: 0 },
    { q: "Esse nima?", options: ["erkin asosli yozma ish", "test", "she’r", "hikoya"], answer: 0 },
    { q: "Esse tuzilishi?", options: ["kirish–asos–xulosa", "faqat xulosa", "faqat kirish", "ro‘yxat"], answer: 0 },
    { q: "Esse tavsiya hajmi?", options: ["~180–350 so‘z", "50 so‘z", "1000+", "10 so‘z"], answer: 0 },
    { q: "Matn mavzusi?", options: ["nima haqida", "qanday yozilgan", "kim yozgan", "qachon"], answer: 0 },
    { q: "Matn g‘oyasi?", options: ["asosiy fikr", "mavzu", "syujet", "qahramon"], answer: 0 },
    { q: "Atamalar qaysi uslubda?", options: ["ilmiy", "badiiy", "so‘zlashuv", "rasmiy emas"], answer: 0 },
    { q: "Obrazli ifoda qaysida?", options: ["badiiy", "ilmiy", "rasmiy", "so‘zlashuv emas"], answer: 0 },
    { q: "Kirish vazifasi?", options: ["mavzuni tanishtirish", "xulosa", "asosiy qism", "hech narsa"], answer: 0 },
    { q: "Xulosa vazifasi?", options: ["yakuniy fikr", "kirish", "asosiy", "hech narsa"], answer: 0 },
    { q: "Paragraf nima?", options: ["ma’noviy qism", "gap", "so‘z", "harf"], answer: 0 },
    { q: "Mantiqiy bog‘liqlik?", options: ["fikrlar izchilligi", "tasodifiy so‘zlar", "faqat imlo", "faqat punktuatsiya"], answer: 0 },
    { q: "“Tadqiqot shuni ko‘rsatadiki” uslub?", options: ["ilmiy", "badiiy", "so‘zlashuv", "rasmiy emas"], answer: 0 },
    { q: "“Qalbi to‘lib-toshgan” uslub?", options: ["badiiy", "ilmiy", "rasmiy", "so‘zlashuv emas"], answer: 0 },
    { q: "“Hurmatli mijoz!” uslub?", options: ["rasmiy/publitsistik", "badiiy", "ilmiy", "so‘zlashuv"], answer: 0 },
    { q: "Esse baholashda?", options: ["mavzu, mantiq, dalil, til, imlo", "faqat uzunlik", "faqat xattotlik", "faqat qog‘oz"], answer: 0 },
    { q: "Kompozitsiya matnda?", options: ["tuzilish (kirish-asos-xulosa)", "faqat so‘zlar", "faqat gaplar", "faqat paragraflar"], answer: 0 },
    { q: "Badiiy matnda syujet?", options: ["ko‘pincha bor (nasr)", "hech qachon yo‘q", "faqat she’r", "faqat drama"], answer: 0 },
    { q: "Ilmiy matnda syujet?", options: ["yo‘q, mantiqiy tuzilish", "har doim bor", "ba’zan", "faqat xulosa"], answer: 0 },
    { q: "Uslubni qanday bilish?", options: ["so‘z, tuzilish, maqsad", "faqat uzunlik", "faqat muallif", "faqat sana"], answer: 0 },
    { q: "Badiiy matn maqsadi?", options: ["estetik zavq va ta’sir", "faqat axborot", "faqat ilmiy", "faqat rasmiy"], answer: 0 },
    { q: "Ilmiy matn maqsadi?", options: ["bilim/axborot", "estetik zavq", "emotsiya", "ko‘ngilxushlik"], answer: 0 },
    { q: "Leksik tahlil?", options: ["so‘z boyligi va ma’no", "faqat grammatika", "faqat punktuatsiya", "faqat imlo"], answer: 0 },
    { q: "Sintaktik tahlil?", options: ["gap tuzilishi", "faqat so‘zlar", "faqat ma’no", "faqat uslub"], answer: 0 },
    { q: "Yaxshi matn?", options: ["mantiqiy, izchil, maqsadli", "faqat uzun", "faqat qisqa", "faqat go‘zal so‘z"], answer: 0 },
    { q: "Matn tahlili nima uchun?", options: ["chuqur tushunish va baholash", "faqat imlo", "faqat yodlash", "hech narsa"], answer: 0 },
    { q: "Publitsistik uslub?", options: ["jamiyatga ta’sir", "faqat ilmiy", "faqat badiiy", "faqat rasmiy"], answer: 0 },
    { q: "“Shuning uchun”, “binobarin”?", options: ["mantiqiy bog‘lovchilar", "emotsional", "obrazli", "rasmiy emas"], answer: 0 },
    { q: "Esse birinchi qadam?", options: ["mavzuni tushunish + reja", "darhol yozish", "faqat xulosa", "faqat kirish"], answer: 0 },
    { q: "Obraz nima?", options: ["badiiy tasvirlangan shaxs/narsa/hodisa", "faqat odam", "faqat narsa", "faqat hodisa"], answer: 0 },
    { q: "Atama nima?", options: ["aniq ma’noli maxsus so‘z", "oddiy so‘z", "frazeologizm", "sinonim"], answer: 0 },
    { q: "Matn maqsadlari?", options: ["axborot, ta’sir, estetik", "faqat axborot", "faqat ta’sir", "faqat zavq"], answer: 0 },
    { q: "“Voy, qanday ajoyib!” uslub?", options: ["so‘zlashuv/badiiy", "ilmiy", "rasmiy", "faqat ilmiy"], answer: 0 },
    { q: "Uslubiyat o‘rganadi?", options: ["til uslublari va xususiyatlari", "faqat imlo", "faqat grammatika", "faqat adabiyot"], answer: 0 },
    { q: "Asosiy qism vazifasi?", options: ["asosiy fikrlarni bayon", "kirish", "xulosa", "hech narsa"], answer: 0 }
  ],
  umumiy: []
};

(function () {
  const pool = [];
  Object.keys(QUESTIONS).forEach(k => {
    if (k === "umumiy") return;
    QUESTIONS[k].slice(0, 7).forEach(q => pool.push({ ...q }));
  });
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  QUESTIONS.umumiy = pool.slice(0, 50);
})();

/* Merge EXTRA_QUESTIONS if loaded */
(function mergeExtra() {
  if (typeof EXTRA_QUESTIONS === "undefined") return;
  Object.keys(EXTRA_QUESTIONS).forEach(function (k) {
    if (!QUESTIONS[k]) QUESTIONS[k] = [];
    const seen = {};
    QUESTIONS[k].forEach(function (q) { seen[q.q] = true; });
    EXTRA_QUESTIONS[k].forEach(function (q) {
      if (!seen[q.q]) {
        QUESTIONS[k].push(q);
        seen[q.q] = true;
      }
    });
  });
  // rebuild umumiy
  const pool = [];
  Object.keys(QUESTIONS).forEach(function (k) {
    if (k === "umumiy") return;
    QUESTIONS[k].forEach(function (q) { pool.push(Object.assign({}, q)); });
  });
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = pool[i]; pool[i] = pool[j]; pool[j] = t;
  }
  QUESTIONS.umumiy = pool.slice(0, 80);
})();

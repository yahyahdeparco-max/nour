// Liste des 114 sourates : numéro implicite | nom arabe | translittération | sens | versets | M (mecquoise) ou D (médinoise)
// Source : paquet quran-json 3.1.2 (The Noble Qur'an Encyclopedia, Tanzil)
const SOURATES = `الفاتحة|Al-Fatihah|L'ouverture|7|M
البقرة|Al-Baqarah|La vache|286|D
آل عمران|Ali 'Imran|La famille d'Imran|200|D
النساء|An-Nisa|Les femmes|176|D
المائدة|Al-Ma'idah|La table servie|120|D
الأنعام|Al-An'am|Les bestiaux|165|M
الأعراف|Al-A'raf|Al-A'raf|206|M
الأنفال|Al-Anfal|Le butin|75|D
التوبة|At-Tawbah|Le repentir|129|D
يونس|Yunus|Jonas|109|M
هود|Hud|Houd|123|M
يوسف|Yusuf|Joseph|111|M
الرعد|Ar-Ra'd|Le tonnerre|43|D
ابراهيم|Ibrahim|Abraham|52|M
الحجر|Al-Hijr|Al-Hijr|99|M
النحل|An-Nahl|Les abeilles|128|M
الإسراء|Al-Isra|Le voyage nocturne|111|M
الكهف|Al-Kahf|La caverne|110|M
مريم|Maryam|Marie|98|M
طه|Taha|Ta-Ha|135|M
الأنبياء|Al-Anbya|Les prophètes|112|M
الحج|Al-Hajj|Le pèlerinage|78|D
المؤمنون|Al-Mu'minun|Les croyants|118|M
النور|An-Nur|La lumière|64|D
الفرقان|Al-Furqan|Le discernement|77|M
الشعراء|Ash-Shu'ara|Les poètes|227|M
النمل|An-Naml|Les fourmis|93|M
القصص|Al-Qasas|Le récit|88|M
العنكبوت|Al-'Ankabut|L'araignée|69|M
الروم|Ar-Rum|Les Romains|60|M
لقمان|Luqman|Louqman|34|M
السجدة|As-Sajdah|La prosternation|30|M
الأحزاب|Al-Ahzab|Les coalisés|73|D
سبإ|Saba|Saba'|54|M
فاطر|Fatir|Le Créateur|45|M
يس|Ya-Sin|Ya-Sin|83|M
الصافات|As-Saffat|Les rangés|182|M
ص|Sad|Sad|88|M
الزمر|Az-Zumar|Les groupes|75|M
غافر|Ghafir|Le Pardonneur|85|M
فصلت|Fussilat|Les versets détaillés|54|M
الشورى|Ash-Shuraa|La concertation|53|M
الزخرف|Az-Zukhruf|L'ornement|89|M
الدخان|Ad-Dukhan|La fumée|59|M
الجاثية|Al-Jathiyah|L'agenouillée|37|M
الأحقاف|Al-Ahqaf|Al-Ahqaf|35|M
محمد|Muhammad|Mouhammad|38|D
الفتح|Al-Fath|La victoire éclatante|29|D
الحجرات|Al-Hujurat|Les appartements|18|D
ق|Qaf|Qaf|45|M
الذاريات|Adh-Dhariyat|Qui éparpillent|60|M
الطور|At-Tur|Le mont At-Tour|49|M
النجم|An-Najm|L'étoile|62|M
القمر|Al-Qamar|La lune|55|M
الرحمن|Ar-Rahman|Le Tout Miséricordieux|78|D
الواقعة|Al-Waqi'ah|L'inévitable|96|M
الحديد|Al-Hadid|Le fer|29|D
المجادلة|Al-Mujadila|La discussion|22|D
الحشر|Al-Hashr|L'exode|24|D
الممتحنة|Al-Mumtahanah|L'éprouvée|13|D
الصف|As-Saf|Le rang|14|D
الجمعة|Al-Jumu'ah|Le vendredi|11|D
المنافقون|Al-Munafiqun|Les hypocrites|11|D
التغابن|At-Taghabun|La grande perte|18|D
الطلاق|At-Talaq|Le divorce|12|D
التحريم|At-Tahrim|L'interdiction|12|D
الملك|Al-Mulk|La royauté|30|M
القلم|Al-Qalam|La plume|52|M
الحاقة|Al-Haqqah|L'inéluctable|52|M
المعارج|Al-Ma'arij|Les voies d'ascension|44|M
نوح|Nuh|Noé|28|M
الجن|Al-Jinn|Les djinns|28|M
المزمل|Al-Muzzammil|L'enveloppé|20|M
المدثر|Al-Muddaththir|Celui qui se couvre|56|M
القيامة|Al-Qiyamah|La résurrection|40|M
الانسان|Al-Insan|L'homme|31|D
المرسلات|Al-Mursalat|Les envoyés|50|M
النبإ|An-Naba|La nouvelle|40|M
النازعات|An-Nazi'at|Ceux qui arrachent|46|M
عبس|'Abasa|Il s'est renfrogné|42|M
التكوير|At-Takwir|L'obscurcissement|29|M
الإنفطار|Al-Infitar|La rupture|19|M
المطففين|Al-Mutaffifin|Les fraudeurs|36|M
الإنشقاق|Al-Inshiqaq|La déchirure|25|M
البروج|Al-Buruj|Les constellations|22|M
الطارق|At-Tariq|L'astre nocturne|17|M
الأعلى|Al-A'la|Le Très-Haut|19|M
الغاشية|Al-Ghashiyah|L'enveloppante|26|M
الفجر|Al-Fajr|L'aube|30|M
البلد|Al-Balad|La cité|20|M
الشمس|Ash-Shams|Le soleil|15|M
الليل|Al-Layl|La nuit|21|M
الضحى|Ad-Duhaa|Le jour montant|11|M
الشرح|Ash-Sharh|L'ouverture du cœur|8|M
التين|At-Tin|Le figuier|8|M
العلق|Al-'Alaq|L'adhérence|19|M
القدر|Al-Qadr|La destinée|5|M
البينة|Al-Bayyinah|La preuve|8|D
الزلزلة|Az-Zalzalah|Le séisme|8|D
العاديات|Al-'Adiyat|Les coursiers|11|M
القارعة|Al-Qari'ah|Le fracas|11|M
التكاثر|At-Takathur|La course aux richesses|8|M
العصر|Al-'Asr|Le temps|3|M
الهمزة|Al-Humazah|Les calomniateurs|9|M
الفيل|Al-Fil|L'éléphant|5|M
قريش|Quraysh|Les Quraysh|4|M
الماعون|Al-Ma'un|L'ustensile|7|M
الكوثر|Al-Kawthar|L'abondance|3|M
الكافرون|Al-Kafirun|Les mécréants|6|M
النصر|An-Nasr|Le secours|3|D
المسد|Al-Masad|Les fibres|5|M
الإخلاص|Al-Ikhlas|La sincérité|4|M
الفلق|Al-Falaq|L'aube naissante|5|M
الناس|An-Nas|Les humains|6|M`.split('\n').map((l, i) => { const [ar, tr, fr, v, t] = l.split('|'); return { n: i + 1, ar, tr, fr, v: +v, t }; });

// n = numéro dans les Quarante hadiths d'an-Nawawi. Texte arabe et recueil vérifiés sur sunnah.com/nawawi40.
const HADITHS = [
{n:1,th:'Intention',t:"Les actes valent par l'intention",par:"Omar ibn al-Khattab",src:"Al-Boukhari et Mouslim",ar:"إنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى، فَمَنْ كَانَتْ هِجْرَتُهُ إلَى اللَّهِ وَرَسُولِهِ فَهِجْرَتُهُ إلَى اللَّهِ وَرَسُولِهِ، وَمَنْ كَانَتْ هِجْرَتُهُ لِدُنْيَا يُصِيبُهَا أَوْ امْرَأَةٍ يَنْكِحُهَا فَهِجْرَتُهُ إلَى مَا هَاجَرَ إلَيْهِ",fr:"Les actes ne valent que par les intentions, et chacun n'a que ce qu'il a eu l'intention de faire. Celui qui émigre pour Allah et Son Messager, son émigration est pour Allah et Son Messager. Celui qui émigre pour un bien de ce monde ou pour une femme à épouser, son émigration est pour ce vers quoi il a émigré."},
{n:3,th:'Foi',t:"Les cinq piliers",par:"Abdallah ibn Omar",src:"Al-Boukhari et Mouslim",ar:"بُنِيَ الْإِسْلَامُ عَلَى خَمْسٍ: شَهَادَةِ أَنْ لَا إلَهَ إلَّا اللَّهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللَّهِ، وَإِقَامِ الصَّلَاةِ، وَإِيتَاءِ الزَّكَاةِ، وَحَجِّ الْبَيْتِ، وَصَوْمِ رَمَضَانَ",fr:"L'islam est bâti sur cinq choses : attester qu'il n'y a de divinité digne d'adoration qu'Allah et que Mouhammad est le Messager d'Allah, accomplir la prière, donner la zakat, faire le pèlerinage à la Maison et jeûner le ramadan."},
{n:5,th:'Foi',t:"Ne rien ajouter à la religion",par:"Aïcha, mère des croyants",src:"Al-Boukhari et Mouslim",ar:"مَنْ أَحْدَثَ فِي أَمْرِنَا هَذَا مَا لَيْسَ مِنْهُ فَهُوَ رَدٌّ",fr:"Celui qui introduit dans notre religion une chose qui n'en fait pas partie, cette chose est rejetée."},
{n:6,th:'Cœur',t:"Le licite, l'illicite et le cœur",par:"An-Nou'man ibn Bachir",src:"Al-Boukhari et Mouslim",ar:"إنَّ الْحَلَالَ بَيِّنٌ، وَإِنَّ الْحَرَامَ بَيِّنٌ، وَبَيْنَهُمَا أُمُورٌ مُشْتَبِهَاتٌ لَا يَعْلَمُهُنَّ كَثِيرٌ مِنْ النَّاسِ، فَمَنْ اتَّقَى الشُّبُهَاتِ فَقْد اسْتَبْرَأَ لِدِينِهِ وَعِرْضِهِ، وَمَنْ وَقَعَ فِي الشُّبُهَاتِ وَقَعَ فِي الْحَرَامِ، كَالرَّاعِي يَرْعَى حَوْلَ الْحِمَى يُوشِكُ أَنْ يَرْتَعَ فِيهِ، أَلَا وَإِنَّ لِكُلِّ مَلِكٍ حِمًى، أَلَا وَإِنَّ حِمَى اللَّهِ مَحَارِمُهُ، أَلَا وَإِنَّ فِي الْجَسَدِ مُضْغَةً إذَا صَلَحَتْ صَلَحَ الْجَسَدُ كُلُّهُ، وَإذَا فَسَدَتْ فَسَدَ الْجَسَدُ كُلُّهُ، أَلَا وَهِيَ الْقَلْبُ",fr:"Le licite est clair et l'illicite est clair. Entre les deux, il y a des choses ambiguës que beaucoup de gens ne connaissent pas. Celui qui se garde des choses ambiguës préserve sa religion et son honneur. Celui qui y tombe finit par tomber dans l'illicite, comme le berger qui fait paître autour d'un domaine réservé et risque d'y entrer. Chaque roi a son domaine réservé, et celui d'Allah, ce sont Ses interdits. Il y a dans le corps un morceau de chair : s'il est sain, tout le corps est sain ; s'il est corrompu, tout le corps est corrompu. C'est le cœur."},
{n:7,th:'Comportement',t:"La religion, c'est le conseil sincère",par:"Tamim ad-Dari",src:"Mouslim",ar:"الدِّينُ النَّصِيحَةُ. قُلْنَا: لِمَنْ؟ قَالَ: لِلَّهِ، وَلِكِتَابِهِ، وَلِرَسُولِهِ، وَلِأَئِمَّةِ الْمُسْلِمِينَ وَعَامَّتِهِمْ",fr:"« La religion, c'est la sincérité et le bon conseil. » Nous avons demandé : « Envers qui ? » Il a dit : « Envers Allah, Son Livre, Son Messager, les dirigeants des musulmans et l'ensemble des musulmans. »"},
{n:9,th:'Foi',t:"Faites ce que vous pouvez",par:"Abou Hourayra",src:"Al-Boukhari et Mouslim",ar:"مَا نَهَيْتُكُمْ عَنْهُ فَاجْتَنِبُوهُ، وَمَا أَمَرْتُكُمْ بِهِ فَأْتُوا مِنْهُ مَا اسْتَطَعْتُمْ، فَإِنَّمَا أَهْلَكَ الَّذِينَ مِنْ قَبْلِكُمْ كَثْرَةُ مَسَائِلِهِمْ وَاخْتِلَافُهُمْ عَلَى أَنْبِيَائِهِمْ",fr:"Ce que je vous ai interdit, évitez-le. Ce que je vous ai ordonné, faites-en ce que vous pouvez. Ce qui a perdu ceux d'avant vous, c'est l'excès de leurs questions et leurs désaccords avec leurs prophètes."},
{n:11,th:'Cœur',t:"Laisse ce qui te fait douter",par:"Al-Hassan ibn Ali",src:"At-Tirmidhi (bon et authentique) et an-Nassaï",ar:"دَعْ مَا يُرِيبُك إلَى مَا لَا يُرِيبُك",fr:"Laisse ce qui te fait douter pour ce qui ne te fait pas douter."},
{n:13,th:'Fraternité',t:"Aimer pour son frère",par:"Anas ibn Malik",src:"Al-Boukhari et Mouslim",ar:"لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ",fr:"Aucun de vous n'est vraiment croyant tant qu'il n'aime pas pour son frère ce qu'il aime pour lui-même."},
{n:15,th:'Comportement',t:"Dire du bien ou se taire",par:"Abou Hourayra",src:"Al-Boukhari et Mouslim",ar:"مَنْ كَانَ يُؤْمِنُ بِاَللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ، وَمَنْ كَانَ يُؤْمِنُ بِاَللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيُكْرِمْ جَارَهُ، وَمَنْ كَانَ يُؤْمِنُ بِاَللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيُكْرِمْ ضَيْفَهُ",fr:"Que celui qui croit en Allah et au Jour dernier dise du bien ou se taise. Que celui qui croit en Allah et au Jour dernier soit généreux envers son voisin. Que celui qui croit en Allah et au Jour dernier soit généreux envers son invité."},
{n:16,th:'Comportement',t:"Ne te mets pas en colère",par:"Abou Hourayra",src:"Al-Boukhari",ar:"أَنَّ رَجُلًا قَالَ لِلنَّبِيِّ صلى الله عليه و سلم أَوْصِنِي. قَالَ: لَا تَغْضَبْ، فَرَدَّدَ مِرَارًا، قَالَ: لَا تَغْضَبْ",fr:"Un homme dit au Prophète ﷺ : « Conseille-moi. » Il répondit : « Ne te mets pas en colère. » L'homme répéta plusieurs fois sa demande, et il répondit : « Ne te mets pas en colère. »"},
{n:18,th:'Comportement',t:"Efface le mal par le bien",par:"Abou Dharr et Mou'adh ibn Jabal",src:"At-Tirmidhi (bon)",ar:"اتَّقِ اللَّهَ حَيْثُمَا كُنْت، وَأَتْبِعْ السَّيِّئَةَ الْحَسَنَةَ تَمْحُهَا، وَخَالِقْ النَّاسَ بِخُلُقٍ حَسَنٍ",fr:"Crains Allah où que tu sois, fais suivre la mauvaise action d'une bonne qui l'effacera, et comporte-toi bien avec les gens."},
{n:19,th:'Foi',t:"Préserve Allah, Il te préservera",par:"Abdallah ibn Abbas",src:"At-Tirmidhi (bon et authentique)",ar:"احْفَظْ اللَّهَ يَحْفَظْك، احْفَظْ اللَّهَ تَجِدْهُ تُجَاهَك، إذَا سَأَلْت فَاسْأَلْ اللَّهَ، وَإِذَا اسْتَعَنْت فَاسْتَعِنْ بِاَللَّهِ، وَاعْلَمْ أَنَّ الْأُمَّةَ لَوْ اجْتَمَعَتْ عَلَى أَنْ يَنْفَعُوك بِشَيْءٍ لَمْ يَنْفَعُوك إلَّا بِشَيْءٍ قَدْ كَتَبَهُ اللَّهُ لَك، وَإِنْ اجْتَمَعُوا عَلَى أَنْ يَضُرُّوك بِشَيْءٍ لَمْ يَضُرُّوك إلَّا بِشَيْءٍ قَدْ كَتَبَهُ اللَّهُ عَلَيْك؛ رُفِعَتْ الْأَقْلَامُ، وَجَفَّتْ الصُّحُفُ",fr:"Préserve Allah, Il te préservera. Préserve Allah, tu Le trouveras devant toi. Si tu demandes, demande à Allah ; si tu cherches de l'aide, cherche-la auprès d'Allah. Sache que si toute la communauté se réunissait pour te faire du bien, elle ne te ferait que le bien qu'Allah a déjà écrit pour toi ; et si elle se réunissait pour te nuire, elle ne te nuirait que de ce qu'Allah a déjà écrit contre toi. Les plumes sont levées et les feuilles ont séché."},
{n:20,th:'Comportement',t:"La pudeur",par:"Abou Mas'oud al-Badri",src:"Al-Boukhari",ar:"إنَّ مِمَّا أَدْرَكَ النَّاسُ مِنْ كَلَامِ النُّبُوَّةِ الْأُولَى: إذَا لَمْ تَسْتَحِ فَاصْنَعْ مَا شِئْت",fr:"Parmi les paroles des premiers prophètes parvenues jusqu'aux gens, il y a : « Si tu n'as pas de pudeur, fais ce que tu veux. »"},
{n:21,th:'Foi',t:"Dis « je crois », puis sois droit",par:"Soufyan ibn Abdallah",src:"Mouslim",ar:"قُلْ: آمَنْت بِاَللَّهِ ثُمَّ اسْتَقِمْ",fr:"Dis : « Je crois en Allah », puis sois droit."},
{n:22,th:'Foi',t:"L'essentiel mène au Paradis",par:"Jabir ibn Abdallah",src:"Mouslim",ar:"أَنَّ رَجُلًا سَأَلَ رَسُولَ اللَّهِ صلى الله عليه و سلم فَقَالَ: أَرَأَيْت إذَا صَلَّيْت الْمَكْتُوبَاتِ، وَصُمْت رَمَضَانَ، وَأَحْلَلْت الْحَلَالَ، وَحَرَّمْت الْحَرَامَ، وَلَمْ أَزِدْ عَلَى ذَلِكَ شَيْئًا؛ أَأَدْخُلُ الْجَنَّةَ؟ قَالَ: نَعَمْ",fr:"Un homme demanda au Messager d'Allah ﷺ : « Si j'accomplis les prières obligatoires, que je jeûne le ramadan, que je considère licite ce qui est licite et interdit ce qui est interdit, sans rien ajouter, est-ce que j'entrerai au Paradis ? » Il répondit : « Oui. »"},
{n:23,th:'Adoration',t:"La pureté est la moitié de la foi",par:"Abou Malik al-Ach'ari",src:"Mouslim",ar:"الطَّهُورُ شَطْرُ الْإِيمَانِ، وَالْحَمْدُ لِلَّهِ تَمْلَأُ الْمِيزَانَ، وَسُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ تَمْلَآنِ -أَوْ: تَمْلَأُ- مَا بَيْنَ السَّمَاءِ وَالْأَرْضِ، وَالصَّلَاةُ نُورٌ، وَالصَّدَقَةُ بُرْهَانٌ، وَالصَّبْرُ ضِيَاءٌ، وَالْقُرْآنُ حُجَّةٌ لَك أَوْ عَلَيْك، كُلُّ النَّاسِ يَغْدُو، فَبَائِعٌ نَفْسَهُ فَمُعْتِقُهَا أَوْ مُوبِقُهَا",fr:"La pureté est la moitié de la foi. « Louange à Allah » remplit la balance. « Gloire et louange à Allah » remplissent ce qui est entre le ciel et la terre. La prière est une lumière, l'aumône est une preuve, la patience est une clarté, et le Coran est un argument pour toi ou contre toi. Chacun part le matin en engageant son âme : il la libère ou il la perd."},
{n:26,th:'Fraternité',t:"Chaque jour, une aumône",par:"Abou Hourayra",src:"Al-Boukhari et Mouslim",ar:"كُلُّ سُلَامَى مِنْ النَّاسِ عَلَيْهِ صَدَقَةٌ، كُلَّ يَوْمٍ تَطْلُعُ فِيهِ الشَّمْسُ تَعْدِلُ بَيْنَ اثْنَيْنِ صَدَقَةٌ، وَتُعِينُ الرَّجُلَ فِي دَابَّتِهِ فَتَحْمِلُهُ عَلَيْهَا أَوْ تَرْفَعُ لَهُ عَلَيْهَا مَتَاعَهُ صَدَقَةٌ، وَالْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ، وَبِكُلِّ خُطْوَةٍ تَمْشِيهَا إلَى الصَّلَاةِ صَدَقَةٌ، وَتُمِيطُ الْأَذَى عَنْ الطَّرِيقِ صَدَقَةٌ",fr:"Chaque jour où le soleil se lève, une aumône est due pour chaque articulation du corps. Être juste entre deux personnes est une aumône. Aider un homme à monter sur sa monture ou à y charger ses affaires est une aumône. La bonne parole est une aumône. Chaque pas vers la prière est une aumône. Écarter du chemin ce qui gêne est une aumône."},
{n:27,th:'Cœur',t:"La bonté et le péché",par:"An-Nawwas ibn Sam'an",src:"Mouslim",ar:"الْبِرُّ حُسْنُ الْخُلُقِ، وَالْإِثْمُ مَا حَاكَ فِي صَدْرِك، وَكَرِهْت أَنْ يَطَّلِعَ عَلَيْهِ النَّاسُ",fr:"La bonté, c'est le bon comportement. Le péché, c'est ce qui te trouble intérieurement et que tu n'aimerais pas que les gens découvrent."},
{n:34,th:'Comportement',t:"Face au mal",par:"Abou Sa'id al-Khoudri",src:"Mouslim",ar:"مَنْ رَأَى مِنْكُمْ مُنْكَرًا فَلْيُغَيِّرْهُ بِيَدِهِ، فَإِنْ لَمْ يَسْتَطِعْ فَبِلِسَانِهِ، فَإِنْ لَمْ يَسْتَطِعْ فَبِقَلْبِهِ، وَذَلِكَ أَضْعَفُ الْإِيمَانِ",fr:"Que celui d'entre vous qui voit un mal le change par sa main ; s'il ne peut pas, par sa langue ; s'il ne peut pas, par son cœur, et c'est le degré le plus faible de la foi."},
{n:35,th:'Fraternité',t:"Le musulman est le frère du musulman",par:"Abou Hourayra",src:"Mouslim",ar:"لَا تَحَاسَدُوا، وَلَا تَنَاجَشُوا، وَلَا تَبَاغَضُوا، وَلَا تَدَابَرُوا، وَلَا يَبِعْ بَعْضُكُمْ عَلَى بَيْعِ بَعْضٍ، وَكُونُوا عِبَادَ اللَّهِ إخْوَانًا، الْمُسْلِمُ أَخُو الْمُسْلِمِ، لَا يَظْلِمُهُ، وَلَا يَخْذُلُهُ، وَلَا يَكْذِبُهُ، وَلَا يَحْقِرُهُ، التَّقْوَى هَاهُنَا، وَيُشِيرُ إلَى صَدْرِهِ ثَلَاثَ مَرَّاتٍ، بِحَسْبِ امْرِئٍ مِنْ الشَّرِّ أَنْ يَحْقِرَ أَخَاهُ الْمُسْلِمَ، كُلُّ الْمُسْلِمِ عَلَى الْمُسْلِمِ حَرَامٌ: دَمُهُ وَمَالُهُ وَعِرْضُهُ",fr:"Ne vous enviez pas, ne faites pas monter les prix pour tromper, ne vous détestez pas, ne vous tournez pas le dos, ne cassez pas la vente d'un autre, et soyez, serviteurs d'Allah, des frères. Le musulman est le frère du musulman : il ne l'opprime pas, ne l'abandonne pas, ne lui ment pas et ne le méprise pas. La piété est ici (et il montra trois fois sa poitrine). Mépriser son frère musulman est un mal suffisant. Tout musulman est sacré pour un autre musulman : son sang, ses biens et son honneur."},
{n:36,th:'Fraternité',t:"Soulager un croyant",par:"Abou Hourayra",src:"Mouslim",ar:"مَنْ نَفَّسَ عَنْ مُؤْمِنٍ كُرْبَةً مِنْ كُرَبِ الدُّنْيَا نَفَّسَ اللَّهُ عَنْهُ كُرْبَةً مِنْ كُرَبِ يَوْمِ الْقِيَامَةِ، وَمَنْ يَسَّرَ عَلَى مُعْسِرٍ، يَسَّرَ اللَّهُ عَلَيْهِ فِي الدُّنْيَا وَالْآخِرَةِ، وَمَنْ سَتَرَ مُسْلِما سَتَرَهُ اللهُ فِي الدُّنْيَا وَالْآخِرَةِ ، وَاَللَّهُ فِي عَوْنِ الْعَبْدِ مَا كَانَ الْعَبْدُ فِي عَوْنِ أَخِيهِ، وَمَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إلَى الْجَنَّةِ",fr:"Celui qui soulage un croyant d'une peine de ce monde, Allah le soulagera d'une peine du Jour de la Résurrection. Celui qui facilite les choses à une personne en difficulté, Allah les lui facilitera ici-bas et dans l'au-delà. Celui qui couvre un musulman, Allah le couvrira ici-bas et dans l'au-delà. Allah aide Son serviteur tant que le serviteur aide son frère. Celui qui prend un chemin pour chercher une science, Allah lui facilite un chemin vers le Paradis.",coupe:1},
{n:37,th:'Intention',t:"Les bonnes actions sont multipliées",par:"Abdallah ibn Abbas (hadith qoudsi)",src:"Al-Boukhari et Mouslim",ar:"إنَّ اللَّهَ كَتَبَ الْحَسَنَاتِ وَالسَّيِّئَاتِ، ثُمَّ بَيَّنَ ذَلِكَ، فَمَنْ هَمَّ بِحَسَنَةٍ فَلَمْ يَعْمَلْهَا كَتَبَهَا اللَّهُ عِنْدَهُ حَسَنَةً كَامِلَةً، وَإِنْ هَمَّ بِهَا فَعَمِلَهَا كَتَبَهَا اللَّهُ عِنْدَهُ عَشْرَ حَسَنَاتٍ إلَى سَبْعِمِائَةِ ضِعْفٍ إلَى أَضْعَافٍ كَثِيرَةٍ، وَإِنْ هَمَّ بِسَيِّئَةٍ فَلَمْ يَعْمَلْهَا كَتَبَهَا اللَّهُ عِنْدَهُ حَسَنَةً كَامِلَةً، وَإِنْ هَمَّ بِهَا فَعَمِلَهَا كَتَبَهَا اللَّهُ سَيِّئَةً وَاحِدَةً",fr:"Allah a inscrit les bonnes et les mauvaises actions, puis Il l'a expliqué. Celui qui a l'intention de faire une bonne action et ne la fait pas, Allah l'inscrit comme une bonne action complète. S'il la fait, Allah l'inscrit de dix à sept cents fois, et bien plus encore. Celui qui a l'intention d'une mauvaise action et ne la fait pas, Allah l'inscrit comme une bonne action complète. S'il la fait, Allah l'inscrit comme une seule mauvaise action."},
{n:38,th:'Adoration',t:"Se rapprocher d'Allah",par:"Abou Hourayra (hadith qoudsi)",src:"Al-Boukhari",ar:"مَنْ عَادَى لِي وَلِيًّا فَقْد آذَنْتهُ بِالْحَرْبِ، وَمَا تَقَرَّبَ إلَيَّ عَبْدِي بِشَيْءٍ أَحَبَّ إلَيَّ مِمَّا افْتَرَضْتُهُ عَلَيْهِ، وَلَا يَزَالُ عَبْدِي يَتَقَرَّبُ إلَيَّ بِالنَّوَافِلِ حَتَّى أُحِبَّهُ، فَإِذَا أَحْبَبْتُهُ كُنْت سَمْعَهُ الَّذِي يَسْمَعُ بِهِ، وَبَصَرَهُ الَّذِي يُبْصِرُ بِهِ، وَيَدَهُ الَّتِي يَبْطِشُ بِهَا، وَرِجْلَهُ الَّتِي يَمْشِي بِهَا، وَلَئِنْ سَأَلَنِي لَأُعْطِيَنَّهُ، وَلَئِنْ اسْتَعَاذَنِي لَأُعِيذَنَّهُ",fr:"Allah a dit : « Celui qui prend pour ennemi un de Mes proches, Je lui déclare la guerre. Mon serviteur ne se rapproche pas de Moi par une chose que J'aime plus que ce que Je lui ai rendu obligatoire. Et il continue de se rapprocher de Moi par les actes surérogatoires jusqu'à ce que Je l'aime. Quand Je l'aime, Je suis l'ouïe par laquelle il entend, la vue par laquelle il voit, la main par laquelle il saisit et le pied avec lequel il marche. S'il Me demande, Je lui donne, et s'il cherche refuge auprès de Moi, Je le protège. »"},
{n:40,th:'Cœur',t:"Comme un étranger ou un voyageur",par:"Abdallah ibn Omar",src:"Al-Boukhari",ar:"كُنْ فِي الدُّنْيَا كَأَنَّك غَرِيبٌ أَوْ عَابِرُ سَبِيلٍ",fr:"Sois dans ce monde comme un étranger ou un voyageur de passage."}
];

// nom | latitude | longitude | fuseau
const VILLES = `Paris|48.8566|2.3522|Europe/Paris
Marseille|43.2965|5.3698|Europe/Paris
Lyon|45.764|4.8357|Europe/Paris
Toulouse|43.6047|1.4442|Europe/Paris
Nice|43.7102|7.262|Europe/Paris
Nantes|47.2184|-1.5536|Europe/Paris
Montpellier|43.6108|3.8767|Europe/Paris
Strasbourg|48.5734|7.7521|Europe/Paris
Bordeaux|44.8378|-0.5792|Europe/Paris
Lille|50.6292|3.0573|Europe/Paris
Rennes|48.1173|-1.6778|Europe/Paris
Reims|49.2583|4.0317|Europe/Paris
Saint-Étienne|45.4397|4.3872|Europe/Paris
Toulon|43.1242|5.928|Europe/Paris
Le Havre|49.4944|0.1079|Europe/Paris
Grenoble|45.1885|5.7245|Europe/Paris
Dijon|47.322|5.0415|Europe/Paris
Nîmes|43.8367|4.3601|Europe/Paris
Clermont-Ferrand|45.7772|3.087|Europe/Paris
Tours|47.3941|0.6848|Europe/Paris
Metz|49.1193|6.1757|Europe/Paris
Nancy|48.6921|6.1844|Europe/Paris
Orléans|47.903|1.9093|Europe/Paris
Rouen|49.4432|1.0993|Europe/Paris
Mulhouse|47.7508|7.3359|Europe/Paris
Perpignan|42.6887|2.8948|Europe/Paris
Amiens|49.8941|2.2958|Europe/Paris
Avignon|43.9493|4.8055|Europe/Paris
Roubaix|50.6927|3.1778|Europe/Paris
Bruxelles|50.8503|4.3517|Europe/Brussels
Liège|50.6326|5.5797|Europe/Brussels
Genève|46.2044|6.1432|Europe/Zurich
Luxembourg|49.6116|6.1319|Europe/Luxembourg
Montréal|45.5019|-73.5674|America/Toronto
Londres|51.5072|-0.1276|Europe/London
Alger|36.7538|3.0588|Africa/Algiers
Oran|35.6971|-0.6308|Africa/Algiers
Constantine|36.365|6.6147|Africa/Algiers
Casablanca|33.5731|-7.5898|Africa/Casablanca
Rabat|34.0209|-6.8416|Africa/Casablanca
Marrakech|31.6295|-7.9811|Africa/Casablanca
Tunis|36.8065|10.1815|Africa/Tunis
Le Caire|30.0444|31.2357|Africa/Cairo
Dakar|14.7167|-17.4677|Africa/Dakar
Bamako|12.6392|-8.0029|Africa/Bamako
Conakry|9.6412|-13.5784|Africa/Conakry
Abidjan|5.36|-4.0083|Africa/Abidjan
Niamey|13.5116|2.1254|Africa/Niamey
Nouakchott|18.0735|-15.9582|Africa/Nouakchott
Moroni|-11.7172|43.2473|Indian/Comoro
Mamoudzou|-12.7806|45.2279|Indian/Mayotte
Saint-Denis (La Réunion)|-20.8789|55.4481|Indian/Reunion
Istanbul|41.0082|28.9784|Europe/Istanbul
La Mecque|21.4225|39.8262|Asia/Riyadh
Médine|24.4672|39.6111|Asia/Riyadh
Dubaï|25.2048|55.2708|Asia/Dubai
Jérusalem|31.7683|35.2137|Asia/Jerusalem
Jakarta|-6.2088|106.8456|Asia/Jakarta`.split('\n').map(l => { const [nom, la, lo, tz] = l.split('|'); return { nom, la: +la, lo: +lo, tz }; });

// Angles sous l'horizon pour Fajr et Isha (isha en minutes si im)
const METHODES = {
  mf: { nom: 'Musulmans de France (12° / 12°)', f: 12, i: 12 },
  mwl: { nom: 'Ligue islamique mondiale (18° / 17°)', f: 18, i: 17 },
  isna: { nom: 'ISNA, Amérique du Nord (15° / 15°)', f: 15, i: 15 },
  eg: { nom: 'Égypte (19,5° / 17,5°)', f: 19.5, i: 17.5 },
  mak: { nom: 'Oumm al-Qoura, La Mecque (18,5° / 90 min)', f: 18.5, im: 90 },
  kar: { nom: 'Karachi (18° / 18°)', f: 18, i: 18 }
};

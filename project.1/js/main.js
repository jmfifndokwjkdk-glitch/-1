/* ========================================
   Baraka (بركة) - Ramadan Prayers Website
   Main JavaScript - All Functions (Enhanced)
   ======================================== */

// ========================================
// Prayer Data for All Pages
// ========================================

const prayerData = {
    morning: {
        name: "أذكار الصباح",
        icon: "☀️",
        prayers: [
            { id: 1, text: "اللّهـمّ بك أصبحنا وبك أمسينا، وبك نحيا وبك نموت، وإليك المصير." },
            { id: 2, text: "أعوذ بكلمات الله التامات من شر ما خلق." },
            { id: 3, text: "اللّهـمّ احفظني من بين يدي ومن خلفي وعن يميني وعن شمالي ومن فوقي وأعوذ بعظمتك أن أغتال من تحتي." },
            { id: 4, text: "اللّهـمّ اجعل يومي هذا خيرًا لي في ديني ودنياي ومعاشي وعاقبة أمري." },
            { id: 5, text: "اللّهـمّ اجعلني في حفظك ورعايتك هذا اليوم وكل يوم." },
            { id: 6, text: "رب احرسني من كل شر ومكروه." },
            { id: 7, text: "أعوذ بالله من الشيطان الرجيم." },
            { id: 8, text: "اللّهـمّ اجعل لي من كل هم فرجًا ومن كل ضيق مخرجًا." },
            { id: 9, text: "رب احمني من شر نفسي ومن شر كل دابة أنت آخذ بناصيتها." },
            { id: 10, text: "اللّهـمّ اجعلني ممن يستجير بك دائمًا." },
            { id: 11, text: "اللّهـمّ اجعل الملائكة تحفّني هذا اليوم." },
            { id: 12, text: "اللّهـمّ احرسني بعينك التي لا تنام." },
            { id: 13, text: "رب اجعلني من الذين ترفعهم عن شرورهم." },
            { id: 14, text: "اللّهـمّ اجعل لي حصنًا من كل شر." },
            { id: 15, text: "أعوذ بك من الفتن ما ظهر منها وما بطن." },
            { id: 16, text: "اللّهـمّ اجعل لي من كل سوء حماية." },
            { id: 17, text: "رب اجعلني ممن يقيهم الله بأسه." },
            { id: 18, text: "اللّهـمّ اجعل لي نصرة على كل من يؤذيني." },
            { id: 19, text: "رب اجعل لي في كل خطوة أمانًا وبركة." },
            { id: 20, text: "اللّهـمّ احفظ أهلي وأحبتي من كل شر." },
            { id: 21, text: "رب اجعل هذا اليوم يوم سلام وطمأنينة." },
            { id: 22, text: "اللّهـمّ اجعلني من الذين إذا ابتلوا صبروا وإذا أصابهم خير شكروا." },
            { id: 23, text: "رب احمني من العين والحسد والفتن." },
            { id: 24, text: "اللّهـمّ اجعل قلبي مطمئنًا بك." },
            { id: 25, text: "أعوذ بالله من شر كل حاسد إذا حسد." },
            { id: 26, text: "اللّهـمّ اجعلني آمنًا في نفسي ومالي وأهلي." },
            { id: 27, text: "رب احرس بيتي من كل سوء." },
            { id: 28, text: "اللّهـمّ اجعلني من أوجه الخير." },
            { id: 29, text: "رب اجعلني شاكرًا لنعمك." },
            { id: 30, text: "اللّهـمّ اجعل يومي هذا موفقًا." },
            { id: 31, text: "اللّهـمّ احفظني من بين يدي ومن خلفي." },
            { id: 32, text: "رب اجعل الملائكة تحميني في كل مكان." },
            { id: 33, text: "اللّهـمّ اجعل هذا اليوم سببًا للخير والفرج." },
            { id: 34, text: "رب اجعلني من الذين يستجيرون بك دائمًا." },
            { id: 35, text: "اللّهـمّ اجعل لي في كل خطوة بركة وأمان." },
            { id: 36, text: "رب احمني من كل خطر وظلم ومكر." },
            { id: 37, text: "اللّهـمّ اجعلني من الذين يوفّقون لعمل الخير دائمًا." },
            { id: 38, text: "رب اجعل هذا اليوم بداية لأمور مباركة." },
            { id: 39, text: "اللّهـمّ احرس لي أهلي وأصدقائي من كل شر." },
            { id: 40, text: "رب اجعلني في حفظك ورعايتك أينما كنت." },
            { id: 41, text: "اللّهـمّ اجعل لي من كل شر وقاية." },
            { id: 42, text: "رب احمني من شر نفسي ووسوسة الشيطان." },
            { id: 43, text: "اللّهـمّ اجعل قلبي مطمئنًا بعزّك وقدرتك." },
            { id: 44, text: "رب اجعل يومي هذا مليئًا بالسكينة والرضا." },
            { id: 45, text: "اللّهـمّ احفظ لي مالي وأهلي وعافيتي." },
            { id: 46, text: "رب اجعلني ممن يقيهم الله شرورهم." },
            { id: 47, text: "اللّهـمّ اجعل لي نورًا في قلبي وعقلي وعملي." },
            { id: 48, text: "رب احرسني من كل شر ظاهر وباطن." },
            { id: 49, text: "اللّهـمّ اجعل لي سعادة وطمأنينة هذا اليوم." },
            { id: 50, text: "رب اجعلني من عبادك المحسنين إليك دائمًا." }
        ]
    },
    evening: {
        name: "أذكار المساء",
        icon: "🌙",
        prayers: [
            { id: 1, text: "اللّهـمّ بك أمسينا وبك أصبحنا، وبك نحيا وبك نموت، وإليك المصير." },
            { id: 2, text: "أعوذ بكلمات الله التامات من شر ما خلق." },
            { id: 3, text: "اللّهـمّ اجعل أمسي هذا خيرًا لي في ديني ودنياي." },
            { id: 4, text: "رب احفظني من بين يدي ومن خلفي." },
            { id: 5, text: "اللّهـمّ احرسني بعينك التي لا تنام." },
            { id: 6, text: "أعوذ بالله من الشيطان الرجيم." },
            { id: 7, text: "اللّهـمّ اجعل لي من كل هم فرجًا." },
            { id: 8, text: "رب اجعلني في حفظك ورعايتك." },
            { id: 9, text: "اللّهـمّ اجعل يومي هذا خيرًا." },
            { id: 10, text: "رب أحسن خاتمتي." },
            { id: 11, text: "اللّهـمّ اجعلني من الصابرين." },
            { id: 12, text: "رب اجعلني شاكرًا لنعمك." },
            { id: 13, text: "اللّهـمّ ارزقني رزقًا حلالًا." },
            { id: 14, text: "رب اجعلني من المتقين." },
            { id: 15, text: "اللّهـمّ اجعل الخير لي وعلي." },
            { id: 16, text: "رب وفقني لكل خير." },
            { id: 17, text: "اللّهـمّ أحسن عاقبتني." },
            { id: 18, text: "رب اجعلني من الذين يرثون الجنة." },
            { id: 19, text: "اللّهـمّ اجعل يومي هذا مليئًا بالخير." },
            { id: 20, text: "رب أحمني من كل شر." },
            { id: 21, text: "رب اجعل لي من كل شر وقاية هذا المساء." },
            { id: 22, text: "اللّهـمّ اجعل مساءي هذا مليئًا بالسلام والطمأنينة." },
            { id: 23, text: "رب اجعل المساء نهاية لكل هم." },
            { id: 24, text: "اللّهـمّ اجعلني من الذين إذا أصابهم ضرر صبروا." },
            { id: 25, text: "رب اجعل لي نورًا في قلبي وعقلي وعملي." },
            { id: 26, text: "اللّهـمّ اجعل لي بركة في نومي وأحلامي." },
            { id: 27, text: "رب احرس بيتي وكل من فيه من كل سوء." },
            { id: 28, text: "اللّهـمّ اجعل لي في كل خطوة أمانًا وبركة." },
            { id: 29, text: "رب اجعلني ممن يوفّقون لعمل الخير دائمًا." },
            { id: 30, text: "رب اجعل هذا المساء بداية أمور مباركة لي غدًا." },
            { id: 31, text: "اللّهـمّ احرس لي أهلي وأصدقائي من كل شر." },
            { id: 32, text: "رب اجعلني في حفظك ورعايتك أينما كنت." },
            { id: 33, text: "اللّهـمّ اجعل لي من كل شر وقاية." },
            { id: 34, text: "رب احمني من شر نفسي ووسوسة الشيطان." },
            { id: 35, text: "اللّهـمّ اجعل قلبي مطمئنًا بعزّك وقدرتك." },
            { id: 36, text: "رب اجعل مسائي هذا مليئًا بالسكينة والرضا." },
            { id: 37, text: "اللّهـمّ احفظ لي مالي وأهلي وعافيتي." },
            { id: 38, text: "رب اجعلني ممن يقيهم الله بأسه وحسده." },
            { id: 39, text: "اللّهـمّ اجعل لي نورًا في قلبي وعقلي وعملي." },
            { id: 40, text: "رب احرسني من كل شر ظاهر وباطن." },
            { id: 41, text: "اللّهـمّ اجعل لي سعادة وطمأنينة هذا المساء." },
            { id: 42, text: "رب اجعلني من عبادك المحسنين إليك دائمًا." },
            { id: 43, text: "اللّهـمّ اجعل مساءي هذا مليئًا بالسلام." },
            { id: 44, text: "رب اجعل يومي هذا قد انتهى على خير ورضا." },
            { id: 45, text: "اللّهـمّ اجعل لي بركة في نومي." },
            { id: 46, text: "رب احرسني أثناء نوني." },
            { id: 47, text: "اللّهـمّ لاكلؤني في منامي." },
            { id: 48, text: "رب اجعل نومي هادئًا مطمئنًا." },
            { id: 49, text: "اللّهـمّ بارك لي في صباح الغد." },
            { id: 50, text: "رب اجعل ليلتي مليئة بالسكينة." }
        ]
    },
    istighfar: {
        name: "دعاء استغفار",
        icon: "🧿",
        prayers: [
            { id: 1, text: "أستغفر الله العظيم الذي لا إله إلا هو الحي القيوم وأتوب إليه." },
            { id: 2, text: "اللّهـمّ أنت ربي لا إله إلا أنت خلقتني وأنا عبدُك، وأنت على عهدك ووعدك ما استطعت." },
            { id: 3, text: "أستغفر الله الذي لا إله إلا هو الحي القيوم وأتوب إليه من جميع الذنوب والخطايا." },
            { id: 4, text: "ربنا آمنّا فاغفر لنا وارحمنا وأنت خير الراحمين." },
            { id: 5, text: "اللّهـمّ اغفر لي ذنبي كله، دقه وجله، أوله وآخره، سره وعلانيته." },
            { id: 6, text: "أستغفر الله ربي من كل ذنب أذنبته." },
            { id: 7, text: "اللّهـمّ اجعلني من التوابين واجعلني من المتطهرين." },
            { id: 8, text: "رب اغفر لي ولوالدي وللمؤمنين يوم يقوم الحساب." },
            { id: 9, text: "اللّهـمّ إني ظلمت نفسي فاغفر لي." },
            { id: 10, text: "أستغفرك ربي من كل خطيئة وذنب أذنبته." },
            { id: 11, text: "رب اغفر لي وتب عليّ إنك أنت التواب الرحيم." },
            { id: 12, text: "اللّهـمّ اغفر لي ماقدمت وماأخرت وما أسررت وما أعلنت." },
            { id: 13, text: "اللّهـمّ اغفر لي خطيئتي وجهلي وإسرافي في أمري." },
            { id: 14, text: "رب تجاوز عن سيئاتي واغسل حوبتي." },
            { id: 15, text: "أستغفرك ربي من كل ذنب وأتوب إليك." },
            { id: 16, text: "اللّهـمّ إني أستغفرك من كل ذنب وأتوب إليك." },
            { id: 17, text: "رب اغفر وارحم وأنت خير الراحمين." },
            { id: 18, text: "اللّهـمّ اغفر لي وارحمني واهدني وعافني." },
            { id: 19, text: "رب اغفر لي خطاياي كلها صغيرها وكبيرها." },
            { id: 20, text: "اللّهـمّ تب عليّ توبة نصوحًا." },
            { id: 21, text: "أستغفر الله عدد خلقه ورضا نفسه وزنة عرشه ومداد كلماته." },
            { id: 22, text: "اللّهـمّ طهّر قلبي من الذنوب." },
            { id: 23, text: "رب اغفر لي وارفع درجتي." },
            { id: 24, text: "اللّهـمّ اغفر لي ذنوبي التي بيني وبينك." },
            { id: 25, text: "اللّهـمّ اغفر لي تقصيري في عبادتك." },
            { id: 26, text: "أستغفر الله من كل ذنب عظيم." },
            { id: 27, text: "رب اغفر لي وارزقني حسن الخاتمة." },
            { id: 28, text: "اللّهـمّ اغفر لي ما لا يعلم به غيرك." },
            { id: 29, text: "أستغفر الله من كل ذنب يبعدني عنك." },
            { id: 30, text: "رب اغفر لي وارحمني إنك أنت الغفور الرحيم." },
            { id: 31, text: "اللّهـمّ اغفر لي ذنوبي التي تحبس الدعاء." },
            { id: 32, text: "اللّهـمّ اغفر لي ذنوبي التي تجلب البلاء." },
            { id: 33, text: "رب اغفر لي ما أسررت وما أعلنت." },
            { id: 34, text: "اللّهـمّ اغفر لي وارزقني قلبًا نقيًا." },
            { id: 35, text: "أستغفر الله العظيم الذي لا إله إلا هو." },
            { id: 36, text: "رب اغفر لي ذنوبي كلها ولا تتركني لنفسي طرفة عين." },
            { id: 37, text: "اللّهـمّ اغفر لي خطئي وعمدي." },
            { id: 38, text: "رب اغفر لي زلاتي وهفواتي." },
            { id: 39, text: "اللّهـمّ استر عيوبي واغفر ذنوبي." },
            { id: 40, text: "أستغفر الله من كل ذنب وأتوب إليه توبة عبد ظالم لنفسه." },
            { id: 41, text: "رب اغفر لي ذنوبي في السر والعلن." },
            { id: 42, text: "اللّهـمّ اغفر لي وارزقني الثبات." },
            { id: 43, text: "رب اغفر لي إنك أنت الغفور الودود." },
            { id: 44, text: "اللّهـمّ اجعلني من التوابين." },
            { id: 45, text: "أستغفر الله وأتوب إليه عدد ماكان وعدد ما يكون." },
            { id: 46, text: "رب اغفر لي ذنوبي التي تعلمها ولا أعلمها." },
            { id: 47, text: "اللّهـمّ اغفر لي وارزقني رضاك." },
            { id: 48, text: "رب اغفر لي ذنبي ووسع لي في رحمتك." },
            { id: 49, text: "اللّهـمّ اغفر لي وارفع عني البلاء." },
            { id: 50, text: "أستغفر الله العظيم لي ولوالديّ ولجميع المسلمين." }
        ]
    },
    travel: {
        name: "دعاء للدراسة والنجاح",
        icon: "📖",
        prayers: [
            { id: 1, text: "رب اشرح لي صدري ويسر لي أمري." },
            { id: 2, text: "اللهم افتح عليّ فتوح العارفين." },
            { id: 3, text: "رب زدني علمًا." },
            { id: 4, text: "اللهم ارزقني فهم النبيين وحفظ المرسلين." },
            { id: 5, text: "رب لا تذرني فردًا وأنت خير الوارثين في العلم." },
            { id: 6, text: "رب ثبت المعلومات في عقلي." },
            { id: 7, text: "رب اجعل دراستي سهلة ومفهومة." },
            { id: 8, text: "اللهم ارزقني التركيز وعدم التشتت." },
            { id: 9, text: "رب اجعلني من المتفوقين." },
            { id: 10, text: "اللهم وفقني في امتحاناتي." },
            { id: 11, text: "رب ذكرني ما نسيت." },
            { id: 12, text: "اللهم لا تجعل الامتحان صعبًا عليّ." },
            { id: 13, text: "رب اجعل النجاح حليفي." },
            { id: 14, text: "اللهم اجعلني سبب فخر لأهلي." },
            { id: 15, text: "رب اجعل تعبي هذا في ميزان حسناتي." },
            { id: 16, text: "اللهم سهل عليّ كل سؤال." },
            { id: 17, text: "رب ارزقني سرعة الفهم." },
            { id: 18, text: "اللهم افتح عليّ أبواب الحكمة." },
            { id: 19, text: "رب اجعل مستقبلي أفضل مما أتمنى." },
            { id: 20, text: "اللهم وفقني لما تحب وترضى." },
            { id: 21, text: "رب اجعلني من أوائل الناجحين." },
            { id: 22, text: "اللهم سخر لي من يساعدني في العلم." },
            { id: 23, text: "رب بارك لي في وقت مذاكرتي." },
            { id: 24, text: "اللهم اجعل العلم نورًا في قلبي." },
            { id: 25, text: "رب ارزقني قوة الحفظ." },
            { id: 26, text: "اللهم أبعد عني القلق في الامتحان." },
            { id: 27, text: "رب اجعل دراستي سبب نجاحي." },
            { id: 28, text: "اللهم اكتب لي التفوق." },
            { id: 29, text: "رب لا تضيع لي تعبًا." },
            { id: 30, text: "اللهم سهل لي المواد الصعبة." },
            { id: 31, text: "رب ارزقني الثقة في نفسي." },
            { id: 32, text: "رب اجعلني من المجتهدين." },
            { id: 33, text: "رب ارزقني درجات عالية." },
            { id: 34, text: "اللهم بارك لي في عقلي." },
            { id: 35, text: "رب اجعل العلم طريق نجاحي." },
            { id: 36, text: "اللهم وفقني لتحقيق حلمي." },
            { id: 37, text: "رب ارزقني الاستمرارية." },
            { id: 38, text: "اللهم اجعل المذاكرة خفيفة عليّ." },
            { id: 39, text: "رب ارزقني حب العلم." },
            { id: 40, text: "اللهم اجعلني قدوة حسنة." },
            { id: 41, text: "رب ارزقني الصبر على المذاكرة." },
            { id: 42, text: "اللهم اجعل جهدي مثمرًا." },
            { id: 43, text: "رب اكتب لي مستقبلًا مشرقًا." },
            { id: 44, text: "اللهم سخر لي الظروف المناسبة." },
            { id: 45, text: "رب ارزقني التوفيق الدائم." },
            { id: 46, text: "اللهم اجعلني من الناجحين دائمًا." },
            { id: 47, text: "رب اجعل يوم الامتحان سهلاً." },
            { id: 48, text: "اللهم ارزقني بركة في علمي." },
            { id: 49, text: "رب اجعلني من المتميزين." },
            { id: 50, text: "اللهم حقق لي حلمي بالنجاح." }
        ]
    },
    need: {
        name: "دعاء لتيسير الأمور",
        icon: "🤲",
        prayers: [
            { id: 1, text: "اللهم لا سهل إلا ما جعلته سهلاً وأنت تجعل الحزن إذا شئت سهلاً." },
            { id: 2, text: "رب يسر ولا تعسر وتمم بالخير." },
            { id: 3, text: "اللهم يسّر لي أمري واشرح لي صدري." },
            { id: 4, text: "رب اشرح لي صدري ويسر لي أمري." },
            { id: 5, text: "اللهم سهل لي كل صعب." },
            { id: 6, text: "رب اجعل لي من أمري يسراً." },
            { id: 7, text: "اللهم يسر لي الخير حيث كان." },
            { id: 8, text: "رب اجعل العسر يسراً." },
            { id: 9, text: "اللهم افتح لي أبواب الخير." },
            { id: 10, text: "رب سخر لي الأرض ومن عليها." },
            { id: 11, text: "اللهم سهل لي طريقي وبارك لي في وقتي." },
            { id: 12, text: "رب اجعل لي من كل هم فرجاً ومن كل ضيق مخرجاً." },
            { id: 13, text: "اللهم يسّر لي رزقي وأموري كلها." },
            { id: 14, text: "رب لا تكلني إلى نفسي طرفة عين." },
            { id: 15, text: "اللهم ارزقني التوفيق والسداد." },
            { id: 16, text: "رب اجعل لي نصيباً من كل خير تنزله." },
            { id: 17, text: "رب اجعل القادم خيراً لي." },
            { id: 18, text: "رب سخر لي عبادك الصالحين." },
            { id: 19, text: "اللهم افتح لي فتحاً مبيناً." },
            { id: 20, text: "رب اجعلني ممن يسرت لهم أمورهم." },
            { id: 21, text: "اللهم بارك لي في جهدي وسعيي." },
            { id: 22, text: "رب يسر لي دربي واكتب لي الخير." },
            { id: 23, text: "رب اجعل الصعب سهلاً والقريب قريباً." },
            { id: 24, text: "رب دلني على الخير ووفقني إليه." },
            { id: 25, text: "رب اجعل لي في كل خطوة توفيقاً." },
            { id: 26, text: "رب اجعل عاقبة أمري خيراً." },
            { id: 27, text: "اللهم اكتب لي النجاح والتيسير." },
            { id: 28, text: "رب ارزقني راحة البال وتيسير الحال." },
            { id: 29, text: "اللهم افتح لي أبواب الرزق والبركة." },
            { id: 30, text: "رب اجعلني مطمئناً بقضائك." },
            { id: 31, text: "اللهم يسر لي ما أتمنى إن كان خيراً لي." },
            { id: 32, text: "رب اجعل لي نوراً في طريقي." },
            { id: 33, text: "اللهم سخر لي الأسباب ويسر لي النتائج." },
            { id: 34, text: "رب اجعلني من الموفقين في أموري كلها." },
            { id: 35, text: "اللهم اكتب لي الخير حيث كان." },
            { id: 36, text: "رب اجعل كل تأخير فيه خير لي." },
            { id: 37, text: "اللهم سهل لي ما أخاف تعسّره." },
            { id: 38, text: "رب اجعل لي نصيباً من التوفيق في كل أمر." },
            { id: 39, text: "اللهم افتح لي أبواب رحمتك." },
            { id: 40, text: "رب اجعلني من الصابرين الميسّرين." },
            { id: 41, text: "اللهم يسّر لي مستقبلي واكتب لي الأفضل." },
            { id: 42, text: "رب اجعل يومي هذا مليئاً بالتيسير." },
            { id: 43, text: "رب اجعلني موفقاً في دراستي وأعمالي." },
            { id: 44, text: "رب سخر لي من يعينني على الخير." },
            { id: 45, text: "اللهم يسّر لي الخير في ديني ودنياي." },
            { id: 46, text: "رب اجعل أمري كله خيراً." },
            { id: 47, text: "اللهم اجعل لي من كل ضيق فرجاً قريباً." },
            { id: 48, text: "رب وفقني لما تحب وترضى." },
            { id: 49, text: "اللهم يسّر لي الخير وأبعد عني الشر." },
            { id: 50, text: "رب اجعل حياتي مليئة بالتيسير والبركة." }
        ]
    },
    rizq: {
        name: "أدعية الرزق",
        icon: "🌾",
        prayers: [
            { id: 1, text: "اللهم ارزقني رزقًا حلالًا طيبًا واسعًا." },
            { id: 2, text: "رب افتح لي أبواب رزقك." },
            { id: 3, text: "اللهم بارك لي في مالي." },
            { id: 4, text: "رب اكفني بحلالك عن حرامك." },
            { id: 5, text: "اللهم أغنني بفضلك عمن سواك." },
            { id: 6, text: "رب ارزقني من حيث لا أحتسب." },
            { id: 7, text: "اللهم اجعل رزقي مباركًا." },
            { id: 8, text: "رب وسّع عليّ في رزقي." },
            { id: 9, text: "اللهم سخر لي أسباب الرزق." },
            { id: 10, text: "رب ارزقني رزقًا لا ينقطع." },
            { id: 11, text: "اللهم افتح لي أبواب البركة." },
            { id: 12, text: "رب اجعل رزقي سبب راحتي." },
            { id: 13, text: "اللهم ارزقني النجاح في عملي." },
            { id: 14, text: "رب بارك لي في جهدي." },
            { id: 15, text: "اللهم اجعل عملي مقبولًا." },
            { id: 16, text: "رب ارزقني التوفيق في مشاريعي." },
            { id: 17, text: "اللهم زدني ولا تنقصني." },
            { id: 18, text: "رب اجعل رزقي حلالًا خالصًا." },
            { id: 19, text: "اللهم ارزقني القناعة." },
            { id: 20, text: "رب اجعل لي نصيبًا من كل خير." },
            { id: 21, text: "اللهم بارك لي في مستقبلي." },
            { id: 22, text: "رب سخر لي من يعينني." },
            { id: 23, text: "اللهم اجعل الرزق قريبًا مني." },
            { id: 24, text: "رب افتح لي أبواب النجاح." },
            { id: 25, text: "اللهم ارزقني البركة في الوقت." },
            { id: 26, text: "رب اجعل عملي سببًا للرزق." },
            { id: 27, text: "اللهم أغنني من فضلك." },
            { id: 28, text: "رب اجعلني شاكرًا لنعمك." },
            { id: 29, text: "اللهم اكتب لي الخير الكثير." },
            { id: 30, text: "رب ارزقني سعة في الرزق." },
            { id: 31, text: "اللهم افتح لي أبواب الخير." },
            { id: 32, text: "رب بارك لي في كل خطوة." },
            { id: 33, text: "اللهم ارزقني رزقًا طيبًا." },
            { id: 34, text: "رب اجعل رزقي سهلًا." },
            { id: 35, text: "اللهم ارزقني الطمأنينة في مالي." },
            { id: 36, text: "رب اجعلني سبب خير للناس." },
            { id: 37, text: "اللهم سهل لي طرق الرزق." },
            { id: 38, text: "رب اجعل رزقي سبب رضاك." },
            { id: 39, text: "اللهم ارزقني من واسع فضلك." },
            { id: 40, text: "رب بارك لي في كل ما أملك." },
            { id: 41, text: "اللهم اكتب لي الزيادة." },
            { id: 42, text: "رب اجعلني من الموسّعين." },
            { id: 43, text: "اللهم ارزقني التوفيق الدائم." },
            { id: 44, text: "رب اجعل رزقي كافيًا." },
            { id: 45, text: "اللهم افتح لي أبواب السماء." },
            { id: 46, text: "رب ارزقني بركة في كل شيء." },
            { id: 47, text: "اللهم سخر لي الدنيا بما فيها." },
            { id: 48, text: "رب اجعل رزقي مضاعفًا." },
            { id: 49, text: "اللهم ارزقني من فضلك العظيم." },
            { id: 50, text: "رب اجعل رزقي سبب سعادتي." }
        ]
    },
    healing: {
        name: "دعاء للشفاء",
        icon: "💚",
        prayers: [
            { id: 1, text: "اللّهـمّ اشفني شفاءً لا يُغادر سقمًا." },
            { id: 2, text: "رب إنّي لأسألُكَ العافيةَ في الدُّنيا والآخرة." },
            { id: 3, text: "اللّهـمّ داوِني فإنك أنت الشافي." },
            { id: 4, text: "لا بأسَ طهورٌ إن شاء الله." },
            { id: 5, text: "اللّهـمّ اجعلني في حفظك ورعايتك واشفني." },
            { id: 6, text: "رب اشفِ كل مريض." },
            { id: 7, text: "اللّهـمّ أذهِب عني السوء." },
            { id: 8, text: "رب اجعلني سالمًا معافى." },
            { id: 9, text: "اللّهـمّ أنت الشافي المعافي." },
            { id: 10, text: "رب ارزقني الصحة والعافية." }
        ]
    },
    sleep: {
        name: "أدعية النوم",
        icon: "😴",
        prayers: [
            { id: 1, text: "باسمك اللّهـمّ أحيا وباسمك أموت." },
            { id: 2, text: "اللّهـمّ أسلمت نفسي إليك ووصلحَتْ الأمور." },
            { id: 3, text: "اللّهـمّ احفظني فإنك أنت الحفيظ." },
            { id: 4, text: "رب قِني عذابك يوم تبعث عبادك." },
            { id: 5, text: "باسمك ربي وضعتُ جنبي وباسمك أرفعه." },
            { id: 6, text: "اللّهـمّ اجعل نومي نومًا هادئًا." },
            { id: 7, text: "رب اجعل لي من كل هم فرجًا." },
            { id: 8, text: "اللّهـمّ احرسني في نومي." },
            { id: 9, text: "رب لاكلؤني في منامي." },
            { id: 10, text: "اللّهـمّ اجعل نومي سببًا لراحتي." }
        ]
    },
    family: {
        name: "الأهل والعلاقات",
        icon: "🏠",
        prayers: [
            { id: 1, text: "اللهم احفظ أهلي." },
            { id: 2, text: "رب ارحم والديّ." },
            { id: 3, text: "اللهم ارزق أهلي الصحة." },
            { id: 4, text: "رب احفظ بيتي من كل سوء." },
            { id: 5, text: "اللهم اجمعنا على الخير." },
            { id: 6, text: "رب ارزقنا المحبة." },
            { id: 7, text: "اللهم أصلح ذات بيننا." },
            { id: 8, text: "رب احفظ إخوتي." },
            { id: 9, text: "اللهم بارك في أسرتي." },
            { id: 10, text: "رب اجعل بيتنا مليئًا بالسكينة." },
            { id: 11, text: "اللهم ارزقنا التفاهم." },
            { id: 12, text: "رب احفظ أصدقائي." },
            { id: 13, text: "اللهم اجعلني بارًا بوالديّ." },
            { id: 14, text: "رب اجعلني سبب سعادة لأهلي." },
            { id: 15, text: "اللهم احفظ من أحب." },
            { id: 16, text: "رب ارزقنا الاحترام." },
            { id: 17, text: "اللهم اجعلنا متحابين." },
            { id: 18, text: "رب أبعد عنا المشاكل." },
            { id: 19, text: "اللهم ارزقنا الصفاء." },
            { id: 20, text: "رب اجعل علاقتنا قوية." },
            { id: 21, text: "اللهم بارك في جمعنا." },
            { id: 22, text: "رب احفظنا من الحسد." },
            { id: 23, text: "اللهم ارزقنا التعاون." },
            { id: 24, text: "رب اجعل بيتنا مطمئنًا." },
            { id: 25, text: "اللهم اجعلنا سندًا لبعضنا." },
            { id: 26, text: "رب ارزقنا الصبر على بعض." },
            { id: 27, text: "اللهم احفظ عائلتي." },
            { id: 28, text: "رب اجعلني صالحًا لأهلي." },
            { id: 29, text: "اللهم ارزقنا السعادة." },
            { id: 30, text: "رب اجعل بيتنا نورًا." },
            { id: 31, text: "اللهم اجعل المحبة بيننا دائمة." },
            { id: 32, text: "رب ارزقنا حسن الخلق." },
            { id: 33, text: "اللهم احفظنا من الفتن." },
            { id: 34, text: "رب اجعلنا قريبين من بعض." },
            { id: 35, text: "اللهم ارزقنا الرضا." },
            { id: 36, text: "رب احفظ والديّ." },
            { id: 37, text: "اللهم بارك في أعمارنا." },
            { id: 38, text: "رب اجعلنا متفاهمين." },
            { id: 39, text: "اللهم اجعلنا عائلة صالحة." },
            { id: 40, text: "رب ارزقنا البركة." },
            { id: 41, text: "اللهم اجعلنا من المتحابين فيك." },
            { id: 42, text: "رب احفظنا من الشقاق." },
            { id: 43, text: "اللهم ارزقنا الاحترام المتبادل." },
            { id: 44, text: "رب اجعل بيتنا آمنًا." },
            { id: 45, text: "اللهم احفظنا من كل سوء." },
            { id: 46, text: "رب ارزقنا المحبة الدائمة." },
            { id: 47, text: "اللهم اجعلنا قريبين من بعض." },
            { id: 48, text: "رب احفظنا دائمًا." },
            { id: 49, text: "اللهم اجعل بيتنا مباركًا." },
            { id: 50, text: "رب اجمعنا دائمًا على الخير." }
        ]
    },
    relaxation: {
        name: "الراحة النفسية",
        icon: "🌸",
        prayers: [
            { id: 1, text: "اللهم ارزقني راحة البال." },
            { id: 2, text: "رب اشرح صدري." },
            { id: 3, text: "اللهم أزل عني القلق." },
            { id: 4, text: "رب طمئن قلبي." },
            { id: 5, text: "اللهم ارزقني السكينة." },
            { id: 6, text: "رب أبعد عني الحزن." },
            { id: 7, text: "اللهم اجعل قلبي مطمئنًا." },
            { id: 8, text: "رب ارزقني الصبر." },
            { id: 9, text: "اللهم اجعلني راضيًا بقضائك." },
            { id: 10, text: "رب اشفِ قلبي من الهم." },
            { id: 11, text: "اللهم اجعل يومي هادئًا." },
            { id: 12, text: "رب ارزقني التفاؤل." },
            { id: 13, text: "اللهم أبعد عني التوتر." },
            { id: 14, text: "رب اجعلني قويًا نفسيًا." },
            { id: 15, text: "اللهم ارزقني الثبات." },
            { id: 16, text: "رب اجعلني مطمئنًا بك." },
            { id: 17, text: "اللهم اشفِ صدري." },
            { id: 18, text: "رب اجعل قلبي نقيًا." },
            { id: 19, text: "اللهم ارزقني سعادة داخلية." },
            { id: 20, text: "رب اجعلني صبورًا." },
            { id: 21, text: "اللهم ارزقني راحة دائمة." },
            { id: 22, text: "رب اجعلني مبتسمًا دائمًا." },
            { id: 23, text: "اللهم املأ قلبي نورًا." },
            { id: 24, text: "رب أبعد عني التفكير الزائد." },
            { id: 25, text: "اللهم ارزقني طمأنينة." },
            { id: 26, text: "رب اجعلني هادئًا." },
            { id: 27, text: "اللهم اجعلني قويًا في ضعفي." },
            { id: 28, text: "رب ارزقني أملًا جديدًا." },
            { id: 29, text: "اللهم اجعل قلبي مطمئنًا دائمًا." },
            { id: 30, text: "رب اجعلني من الصابرين." },
            { id: 31, text: "اللهم ارزقني هدوء النفس." },
            { id: 32, text: "رب اجعلني واثقًا بك." },
            { id: 33, text: "اللهم اجعلني مستقرًا نفسيًا." },
            { id: 34, text: "رب أبعد عني الضيق." },
            { id: 35, text: "اللهم ارزقني راحة في نومي." },
            { id: 36, text: "رب اجعلني متفائلًا." },
            { id: 37, text: "اللهم ارزقني صفاء الذهن." },
            { id: 38, text: "رب اجعل قلبي سعيدًا." },
            { id: 39, text: "اللهم ارزقني سكينة الليل." },
            { id: 40, text: "رب اجعلني مطمئنًا غدًا." },
            { id: 41, text: "اللهم ارزقني قلبًا راضيًا." },
            { id: 42, text: "رب اجعلني قويًا أمام الصعوبات." },
            { id: 43, text: "اللهم اكتب لي راحة طويلة." },
            { id: 44, text: "رب اجعلني من الشاكرين." },
            { id: 45, text: "اللهم ارزقني ثقة في نفسي." },
            { id: 46, text: "رب اجعلني مطمئنًا في كل وقت." },
            { id: 47, text: "اللهم أزل كل حزن من قلبي." },
            { id: 48, text: "رب ارزقني راحة لا تزول." },
            { id: 49, text: "اللهم اجعلني ثابتًا." },
            { id: 50, text: "رب اكتب لي طمأنينة دائمة." }
        ]
    },
    dhikr: {
        name: "الذكر",
        icon: "⭐",
        prayers: [
            { id: 1, text: "سبحان الله وبحمده سبحان الله العظيم." },
            { id: 2, text: "لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير." },
            { id: 3, text: "الله أكبر كبيرًا." },
            { id: 4, text: "أستغفر الله العظيم وأتوب إليه." },
            { id: 5, text: "لا حول ولا قوة إلا بالله." },
            { id: 6, text: "سبحان الله والحمد لله ولا إله إلا الله والله أكبر." },
            { id: 7, text: "اللّهـمّ صلِ على محمدٍ وال محمد." },
            { id: 8, text: "حسبي الله لا إله إلا هو عليه توكلت." },
            { id: 9, text: "رب اغفر لي وارحمني." },
            { id: 10, text: "ما شاء الله لا قوة إلا بالله." }
        ]
    }
};

// ========================================
// Category Icons (SVG Spiritual Icons)
// ========================================
const categoryIcons = {
    morning: `<svg class="category-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/></svg>`,
    evening: `<svg class="category-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
    istighfar: `<svg class="category-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M7 11v2a10 10 0 0 1-1.5 5.5"/><path d="M12 11v2a10 10 0 0 1-1.5 5.5"/><path d="M17 11v2a10 10 0 0 1-1.5 5.5"/><path d="M14.5 7.5a5 5 0 0 1 4.5 3.5h-13"/></svg>`,
    travel: `<svg class="category-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><line x1="12" y1="6" x2="12" y2="14"/></svg>`,
    need: `<svg class="category-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0"/><path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></svg>`,
    rizq: `<svg class="category-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,
    healing: `<svg class="category-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
    sleep: `<svg class="category-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
    family: `<svg class="category-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
    relaxation: `<svg class="category-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><circle cx="9" cy="9" r="1"/><circle cx="15" cy="9" r="1"/></svg>`,
    dhikr: `<svg class="category-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>`
};

const categoryDescriptions = {
    morning: "50+ دعاء صباحي مختار",
    evening: "50+ دعاء مسائي مختار",
    istighfar: "50+ دعاء استغفار",
    travel: "50+ دعاء للدراسة والنجاح",
    need: "50+ دعاء لتيسير الأمور",
    rizq: "50+ دعاء للرزق وفتح الأبواب",
    healing: "أدعية الشفاء والعافية",
    sleep: "أدعية النوم الهادئ",
    family: "50+ دعاء للأهل والعلاقات",
    relaxation: "50+ دعاء للراحة النفسية",
    dhikr: "أذكار الصباح والمساء"
};

const categoryBadges = {
    morning: "الأكثر استخدامًا",
    rizq: "مميز"
};

function initThemeAndTime() {
    const savedTheme = localStorage.getItem('barakaTheme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) {
        document.documentElement.setAttribute('data-time', 'morning');
    } else if (hour >= 17 && hour < 21) {
        document.documentElement.setAttribute('data-time', 'evening');
    }
}

function createAnimatedBackground() {
    const bgContainer = document.createElement('div');
    bgContainer.className = 'ramadan-bg';
    for (let i = 0; i < 50; i++) {
        const star = document.createElement('div');
        star.className = 'star' + (i % 3 === 0 ? ' twinkle-slow' : '');
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 5 + 's';
        star.style.opacity = Math.random() * 0.5 + 0.3;
        bgContainer.appendChild(star);
    }
    const moon = document.createElement('div');
    moon.className = 'crescent-moon';
    bgContainer.appendChild(moon);
    document.body.appendChild(bgContainer);
    document.addEventListener('mousemove', (e) => {
        const mouseX = (e.clientX / window.innerWidth - 0.5) * 20;
        const mouseY = (e.clientY / window.innerHeight - 0.5) * 20;
        bgContainer.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
    });
}

function createScrollProgress() {
    const progress = document.createElement('div');
    progress.className = 'scroll-progress';
    document.body.appendChild(progress);
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progress.style.width = scrollPercent + '%';
    });
}

function createThemeToggle() {
    const btn = document.createElement('button');
    btn.className = 'theme-toggle';
    btn.innerHTML = `<svg class="sun-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/></svg><svg class="moon-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
    btn.onclick = () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('barakaTheme', newTheme);
    };
    document.body.appendChild(btn);
}

function toggleDropdown() {
    const dropdown = document.getElementById('navDropdown');
    const btn = document.querySelector('.nav-dropdown-btn');
    dropdown.classList.toggle('open');
    btn.classList.toggle('active');
}

document.addEventListener('click', (e) => {
    const dropdown = document.getElementById('navDropdown');
    const btn = document.querySelector('.nav-dropdown-btn');
    if (!dropdown.contains(e.target) && !btn.contains(e.target)) {
        dropdown.classList.remove('open');
        btn.classList.remove('active');
    }
});

function getPageName() {
    const path = window.location.pathname;
    const page = path.split('/').pop().replace('.html', '');
    return page || 'morning';
}

function renderCategories() {
    const container = document.getElementById('categoriesContainer');
    const categories = Object.keys(prayerData);
    container.innerHTML = categories.map(cat => {
        const data = prayerData[cat];
        const icon = categoryIcons[cat] || `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/></svg>`;
        const description = categoryDescriptions[cat] || '';
        const badge = categoryBadges[cat] || '';
        return `<a href="pages/${cat}.html" class="category-card">${badge ? `<span class="category-badge">${badge}</span>` : ''}<div class="category-icon">${icon}</div><div class="category-name">${data.name}</div><div class="category-description">${description}</div></a>`;
    }).join('');
}

function renderPrayerOfDay() {
    const container = document.getElementById('prayerOfDay');
    if (!container) return;
    const dayOfMonth = new Date().getDate();
    const allPrayers = Object.values(prayerData).flatMap(cat => cat.prayers);
    const prayer = allPrayers[dayOfMonth % allPrayers.length];
    container.innerHTML = `<div class="prayer-of-day-label">دعاء اليوم</div><div class="prayer-of-day-text">${prayer.text}</div><div class="prayer-of-day-actions"><button class="copy-btn" onclick="copyPrayer('${prayer.text.replace(/'/g, "\\'")}', this)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>نسخ الدعاء</button></div>`;
}

function renderDailyQuote() {
    const quotes = [
        { text: "الدعاء مخ العبادة", source: "حديث شريف" },
        { text: "إن الله يحب المعالي ويكره الأدنى", source: "حديث شريف" },
        { text: "من طلب المعالي فقد طلب الجنة", source: "حكمة إسلامية" },
        { text: "اللهم إنا نسألك علماً نافعاً ورزقاً واسعاً", source: "دعاء نبوي" },
        { text: "أحب الأعمال إلى الله أدومها وإن قل", source: "حديث شريف" }
    ];
    const dayOfMonth = new Date().getDate();
    const quote = quotes[dayOfMonth % quotes.length];
    let quoteEl = document.querySelector('.daily-quote');
    if (!quoteEl) {
        const container = document.getElementById('categoriesContainer');
        quoteEl = document.createElement('div');
        quoteEl.className = 'daily-quote';
        container.parentNode.insertBefore(quoteEl, container);
    }
    quoteEl.innerHTML = `<div class="daily-quote-text">${quote.text}</div><div class="daily-quote-source">— ${quote.source}</div>`;
}

function renderPrayers(pageName) {
    const data = prayerData[pageName];
    if (!data) return;
    const titleEl = document.getElementById('pageTitle');
    if (titleEl) titleEl.textContent = data.name;
    const container = document.getElementById('prayersContainer');
    const itemsPerPage = 10;
    const totalPages = Math.ceil(data.prayers.length / itemsPerPage);
    window.currentPage = window.currentPage || 1;
    window.currentCategory = pageName;
    const start = (window.currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const prayers = data.prayers.slice(start, end);
    container.innerHTML = prayers.map((prayer, index) => `<div class="prayer-card"><div class="prayer-number">${start + index + 1}</div><div class="prayer-text">${prayer.text}</div><div class="card-actions"><button class="copy-btn" onclick="event.stopPropagation(); copyPrayer('${prayer.text.replace(/'/g, "\\'")}', this)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>نسخ</button><button class="share-btn" onclick="event.stopPropagation(); sharePrayer('${prayer.text.replace(/'/g, "\\'")}')"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/></svg></button></div></div>`).join('');
    renderPagination(totalPages);
}

function renderPagination(totalPages) {
    const container = document.getElementById('paginationContainer');
    if (!container || totalPages <= 1) {
        if (container) container.innerHTML = '';
        return;
    }
    let html = '';
    html += `<button class="pagination-btn" onclick="changePage(${window.currentPage - 1})" ${window.currentPage === 1 ? 'disabled' : ''}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><polyline points="15 18 9 12 15 6"/></svg></button>`;
    for (let i = 1; i <= totalPages; i++) {
        html += `<button class="pagination-btn ${i === window.currentPage ? 'active' : ''}" onclick="changePage(${i})">${i}</button>`;
    }
    html += `<button class="pagination-btn" onclick="changePage(${window.currentPage + 1})" ${window.currentPage === totalPages ? 'disabled' : ''}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><polyline points="9 18 15 12 9 6"/></svg></button>`;
    container.innerHTML = html;
}

function changePage(page) {
    const totalPages = Math.ceil(prayerData[window.currentCategory].prayers.length / 10);
    if (page < 1 || page > totalPages) return;
    window.currentPage = page;
    renderPrayers(window.currentCategory);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function copyPrayer(text, btn) {
    navigator.clipboard.writeText(text).then(() => {
        const originalText = btn.innerHTML;
        btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>تم النسخ!`;
        btn.classList.add('copied');
        if (soundEnabled) playSound('copy');
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.classList.remove('copied');
        }, 2000);
    });
}

function sharePrayer(text) {
    if (navigator.share) {
        navigator.share({ text: text + '\n\n— من تطبيق بركة' });
    } else {
        copyPrayer(text);
    }
}

function searchPrayers() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const data = prayerData[window.currentCategory];
    const filtered = data.prayers.filter(p => p.text.toLowerCase().includes(query));
    const container = document.getElementById('prayersContainer');
    if (filtered.length === 0) {
        container.innerHTML = `<div class="no-results"><div class="no-results-icon">🔍</div><div class="no-results-text">لم يتم العثور على نتائج</div></div>`;
        document.getElementById('paginationContainer').innerHTML = '';
        return;
    }
    container.innerHTML = filtered.map((prayer, index) => `<div class="prayer-card"><div class="prayer-number">${index + 1}</div><div class="prayer-text">${prayer.text}</div><div class="card-actions"><button class="copy-btn" onclick="copyPrayer('${prayer.text.replace(/'/g, "\\'")}', this)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>نسخ</button></div></div>`).join('');
    document.getElementById('paginationContainer').innerHTML = '';
}

let tasbihCount = parseInt(localStorage.getItem('tasbihCount')) || 0;
let tasbihTarget = parseInt(localStorage.getItem('tasbihTarget')) || 33;
let currentDhikr = localStorage.getItem('tasbihDhikr') || 'سبحان الله';

const dhikrOptions = {
    'سبحان الله': 'سبحان الله',
    'الحمد لله': 'الحمد لله',
    'الله أكبر': 'الله أكبر',
    'لا إله إلا الله': 'لا إله إلا الله',
    'استغفر الله': 'استغفر الله'
};

function createTasbihWidget() {
    const widget = document.createElement('div');
    widget.className = 'tasbih-widget tasbih-closed';
    widget.innerHTML = `<div class="tasbih-content"><select class="tasbih-dhikr-select" onchange="changeDhikr(this.value)">${Object.entries(dhikrOptions).map(([key, value]) => `<option value="${key}" ${key === currentDhikr ? 'selected' : ''}>${value}</option>`).join('')}</select><div class="tasbih-progress-ring"><svg viewBox="0 0 100 100"><circle class="bg" cx="50" cy="50" r="40"/><circle class="progress" cx="50" cy="50" r="40"/></svg><div class="tasbih-count-container"><div class="tasbih-count">${tasbihCount}</div></div></div><div class="tasbih-label">${currentDhikr}</div><div class="tasbih-target"><button class="tasbih-target-btn ${tasbihTarget === 33 ? 'active' : ''}" onclick="setTarget(33)">33</button><button class="tasbih-target-btn ${tasbihTarget === 100 ? 'active' : ''}" onclick="setTarget(100)">100</button><button class="tasbih-target-btn ${tasbihTarget === 1000 ? 'active' : ''}" onclick="setTarget(1000)">1000</button></div><button class="tasbih-btn" onclick="incrementTasbih()">سبّح</button><button class="tasbih-reset" onclick="resetTasbih()">🔄 إعادة</button></div><button class="tasbih-toggle-btn" onclick="toggleTasbih()">🧿</button>`;
    document.body.appendChild(widget);
    updateProgressRing();
}

function toggleTasbih() {
    const widget = document.querySelector('.tasbih-widget');
    widget.classList.toggle('tasbih-closed');
}

function incrementTasbih() {
    tasbihCount++;
    localStorage.setItem('tasbihCount', tasbihCount);
    const countEl = document.querySelector('.tasbih-count');
    countEl.textContent = tasbihCount;
    countEl.classList.add('glow');
    setTimeout(() => countEl.classList.remove('glow'), 200);
    if (soundEnabled) playSound('tasbih');
    if (tasbihCount >= tasbihTarget) {
        celebrateGoal();
    }
    updateProgressRing();
}

function resetTasbih() {
    if (confirm('هل تريد تصفير العداد؟')) {
        tasbihCount = 0;
        localStorage.setItem('tasbihCount', 0);
        document.querySelector('.tasbih-count').textContent = 0;
        const widget = document.querySelector('.tasbih-widget');
        widget.classList.remove('goal-reached');
        updateProgressRing();
    }
}

function changeDhikr(dhikr) {
    currentDhikr = dhikr;
    localStorage.setItem('tasbihDhikr', dhikr);
    document.querySelector('.tasbih-label').textContent = dhikr;
    tasbihCount = 0;
    localStorage.setItem('tasbihCount', 0);
    document.querySelector('.tasbih-count').textContent = 0;
    updateProgressRing();
}

function setTarget(target) {
    tasbihTarget = target;
    localStorage.setItem('tasbihTarget', target);
    document.querySelectorAll('.tasbih-target-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    updateProgressRing();
}

function updateProgressRing() {
    const progress = document.querySelector('.tasbih-progress-ring .progress');
    if (!progress) return;
    const circumference = 2 * Math.PI * 40;
    const percent = Math.min(tasbihCount / tasbihTarget, 1);
    const offset = circumference * (1 - percent);
    progress.style.strokeDashoffset = offset;
}

function celebrateGoal() {
    const widget = document.querySelector('.tasbih-widget');
    widget.classList.add('goal-reached');
    setTimeout(() => {
        alert('ما شاء الله 👏 تم إكمال الهدف!');
    }, 500);
}

let soundEnabled = localStorage.getItem('barakaSound') === 'true';

function playSound(type) {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    if (type === 'copy') {
        oscillator.frequency.value = 800;
        gainNode.gain.value = 0.1;
    } else if (type === 'tasbih') {
        oscillator.frequency.value = 600;
        gainNode.gain.value = 0.05;
    } else if (type === 'bookmark') {
        oscillator.frequency.value = 1000;
        gainNode.gain.value = 0.08;
    }
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.1);
}

function createSoundToggle() {
    const btn = document.createElement('button');
    btn.className = 'sound-toggle' + (soundEnabled ? ' active' : '');
    btn.onclick = () => {
        soundEnabled = !soundEnabled;
        localStorage.setItem('barakaSound', soundEnabled);
        btn.classList.toggle('active', soundEnabled);
    };
    btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${soundEnabled ? '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>' : '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line>'}</svg>`;
    document.body.appendChild(btn);
}

document.addEventListener('DOMContentLoaded', function() {
    initThemeAndTime();
    createAnimatedBackground();
    createScrollProgress();
    createThemeToggle();
    createSoundToggle();
    const path = window.location.pathname;
    if (!path.includes('pages/')) {
        createTasbihWidget();
    }
    if (path.includes('pages/')) {
        const pageName = getPageName();
        renderPrayers(pageName);
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('input', searchPrayers);
        }
    } else {
        renderCategories();
        renderPrayerOfDay();
        renderDailyQuote();
    }
});

// Single source of truth for the organized Moroccan curriculum catalog.
// Shared between the public site (script.js) and the admin dashboard (admin.js).
(function () {
  window.CURRICULUM_CATALOG = [
    // -------------------------------------------------------------------------
    // 01 · التعليم الابتدائي (Primaire) — 6 ressources
    // -------------------------------------------------------------------------
    {
      title_ar: 'الأعداد الصحيحة والعشرية والعمليات الأربع',
      title_fr: 'Nombres entiers, décimaux et opérations',
      level_ar: 'التعليم الابتدائي · رياضيات',
      level_fr: 'Primaire · Mathématiques',
      category: 'Résumé de cours',
      url: '',
      active: true,
      sort_order: 1
    },
    {
      title_ar: 'الكسور والعمليات عليها',
      title_fr: 'Fractions et opérations',
      level_ar: 'التعليم الابتدائي · رياضيات',
      level_fr: 'Primaire · Mathématiques',
      category: 'Exercices progressifs',
      url: '',
      active: true,
      sort_order: 2
    },
    {
      title_ar: 'التناسبية والنسبة المئوية',
      title_fr: 'Proportionnalité et pourcentages',
      level_ar: 'التعليم الابتدائي · رياضيات',
      level_fr: 'Primaire · Mathématiques',
      category: 'Résumé de cours',
      url: '',
      active: true,
      sort_order: 3
    },
    {
      title_ar: 'القياس: الأطوال، الكتل، المساحات والحجوم',
      title_fr: 'Mesures : longueurs, masses, aires et volumes',
      level_ar: 'التعليم الابتدائي · رياضيات',
      level_fr: 'Primaire · Mathématiques',
      category: 'PDF',
      url: '',
      active: true,
      sort_order: 4
    },
    {
      title_ar: 'الهندسة: الزوايا، المضلعات والدائرة',
      title_fr: 'Géométrie : angles, polygones et cercle',
      level_ar: 'التعليم الابتدائي · رياضيات',
      level_fr: 'Primaire · Mathématiques',
      category: 'Exercices progressifs',
      url: '',
      active: true,
      sort_order: 5
    },
    {
      title_ar: 'تنظيم البيانات والتحضير للامتحان الإقليمي (6AP)',
      title_fr: 'Organisation de données & examen 6AP',
      level_ar: 'التعليم الابتدائي · 6AP · رياضيات',
      level_fr: 'Primaire · 6AP · Mathématiques',
      category: 'Corrigé',
      url: '',
      active: true,
      sort_order: 6
    },

    // -------------------------------------------------------------------------
    // 02 · التعليم الإعدادي (Collège) — 1AC, 2AC (AlloSchool complet), 3AC
    // -------------------------------------------------------------------------
    // 1AC (2)
    {
      title_ar: 'رياضيات الأولى إعدادي (الدروس والتمارين)',
      title_fr: 'Mathématiques 1ère Année Collège (Cours & TD)',
      level_ar: 'التعليم الإعدادي · 1AC · رياضيات',
      level_fr: 'Collège · 1AC · Mathématiques',
      category: 'Résumé de cours',
      url: 'https://www.alloschool.com/course/mathematiques-1ere-annee-college',
      active: true,
      sort_order: 10
    },
    {
      title_ar: 'فيزياء وكيمياء الأولى إعدادي (الدروس والتمارين)',
      title_fr: 'Physique-Chimie 1ère Année Collège (Cours & TD)',
      level_ar: 'التعليم الإعدادي · 1AC · فيزياء وكيمياء',
      level_fr: 'Collège · 1AC · Physique-Chimie',
      category: 'Résumé de cours',
      url: 'https://www.alloschool.com/course/physique-et-chimie-1ere-annee-college',
      active: true,
      sort_order: 11
    },

    // 2AC Maths — Programme + Semestre 1 + Devoir S1 (10)
    {
      title_ar: 'البرنامج البيداغوجي — رياضيات الثانية إعدادي',
      title_fr: 'Programme pédagogique — Maths 2AC',
      level_ar: 'التعليم الإعدادي · 2AC · رياضيات · البرنامج',
      level_fr: 'Collège · 2AC · Mathématiques · Programme',
      category: 'PDF',
      url: 'https://www.alloschool.com/section/5010',
      active: true,
      sort_order: 12
    },
    {
      title_ar: 'تقديم الأعداد الجذرية',
      title_fr: 'Introduction aux nombres rationnels',
      level_ar: 'التعليم الإعدادي · 2AC · رياضيات · الدورة الأولى',
      level_fr: 'Collège · 2AC · Mathématiques · Semestre 1',
      category: 'Résumé de cours',
      url: 'https://www.alloschool.com/section/5013',
      active: true,
      sort_order: 13
    },
    {
      title_ar: 'جمع وطرح الأعداد الجذرية',
      title_fr: 'Somme et différence des nombres rationnels',
      level_ar: 'التعليم الإعدادي · 2AC · رياضيات · الدورة الأولى',
      level_fr: 'Collège · 2AC · Mathématiques · Semestre 1',
      category: 'Exercices progressifs',
      url: 'https://www.alloschool.com/section/6411',
      active: true,
      sort_order: 14
    },
    {
      title_ar: 'القوى',
      title_fr: 'Puissances',
      level_ar: 'التعليم الإعدادي · 2AC · رياضيات · الدورة الأولى',
      level_fr: 'Collège · 2AC · Mathématiques · Semestre 1',
      category: 'Résumé de cours',
      url: 'https://www.alloschool.com/section/5014',
      active: true,
      sort_order: 15
    },
    {
      title_ar: 'التماثل المحوري',
      title_fr: 'Symétrie axiale',
      level_ar: 'التعليم الإعدادي · 2AC · رياضيات · الدورة الأولى',
      level_fr: 'Collège · 2AC · Mathématiques · Semestre 1',
      category: 'Exercices progressifs',
      url: 'https://www.alloschool.com/section/5816',
      active: true,
      sort_order: 16
    },
    {
      title_ar: 'جداء وخارج الأعداد الجذرية',
      title_fr: 'Produit et quotient des nombres rationnels',
      level_ar: 'التعليم الإعدادي · 2AC · رياضيات · الدورة الأولى',
      level_fr: 'Collège · 2AC · Mathématiques · Semestre 1',
      category: 'Résumé de cours',
      url: 'https://www.alloschool.com/section/6412',
      active: true,
      sort_order: 17
    },
    {
      title_ar: 'العمليات الأربع على الأعداد الجذرية',
      title_fr: 'Les quatre opérations sur les nombres rationnels',
      level_ar: 'التعليم الإعدادي · 2AC · رياضيات · الدورة الأولى',
      level_fr: 'Collège · 2AC · Mathématiques · Semestre 1',
      category: 'Exercices progressifs',
      url: 'https://www.alloschool.com/section/6413',
      active: true,
      sort_order: 18
    },
    {
      title_ar: 'المثلثات والمستقيمات المتوازية',
      title_fr: 'Triangles et droites parallèles',
      level_ar: 'التعليم الإعدادي · 2AC · رياضيات · الدورة الأولى',
      level_fr: 'Collège · 2AC · Mathématiques · Semestre 1',
      category: 'Résumé de cours',
      url: 'https://www.alloschool.com/section/5820',
      active: true,
      sort_order: 19
    },
    {
      title_ar: 'المستقيمات الهامة في المثلث',
      title_fr: 'Droites remarquables dans un triangle',
      level_ar: 'التعليم الإعدادي · 2AC · رياضيات · الدورة الأولى',
      level_fr: 'Collège · 2AC · Mathématiques · Semestre 1',
      category: 'Exercices progressifs',
      url: 'https://www.alloschool.com/section/5819',
      active: true,
      sort_order: 20
    },
    {
      title_ar: 'فروض الدورة الأولى — رياضيات الثانية إعدادي',
      title_fr: 'Devoirs 1er semestre — Maths 2AC',
      level_ar: 'التعليم الإعدادي · 2AC · رياضيات · الدورة الأولى',
      level_fr: 'Collège · 2AC · Mathématiques · Semestre 1',
      category: 'Corrigé',
      url: 'https://www.alloschool.com/section/5018',
      active: true,
      sort_order: 21
    },

    // 2AC Maths — Semestre 2 + Devoir S2 (11)
    {
      title_ar: 'الحساب الحرفي',
      title_fr: 'Calcul littéral',
      level_ar: 'التعليم الإعدادي · 2AC · رياضيات · الدورة الثانية',
      level_fr: 'Collège · 2AC · Mathématiques · Semestre 2',
      category: 'Résumé de cours',
      url: 'https://www.alloschool.com/section/5015',
      active: true,
      sort_order: 22
    },
    {
      title_ar: 'المثلث القائم الزاوية والدائرة',
      title_fr: 'Triangle rectangle et cercle',
      level_ar: 'التعليم الإعدادي · 2AC · رياضيات · الدورة الثانية',
      level_fr: 'Collège · 2AC · Mathématiques · Semestre 2',
      category: 'Exercices progressifs',
      url: 'https://www.alloschool.com/section/5033',
      active: true,
      sort_order: 23
    },
    {
      title_ar: 'المعادلات',
      title_fr: 'Équations',
      level_ar: 'التعليم الإعدادي · 2AC · رياضيات · الدورة الثانية',
      level_fr: 'Collège · 2AC · Mathématiques · Semestre 2',
      category: 'Exercices progressifs',
      url: 'https://www.alloschool.com/section/5016',
      active: true,
      sort_order: 24
    },
    {
      title_ar: 'مبرهنة فيتاغورس وجيب تمام زاوية حادة',
      title_fr: 'Théorème de Pythagore et cosinus d’un angle aigu',
      level_ar: 'التعليم الإعدادي · 2AC · رياضيات · الدورة الثانية',
      level_fr: 'Collège · 2AC · Mathématiques · Semestre 2',
      category: 'Résumé de cours',
      url: 'https://www.alloschool.com/section/5022',
      active: true,
      sort_order: 25
    },
    {
      title_ar: 'الترتيب والعمليات',
      title_fr: 'Ordre et opérations',
      level_ar: 'التعليم الإعدادي · 2AC · رياضيات · الدورة الثانية',
      level_fr: 'Collège · 2AC · Mathématiques · Semestre 2',
      category: 'Exercices progressifs',
      url: 'https://www.alloschool.com/section/6414',
      active: true,
      sort_order: 26
    },
    {
      title_ar: 'المتجهات والإزاحة',
      title_fr: 'Vecteurs et translation',
      level_ar: 'التعليم الإعدادي · 2AC · رياضيات · الدورة الثانية',
      level_fr: 'Collège · 2AC · Mathématiques · Semestre 2',
      category: 'Résumé de cours',
      url: 'https://www.alloschool.com/section/5020',
      active: true,
      sort_order: 27
    },
    {
      title_ar: 'تقديم الأعداد الحقيقية',
      title_fr: 'Introduction aux nombres réels',
      level_ar: 'التعليم الإعدادي · 2AC · رياضيات · الدورة الثانية',
      level_fr: 'Collège · 2AC · Mathématiques · Semestre 2',
      category: 'Résumé de cours',
      url: 'https://www.alloschool.com/section/6415',
      active: true,
      sort_order: 28
    },
    {
      title_ar: 'التناسبية والدوال الخطية',
      title_fr: 'Proportionnalité et fonctions linéaires',
      level_ar: 'التعليم الإعدادي · 2AC · رياضيات · الدورة الثانية',
      level_fr: 'Collège · 2AC · Mathématiques · Semestre 2',
      category: 'Exercices progressifs',
      url: 'https://www.alloschool.com/section/5017',
      active: true,
      sort_order: 29
    },
    {
      title_ar: 'الإحصاء',
      title_fr: 'Statistiques',
      level_ar: 'التعليم الإعدادي · 2AC · رياضيات · الدورة الثانية',
      level_fr: 'Collège · 2AC · Mathématiques · Semestre 2',
      category: 'Exercices progressifs',
      url: 'https://www.alloschool.com/section/5019',
      active: true,
      sort_order: 30
    },
    {
      title_ar: 'الهرم ومخروط الدوران',
      title_fr: 'Pyramide et cône de révolution',
      level_ar: 'التعليم الإعدادي · 2AC · رياضيات · الدورة الثانية',
      level_fr: 'Collège · 2AC · Mathématiques · Semestre 2',
      category: 'Résumé de cours',
      url: 'https://www.alloschool.com/section/5035',
      active: true,
      sort_order: 31
    },
    {
      title_ar: 'فروض الدورة الثانية — رياضيات الثانية إعدادي',
      title_fr: 'Devoirs 2nd semestre — Maths 2AC',
      level_ar: 'التعليم الإعدادي · 2AC · رياضيات · الدورة الثانية',
      level_fr: 'Collège · 2AC · Mathématiques · Semestre 2',
      category: 'Corrigé',
      url: 'https://www.alloschool.com/section/5037',
      active: true,
      sort_order: 32
    },

    // 2AC PC (1)
    {
      title_ar: 'فيزياء وكيمياء الثانية إعدادي (الدروس والتمارين)',
      title_fr: 'Physique-Chimie 2ème Année Collège (Cours & TD)',
      level_ar: 'التعليم الإعدادي · 2AC · فيزياء وكيمياء',
      level_fr: 'Collège · 2AC · Physique-Chimie',
      category: 'Résumé de cours',
      url: 'https://www.alloschool.com/course/physique-et-chimie-2eme-annee-college',
      active: true,
      sort_order: 33
    },

    // 3AC (2)
    {
      title_ar: 'رياضيات الثالثة إعدادي (الدروس والتمارين)',
      title_fr: 'Mathématiques 3ème Année Collège (Cours & TD)',
      level_ar: 'التعليم الإعدادي · 3AC · رياضيات',
      level_fr: 'Collège · 3AC · Mathématiques',
      category: 'Corrigé',
      url: 'https://www.alloschool.com/course/mathematiques-3eme-annee-college',
      active: true,
      sort_order: 34
    },
    {
      title_ar: 'فيزياء وكيمياء الثالثة إعدادي (الدروس والتمارين)',
      title_fr: 'Physique-Chimie 3ème Année Collège (Cours & TD)',
      level_ar: 'التعليم الإعدادي · 3AC · فيزياء وكيمياء',
      level_fr: 'Collège · 3AC · Physique-Chimie',
      category: 'Corrigé',
      url: 'https://www.alloschool.com/course/physique-et-chimie-3eme-annee-college',
      active: true,
      sort_order: 35
    },

    // -------------------------------------------------------------------------
    // 03 · الثانوي التأهيلي (Lycée) — TC, 1BAC, 2BAC (10 ressources)
    // -------------------------------------------------------------------------
    {
      title_ar: 'رياضيات الجذع المشترك العلمي (Cours & TD)',
      title_fr: 'Mathématiques Tronc Commun Sciences (BIOF)',
      level_ar: 'الثانوي التأهيلي · TC · رياضيات',
      level_fr: 'Lycée · TC · Mathématiques',
      category: 'Résumé de cours',
      url: 'https://www.alloschool.com/course/mathematiques-tronc-commun-sciences-biof',
      active: true,
      sort_order: 40
    },
    {
      title_ar: 'فيزياء وكيمياء الجذع المشترك العلمي (Cours & TD)',
      title_fr: 'Physique-Chimie Tronc Commun Sciences (BIOF)',
      level_ar: 'الثانوي التأهيلي · TC · فيزياء وكيمياء',
      level_fr: 'Lycée · TC · Physique-Chimie',
      category: 'Résumé de cours',
      url: 'https://www.alloschool.com/course/physique-et-chimie-tronc-commun-sciences-biof',
      active: true,
      sort_order: 41
    },
    {
      title_ar: 'رياضيات الأولى بكالوريا علوم تجريبية (Cours & TD)',
      title_fr: 'Mathématiques 1ère Bac Sciences Exp. (BIOF)',
      level_ar: 'الثانوي التأهيلي · 1BAC · رياضيات',
      level_fr: 'Lycée · 1BAC · Mathématiques',
      category: 'Résumé de cours',
      url: 'https://www.alloschool.com/course/mathematiques-1er-bac-sciences-experimentales-biof',
      active: true,
      sort_order: 42
    },
    {
      title_ar: 'فيزياء وكيمياء الأولى بكالوريا علوم تجريبية',
      title_fr: 'Physique-Chimie 1ère Bac Sciences Exp. (BIOF)',
      level_ar: 'الثانوي التأهيلي · 1BAC · فيزياء وكيمياء',
      level_fr: 'Lycée · 1BAC · Physique-Chimie',
      category: 'Exercices progressifs',
      url: 'https://www.alloschool.com/course/physique-et-chimie-1er-bac-sciences-experimentales-biof',
      active: true,
      sort_order: 43
    },
    {
      title_ar: 'رياضيات الثانية بكالوريا علوم فيزيائية (Cours & TD)',
      title_fr: 'Mathématiques 2ème Bac Sciences Physiques (BIOF)',
      level_ar: 'الثانوي التأهيلي · 2BAC · رياضيات',
      level_fr: 'Lycée · 2BAC · Mathématiques',
      category: 'Corrigé',
      url: 'https://www.alloschool.com/course/mathematiques-2eme-bac-sciences-physiques-biof',
      active: true,
      sort_order: 44
    },
    {
      title_ar: 'فيزياء وكيمياء الثانية بكالوريا علوم فيزيائية',
      title_fr: 'Physique-Chimie 2ème Bac Sciences Physiques (BIOF)',
      level_ar: 'الثانوي التأهيلي · 2BAC · فيزياء وكيمياء',
      level_fr: 'Lycée · 2BAC · Physique-Chimie',
      category: 'Corrigé',
      url: 'https://www.alloschool.com/course/physique-et-chimie-2eme-bac-sciences-physiques-biof',
      active: true,
      sort_order: 45
    },
    {
      title_ar: 'النهايات والاتصال والاشتقاق ودراسة الدوال',
      title_fr: 'Limites, continuité, dérivation & fonctions',
      level_ar: 'الثانوي التأهيلي · 2BAC · رياضيات',
      level_fr: 'Lycée · 2BAC · Mathématiques',
      category: 'PDF',
      url: 'https://www.alloschool.com/course/mathematiques-2eme-bac-sciences-physiques-biof',
      active: true,
      sort_order: 46
    },
    {
      title_ar: 'المتتاليات العددية والأعداد العقدية والتكامل',
      title_fr: 'Suites, nombres complexes & intégration',
      level_ar: 'الثانوي التأهيلي · 2BAC · رياضيات',
      level_fr: 'Lycée · 2BAC · Mathématiques',
      category: 'Exercices progressifs',
      url: 'https://www.alloschool.com/course/mathematiques-2eme-bac-sciences-physiques-biof',
      active: true,
      sort_order: 47
    },
    {
      title_ar: 'الموجات، النووي، الكهرباء (RC/RL/RLC) والميكانيك',
      title_fr: 'Ondes, nucléaire, électricité & mécanique',
      level_ar: 'الثانوي التأهيلي · 2BAC · فيزياء',
      level_fr: 'Lycée · 2BAC · Physique',
      category: 'Résumé de cours',
      url: 'https://www.alloschool.com/course/physique-et-chimie-2eme-bac-sciences-physiques-biof',
      active: true,
      sort_order: 48
    },
    {
      title_ar: 'الكيمياء: التتبع الزمني، المعايرة والأكسدة-الاختزال',
      title_fr: 'Cinétique, dosage & oxydoréduction',
      level_ar: 'الثانوي التأهيلي · 2BAC · كيمياء',
      level_fr: 'Lycée · 2BAC · Chimie',
      category: 'Exercices progressifs',
      url: 'https://www.alloschool.com/course/physique-et-chimie-2eme-bac-sciences-physiques-biof',
      active: true,
      sort_order: 49
    }
  ];

  function textOf(row) {
    return [row && row.level_ar, row && row.level_fr, row && row.title_ar, row && row.title_fr]
      .filter(Boolean).join(' ').toLowerCase();
  }

  function detectLevel(row) {
    const text = textOf(row);
    if (/ابتدائي|الابتدائي|primaire|\b6ap\b|\bcm2\b/.test(text)) return 'Primaire';
    if (/إعدادي|اعدادي|coll[eè]ge|\b[123]ac\b|جهوي/.test(text)) return 'Collège';
    if (/تأهيلي|تاهيلي|ثانوي|lyc[eé]e|\b[12]?bac\b|\btc\b|بكالوريا|وطني/.test(text)) return 'Lycée';
    return 'Other';
  }

  function detectSubgroup(row) {
    const text = textOf(row);
    const level = detectLevel(row);
    if (level === 'Primaire') {
      return { key: 'primaire-maths', order: 1, ar: 'الرياضيات · الأساسيات والامتحان الإقليمي', fr: 'Mathématiques · Bases & examen 6AP' };
    }
    if (level === 'Collège') {
      if (/\b1ac\b|الأولى إعدادي/.test(text)) {
        return { key: 'college-1ac', order: 1, ar: 'الأولى إعدادي (1AC)', fr: '1ère Année Collège (1AC)' };
      }
      if (/\b2ac\b|الثانية إعدادي/.test(text)) {
        if (/فيزياء|كيمياء|physique|chimie/.test(text)) {
          return { key: 'college-2ac-pc', order: 5, ar: 'الثانية إعدادي (2AC) · الفيزياء والكيمياء', fr: '2AC · Physique-Chimie' };
        }
        if (/البرنامج|programme/.test(text)) {
          return { key: 'college-2ac-prog', order: 2, ar: 'الثانية إعدادي (2AC) · البرنامج البيداغوجي', fr: '2AC · Programme pédagogique' };
        }
        if (/الدورة الثانية|semestre 2|2nd semestre/.test(text)) {
          return { key: 'college-2ac-s2', order: 4, ar: 'الثانية إعدادي (2AC) · رياضيات — الدورة الثانية', fr: '2AC · Mathématiques — Semestre 2' };
        }
        if (/الدورة الأولى|semestre 1|1er semestre/.test(text)) {
          return { key: 'college-2ac-s1', order: 3, ar: 'الثانية إعدادي (2AC) · رياضيات — الدورة الأولى', fr: '2AC · Mathématiques — Semestre 1' };
        }
        return { key: 'college-2ac-other', order: 4.5, ar: 'الثانية إعدادي (2AC) · رياضيات', fr: '2AC · Mathématiques' };
      }
      if (/\b3ac\b|الثالثة إعدادي|جهوي/.test(text)) {
        return { key: 'college-3ac', order: 6, ar: 'الثالثة إعدادي (3AC) والامتحان الجهوي', fr: '3ème Année Collège (3AC) & Régional' };
      }
      return { key: 'college-general', order: 7, ar: 'موارد عامة للإعدادي', fr: 'Ressources générales Collège' };
    }
    if (level === 'Lycée') {
      if (/\btc\b|الجذع المشترك|tronc commun/.test(text)) {
        return { key: 'lycee-tc', order: 1, ar: 'الجذع المشترك العلمي (TC)', fr: 'Tronc Commun Sciences (TC)' };
      }
      if (/\b1bac\b|الأولى بكالوريا|1ère bac|1er bac/.test(text)) {
        return { key: 'lycee-1bac', order: 2, ar: 'الأولى بكالوريا (1BAC)', fr: '1ère Bac Sciences Exp. (1BAC)' };
      }
      if (/\b2bac\b|الثانية بكالوريا|2ème bac|بكالوريا/.test(text)) {
        return { key: 'lycee-2bac', order: 3, ar: 'الثانية بكالوريا (2BAC)', fr: '2ème Bac Sciences Physiques (2BAC)' };
      }
      return { key: 'lycee-general', order: 4, ar: 'موارد عامة للثانوي التأهيلي', fr: 'Ressources générales Lycée' };
    }
    return { key: 'other', order: 9, ar: 'موارد عامة', fr: 'Autres ressources' };
  }

  window.CURRICULUM_HELPERS = {
    detectLevel: detectLevel,
    detectSubgroup: detectSubgroup
  };
})();

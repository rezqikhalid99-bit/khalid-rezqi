(function () {
  const config = window.SUPABASE_CONFIG || {};
  const configured = Boolean(window.supabase && config.url && config.anonKey);
  const client = configured ? window.supabase.createClient(config.url, config.anonKey) : null;

  const authScreen = document.getElementById('auth-screen');
  const dashboard = document.getElementById('dashboard');
  const content = document.getElementById('content-area');
  const toastStack = document.getElementById('toast-stack');
  const modal = document.getElementById('modal-backdrop');
  const modalForm = document.getElementById('editor-form');
  const saveButton = document.getElementById('save-button');
  const confirmBackdrop = document.getElementById('confirm-backdrop');

  // Default admin language is Arabic (matching the public website)
  let uiLang = 'ar';
  try {
    const savedLang = localStorage.getItem('prf-admin-lang-v2');
    if (savedLang === 'ar' || savedLang === 'fr') uiLang = savedLang;
  } catch (_err) { /* ignore storage restrictions */ }

  const i18n = {
    ar: {
      page_title: 'لوحة الإدارة · PRF_KHALID_REZQI',
      toggle: 'FR',
      aside_sub: 'لوحة الإدارة',
      aside_kicker: 'مساحة التسيير الخاصة بك',
      aside_title: 'تدريس منظّم.<br><em>تلاميذ يتفوقون.</em>',
      aside_desc: 'تحكّم في كل قسم من أقسام الموقع وطلبات التسجيل من مكان واحد.',
      aside_foot: 'الرياضيات <i>✳</i> الفيزياء <i>✳</i> مكناس',
      back_site: 'العودة إلى الموقع',
      auth_kicker: 'دخول آمن',
      auth_heading: 'مرحباً بعودتك.',
      auth_sub: 'سجّل الدخول للوصول إلى لوحة التحكم.',
      email_label: 'البريد الإلكتروني',
      password_label: 'كلمة المرور',
      login_btn: 'تسجيل الدخول',
      auth_foot: 'المصادقة محمية بواسطة Supabase.',
      config_warning: 'إعدادات Supabase غير مكتملة. أكمل <code>supabase-config.js</code> واتبع دليل النشر.',
      sidebar_sub: 'إدارة الموقع والدروس',
      sec_workspace: 'مساحة العمل',
      sec_content: 'أقسام الموقع (حسب الترتيب)',
      sec_students: 'التسجيل والتواصل',
      sec_config: 'الإعدادات العامة',
      nav_overview: 'نظرة عامة',
      nav_profile: 'الأستاذ والملف الشخصي',
      nav_offerings: 'المستويات والعروض',
      nav_resources: 'الموارد التعليمية',
      nav_schedules: 'جدول الحصص',
      nav_subjects: 'المواد والبرامج',
      nav_testimonials: 'آراء التلاميذ',
      nav_faqs: 'الأسئلة المتكررة',
      nav_inquiries: 'طلبات التسجيل',
      nav_settings: 'الإعدادات وSEO',
      view_site_full: 'عرض الموقع العام',
      view_site_short: 'عرض الموقع ↗',
      preview_section: 'معاينة القسم ↗',
      logout: 'تسجيل الخروج',
      secure_access: 'وصول محمي',
      crumb_admin: 'الإدارة',
      modal_kicker: 'إدارة المحتوى',
      confirm_kicker: 'تأكيد العملية',
      cancel: 'إلغاء',
      save: 'حفظ',
      delete_confirm: 'حذف',
      published: 'منشور',
      hidden: 'مخفي',
      add: 'إضافة',
      edit: 'تعديل',
      choose: 'اختر…',
      all_items: 'جميع العناصر',
      active_items: 'نشط / منشور',
      inactive_items: 'مخفي',
      loading: 'جارٍ التحميل…',
      search_placeholder: 'بحث…',
      realtime_note: 'تُنشر التغييرات فورياً على الموقع.',
      move_up: 'رفع للأعلى',
      move_down: 'خفض للأسفل',
      hide_item: 'إخفاء من الموقع',
      show_item: 'نشر على الموقع',
      untitled: 'بدون عنوان',
      export_csv: 'تصدير CSV ↓',
      export_json: 'تحميل نسخة احتياطية JSON',
      unauthorized: 'تم رفض الوصول: هذا الحساب غير مدرج ضمن قائمة المسؤولين (admin_users).',
      admin_fallback: 'المسؤول'
    },
    fr: {
      page_title: 'Administration · PRF_KHALID_REZQI',
      toggle: 'عربي',
      aside_sub: 'ESPACE ADMINISTRATEUR',
      aside_kicker: 'VOTRE ESPACE DE GESTION',
      aside_title: 'Un enseignement<br>bien organisé.<br><em>Des élèves qui progressent.</em>',
      aside_desc: 'Gérez chaque section du site et vos demandes depuis un espace unique.',
      aside_foot: 'MATHÉMATIQUES <i>✳</i> PHYSIQUE <i>✳</i> MEKNÈS',
      back_site: 'Retour au site',
      auth_kicker: 'CONNEXION SÉCURISÉE',
      auth_heading: 'Bon retour.',
      auth_sub: 'Connectez-vous pour accéder à votre tableau de bord.',
      email_label: 'Adresse e-mail',
      password_label: 'Mot de passe',
      login_btn: 'Se connecter',
      auth_foot: 'Authentification gérée de manière sécurisée par Supabase.',
      config_warning: 'Configuration Supabase manquante. Complétez <code>supabase-config.js</code> et suivez le guide de déploiement.',
      sidebar_sub: 'GESTION DU SITE & COURS',
      sec_workspace: 'ESPACE DE TRAVAIL',
      sec_content: 'SECTIONS DU SITE (ORDRE)',
      sec_students: 'INSCRIPTIONS & CONTACT',
      sec_config: 'CONFIGURATION',
      nav_overview: 'Vue d’ensemble',
      nav_profile: 'Le professeur & profil',
      nav_offerings: 'Niveaux & offres',
      nav_resources: 'Ressources',
      nav_schedules: 'Emploi du temps',
      nav_subjects: 'Matières & programmes',
      nav_testimonials: 'Témoignages',
      nav_faqs: 'FAQ',
      nav_inquiries: 'Demandes d’inscription',
      nav_settings: 'Paramètres & SEO',
      view_site_full: 'Voir le site public',
      view_site_short: 'Voir le site ↗',
      preview_section: 'Voir la section ↗',
      logout: 'Déconnexion',
      secure_access: 'ACCÈS SÉCURISÉ',
      crumb_admin: 'Administration',
      modal_kicker: 'GESTION DU CONTENU',
      confirm_kicker: 'CONFIRMATION',
      cancel: 'Annuler',
      save: 'Enregistrer',
      delete_confirm: 'Supprimer',
      published: 'Publié',
      hidden: 'Masqué',
      add: 'Ajouter',
      edit: 'Modifier',
      choose: 'Choisir…',
      all_items: 'Tous les éléments',
      active_items: 'Actifs / publiés',
      inactive_items: 'Désactivés',
      loading: 'Chargement…',
      search_placeholder: 'Rechercher…',
      realtime_note: 'Les changements sont publiés en temps réel.',
      move_up: 'Monter',
      move_down: 'Descendre',
      hide_item: 'Masquer du site',
      show_item: 'Publier sur le site',
      untitled: 'Sans titre',
      export_csv: 'Exporter CSV ↓',
      export_json: 'Télécharger la sauvegarde JSON',
      unauthorized: 'Accès refusé : ce compte n’est pas autorisé comme administrateur (table admin_users).',
      admin_fallback: 'Administrateur'
    }
  };

  // Direct mapping between each admin page and its matching section on index.html
  const viewSections = {
    profile: {
      anchor: '#about',
      descAr: 'يتحكم في قسم «01 · الأستاذ ومنهجية العمل» ومعلومات التواصل وزر واتساب على الموقع.',
      descFr: 'Contrôle la section « 01 · Le professeur », les coordonnées et le bouton WhatsApp.'
    },
    offerings: {
      anchor: '#courses',
      descAr: 'يتحكم في قسم «02 · برامج حسب مستواك» وقسم «03 · الباقة الأسبوعية المميزة» (السعر والمدة).',
      descFr: 'Contrôle les sections « 02 · Niveaux » et « 03 · Pack hebdomadaire recommandé ».'
    },
    resources: {
      anchor: '#resources',
      descAr: 'يتحكم في قسم «04 · الموارد التعليمية» (ملخصات PDF، سلاسل تمارين، تصحيحات أو روابط Drive).',
      descFr: 'Contrôle la section « 04 · Ressources pédagogiques » (PDF, exercices, corrigés ou Drive).'
    },
    schedules: {
      anchor: '#schedule',
      descAr: 'يتحكم في قسم «05 · الأوقات وجدول الحصص» الحضورية وعن بُعد.',
      descFr: 'Contrôle la section « 05 · Horaires et créneaux » en présentiel ou en ligne.'
    },
    subjects: {
      anchor: '#subjects-list',
      descAr: 'يتحكم في قسم «06 · المواد والبرامج» الظاهر أسفل جدول الحصص.',
      descFr: 'Contrôle la section « 06 · Matières & programmes » sous l’emploi du temps.'
    },
    testimonials: {
      anchor: '#testimonials',
      descAr: 'يتحكم في قسم «07 · آراء التلاميذ والنتائج».',
      descFr: 'Contrôle la section « 07 · Avis & témoignages ».'
    },
    faqs: {
      anchor: '#faq',
      descAr: 'يتحكم في قسم «08 · الأسئلة المتكررة».',
      descFr: 'Contrôle la section « 08 · Questions fréquentes ».'
    },
    inquiries: {
      anchor: '#contact',
      descAr: 'يتحكم في الطلبات الواردة من نموذج «09 · طلب معلومات / تسجيل» ويتيح التواصل عبر واتساب.',
      descFr: 'Gère les demandes envoyées depuis le formulaire « 09 · Inscription » et le contact WhatsApp.'
    },
    settings: {
      anchor: '#home',
      descAr: 'يتحكم في إعدادات محركات البحث (SEO)، شريط الإعلانات العلوي، وضع الصيانة والنسخ الاحتياطي.',
      descFr: 'Contrôle le référencement (SEO), la bannière d’annonce, la maintenance et les sauvegardes.'
    }
  };

  function t(key) {
    return (i18n[uiLang] && i18n[uiLang][key]) || i18n.ar[key] || key;
  }

  function L(ar, fr) {
    return uiLang === 'ar' ? ar : fr;
  }

  const levelOptions = [
    { value: 'Primaire', ar: 'التعليم الابتدائي', fr: 'Primaire' },
    { value: 'Collège', ar: 'التعليم الإعدادي', fr: 'Collège' },
    { value: 'Lycée', ar: 'الثانوي التأهيلي', fr: 'Lycée' }
  ];

  const resourceCategoryOptions = [
    { value: 'Résumé de cours', ar: 'ملخص درس', fr: 'Résumé de cours' },
    { value: 'Exercices progressifs', ar: 'تمارين متدرجة', fr: 'Exercices progressifs' },
    { value: 'Corrigé', ar: 'تصحيح', fr: 'Corrigé' },
    { value: 'PDF', ar: 'ملف PDF', fr: 'PDF' },
    { value: 'Lien Drive', ar: 'رابط Drive', fr: 'Lien Drive' }
  ];

  function displayOptionValue(value) {
    const match = levelOptions.concat(resourceCategoryOptions).find(function (opt) { return opt.value === value; });
    return match ? (uiLang === 'ar' ? match.ar : match.fr) : value;
  }

  const tableDefinitions = {
    offerings: {
      label: 'Niveaux & offres', labelAr: 'المستويات والعروض',
      singularAr: 'عرض / مستوى', singularFr: 'Offre',
      title: 'title_ar', subtitle: 'level', sortable: true,
      fields: [
        { name: 'title_ar', labelAr: 'العنوان بالعربية', labelFr: 'Titre en arabe', required: true },
        { name: 'title_fr', labelAr: 'العنوان بالفرنسية', labelFr: 'Titre en français' },
        { name: 'level', labelAr: 'المستوى الدراسي', labelFr: 'Niveau', required: true, type: 'select', options: levelOptions },
        { name: 'description_ar', labelAr: 'الوصف (بالعربية)', labelFr: 'Description (arabe)', type: 'textarea', full: true },
        { name: 'description_fr', labelAr: 'الوصف (بالفرنسية)', labelFr: 'Description (français)', type: 'textarea', full: true },
        { name: 'subjects', labelAr: 'المواد (مفصولة بفاصلة)', labelFr: 'Matières (séparées par une virgule)', helpAr: 'مثال: الرياضيات، الفيزياء', helpFr: 'Ex. Mathématiques, Physique' },
        { name: 'price', labelAr: 'الثمن (د.م. / درهم مغربي)', labelFr: 'Prix (DH)', type: 'number', min: 0, step: '0.01' },
        { name: 'duration', labelAr: 'المدة / الوتيرة', labelFr: 'Durée / fréquence', placeholderAr: 'مثال: 4 ساعات رياضيات + 4 ساعات فيزياء / أسبوعياً', placeholderFr: 'Ex. 4 h Maths + 4 h Physique / semaine' },
        { name: 'popular', labelAr: 'شارة «الأكثر طلباً» (ويُعرض كباقة مميزة)', labelFr: 'Badge « Populaire » (affiché en vedette)', type: 'checkbox' },
        { name: 'active', labelAr: 'ظاهر على الموقع', labelFr: 'Visible sur le site', type: 'checkbox', default: true },
        { name: 'sort_order', labelAr: 'ترتيب العرض', labelFr: 'Ordre d’affichage', type: 'number', default: 0 }
      ]
    },
    resources: {
      label: 'Ressources pédagogiques', labelAr: 'الموارد التعليمية',
      singularAr: 'مورد تعليمي', singularFr: 'Ressource',
      title: 'title_ar', subtitle: 'category', sortable: true,
      fields: [
        { name: 'title_ar', labelAr: 'العنوان بالعربية', labelFr: 'Titre en arabe', required: true },
        { name: 'title_fr', labelAr: 'العنوان بالفرنسية', labelFr: 'Titre en français' },
        { name: 'category', labelAr: 'نوع المورد', labelFr: 'Type', type: 'select', options: resourceCategoryOptions },
        { name: 'level_ar', labelAr: 'المستوى (بالعربية)', labelFr: 'Niveau (arabe)', placeholderAr: 'مثال: الثالثة إعدادي', placeholderFr: 'Ex. 3e année collège' },
        { name: 'level_fr', labelAr: 'المستوى (بالفرنسية)', labelFr: 'Niveau (français)', placeholderAr: 'مثال: 3AC', placeholderFr: 'Ex. 3AC' },
        { name: 'url', labelAr: 'رابط خارجي (Google Drive أو غيره)', labelFr: 'Lien externe (Drive ou autre)', type: 'url', full: true, placeholderAr: 'https://...', placeholderFr: 'https://...' },
        { name: 'upload', labelAr: 'أو ارفع ملف PDF مباشرة', labelFr: 'Ou téléverser un PDF', type: 'file', full: true, helpAr: 'ملف PDF فقط، الحجم الأقصى: 20 ميغابايت.', helpFr: 'Fichier PDF, taille maximale : 20 Mo.' },
        { name: 'active', labelAr: 'ظاهر على الموقع', labelFr: 'Visible sur le site', type: 'checkbox', default: true },
        { name: 'sort_order', labelAr: 'ترتيب العرض', labelFr: 'Ordre d’affichage', type: 'number', default: 0 }
      ]
    },
    schedules: {
      label: 'Emploi du temps', labelAr: 'جدول الحصص',
      singularAr: 'حصة زمنية', singularFr: 'Créneau',
      title: 'weekday_ar', subtitle: 'start_time', sortable: true,
      fields: [
        { name: 'weekday_ar', labelAr: 'اليوم (بالعربية)', labelFr: 'Jour (arabe)', required: true, placeholderAr: 'مثال: السبت', placeholderFr: 'Ex. Samedi' },
        { name: 'weekday_fr', labelAr: 'اليوم (بالفرنسية)', labelFr: 'Jour (français)', placeholderAr: 'مثال: Samedi', placeholderFr: 'Ex. Samedi' },
        { name: 'start_time', labelAr: 'وقت البداية', labelFr: 'Heure de début', type: 'time', required: true },
        { name: 'end_time', labelAr: 'وقت النهاية', labelFr: 'Heure de fin', type: 'time', required: true },
        { name: 'format_ar', labelAr: 'الصيغة / المكان (بالعربية)', labelFr: 'Format / lieu (arabe)', placeholderAr: 'مثال: حضوري · مكناس', placeholderFr: 'Ex. Présentiel · Meknès' },
        { name: 'format_fr', labelAr: 'الصيغة / المكان (بالفرنسية)', labelFr: 'Format / lieu (français)', placeholderAr: 'مثال: Présentiel · Meknès', placeholderFr: 'Ex. Présentiel · Meknès' },
        { name: 'seats', labelAr: 'المقاعد المتاحة', labelFr: 'Places disponibles', type: 'number', min: 0 },
        { name: 'active', labelAr: 'الحصة متاحة للعرض', labelFr: 'Créneau disponible', type: 'checkbox', default: true },
        { name: 'sort_order', labelAr: 'ترتيب العرض', labelFr: 'Ordre d’affichage', type: 'number', default: 0 }
      ]
    },
    subjects: {
      label: 'Matières & programmes', labelAr: 'المواد والبرامج',
      singularAr: 'مادة دراسية', singularFr: 'Matière',
      title: 'name_ar', subtitle: 'category', sortable: true,
      fields: [
        { name: 'name_ar', labelAr: 'اسم المادة (بالعربية)', labelFr: 'Nom en arabe', required: true },
        { name: 'name_fr', labelAr: 'اسم المادة (بالفرنسية)', labelFr: 'Nom en français' },
        { name: 'category', labelAr: 'المستوى / الشعبة', labelFr: 'Niveau / option', placeholderAr: 'مثال: ثانوي · BIOF', placeholderFr: 'Ex. Lycée · BIOF' },
        { name: 'program_ar', labelAr: 'الدروس / البرنامج (بالعربية)', labelFr: 'Chapitres / programme (arabe)', type: 'textarea', full: true },
        { name: 'program_fr', labelAr: 'الدروس / البرنامج (بالفرنسية)', labelFr: 'Chapitres / programme (français)', type: 'textarea', full: true },
        { name: 'active', labelAr: 'ظاهر على الموقع', labelFr: 'Visible sur le site', type: 'checkbox', default: true },
        { name: 'sort_order', labelAr: 'ترتيب العرض', labelFr: 'Ordre d’affichage', type: 'number', default: 0 }
      ]
    },
    testimonials: {
      label: 'Témoignages & résultats', labelAr: 'آراء التلاميذ',
      singularAr: 'شهادة / رأي', singularFr: 'Témoignage',
      title: 'name', subtitle: 'result', sortable: true,
      fields: [
        { name: 'name', labelAr: 'اسم التلميذ(ة) أو الحروف الأولى', labelFr: 'Nom / prénom ou initiales', required: true },
        { name: 'level', labelAr: 'المستوى الدراسي', labelFr: 'Niveau scolaire' },
        { name: 'quote_ar', labelAr: 'الرأي (بالعربية)', labelFr: 'Avis (arabe)', type: 'textarea', full: true },
        { name: 'quote_fr', labelAr: 'الرأي (بالفرنسية)', labelFr: 'Avis (français)', type: 'textarea', full: true },
        { name: 'result', labelAr: 'النتيجة / الميزة', labelFr: 'Résultat / mention', placeholderAr: 'مثال: 17.5/20 في البكالوريا', placeholderFr: 'Ex. 17,5/20 au bac' },
        { name: 'rating', labelAr: 'التقييم من 5', labelFr: 'Note sur 5', type: 'number', min: 0, max: 5, step: '0.5' },
        { name: 'photo_url', labelAr: 'رابط الصورة (اختياري)', labelFr: 'Photo URL (optionnel)', type: 'url', full: true, placeholderAr: 'https://...', placeholderFr: 'https://...' },
        { name: 'active', labelAr: 'منشور على الموقع', labelFr: 'Publié sur le site', type: 'checkbox', default: true },
        { name: 'sort_order', labelAr: 'ترتيب العرض', labelFr: 'Ordre d’affichage', type: 'number', default: 0 }
      ]
    },
    faqs: {
      label: 'FAQ', labelAr: 'الأسئلة المتكررة',
      singularAr: 'سؤال وجواب', singularFr: 'Question',
      title: 'question_ar', subtitle: 'question_fr', sortable: true,
      fields: [
        { name: 'question_ar', labelAr: 'السؤال (بالعربية)', labelFr: 'Question (arabe)', required: true, type: 'textarea', full: true },
        { name: 'question_fr', labelAr: 'السؤال (بالفرنسية)', labelFr: 'Question (français)', type: 'textarea', full: true },
        { name: 'answer_ar', labelAr: 'الجواب (بالعربية)', labelFr: 'Réponse (arabe)', type: 'textarea', full: true },
        { name: 'answer_fr', labelAr: 'الجواب (بالفرنسية)', labelFr: 'Réponse (français)', type: 'textarea', full: true },
        { name: 'active', labelAr: 'ظاهر على الموقع', labelFr: 'Visible sur le site', type: 'checkbox', default: true },
        { name: 'sort_order', labelAr: 'ترتيب العرض', labelFr: 'Ordre d’affichage', type: 'number', default: 0 }
      ]
    }
  };

  let currentView = 'overview';
  let editing = null;
  let editingTable = '';
  let inquiries = [];
  let lastFilteredInquiries = [];
  let realtimeChannel = null;
  let realtimeTimer = null;
  let savedSettings = null;
  let activeUserId = null;
  let confirmResolver = null;

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (char) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char];
    });
  }

  function safeHttpUrl(value) {
    const raw = String(value || '').trim();
    return /^https?:\/\//i.test(raw) ? raw : '';
  }

  function normalizeMoroccanPhone(raw) {
    let digits = String(raw || '').replace(/\D/g, '');
    if (!digits) return '';
    if (digits.startsWith('00')) digits = digits.slice(2);
    if (digits.length === 10 && digits.startsWith('0')) digits = '212' + digits.slice(1);
    return digits;
  }

  function csvSafeCell(value) {
    let text = String(value == null ? '' : value);
    if (/^[=+\-@\t\r]/.test(text)) text = "'" + text;
    return '"' + text.replace(/"/g, '""') + '"';
  }

  function applyUiLanguage(next) {
    uiLang = next === 'fr' ? 'fr' : 'ar';
    try { localStorage.setItem('prf-admin-lang-v2', uiLang); } catch (_err) { /* ignore */ }
    document.documentElement.lang = uiLang;
    document.documentElement.dir = uiLang === 'ar' ? 'rtl' : 'ltr';
    document.title = t('page_title');
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      el.innerHTML = t(el.getAttribute('data-i18n-html'));
    });
    ['auth-lang-toggle', 'admin-lang-toggle'].forEach(function (id) {
      const btn = document.getElementById(id);
      if (btn) btn.textContent = t('toggle');
    });
    const backSite = document.querySelector('.back-site');
    if (backSite) {
      backSite.innerHTML = uiLang === 'ar'
        ? '<span data-i18n="back_site">' + esc(t('back_site')) + '</span> ←'
        : '← <span data-i18n="back_site">' + esc(t('back_site')) + '</span>';
    }
    const crumb = document.getElementById('breadcrumb-current');
    if (crumb) crumb.textContent = getViewLabel(currentView);
    if (!dashboard.hidden) renderView(currentView);
  }

  function getViewLabel(view) {
    const map = {
      overview: t('nav_overview'),
      profile: t('nav_profile'),
      offerings: t('nav_offerings'),
      resources: t('nav_resources'),
      schedules: t('nav_schedules'),
      subjects: t('nav_subjects'),
      testimonials: t('nav_testimonials'),
      faqs: t('nav_faqs'),
      inquiries: t('nav_inquiries'),
      settings: t('nav_settings')
    };
    return map[view] || t('crumb_admin');
  }

  function toast(text, error) {
    const item = document.createElement('div');
    item.className = 'admin-toast' + (error ? ' error' : '');
    item.textContent = text;
    toastStack.appendChild(item);
    setTimeout(function () { item.remove(); }, 4200);
  }

  function setSync(text, offline) {
    const indicator = document.getElementById('sync-state');
    if (!indicator) return;
    indicator.classList.toggle('offline', Boolean(offline));
    const span = indicator.querySelector('span');
    if (span) span.textContent = text;
  }

  function fail(error, fallback) {
    console.error(fallback, error && error.message ? error.message : error);
    toast(fallback + (error && error.message ? ' — ' + error.message : ''), true);
  }

  function confirmAction(title, messageText) {
    return new Promise(function (resolve) {
      confirmResolver = resolve;
      document.getElementById('confirm-title').textContent = title;
      document.getElementById('confirm-message').textContent = messageText;
      confirmBackdrop.hidden = false;
      document.getElementById('confirm-cancel').focus();
    });
  }

  function resolveConfirm(accepted) {
    confirmBackdrop.hidden = true;
    const fn = confirmResolver;
    confirmResolver = null;
    if (fn) fn(Boolean(accepted));
  }

  function viewHeading(title, description, action, previewAnchor) {
    const previewBtn = previewAnchor
      ? '<a class="admin-button secondary-button" href="index.html' + esc(previewAnchor) + '" target="_blank" rel="noopener noreferrer">' + esc(t('preview_section')) + '</a>'
      : '';
    const actionsHtml = (previewBtn || action)
      ? '<div class="page-heading-actions">' + previewBtn + (action || '') + '</div>'
      : '';
    return '<div class="page-heading"><div><span class="page-eyebrow">' + esc(t('aside_sub')) + '</span><h1>' + esc(title) + '</h1><p>' + esc(description || '') + '</p></div>' + actionsHtml + '</div>';
  }

  function niceDate(value) {
    if (!value) return '—';
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? '—' : date.toLocaleDateString(uiLang === 'ar' ? 'ar-MA' : 'fr-FR', { day: '2-digit', month: 'short' });
  }

  async function getRows(table) {
    const definition = tableDefinitions[table];
    let query = client.from(table).select('*');
    if (definition && definition.sortable) {
      query = query.order('sort_order', { ascending: true }).order('created_at', { ascending: true });
    } else {
      query = query.order('created_at', { ascending: false });
    }
    const result = await query;
    if (result.error) throw result.error;
    return result.data || [];
  }

  async function verifyAdminAccess(user) {
    if (!client || !user) return false;
    try {
      const rpc = await client.rpc('is_site_admin');
      if (!rpc.error) return rpc.data === true;
    } catch (_err) { /* fallback to direct table check */ }
    const check = await client.from('admin_users').select('user_id').eq('user_id', user.id).maybeSingle();
    if (check.error) throw check.error;
    return Boolean(check.data && check.data.user_id === user.id);
  }

  function renderOverview() {
    content.innerHTML = viewHeading(
      t('nav_overview'),
      L('ملخص سريع لمحتوى الموقع وآخر طلبات التسجيل — كل قسم هنا يقابل قسماً مباشراً في الموقع.', 'Un aperçu de votre espace et des dernières demandes — chaque section correspond à une zone du site.')
    )
      + '<div class="kpi-grid" id="kpi-grid">'
      + '<div class="kpi-card"><div class="kpi-top">' + esc(t('nav_offerings')) + ' <span class="kpi-icon">▤</span></div><div class="kpi-value">—</div><div class="kpi-note">' + esc(L('نشطة على الموقع', 'Actives sur le site')) + '</div></div>'
      + '<div class="kpi-card"><div class="kpi-top">' + esc(t('nav_resources')) + ' <span class="kpi-icon">▧</span></div><div class="kpi-value">—</div><div class="kpi-note">' + esc(L('موارد منشورة', 'Supports publiés')) + '</div></div>'
      + '<div class="kpi-card"><div class="kpi-top">' + esc(t('nav_inquiries')) + ' <span class="kpi-icon">✉</span></div><div class="kpi-value">—</div><div class="kpi-note">' + esc(L('إجمالي الطلبات', 'Toutes périodes')) + '</div></div>'
      + '<div class="kpi-card"><div class="kpi-top">' + esc(L('للمعالجة', 'À traiter')) + ' <span class="kpi-icon">◷</span></div><div class="kpi-value">—</div><div class="kpi-note">' + esc(L('طلبات جديدة', 'Nouvelles demandes')) + '</div></div>'
      + '</div>'
      + '<div class="dashboard-grid"><section class="panel"><div class="panel-header"><h2>' + esc(L('أحدث طلبات التسجيل', 'Demandes récentes')) + '</h2><button type="button" data-view-link="inquiries">' + esc(t('nav_inquiries')) + ' ↗</button></div><div id="recent-inquiries"></div></section>'
      + '<section class="panel"><div class="panel-header"><h2>' + esc(L('إدارة أقسام الموقع', 'Sections du site')) + '</h2></div><div class="quick-list">'
      + '<button type="button" class="quick-action" data-view-link="profile"><span>◉</span>' + esc(t('nav_profile')) + '<small>' + esc(L('القسم 01', 'Section 01')) + '</small></button>'
      + '<button type="button" class="quick-action" data-view-link="offerings"><span>▤</span>' + esc(t('nav_offerings')) + '<small>' + esc(L('القسم 02-03', 'Sections 02-03')) + '</small></button>'
      + '<button type="button" class="quick-action" data-view-link="resources"><span>▧</span>' + esc(t('nav_resources')) + '<small>' + esc(L('القسم 04', 'Section 04')) + '</small></button>'
      + '<button type="button" class="quick-action" data-view-link="schedules"><span>◷</span>' + esc(t('nav_schedules')) + '<small>' + esc(L('القسم 05', 'Section 05')) + '</small></button>'
      + '<button type="button" class="quick-action" data-view-link="subjects"><span>∑</span>' + esc(t('nav_subjects')) + '<small>' + esc(L('القسم 06', 'Section 06')) + '</small></button>'
      + '<button type="button" class="quick-action" data-view-link="testimonials"><span>☆</span>' + esc(t('nav_testimonials')) + '<small>' + esc(L('القسم 07', 'Section 07')) + '</small></button>'
      + '<button type="button" class="quick-action" data-view-link="faqs"><span>؟</span>' + esc(t('nav_faqs')) + '<small>' + esc(L('القسم 08', 'Section 08')) + '</small></button>'
      + '<button type="button" class="quick-action" data-action="export-json"><span>⇩</span>' + esc(t('export_json')) + '</button>'
      + '</div></section></div>';
    loadOverviewData();
  }

  async function loadOverviewData() {
    try {
      const results = await Promise.all(['offerings', 'resources', 'inquiries'].map(function (table) {
        return client.from(table).select('*');
      }));
      results.forEach(function (result) { if (result.error) throw result.error; });
      const offerings = results[0].data || [];
      const resources = results[1].data || [];
      inquiries = results[2].data || [];
      const newCount = inquiries.filter(function (row) { return !row.status || row.status === 'new'; }).length;
      const values = [
        offerings.filter(function (row) { return row.active; }).length,
        resources.filter(function (row) { return row.active; }).length,
        inquiries.length,
        newCount
      ];
      document.querySelectorAll('#kpi-grid .kpi-value').forEach(function (element, index) {
        element.textContent = values[index];
      });
      document.getElementById('new-inquiries-count').textContent = newCount;
      renderRecentInquiries();
    } catch (error) {
      fail(error, L('تعذّر تحميل المؤشرات', 'Impossible de charger les indicateurs'));
    }
  }

  function renderRecentInquiries() {
    const target = document.getElementById('recent-inquiries');
    if (!target) return;
    const recent = inquiries.slice().sort(function (a, b) {
      return new Date(b.created_at || 0) - new Date(a.created_at || 0);
    }).slice(0, 5);
    if (!recent.length) {
      target.innerHTML = '<div class="activity-empty">' + esc(L('لا توجد طلبات تسجيل بعد.', 'Aucune demande reçue pour le moment.')) + '</div>';
      return;
    }
    target.innerHTML = recent.map(function (row) {
      return '<div class="activity-row"><span class="activity-avatar">' + esc((row.student_name || '?').slice(0, 1).toUpperCase()) + '</span>'
        + '<div class="activity-main"><strong>' + esc(row.student_name) + '</strong><span>' + esc(displayOptionValue(row.level)) + ' · ' + esc(row.phone) + '</span></div>'
        + '<time>' + niceDate(row.created_at) + '</time></div>';
    }).join('');
  }

  const curriculumCatalog = Array.isArray(window.CURRICULUM_CATALOG) ? window.CURRICULUM_CATALOG : [];
  const curriculumHelpers = window.CURRICULUM_HELPERS || {};

  function detectResourceLevel(row) {
    if (curriculumHelpers.detectLevel) return curriculumHelpers.detectLevel(row);
    const text = [row.level_ar, row.level_fr, row.title_ar, row.title_fr].filter(Boolean).join(' ').toLowerCase();
    if (/ابتدائي|الابتدائي|primaire|\b6ap\b|\bcm2\b/.test(text)) return 'Primaire';
    if (/إعدادي|اعدادي|coll[eè]ge|\b[123]ac\b|جهوي/.test(text)) return 'Collège';
    if (/تأهيلي|تاهيلي|ثانوي|lyc[eé]e|\b[12]?bac\b|\btc\b|بكالوريا|وطني/.test(text)) return 'Lycée';
    return 'Other';
  }

  function detectResourceSubgroup(row) {
    if (curriculumHelpers.detectSubgroup) return curriculumHelpers.detectSubgroup(row);
    return { key: 'default', order: 1, ar: '', fr: '' };
  }

  function getMissingCatalogItems(rows) {
    const seenTitles = {};
    const seenUrls = {};
    (rows || []).forEach(function (r) {
      if (r.title_ar) seenTitles[String(r.title_ar).trim()] = true;
      if (r.url) seenUrls[String(r.url).trim()] = true;
    });
    return curriculumCatalog.filter(function (item) {
      const titleExists = item.title_ar && seenTitles[String(item.title_ar).trim()];
      // For unique section URLs (e.g. /section/5013), skip if already present too
      const isSectionUrl = item.url && /\/section\/\d+/.test(item.url);
      const urlExists = isSectionUrl && seenUrls[String(item.url).trim()];
      return !titleExists && !urlExists;
    });
  }

  async function importCurriculumCatalog() {
    if (!curriculumCatalog.length) return;
    try {
      const existing = await getRows('resources');
      const missing = getMissingCatalogItems(existing);
      if (!missing.length) {
        toast(L('جميع الدروس المنظمة موجودة مسبقاً في قاعدة البيانات.', 'Tous les cours du programme sont déjà enregistrés.'));
        return;
      }
      const ok = await confirmAction(
        L('استيراد الدروس المنظمة', 'Importer le programme complet'),
        L(
          'سيتم إضافة ' + missing.length + ' درساً ومورداً منظماً حسب كل مستوى (الابتدائي، الإعدادي 1AC/2AC/3AC بما فيها كل دروس الدورة الأولى والثانية من AlloSchool، والثانوي التأهيلي TC/1BAC/2BAC) دون المساس بالموارد الحالية.',
          missing.length + ' cours et ressources organisés (Primaire, Collège 1AC/2AC/3AC avec tous les chapitres AlloSchool, Lycée TC/1BAC/2BAC) seront ajoutés sans supprimer vos ressources existantes.'
        )
      );
      if (!ok) return;
      const payload = missing.map(function (item) {
        return {
          title_ar: item.title_ar,
          title_fr: item.title_fr,
          level_ar: item.level_ar,
          level_fr: item.level_fr,
          category: item.category,
          url: item.url || null,
          file_url: null,
          active: true,
          sort_order: item.sort_order || 0
        };
      });
      const result = await client.from('resources').insert(payload);
      if (result.error) throw result.error;
      toast(L('تم استيراد ' + payload.length + ' درساً منظماً بنجاح.', payload.length + ' cours importés et organisés avec succès.'));
      renderView('resources');
    } catch (error) {
      fail(error, L('تعذّر استيراد الدروس المنظمة', 'Impossible d’importer le programme'));
    }
  }

  const DEFAULT_SCHEDULE_SEED = [
    { weekday_ar: 'الإثنين', weekday_fr: 'Lundi', start_time: '18:00:00', end_time: '20:00:00', format_ar: 'التعليم الابتدائي · رياضيات · عن بُعد أو حضوري', format_fr: 'Primaire · Maths · En ligne ou présentiel', seats: 10, active: true, sort_order: 1 },
    { weekday_ar: 'الثلاثاء', weekday_fr: 'Mardi', start_time: '18:00:00', end_time: '20:00:00', format_ar: 'التعليم الإعدادي · رياضيات · عن بُعد أو حضوري', format_fr: 'Collège · Maths · En ligne ou présentiel', seats: 10, active: true, sort_order: 2 },
    { weekday_ar: 'الأربعاء', weekday_fr: 'Mercredi', start_time: '18:00:00', end_time: '20:00:00', format_ar: 'الثانوي التأهيلي · رياضيات · عن بُعد أو حضوري', format_fr: 'Lycée · Maths · En ligne ou présentiel', seats: 10, active: true, sort_order: 3 },
    { weekday_ar: 'الخميس', weekday_fr: 'Jeudi', start_time: '18:00:00', end_time: '20:00:00', format_ar: 'التعليم الإعدادي · فيزياء وكيمياء · عن بُعد أو حضوري', format_fr: 'Collège · Physique-Chimie · En ligne ou présentiel', seats: 10, active: true, sort_order: 4 },
    { weekday_ar: 'الجمعة', weekday_fr: 'Vendredi', start_time: '18:00:00', end_time: '20:00:00', format_ar: 'الثانوي التأهيلي · فيزياء وكيمياء · عن بُعد أو حضوري', format_fr: 'Lycée · Physique-Chimie · En ligne ou présentiel', seats: 10, active: true, sort_order: 5 },
    { weekday_ar: 'السبت', weekday_fr: 'Samedi', start_time: '09:00:00', end_time: '11:00:00', format_ar: 'التعليم الابتدائي · رياضيات · عن بُعد أو حضوري', format_fr: 'Primaire · Maths · En ligne ou présentiel', seats: 10, active: true, sort_order: 6 },
    { weekday_ar: 'السبت', weekday_fr: 'Samedi', start_time: '11:30:00', end_time: '13:30:00', format_ar: 'التعليم الإعدادي · رياضيات · عن بُعد أو حضوري', format_fr: 'Collège · Maths · En ligne ou présentiel', seats: 10, active: true, sort_order: 7 },
    { weekday_ar: 'السبت', weekday_fr: 'Samedi', start_time: '15:00:00', end_time: '17:00:00', format_ar: 'الثانوي التأهيلي · رياضيات · عن بُعد أو حضوري', format_fr: 'Lycée · Maths · En ligne ou présentiel', seats: 10, active: true, sort_order: 8 },
    { weekday_ar: 'الأحد', weekday_fr: 'Dimanche', start_time: '09:30:00', end_time: '11:30:00', format_ar: 'التعليم الإعدادي · فيزياء وكيمياء · عن بُعد أو حضوري', format_fr: 'Collège · Physique-Chimie · En ligne ou présentiel', seats: 10, active: true, sort_order: 9 },
    { weekday_ar: 'الأحد', weekday_fr: 'Dimanche', start_time: '14:00:00', end_time: '16:00:00', format_ar: 'الثانوي التأهيلي · فيزياء وكيمياء · عن بُعد أو حضوري', format_fr: 'Lycée · Physique-Chimie · En ligne ou présentiel', seats: 10, active: true, sort_order: 10 }
  ];

  async function importScheduleTemplate() {
    try {
      const existing = await getRows('schedules');
      if (existing.length) {
        const proceed = await confirmAction(
          L('استيراد البرنامج الأسبوعي', 'Importer l’emploi du temps'),
          L('يوجد مسبقاً ' + existing.length + ' حصص. هل تريد إضافة القالب الأسبوعي (10 حصص) فوقها؟', existing.length + ' créneau(x) existent déjà. Ajouter les 10 créneaux du modèle ?')
        );
        if (!proceed) return;
      } else {
        const ok = await confirmAction(
          L('استيراد البرنامج الأسبوعي', 'Importer l’emploi du temps'),
          L(
            'سيتم إضافة برنامج أسبوعي منظم (10 حصص بدون تداخل): الابتدائي 4 س/أسبوع رياضيات، الإعدادي 4 س رياضيات + 4 س فيزياء/أسبوع، الثانوي التأهيلي 4 س رياضيات + 4 س فيزياء/أسبوع.',
            '10 créneaux hebdomadaires sans chevauchement seront ajoutés : Primaire 4h Maths, Collège 4h Maths + 4h PC, Lycée 4h Maths + 4h PC.'
          )
        );
        if (!ok) return;
      }
      const result = await client.from('schedules').insert(DEFAULT_SCHEDULE_SEED);
      if (result.error) throw result.error;
      toast(L('تم استيراد البرنامج الأسبوعي (10 حصص) ونشره بنجاح.', 'Emploi du temps (10 créneaux) importé et publié.'));
      renderView('schedules');
    } catch (error) {
      fail(error, L('تعذّر استيراد جدول الحصص', 'Impossible d’importer l’emploi du temps'));
    }
  }

  function renderList(table, filter) {
    const def = tableDefinitions[table];
    const meta = viewSections[table] || {};
    const title = uiLang === 'ar' ? def.labelAr : def.label;
    const desc = uiLang === 'ar' ? meta.descAr : meta.descFr;
    const addLabel = t('add') + ' ' + (uiLang === 'ar' ? def.singularAr : (table === 'faqs' ? 'une question' : 'un élément'));
    const action = '<button type="button" class="admin-button primary-button" data-action="add:' + esc(table) + '">' + esc(addLabel) + ' <span>＋</span></button>';
    const levelFilterHtml = table === 'resources'
      ? '<select id="level-filter"><option value="all">' + esc(L('جميع المستويات', 'Tous les niveaux')) + '</option>'
        + levelOptions.map(function (opt) { return '<option value="' + esc(opt.value) + '">' + esc(uiLang === 'ar' ? opt.ar : opt.fr) + '</option>'; }).join('')
        + '</select>'
      : '';
    const importBannerHtml = (table === 'resources' || table === 'schedules') ? '<div id="catalog-import-banner" hidden></div>' : '';
    content.innerHTML = viewHeading(title, desc, action, meta.anchor)
      + importBannerHtml
      + '<div class="data-toolbar"><label class="search-box"><input type="search" id="table-search" placeholder="' + esc(t('search_placeholder')) + '"></label>'
      + levelFilterHtml
      + '<select id="active-filter"><option value="all">' + esc(t('all_items')) + '</option><option value="active">' + esc(t('active_items')) + '</option><option value="inactive">' + esc(t('inactive_items')) + '</option></select></div>'
      + '<div id="data-list" class="data-card-list"><div class="activity-empty">' + esc(t('loading')) + '</div></div>'
      + '<div class="table-foot"><span id="row-count"></span><span>' + esc(t('realtime_note')) + '</span></div>';
    const activeFilter = document.getElementById('active-filter');
    if (filter) activeFilter.value = filter;
    const levelFilter = document.getElementById('level-filter');
    refreshList(table, activeFilter.value, '', levelFilter ? levelFilter.value : 'all');
    const search = document.getElementById('table-search');
    const reload = function () { refreshList(table, activeFilter.value, search.value, levelFilter ? levelFilter.value : 'all'); };
    search.addEventListener('input', reload);
    activeFilter.addEventListener('change', reload);
    if (levelFilter) levelFilter.addEventListener('change', reload);
  }

  function renderDataCard(table, row) {
    const title = row[tableDefinitions[table].title] || row.title_fr || row.name_fr || row.name || row.level || t('untitled');
    const rawSub = table === 'resources'
      ? [displayOptionValue(row.category), uiLang === 'ar' ? (row.level_ar || row.level_fr) : (row.level_fr || row.level_ar)].filter(Boolean).join(' · ')
      : table === 'schedules'
        ? [String(row.start_time || '').slice(0, 5) + ' – ' + String(row.end_time || '').slice(0, 5), uiLang === 'ar' ? (row.format_ar || row.format_fr) : (row.format_fr || row.format_ar), row.seats != null ? (L('المقاعد: ', 'Places : ') + row.seats) : ''].filter(Boolean).join(' · ')
        : displayOptionValue(row[tableDefinitions[table].subtitle] || row.level || row.category || row.description_fr || '');
    const enabled = row.active !== false;
    const status = '<span class="status-pill ' + (enabled ? '' : 'inactive') + '">' + esc(enabled ? t('published') : t('hidden')) + '</span>';
    const extUrl = table === 'resources' ? (safeHttpUrl(row.url) || safeHttpUrl(row.file_url)) : '';
    const extLink = extUrl
      ? '<a class="card-ext-link" href="' + esc(extUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(L('فتح الرابط ↗', 'Lien ↗')) + '</a>'
      : '';
    const position = tableDefinitions[table].sortable
      ? '<button type="button" class="icon-button" data-action="move-up:' + table + ':' + esc(row.id) + '" title="' + esc(t('move_up')) + '" aria-label="' + esc(t('move_up')) + '">↑</button>'
        + '<button type="button" class="icon-button" data-action="move-down:' + table + ':' + esc(row.id) + '" title="' + esc(t('move_down')) + '" aria-label="' + esc(t('move_down')) + '">↓</button>'
      : '';
    const priceLabel = row.price != null && row.price !== ''
      ? '<span class="price-pill" translate="no">' + esc(Number(row.price)) + ' ' + esc(L('د.م.', 'DH')) + '</span>'
      : '';
    return '<article class="data-card"><div class="data-card-main"><h3>' + esc(title) + '</h3><p>' + esc(rawSub) + '</p></div>'
      + '<div class="data-card-meta">' + extLink + priceLabel + status + '</div>'
      + '<div class="data-card-actions">' + position
      + '<button type="button" class="icon-button" data-action="toggle:' + table + ':' + esc(row.id) + '" title="' + esc(enabled ? t('hide_item') : t('show_item')) + '" aria-label="' + esc(enabled ? t('hide_item') : t('show_item')) + '">' + (enabled ? '◉' : '○') + '</button>'
      + '<button type="button" class="icon-button" data-action="edit:' + table + ':' + esc(row.id) + '" title="' + esc(t('edit')) + '" aria-label="' + esc(t('edit')) + '">✎</button>'
      + '<button type="button" class="icon-button delete" data-action="delete:' + table + ':' + esc(row.id) + '" title="' + esc(t('delete_confirm')) + '" aria-label="' + esc(t('delete_confirm')) + '">⌫</button>'
      + '</div></article>';
  }

  async function refreshList(table, filter, searchText, levelFilter) {
    try {
      const rows = await getRows(table);
      if (table === 'schedules') {
        const banner = document.getElementById('catalog-import-banner');
        if (banner) {
          if (!rows.length) {
            banner.hidden = false;
            banner.className = 'import-banner';
            banner.innerHTML = '<div><strong>'
              + esc(L('لا توجد حصص بعد — أضف البرنامج الأسبوعي الجاهز (10 حصص)', 'Aucun créneau enregistré — importer le programme hebdomadaire (10)'))
              + '</strong><small>'
              + esc(L('الابتدائي 4 ساعات/أسبوع · الإعدادي 4 س رياضيات + 4 س فيزياء/أسبوع · الثانوي التأهيلي 4 س رياضيات + 4 س فيزياء/أسبوع (بدون أي تداخل).', 'Primaire 4h Maths · Collège 4h Maths + 4h PC · Lycée 4h Maths + 4h PC (sans chevauchement).'))
              + '</small></div>'
              + '<button type="button" class="admin-button primary-button" data-action="import-schedule">'
              + esc(L('استيراد البرنامج الأسبوعي (10) ＋', 'Importer (10 créneaux) ＋'))
              + '</button>';
          } else {
            banner.hidden = true;
            banner.innerHTML = '';
          }
        }
      }
      if (table === 'resources') {
        const banner = document.getElementById('catalog-import-banner');
        if (banner) {
          const missing = getMissingCatalogItems(rows);
          if (missing.length) {
            banner.hidden = false;
            banner.className = 'import-banner';
            banner.innerHTML = '<div><strong>'
              + esc(L('توجد ' + missing.length + ' دروس منظمة غير مضافة بعد في قاعدة البيانات', missing.length + ' cours du programme ne sont pas encore enregistrés dans Supabase'))
              + '</strong><small>'
              + esc(L('يُعرض حالياً ' + rows.length + ' مورد فقط من Supabase. اضغط للاستيراد الكامل والمنظم (الابتدائي، الإعدادي 1AC/2AC/3AC بما فيها كل فصول AlloSchool، والثانوي التأهيلي).', 'Actuellement ' + rows.length + ' ressource(s) dans Supabase. Cliquez pour importer et organiser tout le programme (Primaire, Collège 1AC/2AC/3AC AlloSchool, Lycée).'))
              + '</small></div>'
              + '<button type="button" class="admin-button primary-button" data-action="import-catalog">'
              + esc(L('استيراد جميع الدروس (' + missing.length + ') ＋', 'Importer tout (' + missing.length + ') ＋'))
              + '</button>';
          } else {
            banner.hidden = true;
            banner.innerHTML = '';
          }
        }
      }
      let filtered = rows.filter(function (row) {
        if (filter === 'active' && !row.active) return false;
        if (filter === 'inactive' && row.active) return false;
        if (table === 'resources' && levelFilter && levelFilter !== 'all' && detectResourceLevel(row) !== levelFilter) return false;
        return true;
      });
      const term = String(searchText || '').toLocaleLowerCase();
      if (term) {
        filtered = filtered.filter(function (row) {
          return Object.keys(row).some(function (key) {
            return String(row[key] == null ? '' : row[key]).toLocaleLowerCase().includes(term);
          });
        });
      }
      const target = document.getElementById('data-list');
      if (!target) return;
      if (!filtered.length) {
        target.innerHTML = '<div class="activity-empty">' + esc(L('لا توجد عناصر حالياً. اضغط «إضافة» للبدء.', 'Aucun élément. Utilisez « Ajouter » pour commencer.')) + '</div>';
      } else if (table === 'resources') {
        const groups = [
          { key: 'Primaire', ar: 'التعليم الابتدائي', fr: 'Primaire' },
          { key: 'Collège', ar: 'التعليم الإعدادي', fr: 'Collège' },
          { key: 'Lycée', ar: 'الثانوي التأهيلي', fr: 'Lycée' },
          { key: 'Other', ar: 'موارد عامة', fr: 'Autres ressources' }
        ];
        target.innerHTML = groups.map(function (group) {
          const items = filtered.filter(function (row) { return detectResourceLevel(row) === group.key; });
          if (!items.length) return '';
          const heading = '<div class="group-divider"><strong>' + esc(uiLang === 'ar' ? group.ar : group.fr) + '</strong><span>' + items.length + '</span></div>';
          const subgroupMap = {};
          items.forEach(function (row) {
            const sg = detectResourceSubgroup(row);
            if (!subgroupMap[sg.key]) subgroupMap[sg.key] = { meta: sg, items: [] };
            subgroupMap[sg.key].items.push(row);
          });
          const subgroups = Object.keys(subgroupMap)
            .map(function (k) { return subgroupMap[k]; })
            .sort(function (a, b) { return (a.meta.order || 99) - (b.meta.order || 99); });
          const bodyHtml = subgroups.length <= 1
            ? items.map(function (row) { return renderDataCard(table, row); }).join('')
            : subgroups.map(function (sg) {
              const sgTitle = uiLang === 'ar' ? sg.meta.ar : sg.meta.fr;
              return '<div class="subgroup-divider"><strong>' + esc(sgTitle) + '</strong><span>' + sg.items.length + '</span></div>'
                + sg.items.map(function (row) { return renderDataCard(table, row); }).join('');
            }).join('');
          return heading + bodyHtml;
        }).join('');
      } else {
        target.innerHTML = filtered.map(function (row) { return renderDataCard(table, row); }).join('');
      }
      const count = document.getElementById('row-count');
      if (count) count.textContent = filtered.length + (uiLang === 'ar' ? ' عنصر' : ' élément(s)');
    } catch (error) {
      fail(error, L('تعذّر تحميل ' + tableDefinitions[table].labelAr, 'Impossible de charger ' + tableDefinitions[table].label.toLowerCase()));
    }
  }

  async function renderInquiries() {
    const meta = viewSections.inquiries;
    content.innerHTML = viewHeading(
      t('nav_inquiries'),
      uiLang === 'ar' ? meta.descAr : meta.descFr,
      '<button type="button" class="admin-button secondary-button" data-action="export-csv">' + esc(t('export_csv')) + '</button>',
      meta.anchor
    )
      + '<div class="data-toolbar"><label class="search-box"><input type="search" id="inquiry-search" placeholder="' + esc(L('الاسم، المستوى أو الهاتف…', 'Nom, niveau ou téléphone…')) + '"></label>'
      + '<select id="inquiry-status"><option value="all">' + esc(L('جميع الحالات', 'Tous les statuts')) + '</option>'
      + '<option value="new">' + esc(L('جديد', 'Nouveau')) + '</option>'
      + '<option value="contacted">' + esc(L('تم التواصل', 'Contacté')) + '</option>'
      + '<option value="enrolled">' + esc(L('مسجّل', 'Inscrit')) + '</option>'
      + '<option value="archived">' + esc(L('مؤرشف', 'Archivé')) + '</option></select></div>'
      + '<div class="table-wrap"><table class="data-table"><thead><tr>'
      + '<th>' + esc(L('التلميذ / التاريخ', 'ÉLÈVE / DATE')) + '</th>'
      + '<th>' + esc(L('المستوى', 'NIVEAU')) + '</th>'
      + '<th>' + esc(L('الهاتف', 'TÉLÉPHONE')) + '</th>'
      + '<th>' + esc(L('الرسالة', 'MESSAGE')) + '</th>'
      + '<th>' + esc(L('الحالة', 'STATUT')) + '</th>'
      + '<th>' + esc(L('إجراءات', 'ACTIONS')) + '</th>'
      + '</tr></thead><tbody id="inquiries-body"><tr><td class="empty-table" colspan="6">' + esc(t('loading')) + '</td></tr></tbody></table></div>'
      + '<div class="table-foot"><span id="inquiries-count"></span><span>' + esc(L('تظهر الطلبات الجديدة فورياً.', 'Les nouvelles demandes apparaissent en temps réel.')) + '</span></div>';
    await loadInquiries();
    document.getElementById('inquiry-search').addEventListener('input', paintInquiries);
    document.getElementById('inquiry-status').addEventListener('change', paintInquiries);
  }

  async function loadInquiries() {
    try {
      const result = await client.from('inquiries').select('*').order('created_at', { ascending: false });
      if (result.error) throw result.error;
      inquiries = result.data || [];
      document.getElementById('new-inquiries-count').textContent = inquiries.filter(function (row) { return !row.status || row.status === 'new'; }).length;
      paintInquiries();
    } catch (error) {
      fail(error, L('تعذّر تحميل طلبات التسجيل', 'Impossible de charger les demandes'));
    }
  }

  function paintInquiries() {
    const tbody = document.getElementById('inquiries-body');
    const searchEl = document.getElementById('inquiry-search');
    const statusEl = document.getElementById('inquiry-status');
    if (!tbody || !searchEl || !statusEl) return;

    const term = searchEl.value.toLocaleLowerCase();
    const statusFilter = statusEl.value;
    const rows = inquiries.filter(function (row) {
      const status = row.status || 'new';
      return (statusFilter === 'all' || status === statusFilter)
        && (!term || [row.student_name, row.level, row.phone, row.message].join(' ').toLocaleLowerCase().includes(term));
    });
    lastFilteredInquiries = rows;

    const labels = uiLang === 'ar'
      ? { new: 'جديد', contacted: 'تم التواصل', enrolled: 'مسجّل', archived: 'مؤرشف' }
      : { new: 'Nouveau', contacted: 'Contacté', enrolled: 'Inscrit', archived: 'Archivé' };

    if (!rows.length) {
      tbody.innerHTML = '<tr><td class="empty-table" colspan="6">' + esc(L('لا توجد طلبات مطابقة.', 'Aucune demande correspondante.')) + '</td></tr>';
    } else {
      tbody.innerHTML = rows.map(function (row) {
        const status = row.status || 'new';
        const tel = String(row.phone || '').replace(/[^\d+]/g, '');
        const waDigits = normalizeMoroccanPhone(row.phone);
        const waMsg = uiLang === 'ar'
          ? 'السلام عليكم ' + (row.student_name || '') + '، توصلنا بطلب التسجيل في دروس الدعم.'
          : 'Bonjour ' + (row.student_name || '') + ', nous avons bien reçu votre demande de cours.';
        const waLink = waDigits
          ? '<a class="icon-button whatsapp" title="WhatsApp" aria-label="WhatsApp" target="_blank" rel="noopener noreferrer" href="https://wa.me/' + esc(waDigits) + '?text=' + encodeURIComponent(waMsg) + '">◉</a>'
          : '';
        return '<tr><td><strong>' + esc(row.student_name) + '</strong><span class="table-secondary">' + niceDate(row.created_at) + '</span></td>'
          + '<td>' + esc(displayOptionValue(row.level)) + '</td>'
          + '<td><a href="tel:' + esc(tel) + '">' + esc(row.phone) + '</a></td>'
          + '<td title="' + esc(row.message) + '">' + esc((row.message || '—').slice(0, 52)) + (row.message && row.message.length > 52 ? '…' : '') + '</td>'
          + '<td><select class="status-select status-pill ' + esc(status) + '" data-inquiry-status="' + esc(row.id) + '">'
          + Object.keys(labels).map(function (key) { return '<option value="' + key + '" ' + (key === status ? 'selected' : '') + '>' + labels[key] + '</option>'; }).join('')
          + '</select></td>'
          + '<td><div class="table-actions">' + waLink
          + '<button type="button" class="icon-button delete" data-action="delete-inquiry:' + esc(row.id) + '" title="' + esc(t('delete_confirm')) + '" aria-label="' + esc(t('delete_confirm')) + '">⌫</button>'
          + '</div></td></tr>';
      }).join('');
    }
    const count = document.getElementById('inquiries-count');
    if (count) count.textContent = rows.length + (uiLang === 'ar' ? ' طلب' : ' demande(s)');

    tbody.querySelectorAll('[data-inquiry-status]').forEach(function (select) {
      select.addEventListener('change', async function () {
        select.disabled = true;
        try {
          const result = await client.from('inquiries').update({ status: select.value }).eq('id', select.dataset.inquiryStatus);
          if (result.error) throw result.error;
          const item = inquiries.find(function (row) { return row.id === select.dataset.inquiryStatus; });
          if (item) item.status = select.value;
          document.getElementById('new-inquiries-count').textContent = inquiries.filter(function (row) { return !row.status || row.status === 'new'; }).length;
          toast(L('تم تحديث حالة الطلب.', 'Statut de la demande mis à jour.'));
          paintInquiries();
        } catch (error) {
          fail(error, L('تعذّر تعديل الحالة', 'Impossible de modifier le statut'));
          select.disabled = false;
        }
      });
    });
  }

  function renderProfilePhotoPreview(photoUrl) {
    const preview = document.getElementById('profile-photo-preview');
    if (!preview) return;
    const safeUrl = safeHttpUrl(photoUrl);
    if (!safeUrl) { preview.innerHTML = ''; return; }
    preview.innerHTML = '<div class="file-preview-row"><img src="' + esc(safeUrl) + '" alt="' + esc(L('الصورة الشخصية', 'Photo de profil')) + '">'
      + '<a href="' + esc(safeUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(L('معاينة الصورة ↗', 'Voir l’image ↗')) + '</a>'
      + '<label class="field-check"><input type="checkbox" id="remove-profile-photo"> ' + esc(L('حذف الصورة', 'Supprimer la photo')) + '</label></div>';
  }

  function renderProfile() {
    const meta = viewSections.profile;
    const fillAction = '<button type="button" class="admin-button primary-button" id="fill-pro-profile-btn">' + esc(L('تعبئة ملف احترافي ✨', 'Remplir un profil pro ✨')) + '</button>';
    content.innerHTML = viewHeading(
      t('nav_profile'),
      uiLang === 'ar' ? meta.descAr : meta.descFr,
      fillAction,
      meta.anchor
    )
      + '<form id="profile-form" class="settings-grid"><section class="settings-card"><h2>' + esc(L('المعلومات المهنية', 'Profil professionnel')) + '</h2>'
      + '<div class="field-wrap"><label for="profile-name">' + esc(L('الاسم الكامل', 'Nom complet')) + '</label><input id="profile-name" name="name" required maxlength="120"></div>'
      + '<div class="field-wrap"><label for="profile-title">' + esc(L('الصفة المهنية', 'Titre professionnel')) + '</label><input id="profile-title" name="title" maxlength="120"></div>'
      + '<div class="field-wrap"><label for="profile-city">' + esc(L('المدينة', 'Ville')) + '</label><input id="profile-city" name="city" maxlength="80"></div>'
      + '<div class="field-wrap"><label for="profile-bio">' + esc(L('نبذة تعريفية', 'Biographie')) + '</label><textarea id="profile-bio" name="bio" rows="4" maxlength="1000"></textarea></div>'
      + '<div class="field-wrap"><label for="profile-photo">' + esc(L('صورة الأستاذ', 'Photo de profil')) + '</label><input class="file-input" id="profile-photo" name="photo" type="file" accept="image/png,image/jpeg,image/webp"><span class="field-help">' + esc(L('صيغة JPG أو PNG أو WebP. الحجم الأقصى: 5 ميغابايت.', 'JPG, PNG ou WebP. Taille max : 5 Mo.')) + '</span></div>'
      + '<div id="profile-photo-preview"></div></section>'
      + '<section class="settings-card"><h2>' + esc(L('التواصل والشبكات الاجتماعية', 'Coordonnées & réseaux sociaux')) + '</h2>'
      + '<div class="field-wrap"><label for="profile-phone">' + esc(L('رقم الهاتف', 'Numéro de téléphone')) + '</label><input id="profile-phone" name="phone" type="tel" maxlength="24"></div>'
      + '<div class="field-wrap"><label for="profile-whatsapp">' + esc(L('واتساب (الصيغة الدولية)', 'WhatsApp (format international)')) + '</label><input id="profile-whatsapp" name="whatsapp" placeholder="+212625808110" maxlength="24" dir="ltr"></div>'
      + '<div class="field-wrap"><label for="profile-email">' + esc(L('البريد الإلكتروني', 'Adresse e-mail')) + '</label><input id="profile-email" name="email" type="email" maxlength="120"></div>'
      + '<div class="field-wrap"><label for="profile-facebook">' + esc(L('رابط فيسبوك', 'Lien Facebook')) + '</label><input id="profile-facebook" name="facebook" type="url" placeholder="https://..."></div>'
      + '<div class="field-wrap"><label for="profile-instagram">' + esc(L('رابط إنستغرام', 'Lien Instagram')) + '</label><input id="profile-instagram" name="instagram" type="url" placeholder="https://..."></div>'
      + '<div class="field-wrap"><label for="profile-linkedin">' + esc(L('رابط لينكدإن', 'Lien LinkedIn')) + '</label><input id="profile-linkedin" name="linkedin" type="url" placeholder="https://..."></div>'
      + '<button class="admin-button primary-button" type="submit" id="save-profile-btn"><span>' + esc(t('save')) + '</span> <span>↗</span></button></section></form>';

    loadSettings().then(function (data) {
      const profile = (data && data.profile) || {};
      Object.keys(profile).forEach(function (key) {
        const field = document.getElementById('profile-' + key);
        if (field && field.type !== 'file') field.value = profile[key] || '';
      });
      renderProfilePhotoPreview(profile.photo_url);
    }).catch(function (error) { fail(error, L('تعذّر تحميل الملف الشخصي', 'Impossible de charger le profil')); });

    document.getElementById('profile-form').addEventListener('submit', saveProfile);
    const fillBtn = document.getElementById('fill-pro-profile-btn');
    if (fillBtn) {
      fillBtn.addEventListener('click', function () {
        const pro = {
          name: uiLang === 'ar' ? 'الأستاذ خالد رزقي' : 'Prof. Khalid Rezqi',
          title: uiLang === 'ar' ? 'أستاذ الرياضيات والفيزياء والكيمياء' : 'Professeur de Mathématiques & Physique-Chimie',
          city: uiLang === 'ar' ? 'مكناس' : 'Meknès',
          bio: uiLang === 'ar'
            ? 'أستاذ متخصص في تدريس الرياضيات والفيزياء والكيمياء لجميع المستويات الدراسية (الابتدائي، الإعدادي والثانوي التأهيلي). أقدّم حصصاً منظّمة حضورياً بمكناس أو عن بُعد في مجموعات صغيرة لا تتجاوز 10 تلاميذ، مع شرح مبسّط خطوة بخطوة، سلاسل تمارين مع التصحيح، وتتبع مستمر للنتائج استعداداً للفروض والامتحانات الجهوية والوطنية.'
            : 'Professeur spécialisé en mathématiques, physique et chimie pour tous les niveaux (primaire, collège et lycée). Cours structurés en présentiel à Meknès ou en ligne en petits groupes de 10 élèves maximum, avec explications claires étape par étape, séries d’exercices corrigés et suivi régulier jusqu’aux examens régionaux et nationaux.',
          phone: '+212 6 25 80 81 10',
          whatsapp: '+212625808110',
          email: 'rezqikhalid99@gmail.com'
        };
        Object.keys(pro).forEach(function (key) {
          const field = document.getElementById('profile-' + key);
          if (field) field.value = pro[key];
        });
        toast(L('تمت تعبئة الملف الشخصي — راجع المعلومات ثم اضغط «حفظ ↗».', 'Profil pré-rempli — vérifiez puis cliquez sur « Enregistrer ↗ ».'));
      });
    }
  }

  async function loadSettings() {
    const result = await client.from('site_settings').select('data').eq('id', 1).maybeSingle();
    if (result.error) throw result.error;
    savedSettings = (result.data && result.data.data) ? result.data.data : {};
    return savedSettings;
  }

  async function mergeAndStoreSettings(patch) {
    const latest = await loadSettings();
    const next = Object.assign({}, latest || {}, patch);
    const result = await client.from('site_settings').upsert({ id: 1, data: next, updated_at: new Date().toISOString() });
    if (result.error) throw result.error;
    savedSettings = next;
    return next;
  }

  async function saveProfile(event) {
    event.preventDefault();
    const formEl = event.currentTarget;
    const submitBtn = document.getElementById('save-profile-btn');
    const formData = new FormData(formEl);
    const profile = {};
    ['name', 'title', 'city', 'bio', 'phone', 'whatsapp', 'email', 'facebook', 'instagram', 'linkedin'].forEach(function (key) {
      profile[key] = String(formData.get(key) || '').trim();
    });
    for (const net of ['facebook', 'instagram', 'linkedin']) {
      if (profile[net] && !safeHttpUrl(profile[net])) {
        toast(L('رابط ' + net + ' يجب أن يبدأ بـ http:// أو https://', 'Le lien ' + net + ' doit commencer par http:// ou https://'), true);
        return;
      }
    }
    submitBtn.disabled = true;
    try {
      const file = document.getElementById('profile-photo').files[0];
      const removeFlag = document.getElementById('remove-profile-photo');
      if (file) profile.photo_url = await uploadFile(file, 'profiles');
      else if (removeFlag && removeFlag.checked) profile.photo_url = '';
      else profile.photo_url = (savedSettings && savedSettings.profile && savedSettings.profile.photo_url) || '';
      await mergeAndStoreSettings({ profile: profile });
      renderProfilePhotoPreview(profile.photo_url);
      document.getElementById('profile-photo').value = '';
      toast(L('تم حفظ الملف الشخصي ونشره.', 'Profil enregistré et publié.'));
    } catch (error) {
      fail(error, L('تعذّر حفظ الملف الشخصي', 'Impossible d’enregistrer le profil'));
    } finally {
      submitBtn.disabled = false;
    }
  }

  function renderSettings() {
    const meta = viewSections.settings;
    content.innerHTML = viewHeading(
      t('nav_settings'),
      uiLang === 'ar' ? meta.descAr : meta.descFr,
      '',
      meta.anchor
    )
      + '<div class="settings-grid">'
      + '<form class="settings-card" id="seo-form"><h2>' + esc(L('تحسين محركات البحث (SEO)', 'Référencement (SEO)')) + '</h2>'
      + '<div class="field-wrap"><label for="seo-title-ar">' + esc(L('عنوان الصفحة (بالعربية)', 'Meta title (arabe)')) + '</label><input id="seo-title-ar" name="title_ar" maxlength="70"></div>'
      + '<div class="field-wrap"><label for="seo-title-fr">' + esc(L('عنوان الصفحة (بالفرنسية)', 'Meta title (français)')) + '</label><input id="seo-title-fr" name="title_fr" maxlength="70"></div>'
      + '<div class="field-wrap"><label for="seo-description-ar">' + esc(L('وصف الموقع (بالعربية)', 'Meta description (arabe)')) + '</label><textarea id="seo-description-ar" name="description_ar" maxlength="180" rows="3"></textarea></div>'
      + '<div class="field-wrap"><label for="seo-description-fr">' + esc(L('وصف الموقع (بالفرنسية)', 'Meta description (français)')) + '</label><textarea id="seo-description-fr" name="description_fr" maxlength="180" rows="3"></textarea></div>'
      + '<button class="admin-button primary-button" type="submit"><span>' + esc(t('save')) + '</span> <span>↗</span></button></form>'
      + '<section class="settings-card"><h2>' + esc(L('شريط الإعلانات العلوي', 'Bannière d’annonce')) + '</h2><form id="announcement-form">'
      + '<div class="field-wrap"><label for="announcement-ar">' + esc(L('نص الإعلان (بالعربية)', 'Annonce (arabe)')) + '</label><input id="announcement-ar" name="ar" maxlength="180"></div>'
      + '<div class="field-wrap"><label for="announcement-fr">' + esc(L('نص الإعلان (بالفرنسية)', 'Annonce (français)')) + '</label><input id="announcement-fr" name="fr" maxlength="180"></div>'
      + '<label class="field-check"><input id="announcement-enabled" type="checkbox"> ' + esc(L('إظهار الإعلان في أعلى الموقع', 'Afficher l’annonce sur le site')) + '</label>'
      + '<button class="admin-button primary-button" type="submit"><span>' + esc(t('save')) + '</span> <span>↗</span></button></form></section>'
      + '<section class="settings-card"><h2>' + esc(L('وضع الصيانة', 'Mode maintenance')) + '</h2><p class="maintenance-note">' + esc(L('عند تفعيل وضع الصيانة، يظهر للزوار إشعار مؤقت بدلاً من محتوى الموقع، بينما تبقى لوحة الإدارة متاحة لك.', 'Lorsque le mode maintenance est activé, le contenu public est remplacé par un avis. L’espace d’administration reste accessible.')) + '</p><form id="maintenance-form">'
      + '<div class="field-wrap"><label for="maintenance-message">' + esc(L('الرسالة المعروضة للزوار', 'Message affiché')) + '</label><input id="maintenance-message" maxlength="180"></div>'
      + '<label class="field-check"><input id="maintenance-enabled" type="checkbox"> ' + esc(L('تفعيل وضع الصيانة', 'Activer le mode maintenance')) + '</label>'
      + '<button class="admin-button primary-button" type="submit"><span>' + esc(t('save')) + '</span> <span>↗</span></button></form></section>'
      + '<section class="settings-card"><h2>' + esc(L('النسخ الاحتياطي والتصدير', 'Sauvegarde & export')) + '</h2><p class="maintenance-note">' + esc(L('قم بتحميل نسخة JSON كاملة تحتوي على جميع أقسام الموقع وطلبات التسجيل والإعدادات.', 'Téléchargez une copie JSON complète des contenus, demandes et paramètres.')) + '</p>'
      + '<button type="button" class="admin-button secondary-button" data-action="export-json">' + esc(t('export_json')) + ' ↓</button></section></div>';

    loadSettings().then(function (data) {
      data = data || {};
      const seo = data.seo || {};
      Object.keys(seo).forEach(function (key) {
        const field = document.getElementById('seo-' + key.replace('_', '-'));
        if (field) field.value = seo[key] || '';
      });
      const announcement = data.announcement || {};
      document.getElementById('announcement-ar').value = (announcement.text && announcement.text.ar) || '';
      document.getElementById('announcement-fr').value = (announcement.text && announcement.text.fr) || '';
      document.getElementById('announcement-enabled').checked = Boolean(announcement.enabled);
      const maintenance = data.maintenance || {};
      document.getElementById('maintenance-message').value = maintenance.message || '';
      document.getElementById('maintenance-enabled').checked = Boolean(maintenance.enabled);
    }).catch(function (error) { fail(error, L('تعذّر تحميل الإعدادات', 'Impossible de charger les paramètres')); });

    document.getElementById('seo-form').addEventListener('submit', async function (event) {
      event.preventDefault();
      const btn = event.currentTarget.querySelector('button[type="submit"]');
      const values = new FormData(event.currentTarget);
      btn.disabled = true;
      try {
        await mergeAndStoreSettings({
          seo: {
            title_ar: String(values.get('title_ar') || '').trim(),
            title_fr: String(values.get('title_fr') || '').trim(),
            description_ar: String(values.get('description_ar') || '').trim(),
            description_fr: String(values.get('description_fr') || '').trim()
          }
        });
        toast(L('تم حفظ إعدادات SEO.', 'Paramètres SEO enregistrés.'));
      } catch (error) { fail(error, L('تعذّر حفظ إعدادات SEO', 'Impossible d’enregistrer le SEO')); }
      finally { btn.disabled = false; }
    });

    document.getElementById('announcement-form').addEventListener('submit', async function (event) {
      event.preventDefault();
      const btn = event.currentTarget.querySelector('button[type="submit"]');
      btn.disabled = true;
      try {
        await mergeAndStoreSettings({
          announcement: {
            enabled: document.getElementById('announcement-enabled').checked,
            text: {
              ar: document.getElementById('announcement-ar').value.trim(),
              fr: document.getElementById('announcement-fr').value.trim()
            }
          }
        });
        toast(L('تم حفظ شريط الإعلانات.', 'Bannière enregistrée.'));
      } catch (error) { fail(error, L('تعذّر حفظ الإعلان', 'Impossible d’enregistrer la bannière')); }
      finally { btn.disabled = false; }
    });

    document.getElementById('maintenance-form').addEventListener('submit', async function (event) {
      event.preventDefault();
      const btn = event.currentTarget.querySelector('button[type="submit"]');
      btn.disabled = true;
      try {
        await mergeAndStoreSettings({
          maintenance: {
            enabled: document.getElementById('maintenance-enabled').checked,
            message: document.getElementById('maintenance-message').value.trim()
          }
        });
        toast(L('تم حفظ إعدادات الصيانة.', 'Paramètres de maintenance enregistrés.'));
      } catch (error) { fail(error, L('تعذّر حفظ إعدادات الصيانة', 'Impossible d’enregistrer la maintenance')); }
      finally { btn.disabled = false; }
    });
  }

  async function uploadFile(file, folder) {
    const isProfile = folder === 'profiles';
    const maxBytes = (isProfile ? 5 : 20) * 1024 * 1024;
    if (file.size > maxBytes) throw new Error(L('حجم الملف يتجاوز الحد المسموح به.', 'Le fichier dépasse la taille maximale autorisée.'));
    const allowedMimes = isProfile ? ['image/jpeg', 'image/png', 'image/webp'] : ['application/pdf'];
    if (!allowedMimes.includes(file.type)) {
      throw new Error(isProfile ? L('صيغة الصورة غير مدعومة (JPG, PNG, WebP).', 'Format image non accepté (JPG, PNG, WebP).') : L('يُسمح بملفات PDF فقط.', 'Seuls les fichiers PDF sont acceptés.'));
    }
    const allowedExts = isProfile ? ['jpg', 'jpeg', 'png', 'webp'] : ['pdf'];
    const parts = String(file.name || '').split('.');
    const rawExt = parts.length > 1 ? parts.pop().toLowerCase().replace(/[^a-z0-9]/g, '') : '';
    const ext = allowedExts.includes(rawExt) ? rawExt : (isProfile ? (file.type === 'image/png' ? 'png' : file.type === 'image/webp' ? 'webp' : 'jpg') : 'pdf');
    const uniqueId = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : Math.random().toString(36).slice(2);
    const path = folder + '/' + Date.now() + '-' + uniqueId + '.' + ext;
    const result = await client.storage.from('public-assets').upload(path, file, { upsert: false, contentType: file.type });
    if (result.error) throw result.error;
    return client.storage.from('public-assets').getPublicUrl(path).data.publicUrl;
  }

  function fieldMarkup(field, value, row) {
    const name = esc(field.name);
    const id = 'editor-' + name;
    const label = uiLang === 'ar' ? field.labelAr : field.labelFr;
    const help = uiLang === 'ar' ? field.helpAr : field.helpFr;
    const placeholder = uiLang === 'ar' ? field.placeholderAr : field.placeholderFr;
    if (field.type === 'checkbox') {
      const checked = value === true || (value == null && field.default);
      return '<label class="field-check ' + (field.full ? 'full-field' : '') + '"><input id="' + id + '" type="checkbox" name="' + name + '" ' + (checked ? 'checked' : '') + '> ' + esc(label) + '</label>';
    }
    let input;
    if (field.type === 'textarea') {
      input = '<textarea id="' + id + '" name="' + name + '" ' + (field.required ? 'required' : '') + '>' + esc(value) + '</textarea>';
    } else if (field.type === 'select') {
      input = '<select id="' + id + '" name="' + name + '" ' + (field.required ? 'required' : '') + '><option value="">' + esc(t('choose')) + '</option>'
        + field.options.map(function (option) {
          const optValue = typeof option === 'string' ? option : option.value;
          const optLabel = typeof option === 'string' ? option : (uiLang === 'ar' ? option.ar : option.fr);
          return '<option value="' + esc(optValue) + '" ' + (value === optValue ? 'selected' : '') + '>' + esc(optLabel) + '</option>';
        }).join('')
        + '</select>';
    } else if (field.type === 'file') {
      const existingFile = row && safeHttpUrl(row.file_url);
      input = '<input id="' + id + '" name="' + name + '" type="file" accept="application/pdf">'
        + (existingFile
          ? '<div class="file-preview-row"><a href="' + esc(existingFile) + '" target="_blank" rel="noopener noreferrer">' + esc(L('ملف PDF الحالي ↗', 'PDF actuel ↗')) + '</a>'
            + '<label class="field-check"><input type="checkbox" id="remove-resource-file"> ' + esc(L('حذف ملف PDF الحالي', 'Supprimer le PDF actuel')) + '</label></div>'
          : '');
    } else {
      const attrs = [
        'id="' + id + '"',
        'name="' + name + '"',
        'type="' + esc(field.type || 'text') + '"',
        'value="' + esc(Array.isArray(value) ? value.join(', ') : value) + '"',
        field.required ? 'required' : '',
        placeholder ? 'placeholder="' + esc(placeholder) + '"' : '',
        field.min != null ? 'min="' + esc(field.min) + '"' : '',
        field.max != null ? 'max="' + esc(field.max) + '"' : '',
        field.step ? 'step="' + esc(field.step) + '"' : ''
      ].filter(Boolean).join(' ');
      input = '<input ' + attrs + '>';
    }
    return '<label class="field-wrap ' + (field.full ? 'full-field' : '') + '" for="' + id + '">' + esc(label) + (help ? '<span class="field-help">' + esc(help) + '</span>' : '') + input + '</label>';
  }

  function openEditor(table, row) {
    editingTable = table;
    editing = row || null;
    const def = tableDefinitions[table];
    const singular = uiLang === 'ar' ? def.singularAr : def.singularFr;
    document.getElementById('modal-title').textContent = (row ? t('edit') : t('add')) + ' · ' + singular;
    document.getElementById('modal-fields').innerHTML = def.fields.map(function (field) {
      return fieldMarkup(field, row ? row[field.name] : field.default, row);
    }).join('');
    modal.hidden = false;
    const first = modal.querySelector('input:not([type=checkbox]),textarea,select');
    if (first) first.focus();
  }

  function closeEditor() {
    modal.hidden = true;
    editing = null;
    saveButton.disabled = false;
  }

  async function saveEditor(event) {
    event.preventDefault();
    const def = tableDefinitions[editingTable];
    const formData = new FormData(modalForm);
    const record = {};
    saveButton.disabled = true;
    try {
      for (const field of def.fields) {
        if (field.type === 'checkbox') {
          record[field.name] = document.getElementById('editor-' + field.name).checked;
        } else if (field.type === 'file') {
          const file = formData.get(field.name);
          const removeBox = document.getElementById('remove-resource-file');
          if (file && file.size) record.file_url = await uploadFile(file, 'resources');
          else if (removeBox && removeBox.checked) record.file_url = null;
        } else if (field.name === 'subjects') {
          record[field.name] = String(formData.get(field.name) || '').split(/[,،]/).map(function (value) { return value.trim(); }).filter(Boolean);
        } else {
          const raw = formData.get(field.name);
          const trimmed = raw == null ? '' : String(raw).trim();
          const fieldLabel = uiLang === 'ar' ? field.labelAr : field.labelFr;
          if (field.type === 'url' && trimmed && !safeHttpUrl(trimmed)) {
            throw new Error(L('رابط غير صالح (' + fieldLabel + '): يجب أن يبدأ بـ http:// أو https://', 'URL invalide (' + fieldLabel + ') : utilisez http:// ou https://'));
          }
          record[field.name] = trimmed === '' ? null : (field.type === 'number' ? Number(trimmed) : trimmed);
        }
      }
      if (editing && editingTable === 'resources' && !('file_url' in record)) {
        // preserve existing file_url when neither replaced nor removed
      }
      if (editingTable === 'schedules' && record.start_time && record.end_time && record.end_time <= record.start_time) {
        throw new Error(L('وقت النهاية يجب أن يكون بعد وقت البداية.', 'L’heure de fin doit être postérieure à l’heure de début.'));
      }
      if (editing && editing.id) {
        const result = await client.from(editingTable).update(record).eq('id', editing.id);
        if (result.error) throw result.error;
      } else {
        const result = await client.from(editingTable).insert(record);
        if (result.error) throw result.error;
      }
      closeEditor();
      toast(L('تم الحفظ والنشر بنجاح.', 'Modifications enregistrées et publiées.'));
      renderView(currentView);
    } catch (error) {
      fail(error, L('تعذّر حفظ هذا العنصر', 'Impossible d’enregistrer cet élément'));
    } finally {
      saveButton.disabled = false;
    }
  }

  async function toggleActive(table, id) {
    try {
      const rows = await getRows(table);
      const row = rows.find(function (item) { return item.id === id; });
      if (!row) return;
      const result = await client.from(table).update({ active: !row.active }).eq('id', id);
      if (result.error) throw result.error;
      toast(row.active ? L('تم إخفاء العنصر من الموقع.', 'Élément masqué du site.') : L('تم نشر العنصر على الموقع.', 'Élément publié sur le site.'));
      renderView(currentView);
    } catch (error) {
      fail(error, L('تعذّر تغيير حالة النشر', 'Impossible de changer la visibilité'));
    }
  }

  async function removeRow(table, id, label) {
    const title = L('تأكيد الحذف', 'Confirmer la suppression');
    const messageText = L(
      'هل تريد حذف « ' + label + ' » نهائياً؟ لا يمكن التراجع عن هذا الإجراء.',
      'Supprimer définitivement « ' + label + ' » ? Cette action est irréversible.'
    );
    const ok = await confirmAction(title, messageText);
    if (!ok) return;
    try {
      const result = await client.from(table).delete().eq('id', id);
      if (result.error) throw result.error;
      toast(L('تم حذف العنصر.', 'Élément supprimé.'));
      renderView(currentView);
    } catch (error) {
      fail(error, L('تعذّر حذف هذا العنصر', 'Impossible de supprimer cet élément'));
    }
  }

  async function moveRow(table, id, direction) {
    try {
      const rows = await getRows(table);
      const index = rows.findIndex(function (row) { return row.id === id; });
      const next = index + direction;
      if (index < 0 || next < 0 || next >= rows.length) return;
      const reordered = rows.slice();
      const moved = reordered.splice(index, 1)[0];
      reordered.splice(next, 0, moved);
      const updates = [];
      reordered.forEach(function (row, idx) {
        const targetOrder = idx + 1;
        if (row.sort_order !== targetOrder) {
          updates.push(client.from(table).update({ sort_order: targetOrder }).eq('id', row.id));
        }
      });
      const results = await Promise.all(updates);
      results.forEach(function (res) { if (res.error) throw res.error; });
      renderView(currentView);
    } catch (error) {
      fail(error, L('تعذّر إعادة ترتيب العناصر', 'Impossible de réorganiser les éléments'));
    }
  }

  async function exportJson() {
    try {
      const tables = Object.keys(tableDefinitions).concat(['inquiries']);
      const values = await Promise.all(tables.map(function (table) { return client.from(table).select('*'); }));
      values.forEach(function (result) { if (result.error) throw result.error; });
      const settings = await client.from('site_settings').select('*');
      if (settings.error) throw settings.error;
      const backup = { exported_at: new Date().toISOString(), tables: {} };
      tables.forEach(function (table, index) { backup.tables[table] = values[index].data || []; });
      backup.tables.site_settings = settings.data || [];
      downloadFile('prf-khalid-rezqi-backup-' + new Date().toISOString().slice(0, 10) + '.json', JSON.stringify(backup, null, 2), 'application/json');
      toast(L('تم تحميل النسخة الاحتياطية.', 'Sauvegarde JSON téléchargée.'));
    } catch (error) {
      fail(error, L('تعذّر إنشاء النسخة الاحتياطية', 'Impossible de créer la sauvegarde'));
    }
  }

  function exportCsv() {
    const source = lastFilteredInquiries.length || document.getElementById('inquiry-search') ? lastFilteredInquiries : inquiries;
    const headings = uiLang === 'ar'
      ? ['التلميذ', 'المستوى', 'الهاتف', 'الرسالة', 'الحالة', 'التاريخ']
      : ['Élève', 'Niveau', 'Téléphone', 'Message', 'Statut', 'Date'];
    const lines = [headings].concat(source.map(function (row) {
      return [row.student_name, displayOptionValue(row.level), row.phone, row.message, row.status || 'new', row.created_at];
    }));
    const csv = '\ufeff' + lines.map(function (line) {
      return line.map(csvSafeCell).join(';');
    }).join('\r\n');
    downloadFile('demandes-inscription-' + new Date().toISOString().slice(0, 10) + '.csv', csv, 'text/csv;charset=utf-8');
    toast(source.length + (uiLang === 'ar' ? ' سطر تم تصديره.' : ' ligne(s) exportée(s).'));
  }

  function downloadFile(name, text, type) {
    const link = document.createElement('a');
    const url = URL.createObjectURL(new Blob([text], { type: type }));
    link.href = url;
    link.download = name;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function renderView(view) {
    currentView = view;
    document.querySelectorAll('.side-link').forEach(function (button) {
      button.classList.toggle('active', button.dataset.view === view);
    });
    document.getElementById('breadcrumb-current').textContent = getViewLabel(view);
    if (view === 'overview') renderOverview();
    else if (view === 'profile') renderProfile();
    else if (view === 'settings') renderSettings();
    else if (view === 'inquiries') renderInquiries();
    else renderList(view);
  }

  async function handleAction(action) {
    const parts = action.split(':');
    if (parts[0] === 'add') return openEditor(parts[1], null);
    if (parts[0] === 'edit') {
      const rows = await getRows(parts[1]);
      return openEditor(parts[1], rows.find(function (row) { return row.id === parts[2]; }));
    }
    if (parts[0] === 'toggle') return toggleActive(parts[1], parts[2]);
    if (parts[0] === 'move-up' || parts[0] === 'move-down') return moveRow(parts[1], parts[2], parts[0] === 'move-up' ? -1 : 1);
    if (parts[0] === 'delete') {
      const rows = await getRows(parts[1]);
      const row = rows.find(function (item) { return item.id === parts[2]; });
      return removeRow(parts[1], parts[2], (row && (row.title_ar || row.name || row.question_ar)) || L('هذا العنصر', 'cet élément'));
    }
    if (parts[0] === 'delete-inquiry') return removeRow('inquiries', parts[1], L('هذا الطلب', 'cette demande'));
    if (action === 'export-json') return exportJson();
    if (action === 'export-csv') return exportCsv();
    if (action === 'import-catalog') return importCurriculumCatalog();
    if (action === 'import-schedule') return importScheduleTemplate();
  }

  function resetToAuth(errorMessage) {
    activeUserId = null;
    if (realtimeChannel) {
      client.removeChannel(realtimeChannel);
      realtimeChannel = null;
    }
    dashboard.hidden = true;
    authScreen.hidden = false;
    setSync(L('غير متصل', 'Déconnecté'), true);
    if (errorMessage) document.getElementById('auth-error').textContent = errorMessage;
  }

  async function startDashboard(session) {
    const user = session && session.user;
    if (!user) { resetToAuth(); return; }
    // Avoid wiping unsaved form edits on token refresh for the same user
    if (activeUserId === user.id && !dashboard.hidden) return;

    let isAdmin = false;
    try {
      isAdmin = await verifyAdminAccess(user);
    } catch (error) {
      fail(error, L('تعذّر التحقق من صلاحيات المسؤول', 'Impossible de vérifier les droits administrateur'));
      await client.auth.signOut().catch(function () { /* ignore */ });
      resetToAuth(t('unauthorized'));
      return;
    }
    if (!isAdmin) {
      await client.auth.signOut().catch(function () { /* ignore */ });
      resetToAuth(t('unauthorized'));
      return;
    }

    activeUserId = user.id;
    document.getElementById('auth-error').textContent = '';
    authScreen.hidden = true;
    dashboard.hidden = false;
    document.getElementById('user-email').textContent = user.email || t('admin_fallback');
    setSync(L('متصل · مباشر', 'Connecté · temps réel'));
    renderView(currentView);

    if (realtimeChannel) client.removeChannel(realtimeChannel);
    realtimeChannel = client.channel('admin-live-updates')
      .on('postgres_changes', { event: '*', schema: 'public' }, function () {
        clearTimeout(realtimeTimer);
        realtimeTimer = setTimeout(function () {
          if (currentView === 'overview') loadOverviewData();
          else if (currentView === 'inquiries') loadInquiries();
          else if (tableDefinitions[currentView]) {
            const filterEl = document.getElementById('active-filter');
            const searchEl = document.getElementById('table-search');
            const levelEl = document.getElementById('level-filter');
            refreshList(currentView, filterEl ? filterEl.value : 'all', searchEl ? searchEl.value : '', levelEl ? levelEl.value : 'all');
          }
        }, 300);
      }).subscribe();
  }

  async function start() {
    applyUiLanguage(uiLang);
    if (!configured) {
      document.getElementById('config-warning').hidden = false;
      setSync(L('الإعداد مطلوب', 'Configuration requise'), true);
      return;
    }
    setSync(L('جارٍ التحقق…', 'Vérification de la session…'));
    const result = await client.auth.getSession();
    if (result.error) {
      fail(result.error, L('تعذّر التحقق من الجلسة', 'Impossible de vérifier la session'));
      setSync(L('خطأ في الاتصال', 'Erreur de connexion'), true);
      return;
    }
    if (result.data.session) await startDashboard(result.data.session);
    else setSync(L('غير متصل', 'Déconnecté'), true);

    client.auth.onAuthStateChange(function (event, session) {
      if (event === 'SIGNED_OUT' || !session) {
        resetToAuth();
        return;
      }
      if (event === 'TOKEN_REFRESHED' && activeUserId === session.user.id) return;
      startDashboard(session);
    });
  }

  document.getElementById('login-form').addEventListener('submit', async function (event) {
    event.preventDefault();
    if (!client) return;
    const errorBox = document.getElementById('auth-error');
    const button = document.getElementById('login-button');
    errorBox.textContent = '';
    button.disabled = true;
    try {
      const result = await client.auth.signInWithPassword({
        email: document.getElementById('admin-email').value.trim(),
        password: document.getElementById('admin-password').value
      });
      if (result.error) throw result.error;
    } catch (error) {
      console.error('Admin sign-in failed:', error.message);
      errorBox.textContent = L(
        'تم رفض الدخول. تحقق من البريد الإلكتروني وكلمة المرور وصلاحيات المسؤول.',
        'Connexion refusée. Vérifiez vos identifiants et l’accès administrateur.'
      );
    } finally {
      button.disabled = false;
    }
  });

  document.getElementById('logout-button').addEventListener('click', async function () {
    try {
      const result = await client.auth.signOut();
      if (result.error) throw result.error;
    } catch (error) {
      fail(error, L('تعذّر تسجيل الخروج', 'Impossible de fermer la session'));
    }
  });

  ['auth-lang-toggle', 'admin-lang-toggle'].forEach(function (id) {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener('click', function () {
      applyUiLanguage(uiLang === 'ar' ? 'fr' : 'ar');
    });
  });

  document.getElementById('side-nav').addEventListener('click', function (event) {
    const button = event.target.closest('[data-view]');
    if (button) {
      renderView(button.dataset.view);
      document.getElementById('sidebar').classList.remove('open');
    }
  });

  document.getElementById('content-area').addEventListener('click', function (event) {
    const action = event.target.closest('[data-action]');
    if (action) handleAction(action.dataset.action).catch(function (error) { fail(error, L('تعذّر تنفيذ العملية', 'Action impossible')); });
    const viewLink = event.target.closest('[data-view-link]');
    if (viewLink) renderView(viewLink.dataset.viewLink);
  });

  document.getElementById('sidebar-toggle').addEventListener('click', function () {
    document.getElementById('sidebar').classList.toggle('open');
  });

  document.getElementById('modal-close').addEventListener('click', closeEditor);
  document.getElementById('modal-cancel').addEventListener('click', closeEditor);
  modal.addEventListener('click', function (event) { if (event.target === modal) closeEditor(); });
  modalForm.addEventListener('submit', saveEditor);

  document.getElementById('confirm-close').addEventListener('click', function () { resolveConfirm(false); });
  document.getElementById('confirm-cancel').addEventListener('click', function () { resolveConfirm(false); });
  document.getElementById('confirm-ok').addEventListener('click', function () { resolveConfirm(true); });
  confirmBackdrop.addEventListener('click', function (event) { if (event.target === confirmBackdrop) resolveConfirm(false); });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      if (!confirmBackdrop.hidden) resolveConfirm(false);
      else if (!modal.hidden) closeEditor();
    }
  });

  start().catch(function (error) {
    fail(error, L('تعذّر تشغيل لوحة الإدارة', 'Impossible de démarrer le tableau de bord'));
  });
})();

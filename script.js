// ===== Oussama Rent Car - JavaScript Main File =====
// Version: 2.0.0 with Full Language Support

// ===== Global Variables =====
let currentLanguage = 'ar';
let currentFilter = 'all';
let currentSort = 'price-asc';
let isListView = false;
let cars = [];

// ===== Language System =====
const languageManager = {
    translations: {
        ar: {
            // Brand & Navigation
            brand_name: 'Oussama Rent Car',
            nav_home: 'الرئيسية',
            nav_cars: 'السيارات',
            nav_about: 'من نحن',
            nav_contact: 'اتصل بنا',
            nav_testimonials: 'تقييمات',
            
            // Hero Section
            hero_badge: 'تجربة فاخرة',
            hero_title: 'عِش الفخامة في كل رحلة',
            hero_subtitle: 'تأجير سيارات فاخرة للرحلات التجارية، العائلية والمناسبات الخاصة. أفضل الأسعار مع خدمة 24/7.',
            hero_btn_browse: 'تصفح السيارات',
            hero_btn_quick: 'حجز سريع',
            
            // Quick Booking
            quick_booking_title: 'حجز سريع',
            
            // Forms
            form_full_name: 'الاسم الكامل',
            form_phone: 'رقم الهاتف',
            form_location: 'الموقع',
            form_car_type: 'نوع السيارة',
            form_pickup_date: 'تاريخ الاستلام',
            form_return_date: 'تاريخ الإرجاع',
            form_email: 'البريد الإلكتروني (اختياري)',
            form_notes: 'ملاحظات (اختياري)',
            form_requested_car: 'السيارة المطلوبة',
            form_message: 'رسالتك / طلبات خاصة',
            form_booking_request: 'أرسل طلب حجز',
            
            // Placeholders
            placeholder_full_name: 'أدخل اسمك الكامل',
            placeholder_phone: 'مثال: 0551234567',
            placeholder_email: 'example@email.com',
            placeholder_notes: 'أي طلبات خاصة...',
            placeholder_message: 'أي طلبات خاصة أو معلومات إضافية...',
            placeholder_newsletter: 'بريدك الإلكتروني',
            
            // Locations
            location_algiers: 'الجزائر العاصمة',
            location_oran: 'وهران',
            location_constantine: 'قسنطينة',
            location_annaba: 'عنابة',
            
            // Car Types
            car_type_all: 'جميع الأنواع',
            car_type_economy: 'اقتصادية',
            car_type_suv: 'دفع رباعي',
            car_type_luxury: 'فاخرة',
            
            // Stats
            stat_cars: 'سيارة فاخرة',
            stat_clients: 'عملاء راضون',
            stat_locations: 'موقع في الجزائر',
            
            // Features
            feature_insurance: 'تأمين شامل',
            feature_insurance_desc: 'تغطية كاملة بدون قلق',
            feature_support: 'دعم 24/7',
            feature_support_desc: 'خدمة عملاء على مدار الساعة',
            feature_fleet: 'تحديث مستمر',
            feature_fleet_desc: 'أسطول حديث ومجدد',
            feature_quality: 'جودة مضمونة',
            feature_quality_desc: 'سياراتنا تمر بفحوصات دورية للتأكد من سلامتها',
            feature_flexibility: 'مرونة في المواعيد',
            feature_flexibility_desc: 'استلام وتسليم السيارة في الوقت الذي يناسبك',
            feature_coverage: 'تأمين شامل',
            feature_coverage_desc: 'تغطية تأمينية كاملة لرحلة آمنة بلا قلق',
            feature_support2: 'دعم متواصل',
            feature_support2_desc: 'فريق دعم فني وإداري متاح 24/7',
            
            // Cars Section
            cars_badge: 'أسطولنا',
            cars_title: 'سياراتنا الفاخرة',
            cars_subtitle: 'اختر من بين مجموعة متنوعة من السيارات الفاخرة والمريحة',
            filter_all: 'الكل',
            filter_economy: 'اقتصادية',
            filter_suv: 'دفع رباعي',
            filter_luxury: 'فاخرة',
            filter_available: 'متاحة الآن',
            
            // Sort
            sort_by: 'ترتيب حسب:',
            sort_price_asc: 'السعر (منخفض إلى مرتفع)',
            sort_price_desc: 'السعر (مرتفع إلى منخفض)',
            sort_name_asc: 'الاسم (أ-ي)',
            sort_name_desc: 'الاسم (ي-أ)',
            sort_newest: 'الأحدث أولاً',
            
            // Loading & Empty States
            loading: 'جاري تحميل السيارات...',
            no_cars_title: 'لا توجد سيارات متطابقة',
            no_cars_desc: 'حاول تغيير عوامل التصفية أو العودة لاحقاً',
            btn_reset: 'إعادة تعيين الفلاتر',
            
            // About Section
            about_badge: 'من نحن',
            about_title: 'Oussama Rent Car: خبرة وفخامة',
            about_p1: 'Oussama Rent Car هي وكالة تأجير سيارات فاخرة مقرها في الجزائر، نقدم حلول نقل راقية تجمع بين الراحة، الأمان والأناقة.',
            about_p2: 'مع سنوات من الخبرة، نحن نتفهم احتياجات عملائنا ونسعى لتقديم تجربة استثنائية تبدأ من الحجز وتنتهي بتسليم السيارة.',
            years: 'سنوات',
            experience_text: 'خبرة في تأجير السيارات الفاخرة',
            
            // Buttons
            btn_book_now: 'احجز الآن',
            btn_call_us: 'اتصل بنا',
            btn_search_cars: 'بحث عن سيارات متاحة',
            btn_whatsapp: 'واتساب',
            btn_call_now: 'اتصل الآن',
            btn_quick_booking: 'حجز سريع',
            btn_send_request: 'إرسال طلب الحجز',
            btn_view_all: 'عرض جميع المواقع',
            
            // Testimonials
            testimonials_badge: 'تقييمات العملاء',
            testimonials_title: 'ماذا يقول عملاؤنا',
            testimonials_subtitle: 'ثقة عملائنا هي شهادة نجاحنا',
            testimonial_1: 'خدمة ممتازة وسيارات فاخرة. استأجرت سيارة مرسيدس لمدة أسبوع وكانت التجربة رائعة. فريق العمل محترف جداً.',
            testimonial_2: 'تجربة جيدة جداً، السيارات نظيفة والخدمة سريعة. أنصح بتجربة Oussama Rent Car لأي شخص يبحث عن سيارات فاخرة.',
            testimonial_3: 'أفضل وكالة لتأجير السيارات في الجزائر. السيارات جديدة تماماً والخدمة 24/7. شكراً لفريق العمل المميز.',
            client_1_name: 'محمد العمري',
            client_1_position: 'رجل أعمال - الجزائر العاصمة',
            client_2_name: 'سارة بوعزة',
            client_2_position: 'موظفة - وهران',
            client_3_name: 'خالد زواوي',
            client_3_position: 'طبيب - قسنطينة',
            
            // Contact Section
            contact_badge: 'تواصل معنا',
            contact_title: 'احجز رحلتك الآن',
            contact_subtitle: 'تواصل معنا للحجز أو الاستفسار عن توفر السيارات',
            contact_info: 'معلومات الاتصال',
            contact_phone: 'الهاتف',
            contact_whatsapp: 'واتساب',
            contact_email: 'البريد الإلكتروني',
            contact_address: 'العنوان',
            contact_hours: 'ساعات العمل',
            contact_whatsapp: 'واتساب',
            whatsapp_start: 'ابدأ محادثة',
            main_address: 'الجزائر العاصمة، الجزائر',
            working_hours: 'الأحد - الخميس: 8 صباحاً - 10 مساءً\nالجمعة - السبت: 9 صباحاً - 8 مساءً',
            follow_us: 'تابعنا على',
            quick_contact: 'تواصل فوري',
            form_subtitle: 'املأ النموذج وسنتواصل معك خلال 24 ساعة',
            select_car: 'اختر سيارة (اختياري)',
            form_terms_note: 'بالضغط على "إرسال" فإنك توافق على',
            terms_of_service: 'شروط الخدمة',
            and: 'و',
            privacy_policy: 'سياسة الخصوصية',
            our_locations: 'مواقعنا في الجزائر',
            locations_desc: 'نحن موجودون في 10+ مواقع عبر الجزائر',
            interactive_map: 'خريطة تفاعلية',
            map_desc: 'تعرض مواقع فروعنا في جميع أنحاء الجزائر',
            main_branch: 'المقر الرئيسي',
            oran_branch: 'فرع وهران',
            constantine_branch: 'فرع قسنطينة',
            
            // Footer
            footer_tagline: 'تأجير سيارات فاخرة',
            footer_description: 'وكالة تأجير سيارات فاخرة في الجزائر، نقدم حلول نقل راقية تجمع بين الراحة، الأمان والأناقة.',
            quick_links: 'روابط سريعة',
            our_services: 'خدماتنا',
            service_luxury: 'تأجير سيارات فاخرة',
            service_suv: 'تأجير سيارات دفع رباعي',
            service_economy: 'تأجير سيارات اقتصادية',
            service_long_term: 'تأجير طويل الأمد',
            service_corporate: 'تأجير للشركات',
            newsletter: 'اشترك في النشرة البريدية',
            footer_rights: 'جميع الحقوق محفوظة.',
            cookie_policy: 'سياسة ملفات التعريف',
            sitemap: 'خريطة الموقع',
            accepted_payments: 'طرق الدفع المقبولة:',
            contact_us: 'تواصل معنا',
            
            // Modals
            modal_booking_title: 'إتمام الحجز',
            modal_confirmation_title: 'تأكيد الحجز',
            car_details_title: 'تفاصيل السيارة'
        },
        
        fr: {
            // Brand & Navigation
            brand_name: 'Oussama Rent Car',
            nav_home: 'Accueil',
            nav_cars: 'Voitures',
            nav_about: 'À propos',
            nav_contact: 'Contact',
            nav_testimonials: 'Témoignages',
            
            // Hero Section
            hero_badge: 'Expérience de luxe',
            hero_title: 'Vivez le luxe à chaque voyage',
            hero_subtitle: 'Location de voitures de luxe pour voyages d\'affaires, familiaux et occasions spéciales. Meilleurs prix avec service 24/7.',
            hero_btn_browse: 'Parcourir les voitures',
            hero_btn_quick: 'Réservation rapide',
            
            // Quick Booking
            quick_booking_title: 'Réservation rapide',
            
            // Forms
            form_full_name: 'Nom complet',
            form_phone: 'Numéro de téléphone',
            form_location: 'Localisation',
            form_car_type: 'Type de voiture',
            form_pickup_date: 'Date de prise en charge',
            form_return_date: 'Date de retour',
            form_email: 'E-mail (optionnel)',
            form_notes: 'Remarques (optionnel)',
            form_requested_car: 'Voiture demandée',
            form_message: 'Votre message / Demandes spéciales',
            form_booking_request: 'Envoyer une demande de réservation',
            
            // Placeholders
            placeholder_full_name: 'Entrez votre nom complet',
            placeholder_phone: 'Exemple: 0551234567',
            placeholder_email: 'exemple@email.com',
            placeholder_notes: 'Toute demande spéciale...',
            placeholder_message: 'Toute demande spéciale ou information supplémentaire...',
            placeholder_newsletter: 'Votre e-mail',
            
            // Locations
            location_algiers: 'Alger Centre',
            location_oran: 'Oran',
            location_constantine: 'Constantine',
            location_annaba: 'Annaba',
            
            // Car Types
            car_type_all: 'Tous types',
            car_type_economy: 'Économique',
            car_type_suv: 'SUV',
            car_type_luxury: 'Luxe',
            
            // Stats
            stat_cars: 'Voitures de luxe',
            stat_clients: 'Clients satisfaits',
            stat_locations: 'Emplacements en Algérie',
            
            // Features
            feature_insurance: 'Assurance complète',
            feature_insurance_desc: 'Couverture complète sans souci',
            feature_support: 'Support 24/7',
            feature_support_desc: 'Service client 24h/24 et 7j/7',
            feature_fleet: 'Mise à jour continue',
            feature_fleet_desc: 'Flotte moderne et renouvelée',
            feature_quality: 'Qualité garantie',
            feature_quality_desc: 'Nos voitures passent des inspections régulières',
            feature_flexibility: 'Flexibilité horaire',
            feature_flexibility_desc: 'Prise en charge et retour à l\'heure qui vous convient',
            feature_coverage: 'Assurance complète',
            feature_coverage_desc: 'Couverture d\'assurance complète pour un voyage sans souci',
            feature_support2: 'Support continu',
            feature_support2_desc: 'Équipe de support technique et administratif disponible 24/7',
            
            // Cars Section
            cars_badge: 'Notre flotte',
            cars_title: 'Nos voitures de luxe',
            cars_subtitle: 'Choisissez parmi une variété de voitures luxueuses et confortables',
            filter_all: 'Tout',
            filter_economy: 'Économique',
            filter_suv: 'SUV',
            filter_luxury: 'Luxe',
            filter_available: 'Disponible maintenant',
            
            // Sort
            sort_by: 'Trier par:',
            sort_price_asc: 'Prix (bas à élevé)',
            sort_price_desc: 'Prix (élevé à bas)',
            sort_name_asc: 'Nom (A-Z)',
            sort_name_desc: 'Nom (Z-A)',
            sort_newest: 'Plus récent d\'abord',
            
            // Loading & Empty States
            loading: 'Chargement des voitures...',
            no_cars_title: 'Aucune voiture correspondante',
            no_cars_desc: 'Essayez de changer les filtres ou revenez plus tard',
            btn_reset: 'Réinitialiser les filtres',
            
            // About Section
            about_badge: 'À propos',
            about_title: 'Oussama Rent Car: Expérience et Luxe',
            about_p1: 'Oussama Rent Car est une agence de location de voitures de luxe basée en Algérie, offrant des solutions de transport raffinées alliant confort, sécurité et élégance.',
            about_p2: 'Avec des années d\'expérience, nous comprenons les besoins de nos clients et visons à offrir une expérience exceptionnelle qui commence par la réservation et se termine par la remise du véhicule.',
            years: 'ans',
            experience_text: 'Années d\'expérience en location de voitures de luxe',
            
            // Buttons
            btn_book_now: 'Réserver maintenant',
            btn_call_us: 'Nous appeler',
            btn_search_cars: 'Rechercher des voitures disponibles',
            btn_whatsapp: 'WhatsApp',
            btn_call_now: 'Appeler maintenant',
            btn_quick_booking: 'Réservation rapide',
            btn_send_request: 'Envoyer la demande',
            btn_view_all: 'Voir tous les emplacements',
            
            // Testimonials
            testimonials_badge: 'Témoignages clients',
            testimonials_title: 'Ce que disent nos clients',
            testimonials_subtitle: 'La confiance de nos clients est le témoignage de notre succès',
            testimonial_1: 'Service excellent et voitures de luxe. J\'ai loué une Mercedes pour une semaine et l\'expérience était excellente. L\'équipe est très professionnelle.',
            testimonial_2: 'Très bonne expérience, voitures propres et service rapide. Je recommande Oussama Rent Car à toute personne cherchant des voitures de luxe.',
            testimonial_3: 'La meilleure agence de location de voitures en Algérie. Les voitures sont toutes neuves et le service est 24/7. Merci à l\'équipe exceptionnelle.',
            client_1_name: 'Mohamed El Amri',
            client_1_position: 'Homme d\'affaires - Alger Centre',
            client_2_name: 'Sarah Bouazza',
            client_2_position: 'Employée - Oran',
            client_3_name: 'Khaled Zwaoui',
            client_3_position: 'Médecin - Constantine',
            
            // Contact Section
            contact_badge: 'Contactez-nous',
            contact_title: 'Réservez votre voyage maintenant',
            contact_subtitle: 'Contactez-nous pour réserver ou vous renseigner sur la disponibilité des voitures',
            contact_info: 'Informations de contact',
            contact_phone: 'Téléphone',
            contact_whatsapp: 'WhatsApp',
            contact_email: 'E-mail',
            contact_address: 'Adresse',
            contact_hours: 'Heures d\'ouverture',
            whatsapp_start: 'Démarrer la conversation',
            main_address: 'Alger Centre, Algérie',
            working_hours: 'Dimanche - Jeudi: 8h - 22h\nVendredi - Samedi: 9h - 20h',
            follow_us: 'Suivez-nous sur',
            quick_contact: 'Contact rapide',
            form_subtitle: 'Remplissez le formulaire et nous vous contacterons dans les 24 heures',
            select_car: 'Choisir une voiture (optionnel)',
            form_terms_note: 'En cliquant sur "Envoyer", vous acceptez nos',
            terms_of_service: 'Conditions d\'utilisation',
            and: 'et',
            privacy_policy: 'Politique de confidentialité',
            our_locations: 'Nos emplacements en Algérie',
            locations_desc: 'Nous sommes présents dans 10+ emplacements à travers l\'Algérie',
            interactive_map: 'Carte interactive',
            map_desc: 'Affiche les emplacements de nos succursales à travers l\'Algérie',
            main_branch: 'Siège principal',
            oran_branch: 'Succursale d\'Oran',
            constantine_branch: 'Succursale de Constantine',
            
            // Footer
            footer_tagline: 'Location de voitures de luxe',
            footer_description: 'Agence de location de voitures de luxe en Algérie, offrant des solutions de transport raffinées alliant confort, sécurité et élégance.',
            quick_links: 'Liens rapides',
            our_services: 'Nos services',
            service_luxury: 'Location de voitures de luxe',
            service_suv: 'Location de SUV',
            service_economy: 'Location de voitures économiques',
            service_long_term: 'Location à long terme',
            service_corporate: 'Location pour entreprises',
            newsletter: 'Abonnez-vous à notre newsletter',
            footer_rights: 'Tous droits réservés.',
            cookie_policy: 'Politique des cookies',
            sitemap: 'Plan du site',
            accepted_payments: 'Moyens de paiement acceptés:',
            contact_us: 'Contactez-nous',
            
            // Modals
            modal_booking_title: 'Finaliser la réservation',
            modal_confirmation_title: 'Confirmation de réservation',
            car_details_title: 'Détails de la voiture'
        },
        
        en: {
            // Brand & Navigation
            brand_name: 'Oussama Rent Car',
            nav_home: 'Home',
            nav_cars: 'Cars',
            nav_about: 'About Us',
            nav_contact: 'Contact',
            nav_testimonials: 'Testimonials',
            
            // Hero Section
            hero_badge: 'Luxury Experience',
            hero_title: 'Experience Luxury in Every Journey',
            hero_subtitle: 'Luxury car rentals for business trips, family vacations, and special occasions. Best prices with 24/7 service.',
            hero_btn_browse: 'Browse Cars',
            hero_btn_quick: 'Quick Booking',
            
            // Quick Booking
            quick_booking_title: 'Quick Booking',
            
            // Forms
            form_full_name: 'Full Name',
            form_phone: 'Phone Number',
            form_location: 'Location',
            form_car_type: 'Car Type',
            form_pickup_date: 'Pickup Date',
            form_return_date: 'Return Date',
            form_email: 'Email (optional)',
            form_notes: 'Notes (optional)',
            form_requested_car: 'Requested Car',
            form_message: 'Your Message / Special Requests',
            form_booking_request: 'Send Booking Request',
            
            // Placeholders
            placeholder_full_name: 'Enter your full name',
            placeholder_phone: 'Example: 0551234567',
            placeholder_email: 'example@email.com',
            placeholder_notes: 'Any special requests...',
            placeholder_message: 'Any special requests or additional information...',
            placeholder_newsletter: 'Your email',
            
            // Locations
            location_algiers: 'Algiers Center',
            location_oran: 'Oran',
            location_constantine: 'Constantine',
            location_annaba: 'Annaba',
            
            // Car Types
            car_type_all: 'All Types',
            car_type_economy: 'Economy',
            car_type_suv: 'SUV',
            car_type_luxury: 'Luxury',
            
            // Stats
            stat_cars: 'Luxury Cars',
            stat_clients: 'Satisfied Clients',
            stat_locations: 'Locations in Algeria',
            
            // Features
            feature_insurance: 'Full Insurance',
            feature_insurance_desc: 'Complete coverage without worry',
            feature_support: '24/7 Support',
            feature_support_desc: '24/7 customer service',
            feature_fleet: 'Continuous Update',
            feature_fleet_desc: 'Modern and renewed fleet',
            feature_quality: 'Guaranteed Quality',
            feature_quality_desc: 'Our cars undergo regular inspections',
            feature_flexibility: 'Schedule Flexibility',
            feature_flexibility_desc: 'Pickup and return at your convenience',
            feature_coverage: 'Full Coverage',
            feature_coverage_desc: 'Complete insurance coverage for a worry-free trip',
            feature_support2: 'Continuous Support',
            feature_support2_desc: 'Technical and administrative support team available 24/7',
            
            // Cars Section
            cars_badge: 'Our Fleet',
            cars_title: 'Our Luxury Cars',
            cars_subtitle: 'Choose from a variety of luxurious and comfortable vehicles',
            filter_all: 'All',
            filter_economy: 'Economy',
            filter_suv: 'SUV',
            filter_luxury: 'Luxury',
            filter_available: 'Available Now',
            
            // Sort
            sort_by: 'Sort by:',
            sort_price_asc: 'Price (low to high)',
            sort_price_desc: 'Price (high to low)',
            sort_name_asc: 'Name (A-Z)',
            sort_name_desc: 'Name (Z-A)',
            sort_newest: 'Newest First',
            
            // Loading & Empty States
            loading: 'Loading cars...',
            no_cars_title: 'No matching cars',
            no_cars_desc: 'Try changing filters or come back later',
            btn_reset: 'Reset Filters',
            
            // About Section
            about_badge: 'About Us',
            about_title: 'Oussama Rent Car: Experience and Luxury',
            about_p1: 'Oussama Rent Car is a luxury car rental agency based in Algeria, offering refined transportation solutions that combine comfort, safety, and elegance.',
            about_p2: 'With years of experience, we understand our clients\' needs and aim to provide an exceptional experience that starts with booking and ends with vehicle return.',
            years: 'years',
            experience_text: 'Years of experience in luxury car rental',
            
            // Buttons
            btn_book_now: 'Book Now',
            btn_call_us: 'Call Us',
            btn_search_cars: 'Search Available Cars',
            btn_whatsapp: 'WhatsApp',
            btn_call_now: 'Call Now',
            btn_quick_booking: 'Quick Booking',
            btn_send_request: 'Send Request',
            btn_view_all: 'View All Locations',
            
            // Testimonials
            testimonials_badge: 'Customer Testimonials',
            testimonials_title: 'What Our Customers Say',
            testimonials_subtitle: 'Our customers\' trust is the testimony of our success',
            testimonial_1: 'Excellent service and luxury cars. I rented a Mercedes for a week and the experience was excellent. The team is very professional.',
            testimonial_2: 'Very good experience, clean cars and fast service. I recommend Oussama Rent Car to anyone looking for luxury cars.',
            testimonial_3: 'The best car rental agency in Algeria. The cars are brand new and the service is 24/7. Thanks to the exceptional team.',
            client_1_name: 'Mohamed El Amri',
            client_1_position: 'Businessman - Algiers Center',
            client_2_name: 'Sarah Bouazza',
            client_2_position: 'Employee - Oran',
            client_3_name: 'Khaled Zwaoui',
            client_3_position: 'Doctor - Constantine',
            
            // Contact Section
            contact_badge: 'Contact Us',
            contact_title: 'Book Your Journey Now',
            contact_subtitle: 'Contact us to book or inquire about car availability',
            contact_info: 'Contact Information',
            contact_phone: 'Phone',
            contact_whatsapp: 'WhatsApp',
            contact_email: 'Email',
            contact_address: 'Address',
            contact_hours: 'Working Hours',
            whatsapp_start: 'Start Conversation',
            main_address: 'Algiers Center, Algeria',
            working_hours: 'Sunday - Thursday: 8 AM - 10 PM\nFriday - Saturday: 9 AM - 8 PM',
            follow_us: 'Follow Us',
            quick_contact: 'Quick Contact',
            form_subtitle: 'Fill out the form and we\'ll contact you within 24 hours',
            select_car: 'Choose a car (optional)',
            form_terms_note: 'By clicking "Send", you agree to our',
            terms_of_service: 'Terms of Service',
            and: 'and',
            privacy_policy: 'Privacy Policy',
            our_locations: 'Our Locations in Algeria',
            locations_desc: 'We are present in 10+ locations across Algeria',
            interactive_map: 'Interactive Map',
            map_desc: 'Displays our branch locations across Algeria',
            main_branch: 'Main Branch',
            oran_branch: 'Oran Branch',
            constantine_branch: 'Constantine Branch',
            
            // Footer
            footer_tagline: 'Luxury Car Rental',
            footer_description: 'Luxury car rental agency in Algeria, offering refined transportation solutions that combine comfort, safety, and elegance.',
            quick_links: 'Quick Links',
            our_services: 'Our Services',
            service_luxury: 'Luxury Car Rental',
            service_suv: 'SUV Rental',
            service_economy: 'Economy Car Rental',
            service_long_term: 'Long Term Rental',
            service_corporate: 'Corporate Rental',
            newsletter: 'Subscribe to Newsletter',
            footer_rights: 'All rights reserved.',
            cookie_policy: 'Cookie Policy',
            sitemap: 'Sitemap',
            accepted_payments: 'Accepted Payment Methods:',
            contact_us: 'Contact Us',
            
            // Modals
            modal_booking_title: 'Complete Booking',
            modal_confirmation_title: 'Booking Confirmation',
            car_details_title: 'Car Details'
        }
    },
    
    // Set language
    setLanguage(lang) {
        if (!this.translations[lang]) return;
        
        currentLanguage = lang;
        localStorage.setItem('oussama_language', lang);
        
        // Update HTML attributes
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
        
        // Update all elements with data-i18n
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (this.translations[lang][key]) {
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.placeholder = this.translations[lang][key];
                } else {
                    element.textContent = this.translations[lang][key];
                }
            }
        });
        
        // Update elements with data-i18n-placeholder
        document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
            const key = element.getAttribute('data-i18n-placeholder');
            if (this.translations[lang][key]) {
                element.placeholder = this.translations[lang][key];
            }
        });
        
        // Update options in selects
        document.querySelectorAll('option[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (this.translations[lang][key]) {
                element.textContent = this.translations[lang][key];
            }
        });
        
        // Update language buttons
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.lang === lang);
        });
        
        // Re-render dynamic content (car cards use translated strings)
        if (typeof carManager !== 'undefined' && carManager.cars && carManager.cars.length > 0) {
            carManager.renderCars();
        }
        
        // Show notification
        const langNames = { ar: 'العربية', fr: 'Français', en: 'English' };
        this.showToast(`🌐 ${langNames[lang] || lang}`, 'success');
    },
    
    // Get current translation
    t(key) {
        return this.translations[currentLanguage][key] || key;
    },
    
    // Initialize language
    init() {
        const savedLang = localStorage.getItem('oussama_language');
        const browserLang = navigator.language.split('-')[0];
        const defaultLang = ['ar', 'fr', 'en'].includes(browserLang) ? browserLang : 'ar';
        
        this.setLanguage(savedLang || defaultLang);
    },
    
    // Show toast notification
    showToast(message, type = 'info') {
        const toast = document.getElementById('toast');
        if (!toast) return;
        
        const toastMessage = toast.querySelector('.toast-message');
        const toastIcon = toast.querySelector('.toast-icon');
        
        toastMessage.textContent = message;
        toast.className = `toast ${type}`;
        
        // Set icon based on type
        const icons = {
            success: 'fas fa-check-circle',
            error: 'fas fa-exclamation-circle',
            warning: 'fas fa-exclamation-triangle',
            info: 'fas fa-info-circle'
        };
        
        toastIcon.className = `toast-icon ${icons[type] || icons.info}`;
        toast.classList.add('show');
        
        // Auto hide after 5 seconds
        setTimeout(() => {
            toast.classList.remove('show');
        }, 5000);
    }
};

// ===== UI Manager =====
const ui = {
    // Initialize UI components
    init() {
        this.initDateInputs();
        this.initCarSlider();
        this.initStatsCounter();
        this.initEventListeners();
    },
    
    // Initialize date inputs
    initDateInputs() {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        
        const formatDate = (date) => {
            return date.toISOString().split('T')[0];
        };
        
        // Set min dates for all date inputs
        document.querySelectorAll('input[type="date"]').forEach(input => {
            input.min = formatDate(today);
        });
        
        // Set default values
        const pickupInputs = document.querySelectorAll('[id*="pickup-date"], [name*="pickup"]');
        const returnInputs = document.querySelectorAll('[id*="return-date"], [name*="return"]');
        
        pickupInputs.forEach(input => {
            if (input && !input.value) input.value = formatDate(today);
        });
        
        returnInputs.forEach(input => {
            if (input && !input.value) input.value = formatDate(tomorrow);
        });
        
        // Update return date min when pickup date changes
        document.querySelectorAll('input[type="date"][id*="pickup"]').forEach(pickupInput => {
            pickupInput.addEventListener('change', function() {
                const returnId = this.id.replace('pickup', 'return');
                const returnInput = document.getElementById(returnId);
                if (returnInput) {
                    returnInput.min = this.value;
                    if (returnInput.value && returnInput.value < this.value) {
                        returnInput.value = this.value;
                    }
                }
            });
        });
    },
    
    // Initialize car slider
    initCarSlider() {
        const carSlider = document.querySelector('.car-slider');
        if (!carSlider) return;
        
        const slides = carSlider.querySelectorAll('.car-slide');
        let currentSlide = 0;
        
        function showSlide(index) {
            slides.forEach((slide, i) => {
                slide.classList.toggle('active', i === index);
            });
        }
        
        function nextSlide() {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        }
        
        function prevSlide() {
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            showSlide(currentSlide);
        }
        
        // Auto slide every 5 seconds
        let slideInterval = setInterval(nextSlide, 5000);
        
        // Pause on hover
        carSlider.addEventListener('mouseenter', () => {
            clearInterval(slideInterval);
        });
        
        carSlider.addEventListener('mouseleave', () => {
            slideInterval = setInterval(nextSlide, 5000);
        });
        
        // Navigation buttons
        const sliderNext = carSlider.querySelector('.slider-next');
        const sliderPrev = carSlider.querySelector('.slider-prev');
        
        if (sliderNext) {
            sliderNext.addEventListener('click', (e) => {
                e.stopPropagation();
                nextSlide();
                clearInterval(slideInterval);
                slideInterval = setInterval(nextSlide, 5000);
            });
        }
        
        if (sliderPrev) {
            sliderPrev.addEventListener('click', (e) => {
                e.stopPropagation();
                prevSlide();
                clearInterval(slideInterval);
                slideInterval = setInterval(nextSlide, 5000);
            });
        }
    },
    
    // Update hero stats counter
    initStatsCounter() {
        const statNumbers = document.querySelectorAll('.stat-number');
        
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-count'));
            const increment = target / 100;
            let current = 0;
            
            const updateCounter = () => {
                if (current < target) {
                    current += increment;
                    stat.textContent = Math.floor(current);
                    setTimeout(updateCounter, 20);
                } else {
                    stat.textContent = target;
                }
            };
            
            // Start counter when in view
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        updateCounter();
                        observer.unobserve(entry.target);
                    }
                });
            });
            
            observer.observe(stat.parentElement);
        });
    },
    
    // Initialize event listeners
    initEventListeners() {
        // Language switcher
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const lang = btn.dataset.lang;
                languageManager.setLanguage(lang);
            });
        });
        
        // Mobile menu
        const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
        const navLinks = document.querySelector('.nav-links');
        
        if (mobileMenuBtn && navLinks) {
            mobileMenuBtn.addEventListener('click', () => {
                navLinks.classList.toggle('active');
                mobileMenuBtn.innerHTML = navLinks.classList.contains('active') 
                    ? '<i class="fas fa-times"></i>'
                    : '<i class="fas fa-bars"></i>';
            });
        }
        
        // Quick booking toggle
        const quickBookingBtn = document.getElementById('quick-booking-btn');
        const quickBookingCard = document.getElementById('quick-booking-card');
        const closeQuickBooking = document.querySelector('.close-quick-booking');
        
        if (quickBookingBtn && quickBookingCard) {
            quickBookingBtn.addEventListener('click', () => {
                quickBookingCard.classList.toggle('show');
            });
        }
        
        if (closeQuickBooking && quickBookingCard) {
            closeQuickBooking.addEventListener('click', () => {
                quickBookingCard.classList.remove('show');
            });
        }
        
        // Filter tabs
        document.querySelectorAll('.filter-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                // Update active tab
                document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                
                // Filter cars
                currentFilter = tab.dataset.filter;
                carManager.renderCars();
            });
        });
        
        // Sort dropdown
        const sortBtn = document.querySelector('.sort-btn');
        const sortDropdown = document.querySelector('.sort-dropdown-menu');
        
        if (sortBtn && sortDropdown) {
            sortBtn.addEventListener('click', () => {
                sortDropdown.classList.toggle('show');
            });
            
            // Close dropdown when clicking outside
            document.addEventListener('click', (e) => {
                if (!e.target.closest('.sort-dropdown')) {
                    sortDropdown.classList.remove('show');
                }
            });
            
            sortDropdown.querySelectorAll('.sort-option').forEach(option => {
                option.addEventListener('click', () => {
                    const sortType = option.dataset.sort;
                    
                    // Update selected sort
                    const sortSelected = sortBtn.querySelector('.sort-selected');
                    if (sortSelected) {
                        sortSelected.textContent = option.textContent;
                    }
                    
                    // Sort cars
                    currentSort = sortType;
                    carManager.renderCars();
                    
                    // Close dropdown
                    sortDropdown.classList.remove('show');
                });
            });
        }
        
        // View toggle
        const viewToggle = document.getElementById('view-toggle');
        if (viewToggle) {
            viewToggle.addEventListener('click', () => {
                isListView = !isListView;
                const carsGrid = document.getElementById('cars-grid');
                if (carsGrid) {
                    carsGrid.classList.toggle('list-view', isListView);
                }
                
                viewToggle.innerHTML = isListView 
                    ? '<i class="fas fa-th"></i>'
                    : '<i class="fas fa-list"></i>';
            });
        }
        
        // Reset filters
        const resetFiltersBtn = document.getElementById('reset-filters');
        if (resetFiltersBtn) {
            resetFiltersBtn.addEventListener('click', () => {
                // Reset to default
                currentFilter = 'all';
                currentSort = 'price-asc';
                isListView = false;
                
                // Update UI
                document.querySelectorAll('.filter-tab').forEach(tab => {
                    tab.classList.toggle('active', tab.dataset.filter === 'all');
                });
                
                const sortSelected = document.querySelector('.sort-selected');
                if (sortSelected) {
                    sortSelected.textContent = languageManager.t('sort_price_asc');
                }
                
                const viewToggle = document.getElementById('view-toggle');
                if (viewToggle) {
                    viewToggle.innerHTML = '<i class="fas fa-th"></i>';
                }
                
                const carsGrid = document.getElementById('cars-grid');
                if (carsGrid) {
                    carsGrid.classList.remove('list-view');
                }
                
                // Re-render cars
                carManager.renderCars();
                languageManager.showToast(languageManager.t('btn_reset') + '!', 'success');
            });
        }
        
        // Contact form
        const contactForm = document.getElementById('contact-form');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                languageManager.showToast('شكراً على رسالتك! سنتواصل معك قريباً.', 'success');
                contactForm.reset();
            });
        }
        
        // Quick booking form
        const quickBookingForm = document.getElementById('quick-booking-form');
        if (quickBookingForm) {
            quickBookingForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const quickBookingCard = document.getElementById('quick-booking-card');
                if (quickBookingCard) {
                    quickBookingCard.classList.remove('show');
                }
                languageManager.showToast('جاري البحث عن السيارات المتاحة...', 'success');
                quickBookingForm.reset();
            });
        }
        
        // Scroll to top button
        const backToTopBtn = document.querySelector('.back-to-top');
        window.addEventListener('scroll', () => {
            if (backToTopBtn) {
                if (window.scrollY > 300) {
                    backToTopBtn.classList.add('visible');
                } else {
                    backToTopBtn.classList.remove('visible');
                }
            }
        });
        
        if (backToTopBtn) {
            backToTopBtn.addEventListener('click', () => {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
        }
        
        // Smooth scroll for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    const headerHeight = document.querySelector('header').offsetHeight;
                    const targetPosition = targetElement.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    // Close mobile menu if open
                    if (navLinks && navLinks.classList.contains('active')) {
                        navLinks.classList.remove('active');
                        if (mobileMenuBtn) {
                            mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
                        }
                    }
                }
            });
        });
        
        // Modal handling
        document.querySelectorAll('.modal-close').forEach(btn => {
            btn.addEventListener('click', function() {
                const modalId = this.dataset.modal;
                const modal = document.getElementById(modalId);
                if (modal) {
                    modal.classList.remove('show');
                }
            });
        });
        
        document.querySelectorAll('.modal-overlay').forEach(overlay => {
            overlay.addEventListener('click', function() {
                const modal = this.closest('.modal');
                if (modal) {
                    modal.classList.remove('show');
                }
            });
        });
        
        // Close modals with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                document.querySelectorAll('.modal.show').forEach(modal => {
                    modal.classList.remove('show');
                });
            }
        });
    }
};

// ===== Car Manager =====
const carManager = {
    // Sample cars data
    sampleCars: [
        {
            id: 1,
            name: 'BMW X5 2024',
            type: 'suv',
            price: 25000,
            seats: 7,
            fuel_type: 'بنزين',
            transmission: 'أوتوماتيك',
            image_url: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            description: 'سيارة دفع رباعي فاخرة مع تقنيات متطورة',
            features: ['تكييف هواء', 'نظام صوتي', 'كاميرا خلفية', 'ملاحة GPS'],
            status: 'available',
            featured: true
        },
        {
            id: 2,
            name: 'Mercedes C-Class 2024',
            type: 'luxury',
            price: 22000,
            seats: 5,
            fuel_type: 'بنزين',
            transmission: 'أوتوماتيك',
            image_url: 'https://images.unsplash.com/photo-1555212697-194d092e3b8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            description: 'سيارة سيدان فاخرة مع راحة فائقة',
            features: ['تكييف هواء', 'مقاعد جلد', 'شاشة لمس', 'تثبيت سرعة'],
            status: 'available',
            featured: false
        },
        {
            id: 3,
            name: 'Toyota Corolla 2023',
            type: 'economy',
            price: 15000,
            seats: 5,
            fuel_type: 'بنزين',
            transmission: 'أوتوماتيك',
            image_url: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            description: 'سيارة اقتصادية موفرة للوقود',
            features: ['تكييف هواء', 'راديو', 'كاسيت', 'مرايا كهربائية'],
            status: 'booked',
            featured: false
        },
        {
            id: 4,
            name: 'Range Rover Sport 2024',
            type: 'suv',
            price: 35000,
            seats: 5,
            fuel_type: 'ديزل',
            transmission: 'أوتوماتيك',
            image_url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            description: 'سيارة دفع رباعي رياضية فاخرة',
            features: ['تكييف هواء', 'مقاعد تدفئة', 'نظام صوتي متميز', 'دخول بدون مفتاح'],
            status: 'available',
            featured: true
        }
    ],
    
    // Load cars
    loadCars() {
        // In a real app, you would fetch from API
        // For demo, we use sample data
        cars = [...this.sampleCars];
        this.renderCars();
    },
    
    // Filter cars
    filterCars(filterType) {
        let filteredCars = [...cars];
        
        switch(filterType) {
            case 'economy':
            case 'suv':
            case 'luxury':
                filteredCars = filteredCars.filter(car => car.type === filterType);
                break;
            case 'available':
                filteredCars = filteredCars.filter(car => car.status === 'available');
                break;
            // 'all' shows all cars
        }
        
        return filteredCars;
    },
    
    // Sort cars
    sortCars(carsArray, sortType) {
        return [...carsArray].sort((a, b) => {
            switch(sortType) {
                case 'price-asc':
                    return a.price - b.price;
                case 'price-desc':
                    return b.price - a.price;
                case 'name-asc':
                    return a.name.localeCompare(b.name, currentLanguage === 'ar' ? 'ar' : 'en');
                case 'name-desc':
                    return b.name.localeCompare(a.name, currentLanguage === 'ar' ? 'ar' : 'en');
                case 'newest':
                    // For demo, sort by ID (newest first)
                    return b.id - a.id;
                default:
                    return 0;
            }
        });
    },
    
    // Get car type text
    getCarTypeText(type) {
        const types = {
            'economy': languageManager.t('car_type_economy'),
            'suv': languageManager.t('car_type_suv'),
            'luxury': languageManager.t('car_type_luxury')
        };
        return types[type] || type;
    },
    
    // Format currency
    formatCurrency(amount) {
        return new Intl.NumberFormat('ar-DZ', {
            style: 'currency',
            currency: 'DZD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(amount);
    },
    
    // Render cars to grid
    renderCars() {
        const carsGrid = document.getElementById('cars-grid');
        if (!carsGrid) return;
        
        // Clear grid
        carsGrid.innerHTML = '';
        
        // Show empty state if no cars
        if (cars.length === 0) {
            const emptyState = document.getElementById('empty-state');
            if (emptyState) {
                emptyState.style.display = 'flex';
            }
            return;
        }
        
        // Hide empty state
        const emptyState = document.getElementById('empty-state');
        if (emptyState) {
            emptyState.style.display = 'none';
        }
        
        // Get filtered and sorted cars
        let filteredCars = this.filterCars(currentFilter);
        let sortedCars = this.sortCars(filteredCars, currentSort);
        
        // Create car cards
        sortedCars.forEach(car => {
            const carCard = this.createCarCard(car);
            carsGrid.appendChild(carCard);
        });
    },
    
    // Create car card element
    createCarCard(car) {
        const article = document.createElement('article');
        article.className = `car-card ${car.featured ? 'featured' : ''}`;
        article.dataset.id = car.id;
        article.dataset.type = car.type;
        
        // Determine availability
        const availability = this.getAvailabilityInfo(car);
        
        article.innerHTML = `
            <img src="${car.image_url}" 
                 alt="${car.name}" 
                 class="car-image" 
                 loading="lazy">
            
            <div class="car-content">
                <div class="car-header">
                    <div>
                        <h3 class="car-title">${car.name}</h3>
                        <span class="car-type ${car.type}">${this.getCarTypeText(car.type)}</span>
                    </div>
                    ${car.featured ? '<span class="featured-badge"><i class="fas fa-crown"></i> مميزة</span>' : ''}
                </div>
                
                <p class="car-description">${car.description || ''}</p>
                
                <div class="car-availability">
                    <span class="availability-badge ${availability.class}">
                        ${availability.text}
                    </span>
                </div>
                
                <div class="car-details">
                    <div class="car-detail">
                        <i class="fas fa-users"></i>
                        <span>${car.seats || 5} مقاعد</span>
                    </div>
                    <div class="car-detail">
                        <i class="fas fa-gas-pump"></i>
                        <span>${car.fuel_type || 'بنزين'}</span>
                    </div>
                    <div class="car-detail">
                        <i class="fas fa-cog"></i>
                        <span>${car.transmission || 'أوتوماتيك'}</span>
                    </div>
                </div>
                
                ${car.features && car.features.length > 0 ? `
                    <div class="car-features">
                        ${car.features.slice(0, 3).map(feature => 
                            `<span class="car-feature">${feature}</span>`
                        ).join('')}
                        ${car.features.length > 3 ? '<span class="car-feature">+' + (car.features.length - 3) + '</span>' : ''}
                    </div>
                ` : ''}
                
                <div class="car-price">
                    <span class="price-amount">${this.formatCurrency(car.price)}</span>
                    <span class="price-period"> / يوم</span>
                </div>
                
                <div class="car-actions">
                    <button class="btn btn-primary book-btn" data-car-id="${car.id}">
                        <i class="fas fa-calendar-check"></i>
                        <span>${languageManager.t('btn_book_now')}</span>
                    </button>
                    <button class="btn btn-secondary view-btn" data-car-id="${car.id}">
                        <i class="fas fa-eye"></i>
                        <span>عرض التفاصيل</span>
                    </button>
                </div>
            </div>
        `;
        
        // Add event listeners
        const bookBtn = article.querySelector('.book-btn');
        const viewBtn = article.querySelector('.view-btn');
        
        bookBtn.addEventListener('click', () => {
            this.openBookingModal(car);
        });
        
        viewBtn.addEventListener('click', () => {
            this.showCarDetails(car);
        });
        
        // Add click to view details on card
        article.addEventListener('click', (e) => {
            if (!e.target.closest('.car-actions')) {
                this.showCarDetails(car);
            }
        });
        
        return article;
    },
    
    // Get availability information
    getAvailabilityInfo(car) {
        let text = '';
        let className = '';
        
        switch(car.status) {
            case 'available':
                text = '✅ ' + languageManager.t('filter_available');
                className = 'available';
                break;
            case 'booked':
                text = '⏳ محجوزة';
                className = 'booked';
                break;
            case 'maintenance':
                text = '🔧 قيد الصيانة';
                className = 'maintenance';
                break;
            default:
                text = '⚠️ حالة غير معروفة';
                className = 'unknown';
        }
        
        return { text, class: className };
    },
    
    // Show car details modal
    showCarDetails(car) {
        const modalTitle = document.getElementById('car-modal-title');
        const modalContainer = document.getElementById('car-details-container');
        
        if (modalTitle && modalContainer) {
            modalTitle.textContent = car.name;
            
            const availability = this.getAvailabilityInfo(car);
            
            modalContainer.innerHTML = `
                <div class="car-details-content">
                    <div class="car-details-header">
                        <div class="car-main-info">
                            <div class="car-title-section">
                                <h2>${car.name}</h2>
                                <span class="car-type-badge ${car.type}">${this.getCarTypeText(car.type)}</span>
                            </div>
                            <div class="car-pricing">
                                <div class="daily-rate">
                                    <span class="rate-label">السعر اليومي:</span>
                                    <span class="rate-value">${this.formatCurrency(car.price)}</span>
                                </div>
                            </div>
                        </div>
                        <span class="status-badge ${availability.class}">${availability.text}</span>
                    </div>
                    
                    <div class="car-details-grid">
                        <div class="car-gallery">
                            <div class="main-image">
                                <img src="${car.image_url}" 
                                     alt="${car.name}" 
                                     loading="lazy">
                            </div>
                        </div>
                        
                        <div class="car-specs">
                            <h3><i class="fas fa-cogs"></i> المواصفات الفنية</h3>
                            
                            <div class="specs-grid">
                                <div class="spec-item">
                                    <div class="spec-icon">
                                        <i class="fas fa-gas-pump"></i>
                                    </div>
                                    <div class="spec-content">
                                        <span class="spec-label">نوع الوقود</span>
                                        <span class="spec-value">${car.fuel_type || 'بنزين'}</span>
                                    </div>
                                </div>
                                
                                <div class="spec-item">
                                    <div class="spec-icon">
                                        <i class="fas fa-users"></i>
                                    </div>
                                    <div class="spec-content">
                                        <span class="spec-label">عدد المقاعد</span>
                                        <span class="spec-value">${car.seats || 5} مقاعد</span>
                                    </div>
                                </div>
                                
                                <div class="spec-item">
                                    <div class="spec-icon">
                                        <i class="fas fa-cog"></i>
                                    </div>
                                    <div class="spec-content">
                                        <span class="spec-label">ناقل الحركة</span>
                                        <span class="spec-value">${car.transmission || 'أوتوماتيك'}</span>
                                    </div>
                                </div>
                            </div>
                            
                            ${car.features && car.features.length > 0 ? `
                            <div class="car-features-section">
                                <h4><i class="fas fa-star"></i> الميزات الرئيسية</h4>
                                <div class="features-grid">
                                    ${car.features.map(feature => `
                                        <div class="feature-item">
                                            <i class="fas fa-check-circle"></i>
                                            <span>${feature}</span>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                            ` : ''}
                        </div>
                    </div>
                    
                    <div class="car-description-section">
                        <h4><i class="fas fa-info-circle"></i> الوصف</h4>
                        <p>${car.description}</p>
                    </div>
                    
                    <div class="car-actions">
                        ${car.status === 'available' ? `
                            <button class="btn btn-primary btn-large book-now-btn" data-car-id="${car.id}">
                                <i class="fas fa-calendar-check"></i> ${languageManager.t('btn_book_now')}
                            </button>
                        ` : `
                            <button class="btn btn-secondary btn-large notify-btn">
                                <i class="fas fa-bell"></i> إشعار عند التوفر
                            </button>
                        `}
                        <button class="btn btn-secondary close-btn">
                            <i class="fas fa-times"></i> إغلاق
                        </button>
                    </div>
                </div>
            `;
            
            // Add event listeners
            const bookBtn = modalContainer.querySelector('.book-now-btn');
            const closeBtn = modalContainer.querySelector('.close-btn');
            const notifyBtn = modalContainer.querySelector('.notify-btn');
            
            if (bookBtn) {
                bookBtn.addEventListener('click', () => {
                    this.openBookingModal(car);
                    document.getElementById('car-details-modal').classList.remove('show');
                });
            }
            
            if (closeBtn) {
                closeBtn.addEventListener('click', () => {
                    document.getElementById('car-details-modal').classList.remove('show');
                });
            }
            
            if (notifyBtn) {
                notifyBtn.addEventListener('click', () => {
                    const email = prompt('أدخل بريدك الإلكتروني لإرسال إشعار عند توفر السيارة:');
                    if (email) {
                        languageManager.showToast(`سيتم إرسال إشعار إلى ${email} عند توفر ${car.name}`, 'success');
                    }
                });
            }
            
            // Show modal
            document.getElementById('car-details-modal').classList.add('show');
        }
    },
    
    // Open booking modal
    openBookingModal(car) {
        const modal = document.getElementById('booking-modal');
        const container = document.getElementById('booking-form-container');
        
        if (modal && container) {
            container.innerHTML = `
                <div class="booking-summary">
                    <div class="booking-car-info">
                        <img src="${car.image_url}" 
                             alt="${car.name}" 
                             class="booking-car-image">
                        <div>
                            <h4>${car.name}</h4>
                            <p class="car-type">${this.getCarTypeText(car.type)}</p>
                            <p class="car-rate">${this.formatCurrency(car.price)} / يوم</p>
                        </div>
                    </div>
                </div>
                
                <form class="booking-form">
                    <div class="form-group">
                        <label for="booking-name">${languageManager.t('form_full_name')} *</label>
                        <input type="text" id="booking-name" placeholder="${languageManager.t('placeholder_full_name')}" required>
                    </div>
                    
                    <div class="form-group">
                        <label for="booking-phone">${languageManager.t('form_phone')} *</label>
                        <input type="tel" id="booking-phone" placeholder="${languageManager.t('placeholder_phone')}" required>
                    </div>
                    
                    <div class="form-group">
                        <label for="booking-email">${languageManager.t('form_email')}</label>
                        <input type="email" id="booking-email" placeholder="${languageManager.t('placeholder_email')}">
                    </div>
                    
                    <div class="form-row">
                        <div class="form-group">
                            <label for="booking-pickup-date">${languageManager.t('form_pickup_date')} *</label>
                            <input type="date" id="booking-pickup-date" required>
                        </div>
                        <div class="form-group">
                            <label for="booking-return-date">${languageManager.t('form_return_date')} *</label>
                            <input type="date" id="booking-return-date" required>
                        </div>
                    </div>
                    
                    <div class="form-group">
                        <label for="booking-notes">${languageManager.t('form_notes')}</label>
                        <textarea id="booking-notes" rows="3" placeholder="${languageManager.t('placeholder_notes')}"></textarea>
                    </div>
                    
                    <button type="submit" class="btn btn-primary btn-block">
                        <i class="fas fa-lock"></i> ${languageManager.t('btn_send_request')}
                    </button>
                </form>
            `;
            
            // Initialize date inputs for this form
            const today = new Date();
            const tomorrow = new Date(today);
            tomorrow.setDate(tomorrow.getDate() + 1);
            
            const pickupDate = document.getElementById('booking-pickup-date');
            const returnDate = document.getElementById('booking-return-date');
            
            if (pickupDate) {
                pickupDate.min = today.toISOString().split('T')[0];
                pickupDate.value = today.toISOString().split('T')[0];
            }
            
            if (returnDate) {
                returnDate.min = tomorrow.toISOString().split('T')[0];
                returnDate.value = tomorrow.toISOString().split('T')[0];
            }
            
            // Add form submit handler
            const form = container.querySelector('.booking-form');
            if (form) {
                form.addEventListener('submit', (e) => {
                    e.preventDefault();
                    modal.classList.remove('show');
                    
                    // Show confirmation
                    const confirmationModal = document.getElementById('booking-confirmation-modal');
                    const confirmationContent = document.getElementById('confirmation-content');
                    
                    if (confirmationModal && confirmationContent) {
                        confirmationContent.innerHTML = `
                            <div class="confirmation-message">
                                <div class="confirmation-icon">
                                    <i class="fas fa-check-circle"></i>
                                </div>
                                <h3>تم استلام طلب الحجز!</h3>
                                <p>سنقوم بالاتصال بك خلال 30 دقيقة لتأكيد الحجز.</p>
                                <div class="confirmation-details">
                                    <p><strong>السيارة:</strong> ${car.name}</p>
                                    <p><strong>السعر اليومي:</strong> ${this.formatCurrency(car.price)}</p>
                                    <p><strong>رقم المرجع:</strong> #${Math.floor(Math.random() * 10000)}</p>
                                </div>
                                <button class="btn btn-primary" onclick="document.getElementById('booking-confirmation-modal').classList.remove('show')">
                                    <i class="fas fa-check"></i> تم
                                </button>
                            </div>
                        `;
                        
                        confirmationModal.classList.add('show');
                    }
                    
                    languageManager.showToast('تم إرسال طلب الحجز بنجاح!', 'success');
                });
            }
            
            // Show modal
            modal.classList.add('show');
        }
    }
};

// ===== Initialize Application =====
document.addEventListener('DOMContentLoaded', function() {
    // Initialize language system
    languageManager.init();
    
    // Initialize UI
    ui.init();
    
    // Load cars
    carManager.loadCars();
    
    // Remove global loading
    setTimeout(() => {
        const globalLoading = document.getElementById('global-loading');
        if (globalLoading) {
            globalLoading.style.opacity = '0';
            setTimeout(() => {
                globalLoading.style.display = 'none';
            }, 300);
        }
    }, 1000);
    
    // Welcome message for first visit
    if (!localStorage.getItem('oussama_welcome_shown')) {
        setTimeout(() => {
            languageManager.showToast('مرحباً بك في Oussama Rent Car! 🚗✨', 'success');
            localStorage.setItem('oussama_welcome_shown', 'true');
        }, 2000);
    }
});

// Export for debugging
if (typeof window !== 'undefined') {
    window.OussamaRentCar = {
        languageManager,
        ui,
        carManager
    };
}
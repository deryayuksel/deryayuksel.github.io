window.portfolioProfile = {
	name: 'Derya Yüksel',
	displayName: 'Derya Yüksel',
	headline: 'Endüstri Mühendisi & Proje Yöneticisi',
	headlineEn: 'Industrial Engineer & Project Manager',
	intro: 'İş gereksinimlerini teknik çözümlerle buluşturan, veri odaklı ve süreç analizi tecrübesine sahip bir proje yöneticisiyim.',
	introEn: 'I am a project manager focused on bridging business needs and technical solutions, with experience in data-driven decision making and process analysis.',
	bio: 'Ondokuz Mayıs Üniversitesi Endüstri Mühendisliği mezunuyum ve şu an Ufuk Kontrol\'de üretim verimliliğini artıran entegrasyon çözümlerine liderlik ediyorum. Operasyonel analiz, çapraz fonksiyonlu iletişim ve dijital dönüşüm süreçlerinde uzmanlaştım. Aynı zamanda, pazar ihtiyaçlarını tespit ederek, sürdürülebilir, ölçeklenebilir ve teknolojik ekosistemlere entegre ürün çözümleri üretmekteyim.',
	bioEn: 'I graduated from Ondokuz Mayıs University in Industrial Engineering and am currently leading integration solutions that increase production efficiency at Ufuk Kontrol. I focus on operational analysis, cross-functional communication, and digital transformation processes. Furthermore, I produce sustainable, scalable products integrated into technological ecosystems by identifying market needs.',
	avatar: 'images/derya-avatar.jpg',
	githubUrl: 'https://github.com/deryayuksel',
	linkedinUrl: 'https://www.linkedin.com/in/derya-yuksel/',
	repositoryCount: 4,
	contributionCount: 0,
	summaryPoints: [
		{ tr: 'Üretim yazılımları entegrasyonu ve MES süreçlerinde uzmanlık.', en: 'Expertise in production software integration and MES processes.' },
		{ tr: 'Dijital dönüşüm stratejileri ve veri odaklı karar verme.', en: 'Digital transformation strategies and data-driven decision making.' },
		{ tr: 'Çevik (Agile/Scrum) proje yönetimi ve çapraz fonksiyonlu ekip koordinasyonu.', en: 'Agile/Scrum project management and cross-functional team coordination.' }
	],
	stats: [
		{ value: '+3', label: 'Yıllık Deneyim', labelEn: 'Years of Experience' },
		{ value: '4', label: 'GitHub Reposu', labelEn: 'GitHub Repos' },
		{ value: 'B2', label: 'İngilizce Seviyesi', labelEn: 'English Level' },
		{ value: 'Scrum', label: 'Proje Metodolojisi', labelEn: 'Project Methodology' }
	],
	skills: [
		'Process Improvement', 'Business Analysis', 'Data-Driven Decision Making', 'Scrum', 'ERP/MES Systems', 'Jira / Trello / Miro', 'Digital Transformation'
	],
	highlights: [
		{
			title: 'PostgreSQL E-Commerce Analysis', titleEn: 'PostgreSQL E-Commerce Analysis',
			description: 'E-ticaret veri seti üzerinde PostgreSQL tabanlı iş analizi ve raporlama.', descriptionEn: 'PostgreSQL-based business analysis and reporting on an e-commerce dataset.',
			meta: 'Data Analysis', url: 'https://github.com/deryayuksel/PostgreSQL--e-commerce-analysis'
		},
		{
			title: 'Node.JS Movie API', titleEn: 'Node.JS Movie API',
			description: 'Node.js kullanılarak geliştirilen film veritabanı API projesi.', descriptionEn: 'Film database API project developed using Node.js.',
			meta: 'Backend Dev', url: 'https://github.com/deryayuksel/node-egitimi-movie-api'
		}
	],
	projects: [
		{
			id: 'postgresql-analysis',
			title: 'PostgreSQL E-Commerce Analysis',
			titleEn: 'PostgreSQL E-Commerce Analysis',
			category: 'Data Analysis',
			featured: true,
			description: 'Bu proje, bir e-ticaret veri seti üzerinde PostgreSQL tabanlı analizleri içerir. Sorgular, en yüksek satış yapan şehir, en ucuz ürün ve en değerli ürün gibi iş öngörülerini çıkarmaya odaklanmaktadır.',
			descriptionEn: 'This project includes PostgreSQL-based analysis on an e-commerce dataset. The queries focus on extracting business insights such as the city with the highest sales, the cheapest product, and the most valuable product.',
			fullDescription: 'Veri madenciliği ve SQL sorgu optimizasyonu teknikleri kullanılarak, ham veriden stratejik karar verme süreçlerini destekleyecek analitik sonuçlar üretilmiştir.',
			fullDescriptionEn: 'Using data mining and SQL query optimization techniques, analytical results were produced from raw data to support strategic decision-making processes.',
			technologies: ['PostgreSQL', 'SQL', 'Data Analytics', 'E-commerce'],
			badges: [
				{ icon: 'fa-database', label: 'Veritabanı Analizi', labelEn: 'Database Analysis', sub: 'SQL Sorgu Optimizasyonu', subEn: 'SQL Query Optimization' }
			],
			githubUrls: [
				{ label: 'Repository', url: 'https://github.com/deryayuksel/PostgreSQL--e-commerce-analysis' }
			],
			image: 'https://placehold.co/600x400/1f6feb/ffffff?text=PostgreSQL+Analysis'
		},
		{
			id: 'node-movie-api',
			title: 'Node.JS Movie API',
			titleEn: 'Node.JS Movie API',
			category: 'Backend Development',
			featured: true,
			description: 'Node.JS eğitim seti kapsamında geliştirilen, film ve yönetmen verilerini yöneten kapsamlı bir API projesidir.',
			descriptionEn: 'A comprehensive API project managing film and director data, developed as part of a Node.JS training set.',
			fullDescription: 'Express.js frameworkü ve MongoDB (Mongoose) kullanılarak geliştirilmiştir. JWT tabanlı kimlik doğrulama, CRUD işlemleri ve ilişkisel veri modelleri üzerine odaklanılmıştır.',
			fullDescriptionEn: 'Developed using the Express.js framework and MongoDB (Mongoose). Focused on JWT-based authentication, CRUD operations, and relational data models.',
			technologies: ['Node.JS', 'Express.js', 'MongoDB', 'JWT'],
			badges: [
				{ icon: 'fa-server', label: 'Backend API', labelEn: 'Backend API', sub: 'RESTful Architecture', subEn: 'RESTful Architecture' }
			],
			githubUrls: [
				{ label: 'Repository', url: 'https://github.com/deryayuksel/node-egitimi-movie-api' }
			],
			image: 'https://placehold.co/600x400/0f766e/ffffff?text=Node+Movie+API'
		},
		{
			id: 'node-egitimi',
			title: 'Sıfırdan Her Yönüyle Node.JS',
			titleEn: 'Node.JS Comprehensive Training',
			category: 'Backend Development',
			featured: false,
			description: 'Node.JS eğitim sürecinde yazılan kaynak kodları ve örnek uygulamaları barındıran temel eğitim reposudur.',
			descriptionEn: 'A fundamental training repository containing source codes and example applications written during the Node.JS training process.',
			technologies: ['Node.JS', 'JavaScript', 'Backend'],
			githubUrls: [
				{ label: 'Repository', url: 'https://github.com/deryayuksel/node-egitimi' }
			],
			image: '',
			icon: 'fa-node-js'
		},
		{
			id: 'portfolio-site',
			title: 'Derya Yüksel Portfolio Site',
			titleEn: 'Derya Yuksel Portfolio Site',
			category: 'Web Development',
			featured: false,
			description: 'Derya Yüksel için GitHub verileriyle senkronize, modern ve profesyonel portfolyo web sitesi.',
			descriptionEn: 'Modern and professional portfolio website for Derya Yuksel, synchronized with GitHub data.',
			technologies: ['HTML5', 'CSS3', 'JavaScript'],
			githubUrls: [
				{ label: 'Repository', url: 'https://github.com/deryayuksel/deryayuksel.github.io' }
			],
			image: '',
			icon: 'fa-user-circle'
		}
	],
	certificates: [
		{
			title: 'İş Analizi ve Görev Tanımı Eğitimi',
			titleEn: 'Business Analysis and Job Description Training',
			issuer: '-',
			date: '2023',
			description: 'Süreç oluşturma, yazılım yaşam döngüleri ve iş analistliği konularında mesleki gelişim sertifikası.',
			descriptionEn: 'Professional development certificate covering process creation, software life cycles, and business analysis.',
			urlTr: '#',
			urlEn: '#'
		},
		{
			title: 'Scrum',
			titleEn: 'Scrum',
			issuer: '-',
			date: '2023',
			description: 'Çevik metodolojiler ekseninde sprint yapılandırma ve takım koordinasyonu yetkinlikleri.',
			descriptionEn: 'Capabilities in sprint structuring and team coordination centered on agile methodologies.',
			urlTr: '#',
			urlEn: '#'
		},
		{
			title: 'Chat With Your Data In A Day',
			titleEn: 'Chat With Your Data In A Day',
			issuer: '-',
			date: '2024',
			description: 'Veri entegrasyonu ve dijital araçlar vasıtasıyla analitik kararların alınmasını destekleyen AI/Data eğitimi.',
			descriptionEn: 'AI/Data training supporting analytical decision-making through data integration and digital tools.',
			urlTr: '#',
			urlEn: '#'
		}
	],
	careerHistory: [
		{
			company: 'Ufuk Kontrol Araçları', companyEn: 'Ufuk Kontrol Araçları',
			logo: 'images/default-company.png',
			role: 'Proje Mühendisi', roleEn: 'Project Engineer',
			date: 'Ekim 2024 - Günümüz', dateEn: 'October 2024 - Present',
			location: 'Gebze, Kocaeli, Türkiye', locationEn: 'Gebze, Kocaeli, Turkey',
			description: 'Üretim izleme süreçlerini dijitalleştirmek için MES (Manufacturing Execution System) yazılımı entegrasyonunu uçtan uca yönetmekteyim. Agile/Scrum toplantıları düzenliyor, iş fonksiyonları, entegrasyonlar ve UAT test süreçlerini yürütüyorum. KOSGEB, Teknopark ve TÜBİTAK projesi için teknik belgeler oluşturuyor; Miro ve Trello kullanarak iş akışı koordinasyonu sağlıyorum.',
			descriptionEn: 'Managing full-cycle integration of MES software to digitize production monitoring. Conducting functional and UAT tests. Leading eligibility analysis and tech docs for projects. Designing process maps with Miro and tracking tasks via Trello.',
			images: []
		},
		{
			company: 'Cube Incubation', companyEn: 'Cube Incubation',
			logo: 'images/default-company.png',
			role: 'İzleme ve Değerlendirme Bölümü', roleEn: 'Monitoring and Evaluation Division',
			date: 'Ocak 2024 - Temmuz 2024', dateEn: 'January 2024 - July 2024',
			location: 'İstanbul, Türkiye', locationEn: 'Istanbul, Turkey',
			description: 'Yazılım, finans, oyun ve biyoteknoloji alanlarındaki yüzlerce startup projesinin ön değerlendirmelerinde görev aldım. Ön fizibilite analizleri ve girişim kabul kararları oluşturarak girişimciler ile üst yönetim arasındaki koordinasyona doğrudan katkı sundum.',
			descriptionEn: 'Evaluated hundreds of startup projects across software, gaming, and biotech sectors. Conducted impact analysis to assist in incubation centers admission processes.',
			images: []
		},
		{
			company: 'Bee Advise', companyEn: 'Bee Advise',
			logo: 'images/default-company.png',
			role: 'İş Geliştirme Uzmanı', roleEn: 'Business Development Specialist',
			date: 'Ekim 2022 - Ocak 2023', dateEn: 'October 2022 - January 2023',
			location: 'İstanbul, Türkiye', locationEn: 'Istanbul, Turkey',
			description: 'CRM arayüzleri ile müşteri süreçlerini yöneterek, organizasyonun potansiyel müşteri portföyünü %30 artırdım. Sosyal medya planlamasını devreye alıp pazarlama stratejilerini organize ettim.',
			descriptionEn: 'Managed customer relations via CRM. Expanded client portfolio by 30% through strategic communication and data-driven methods. Prepared technical documentation for proposals.',
			images: []
		},
		{
			company: 'Aygün Surgical', companyEn: 'Aygun Surgical',
			logo: 'images/default-company.png',
			role: 'Proje Stajyeri', roleEn: 'Project Intern',
			date: 'Mart 2022 - Eylül 2022', dateEn: 'March 2022 - September 2022',
			location: 'Samsun, Türkiye', locationEn: 'Samsun, Turkey',
			description: 'Yaz stajyeri ve proje stajyeri olarak Çok Kriterli Karar Verme (MCDM) metodları ile stok optimizasyon analizleri ve Değer Akış Haritalaması (VSM) yöntemleriyle darboğaz saptamaları gerçekleştirdim. Ayrıyeten İSG/Ergonomi kontrollerinde aktif rol aldım.',
			descriptionEn: 'Worked on value stream mapping method to detect bottlenecks. Handled classification of products and remodeling of stock areas using multi-criteria decision making methods.',
			images: []
		},
		{
			company: 'ArVis Technology', companyEn: 'ArVis Technology',
			logo: 'images/default-company.png',
			role: 'Yapay Zeka Ar-Ge Uzman Yardımcısı / Stajyer', roleEn: 'AI R&D Specialist / Intern',
			date: 'Haziran 2021 - Ağustos 2021', dateEn: 'June 2021 - August 2021',
			location: 'İstanbul, Türkiye', locationEn: 'Istanbul, Turkey',
			description: 'Nesne tanıma algoritmaları ve temel API entegrasyonlarına dair 2 farklı projede görev aldım. Ekipler arası toplantı koordinasyonlarını, süreç takiplerini ve dokümantasyon süreçlerini yönettim.',
			descriptionEn: 'Participated in 2 software projects regarding basic API knowledge and object recognition features. Managed team coordination and organized documentation.',
			images: []
		},
		{
			company: 'Experteam', companyEn: 'Experteam',
			role: 'Operasyon Uzmanı', roleEn: 'Operational Specialist',
			date: 'Mart 2021 - Mayıs 2021', dateEn: 'March 2021 - May 2021',
			location: 'İstanbul, Türkiye', locationEn: 'Istanbul, Turkey',
			description: 'İki farklı dijital/sistem altyapısı arasında entegrasyon için iletişim akışını yöneterek uzaktan destek operasyonlarını yürüttüm.',
			descriptionEn: 'Worked remotely to provide communication and tracking processes between two integrated operational systems.',
			images: []
		}
	],
	articles: [],
	teknofest: [],
	currentFocus: [
		{ tr: 'Proje Yönetimi: Agile, Scrum, PMP Fundamentals', en: 'Project Management: Agile, Scrum, PMP Fundamentals' },
		{ tr: 'Süreç Analizi: İş Geliştirme, Karar Destek Sistemleri (MCDM)', en: 'Process Analysis: Business Dev, Decision Support Systems (MCDM)' },
		{ tr: 'Dijitalleşme Mimarileri: MES (Üretim Yönetim Sistemi), ERP Kavramları', en: 'Digital Architectures: MES, ERP Concepts' },
		{ tr: 'İzlenebilirlik ve Test: UAT (User Acceptance Testing), Süreç Haritalama', en: 'Traceability & Testing: UAT (User Acceptance Testing), Process Mapping' },
		{ tr: 'Yazılım Çözümleri: SaaS Entegrasyonları, Teknik Dokümantasyon', en: 'Software Solutions: SaaS Integrations, Technical Documentation' },
		{ tr: 'Veri Odaklı Yaklaşım: Dashboard Analizleri, Pazar Araştırmaları', en: 'Data-Driven Approach: Dashboard Analytics, Market Research' }
	],
	contactText: 'Yeni fırsatlar, çapraz eşleştirme ve yazılım süreç analizleri üzerinde konuşmak için bana LinkedIn veya E-posta kanallarıyla ulaşabilirsiniz.',
	contactTextEn: 'You can reach out to me via LinkedIn or Email for discussing new opportunities, cross-referencing, and software process analyses.'
};

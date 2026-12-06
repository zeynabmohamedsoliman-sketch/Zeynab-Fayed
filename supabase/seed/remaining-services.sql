-- MAETHOR | Bilingual service content
-- Review before running in Supabase SQL Editor.

UPDATE public.services
SET
  title = 'AI Agents',
  title_ar = 'وكلاء الذكاء الاصطناعي',
  description = 'Intelligent AI agents that understand business goals, handle multi-step tasks, and support your team across daily operations.',
  description_ar = 'وكلاء ذكاء اصطناعي يفهمون أهداف أعمالك وينفذون المهام متعددة الخطوات ويدعمون فريقك في العمليات اليومية.',
  outcome = 'Reduce repetitive work and help your team operate with greater speed and consistency.',
  outcome_ar = 'تقليل المهام المتكررة ومساعدة فريقك على العمل بسرعة وكفاءة واتساق أكبر.',
  headline = 'AI agents that move work forward.',
  headline_ar = 'وكلاء ذكاء اصطناعي يدفعون أعمالك إلى الأمام.',
  intro = 'MAETHOR designs practical AI agents that connect business knowledge, tools, and workflows to complete useful tasks with appropriate human oversight.',
  intro_ar = 'تصمم MAETHOR وكلاء ذكاء اصطناعي عمليين يربطون معرفة الشركة وأدواتها وسير العمل لإنجاز مهام مفيدة مع الإشراف البشري المناسب.',
  problems = '["Repetitive tasks consume valuable team time","Business information is scattered across tools","Manual workflows slow down customer response","Teams need assistance without losing control"]'::jsonb,
  problems_ar = '["استهلاك المهام المتكررة لوقت الفريق","تشتت معلومات العمل بين أدوات متعددة","بطء الاستجابة للعملاء بسبب الإجراءات اليدوية","الحاجة إلى المساعدة الذكية مع الاحتفاظ بالتحكم"]'::jsonb,
  solutions = '["Task-focused AI agents","Knowledge-grounded responses","Connected business tools and workflows","Human approval for sensitive actions"]'::jsonb,
  solutions_ar = '["وكلاء ذكاء اصطناعي مخصصون للمهام","إجابات تستند إلى معرفة الشركة","ربط أدوات الأعمال وسير العمل","موافقة بشرية على الإجراءات الحساسة"]'::jsonb,
  benefits = '["Less repetitive work", "Faster task completion", "More consistent operations", "More time for higher-value work"]'::jsonb,
  benefits_ar = '["تقليل المهام المتكررة", "إنجاز المهام بسرعة أكبر", "تحسين اتساق العمليات", "توفير وقت أكبر للأعمال ذات القيمة"]'::jsonb,
  process = '["Discovery and task definition", "Knowledge and tool connection", "Agent design and implementation", "Testing and human oversight"]'::jsonb,
  process_ar = '["فهم الاحتياجات وتحديد المهام", "ربط المعرفة والأدوات", "تصميم الوكلاء وتنفيذهم", "الاختبار والإشراف البشري"]'::jsonb,
  faqs = '[{"question": "What is an AI agent?", "answer": "An AI agent is a system designed to understand a task, use connected tools or information, and complete defined steps with appropriate oversight."}, {"question": "Can AI agents connect to our existing tools?", "answer": "Yes. Integrations depend on the tools available and their APIs or supported connection methods."}, {"question": "Do AI agents work without human supervision?", "answer": "Sensitive or important actions can require human review and approval."}]'::jsonb,
  faqs_ar = '[{"question": "ما هو وكيل الذكاء الاصطناعي؟", "answer": "هو نظام يفهم مهمة محددة ويستخدم المعلومات والأدوات المتصلة به لتنفيذ خطواتها مع مستوى الإشراف المناسب."}, {"question": "هل يمكن ربط الوكلاء بأدوات الشركة الحالية؟", "answer": "نعم، وفق الأدوات المتاحة وواجهات API أو وسائل الربط التي تدعمها."}, {"question": "هل تعمل الوكلاء دون إشراف بشري؟", "answer": "يمكن إعداد الموافقة البشرية للمراجعة قبل تنفيذ الإجراءات الحساسة أو المهمة."}]'::jsonb,
  seo_title = 'AI Agents for Business | MAETHOR',
  seo_title_ar = 'وكلاء الذكاء الاصطناعي للأعمال | MAETHOR',
  seo_description = 'Build practical AI agents that connect tools, automate tasks, and support your business workflows with MAETHOR.',
  seo_description_ar = 'طوّر وكلاء ذكاء اصطناعي يربطون أدواتك وينفذون المهام ويدعمون سير العمل في شركتك مع MAETHOR.'
WHERE slug = 'ai-agents';

UPDATE public.services
SET
  title = 'GTM Engineering',
  title_ar = 'هندسة الوصول إلى السوق',
  description = 'Build connected go-to-market systems that bring data, outreach, automation, and reporting into one measurable growth workflow.',
  description_ar = 'أنشئ أنظمة متكاملة للوصول إلى السوق تجمع البيانات والتواصل والأتمتة والتقارير ضمن منظومة نمو قابلة للقياس.',
  outcome = 'Create a more structured, measurable, and repeatable growth process.',
  outcome_ar = 'بناء عملية نمو أكثر تنظيمًا وقابلية للقياس والتكرار.',
  headline = 'Turn go-to-market strategy into connected systems.',
  headline_ar = 'حوّل استراتيجية الوصول إلى السوق إلى أنظمة مترابطة.',
  intro = 'MAETHOR combines automation, data workflows, and practical integrations to help teams identify prospects, coordinate outreach, and understand performance.',
  intro_ar = 'تجمع MAETHOR بين الأتمتة وسير عمل البيانات والتكاملات العملية لمساعدة الفرق على تحديد العملاء المحتملين وتنظيم التواصل وفهم الأداء.',
  problems = '["Disconnected marketing and sales tools","Manual lead research and qualification","Inconsistent follow-up processes","Limited visibility into campaign performance"]'::jsonb,
  problems_ar = '["انفصال أدوات التسويق والمبيعات","البحث اليدوي عن العملاء المحتملين وتأهيلهم","عدم اتساق عمليات المتابعة","ضعف وضوح أداء الحملات"]'::jsonb,
  solutions = '["Connected lead data workflows","Automated enrichment and qualification","Structured outreach sequences","Performance tracking and reporting"]'::jsonb,
  solutions_ar = '["سير عمل مترابط لبيانات العملاء المحتملين","إثراء البيانات والتأهيل الآلي","تسلسلات تواصل منظمة","متابعة الأداء وإعداد التقارير"]'::jsonb,
  benefits = '["More organized prospecting","Reduced manual operations","Clearer growth metrics","Repeatable go-to-market workflows"]'::jsonb,
  benefits_ar = '["تنظيم أفضل للبحث عن العملاء","تقليل العمليات اليدوية","مؤشرات نمو أكثر وضوحًا","سير عمل قابل للتكرار للوصول إلى السوق"]'::jsonb,
  process = '["Growth goals and workflow audit", "Data and integration design", "Automation and outreach implementation", "Measurement and optimization"]'::jsonb,
  process_ar = '["تحديد أهداف النمو ومراجعة سير العمل", "تصميم البيانات وعمليات الربط", "تنفيذ الأتمتة وأنظمة التواصل", "قياس الأداء والتحسين"]'::jsonb,
  faqs = '[{"question": "What is GTM engineering?", "answer": "GTM engineering connects data, technology, automation, and revenue workflows to make marketing and sales operations more measurable and repeatable."}, {"question": "Is GTM engineering suitable for small businesses?", "answer": "Yes. Systems can start with focused workflows and expand as the business grows."}, {"question": "Can you integrate our existing CRM?", "answer": "Integration depends on the CRM platform and the APIs or connection options it provides."}]'::jsonb,
  faqs_ar = '[{"question":"ما المقصود بهندسة الوصول إلى السوق؟","answer":"هي تصميم وتنفيذ أنظمة مترابطة تدعم البحث عن العملاء والتواصل وإدارة البيانات وعمليات الإيرادات."},{"question":"هل تناسب الشركات الكبيرة فقط؟","answer":"لا، يمكن تصميم أنظمة مناسبة للفرق الصغيرة وفق عمليات البيع والموارد المتاحة."},{"question":"هل يمكن ربطها بنظام CRM؟","answer":"يعتمد ذلك على النظام وإمكانيات واجهة API أو أدوات الربط المتاحة."}]'::jsonb,
  seo_title = 'GTM Engineering Services | MAETHOR',
  seo_title_ar = 'خدمات هندسة الوصول إلى السوق | MAETHOR',
  seo_description = 'Connect prospecting, outreach, data, and automation with GTM engineering systems by MAETHOR.',
  seo_description_ar = 'اربط البحث عن العملاء والتواصل والبيانات والأتمتة من خلال حلول هندسة الوصول إلى السوق من MAETHOR.'
WHERE slug = 'gtm-engineering';

UPDATE public.services
SET
  title = 'Web Development',
  title_ar = 'تطوير المواقع الإلكترونية',
  description = 'Build fast, reliable, and scalable websites designed around your business goals, customer experience, and long-term growth.',
  description_ar = 'طوّر مواقع سريعة وموثوقة وقابلة للتوسع، مصممة حول أهداف عملك وتجربة عملائك ونموك على المدى الطويل.',
  outcome = 'A professional digital platform built to support trust, usability, and business growth.',
  outcome_ar = 'منصة رقمية احترافية تدعم الثقة وسهولة الاستخدام ونمو الأعمال.',
  headline = 'Digital experiences built for real business goals.',
  headline_ar = 'تجارب رقمية مصممة لتحقيق أهداف أعمال حقيقية.',
  intro = 'MAETHOR develops modern websites and digital experiences with a focus on performance, responsive design, maintainability, and search visibility.',
  intro_ar = 'تطوّر MAETHOR مواقع وتجارب رقمية حديثة مع التركيز على الأداء والتصميم المتجاوب وسهولة الصيانة والظهور في محركات البحث.',
  problems = '["Slow or unreliable website performance", "Poor mobile user experience", "Outdated design that weakens trust", "Website limitations that make growth difficult"]'::jsonb,
  problems_ar = '["بطء الموقع أو عدم استقرار أدائه", "تجربة استخدام ضعيفة على الهواتف", "تصميم قديم يؤثر في ثقة العملاء", "قيود تقنية تعيق تطوير الموقع مع نمو العمل"]'::jsonb,
  solutions = '["Responsive website design and development", "Performance and usability improvements", "Structured and maintainable architecture", "SEO-ready technical foundations"]'::jsonb,
  solutions_ar = '["تصميم وتطوير مواقع متجاوبة", "تحسين الأداء وسهولة الاستخدام", "بنية تقنية منظمة وسهلة الصيانة", "تهيئة الأسس التقنية لمحركات البحث"]'::jsonb,
  benefits = '["Improved user experience","Stronger digital credibility","Better performance foundations","Room to scale as the business grows"]'::jsonb,
  benefits_ar = '["تحسين تجربة المستخدم","تعزيز المصداقية الرقمية","أساس تقني أفضل للأداء","قابلية التوسع مع نمو الشركة"]'::jsonb,
  process = '["Discovery and requirements", "Structure and interface design", "Development and integrations", "Testing and launch"]'::jsonb,
  process_ar = '["فهم المتطلبات والأهداف", "تخطيط الهيكل وتصميم الواجهة", "التطوير وربط الأنظمة", "الاختبار والإطلاق"]'::jsonb,
  faqs = '[{"question":"Will the website work on mobile devices?","answer":"Responsive behavior is included in the implementation and should be tested across common screen sizes."},{"question":"Can we update website content ourselves?","answer":"A content management interface can be included when it is part of the project scope."},{"question":"Is SEO included?","answer":"Technical and on-page SEO foundations can be included in the website scope, with ongoing SEO offered separately."}]'::jsonb,
  faqs_ar = '[{"question":"هل سيعمل الموقع على الهواتف؟","answer":"يتم تنفيذ التصميم المتجاوب واختباره على أحجام الشاشات الشائعة."},{"question":"هل يمكننا تعديل المحتوى بأنفسنا؟","answer":"يمكن توفير لوحة لإدارة المحتوى عندما تكون ضمن نطاق المشروع."},{"question":"هل يشمل الموقع SEO؟","answer":"يمكن تضمين أساسيات SEO التقنية والداخلية ضمن المشروع، بينما تقدم خدمات التحسين المستمر بشكل منفصل."}]'::jsonb,
  seo_title = 'Web Development Services | MAETHOR',
  seo_title_ar = 'خدمات تطوير المواقع الإلكترونية | MAETHOR',
  seo_description = 'MAETHOR builds responsive, high-performance websites designed for usability, credibility, and growth.',
  seo_description_ar = 'تطوّر MAETHOR مواقع متجاوبة وعالية الأداء لتعزيز سهولة الاستخدام والمصداقية والنمو.'
WHERE slug = 'web-development';

UPDATE public.services
SET
  title = 'SEO & Search Visibility',
  title_ar = 'تحسين محركات البحث والظهور الرقمي',
  description = 'Improve your website visibility through technical SEO, search intent research, and useful content that attracts relevant organic traffic.',
  description_ar = 'عزّز ظهور موقعك من خلال تحسين محركات البحث التقني ودراسة نية البحث وتطوير محتوى مفيد يجذب الزيارات العضوية المناسبة.',
  outcome = 'Build sustainable organic visibility that attracts the right audience and supports business growth.',
  outcome_ar = 'بناء ظهور عضوي مستدام يجذب الجمهور المناسب.',
  headline = 'Be discoverable where your customers search.',
  headline_ar = 'كن حاضرًا حيث يبحث عملاؤك.',
  intro = 'MAETHOR combines technical improvements, search intent research, and useful content to strengthen your website visibility across relevant search experiences.',
  intro_ar = 'تجمع MAETHOR بين التحسينات التقنية ودراسة نية البحث والمحتوى المفيد لتعزيز ظهور موقعك في تجارب البحث ذات الصلة.',
  problems = '["Low visibility for valuable search terms","Technical issues limiting crawling or indexing","Content that does not match search intent","Unclear organic performance measurement"]'::jsonb,
  problems_ar = '["ضعف الظهور في الكلمات المفتاحية المهمة","مشكلات تقنية تعيق الزحف أو الفهرسة","محتوى لا يطابق نية الباحث","صعوبة قياس أداء الزيارات العضوية"]'::jsonb,
  solutions = '["Technical SEO audits and fixes","Keyword and search intent research","On-page content optimization","Measurement and ongoing improvement"]'::jsonb,
  solutions_ar = '["مراجعة SEO التقنية ومعالجة المشكلات","بحث الكلمات المفتاحية ونية البحث","تحسين المحتوى والعناصر الداخلية","القياس والتحسين المستمر"]'::jsonb,
  benefits = '["More relevant organic discovery","Stronger website foundations","Content aligned with user needs","Clearer search performance insights"]'::jsonb,
  benefits_ar = '["اكتشاف عضوي أكثر ملاءمة","أساس تقني أقوى للموقع","محتوى متوافق مع احتياجات المستخدم","رؤية أوضح لأداء البحث"]'::jsonb,
  process = '["Technical and content audit", "Keyword and search intent research", "On-page and technical optimization", "Performance measurement and refinement"]'::jsonb,
  process_ar = '["مراجعة الجوانب التقنية والمحتوى", "بحث الكلمات المفتاحية ونية البحث", "تحسين العناصر الداخلية والتقنية", "قياس الأداء وتطوير النتائج"]'::jsonb,
  faqs = '[{"question": "How long does SEO take to show results?", "answer": "SEO is an ongoing process. Timelines depend on competition, website condition, content quality, and the work required."}, {"question": "Do you provide technical SEO?", "answer": "Yes. Technical reviews and prioritized improvements can be included in the agreed scope."}, {"question": "Can you work with an existing website?", "answer": "Yes. Work can begin with an audit of the current website and its search performance."}]'::jsonb,
  faqs_ar = '[{"question": "متى تظهر نتائج تحسين محركات البحث؟", "answer": "السيو عملية مستمرة، وتختلف مدة ظهور النتائج حسب المنافسة وحالة الموقع وجودة المحتوى والتحسينات المطلوبة."}, {"question": "هل تقدمون خدمات السيو التقني؟", "answer": "نعم، يمكن أن تشمل الخدمة مراجعة الجوانب التقنية وتنفيذ التحسينات حسب نطاق العمل المتفق عليه."}, {"question": "هل يمكنكم العمل على موقع موجود بالفعل؟", "answer": "نعم، يمكن البدء بمراجعة الموقع الحالي وتحليل أدائه في نتائج البحث."}]'::jsonb,
  seo_title = 'SEO Services & Search Visibility | MAETHOR',
  seo_title_ar = 'خدمات SEO وتحسين الظهور في البحث | MAETHOR',
  seo_description = 'Improve technical SEO, content relevance, and organic search visibility with MAETHOR.',
  seo_description_ar = 'حسّن SEO التقني وملاءمة المحتوى والظهور العضوي في نتائج البحث مع MAETHOR.'
WHERE slug = 'seo';

UPDATE public.services
SET
  title = 'Content Strategy',
  title_ar = 'استراتيجية المحتوى',
  description = 'Create a structured content strategy that connects audience needs, brand positioning, search intent, and business objectives.',
  description_ar = 'أنشئ استراتيجية محتوى منظمة تربط احتياجات الجمهور ومكانة العلامة التجارية ونية البحث وأهداف العمل.',
  outcome = 'A consistent content direction that supports awareness, trust, and conversion.',
  outcome_ar = 'اتجاه محتوى متسق يدعم الوعي والثقة وتحقيق التحويلات.',
  headline = 'Content with a purpose. Strategy with direction.',
  headline_ar = 'محتوى له هدف، واستراتيجية لها اتجاه.',
  intro = 'MAETHOR plans content around what your audience needs to understand, what your brand needs to communicate, and what your business needs to achieve.',
  intro_ar = 'تخطط MAETHOR للمحتوى بناءً على ما يحتاج جمهورك إلى معرفته، وما تحتاج علامتك إلى توصيله، وما تسعى أعمالك إلى تحقيقه.',
  problems = '["Publishing without a clear direction","Inconsistent brand messaging","Content disconnected from customer needs","Difficulty turning ideas into a repeatable plan"]'::jsonb,
  problems_ar = '["النشر دون اتجاه واضح","عدم اتساق رسائل العلامة التجارية","محتوى غير مرتبط باحتياجات العملاء","صعوبة تحويل الأفكار إلى خطة قابلة للتكرار"]'::jsonb,
  solutions = '["Audience and topic research","Content pillars and messaging","Editorial calendars and formats","Content briefs and performance goals"]'::jsonb,
  solutions_ar = '["بحث الجمهور والموضوعات","محاور المحتوى والرسائل الأساسية","التقويم التحريري وصيغ المحتوى","موجزات المحتوى وأهداف الأداء"]'::jsonb,
  benefits = '["More consistent communication","Better alignment with audience intent","Clearer publishing priorities","Content that supports business goals"]'::jsonb,
  benefits_ar = '["اتساق أكبر في التواصل مع الجمهور", "مواءمة المحتوى مع احتياجات العملاء", "أولويات نشر أكثر وضوحاً", "محتوى يدعم أهداف العمل"]'::jsonb,
  process = '["Audience and business research", "Positioning and content pillars", "Editorial planning and content briefs", "Performance review and refinement"]'::jsonb,
  process_ar = '["بحث الجمهور وأهداف العمل", "تحديد مكانة العلامة ومحاور المحتوى", "إعداد الخطة التحريرية وموجزات المحتوى", "مراجعة الأداء وتطوير الخطة"]'::jsonb,
  faqs = '[{"question": "What does a content strategy include?", "answer": "It can include audience research, positioning, content pillars, editorial planning, briefs, and performance goals."}, {"question": "Is content strategy connected to SEO?", "answer": "Yes. Search intent and organic visibility can inform topics, formats, and content priorities."}, {"question": "Can you create a content calendar?", "answer": "Yes. An editorial calendar can be developed around your goals, channels, and publishing capacity."}]'::jsonb,
  faqs_ar = '[{"question": "ماذا تتضمن استراتيجية المحتوى؟", "answer": "يمكن أن تشمل دراسة الجمهور وتحديد مكانة العلامة ومحاور المحتوى والتخطيط التحريري وموجزات المحتوى وأهداف الأداء."}, {"question": "هل ترتبط استراتيجية المحتوى بالسيو؟", "answer": "نعم، يمكن الاستفادة من نية البحث وفرص الظهور العضوي في تحديد الموضوعات والأشكال والأولويات."}, {"question": "هل يمكن إعداد تقويم للمحتوى؟", "answer": "نعم، يمكن إعداد تقويم تحريري يتناسب مع أهدافك وقنواتك وقدرتك على النشر."}]'::jsonb,
  seo_title = 'Content Strategy Services | MAETHOR',
  seo_title_ar = 'خدمات استراتيجية المحتوى | MAETHOR',
  seo_description = 'Build a focused content strategy aligned with your audience, brand, search intent, and business goals.',
  seo_description_ar = 'أنشئ استراتيجية محتوى متوافقة مع جمهورك وعلامتك التجارية ونية البحث وأهداف أعمالك.'
WHERE slug = 'content-strategy';

UPDATE public.services
SET
  title = 'AI Video',
  title_ar = 'إنتاج الفيديو بالذكاء الاصطناعي',
  description = 'Use AI-assisted video workflows to develop engaging visual content for marketing, communication, and digital campaigns.',
  description_ar = 'استخدم سير عمل مدعومًا بالذكاء الاصطناعي لإنتاج محتوى مرئي جذاب للتسويق والتواصل والحملات الرقمية.',
  outcome = 'Create adaptable video content with a more efficient production workflow.',
  outcome_ar = 'إنتاج محتوى فيديو قابل للتطوير من خلال سير عمل أكثر كفاءة.',
  headline = 'Make visual ideas move faster.',
  headline_ar = 'حوّل أفكارك المرئية إلى محتوى أسرع.',
  intro = 'MAETHOR combines creative direction and AI-assisted production methods to help brands develop video assets suited to their message, audience, and channels.',
  intro_ar = 'تجمع MAETHOR بين التوجيه الإبداعي وأساليب الإنتاج المدعومة بالذكاء الاصطناعي لمساعدة العلامات التجارية على تطوير فيديوهات تناسب رسالتها وجمهورها وقنواتها.',
  problems = '["High effort required for repeated video variations","Difficulty producing content for multiple channels","Slow creative experimentation","Inconsistent visual communication"]'::jsonb,
  problems_ar = '["الجهد الكبير المطلوب لإنتاج نسخ متعددة من الفيديو","صعوبة إعداد محتوى لقنوات مختلفة","بطء تجربة الأفكار الإبداعية","عدم اتساق التواصل المرئي"]'::jsonb,
  solutions = '["AI-assisted video concepts and production","Short-form campaign assets","Adaptation for different platforms","Creative review and quality control"]'::jsonb,
  solutions_ar = '["أفكار وإنتاج فيديو بمساعدة الذكاء الاصطناعي","مواد مرئية للحملات القصيرة","تكييف المحتوى لمنصات مختلفة","مراجعة إبداعية وضبط الجودة"]'::jsonb,
  benefits = '["More efficient creative production", "Flexible content variations", "Assets adapted to different channels", "Faster creative experimentation"]'::jsonb,
  benefits_ar = '["كفاءة أكبر في الإنتاج الإبداعي", "إمكانية إعداد نسخ متنوعة من المحتوى", "مواد مرئية مناسبة لمختلف القنوات", "تجربة الأفكار الإبداعية بسرعة أكبر"]'::jsonb,
  process = '["Brief and creative direction", "Concept and visual development", "Video production and editing", "Review and platform adaptation"]'::jsonb,
  process_ar = '["تحديد الموجز والتوجه الإبداعي", "تطوير الفكرة والمعالجة البصرية", "إنتاج الفيديو والمونتاج", "المراجعة وتكييف الفيديو للمنصات"]'::jsonb,
  faqs = '[{"question":"Is every video fully generated by AI?","answer":"Not necessarily. The production approach depends on the brief and may combine AI-assisted tools with conventional editing."},{"question":"Can videos be adapted for social platforms?","answer":"Yes. Deliverables can be planned around the formats and specifications of the intended platforms."},{"question":"Can we maintain our brand identity?","answer":"Yes. Brand guidelines, messaging, and visual references can guide the creative process."}]'::jsonb,
  faqs_ar = '[{"question":"هل يتم إنشاء كل الفيديوهات بالكامل بالذكاء الاصطناعي؟","answer":"ليس بالضرورة؛ تعتمد طريقة الإنتاج على الموجز وقد تجمع بين أدوات الذكاء الاصطناعي والمونتاج التقليدي."},{"question":"هل يمكن تكييف الفيديوهات لمنصات التواصل؟","answer":"نعم، يمكن تجهيز المخرجات وفق الصيغ والمواصفات المطلوبة لكل منصة."},{"question":"هل يمكن الحفاظ على هوية العلامة التجارية؟","answer":"نعم، يمكن توجيه العملية الإبداعية باستخدام دليل الهوية والرسائل والمراجع المرئية."}]'::jsonb,
  seo_title = 'AI Video Production Services | MAETHOR',
  seo_title_ar = 'خدمات إنتاج الفيديو بالذكاء الاصطناعي | MAETHOR',
  seo_description = 'Create adaptable marketing and brand videos with AI-assisted production workflows from MAETHOR.',
  seo_description_ar = 'أنشئ فيديوهات تسويقية وفيديوهات للعلامة التجارية باستخدام سير عمل إنتاج مدعوم بالذكاء الاصطناعي من MAETHOR.'
WHERE slug = 'ai-video';

-- Verify which service records were updated.
SELECT slug, title, title_ar, seo_title, seo_title_ar
FROM public.services
WHERE slug IN (
  'ai-agents',
  'gtm-engineering',
  'web-development',
  'seo',
  'content-strategy',
  'ai-video'
)
ORDER BY sort_order;

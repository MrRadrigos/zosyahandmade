// Все тексты сайта на двух языках.
export const T = {
  ru: {
    nav: ['Главная', 'Готовые работы', 'На заказ', 'Обо мне', 'Вопросы', 'Доставка и контакты'],
    menu: 'Меню',
    cats: { all: 'Все', animals: 'Животные', portraits: 'Портреты', landscapes: 'Пейзажи', interior: 'Интерьерные', kids: 'Детское', names: 'Именные работы и буквы', masterpieces: 'Репродукции известных шедевров' },
    metaDesc: 'Текстильные картины ручной работы в технике кинусайга: картины из ткани по мотивам Ван Гога, Вермеера, сказок, портреты животных и именной декор для детской. Каждая работа — единственная, можно заказать похожую.',
    heroTitle: 'Текстильные картины ручной работы',
    heroText: 'Авторское искусство из ткани, созданное вручную. Каждая работа — единственная.',
    heroBtn: 'Смотреть готовые работы →',
    availTitle: 'Готовые работы', availSub: 'Оригинальные текстильные картины, доступные для покупки.',
    origLine: 'Оригинальная текстильная картина ручной работы',
    techLine: 'Создана из тщательно подобранных тканей в технике, вдохновлённой кинусайгой.',
    framed: 'в раме', framedCap: 'В раме', available: 'В наличии', sold: 'Продано', notForSale: 'Не продаётся', outOfStock: 'Нет в наличии', cm: 'см',
    priceOnRequest: 'Цена по запросу',
    buyInquire: 'Купить →', orderSimilar: 'Заказать похожую →', orderRepeat: 'Заказать повтор →',
    exampleNote: 'Эта работа — пример, она не продаётся. Похожую можно обсудить в разделе «На заказ».',
    empty: 'В этой категории пока нет работ — напишите мне, и я создам картину на заказ.',
    shipNote: 'Возможна международная доставка. Стоимость доставки рассчитывается отдельно в зависимости от страны.',
    customTitle: 'Картины на заказ',
    customText: 'Я создаю уникальные текстильные картины на заказ, адаптируя композицию, цветовую палитру и размер под ваш интерьер. Вы можете выбрать сюжет или предложить собственную идею.',
    customBtn: 'Обсудить заказ →',
    kinds: ['Животное', 'Портрет', 'Пейзаж', 'Интерьерная', 'Детская'],
    artTitleTail: 'текстильная картина ручной работы',
    customLetters: 'Именной декор для детской: каждая буква 20 × 20 см — {price} за одну букву.',
    aboutTitle: 'Обо мне',
    aboutText: 'Меня зовут Татьяна, я художник и автор текстильных картин. Мой творческий путь в технике кинусайга начался в 2014 году. С тех пор моя техника и стиль постепенно менялись. Сегодня я работаю с крупными фрагментами ткани, выразительными формами и тщательно подобранными цветовыми сочетаниями. Для меня ткань — это не просто материал. Это способ создавать картины через цвет, фактуру и форму. Каждая работа создаётся вручную и существует в единственном экземпляре.',
    signature: 'Татьяна',
    // Вопросы и ответы на главной. Блок ответа: строка — абзац, { steps: [[заголовок, абзац, …], …] } — этапы, { list: [...] } — список.
    // {years} — сколько лет с 2014 года (считается при сборке)
    faqTitle: 'Кинусайга: искусство создавать картины из ткани',
    faq: [
      { q: 'Что такое кинусайга?', a: [
        'Кинусайга — традиционная японская техника создания картин из кусочков ткани.',
        'Изначально японские мастера использовали для этого старые, изношенные кимоно, давая дорогим тканям вторую жизнь. Из фрагментов шёлка создавались изображения, которые закреплялись в специально подготовленных углублениях на деревянной основе из мягких пород дерева.',
        'Современная кинусайга несколько отличается от первоначальной техники. Сегодня в работе преимущественно используются хлопковые ткани, а также сатин, бархат и другие материалы. Основой для картин служит пенопласт, в котором делают прорези для закрепления ткани.',
        'По сути, кинусайга — это искусство создания текстильных картин из доступных материалов, где каждый фрагмент ткани становится частью единой композиции.'
      ] },
      { q: 'Как создаётся картина?', a: [
        'Создание каждой работы — последовательный процесс, который обычно включает от 4 до 6 основных этапов.',
        { steps: [
          ['Выбор эскиза', 'Всё начинается с идеи и выбора изображения, которое станет основой будущей картины. На этом этапе определяется композиция, прорабатываются основные элементы и детали.'],
          ['Подбор цветовой палитры', 'Для каждой работы формируется собственная палитра тканей. Важно не просто подобрать подходящие цвета, но и учесть фактуру, плотность и особенности каждого материала.'],
          ['Подбор тканей', 'Я использую ткани из собственной коллекции либо специально подбираю материалы в магазинах под конкретную работу. Выбор зависит от эскиза, цветового решения и того результата, который хочется получить в итоге.'],
          ['Изготовление картины', 'Самый творческий и трудоёмкий этап. Каждый фрагмент ткани подбирается, вырезается и аккуратно закрепляется в основе. Постепенно отдельные элементы складываются в цельную картину.'],
          ['Оформление в раму', 'Для каждой работы индивидуально подбирается оформление. Рамы тоже изготавливаются с использованием ткани, чтобы гармонично дополнить изображение.'],
          ['Подготовка к продаже', 'Завершающий этап — фотосъёмка готовой работы и подготовка к продаже. Каждая картина отправляется покупателю в индивидуальной коробке с красивой упаковкой.']
        ] }
      ] },
      { q: 'Сколько времени занимает изготовление одной картины?', a: [
        'Я занимаюсь кинусайгой уже {years} лет, поэтому на одну работу в среднем уходит от одного до трёх рабочих дней.',
        'Срок зависит от сложности эскиза, количества элементов, композиции и наличия подходящих тканей. В это время входит полный цикл: от подготовки материалов до оформления готовой картины в раму.'
      ] },
      { q: 'Какие размеры картин бывают?', a: [
        'Чаще всего мои работы бывают таких размеров:',
        { list: ['небольшие — примерно 25 × 25 см;', 'средние — примерно 30 × 40 см;', 'крупные — примерно 45 × 32 см.'] },
        'Каждая работа индивидуальна: размер зависит от композиции и выбранного изображения. Точный размер указан на странице каждой картины.'
      ] },
      { q: 'Можно ли заказать картину по индивидуальному эскизу?', a: [
        'Да, конечно! Пришлите изображение или референс, который вам нравится, — мы обсудим, можно ли воплотить его в технике кинусайга.',
        'Если изображение подходит, мы согласуем композицию, цветовую палитру, материалы и другие детали будущей работы.',
        'Важно: не каждое изображение можно полностью адаптировать под кинусайгу. Это зависит от особенностей эскиза и его детализации.'
      ] },
      { q: 'Можно ли сделать портрет питомца по фотографии?', a: [
        'Кинусайга не предполагает точного копирования фотографий, как, например, живописный портрет. Это самостоятельное декоративное искусство, основанное на работе с формами, цветами и фактурами ткани, и не все детали фотографии можно передать текстилем.',
        'Поэтому я не делаю точные портретные копии питомцев по фотографиям. Но мы можем обсудить стилизованную композицию, если исходное изображение подходит для этой техники.'
      ] },
      { q: 'Есть ли международная доставка?', a: [
        'Да! Я отправляю работы не только по России, но и в другие страны.',
        'Международная доставка обсуждается индивидуально. Она оплачивается отдельно, стоимость зависит от страны, размеров посылки и способа отправки. Сроки и удобный способ доставки согласовываем заранее.'
      ] }
    ],
    shipTitle: 'Доставка',
    shipText: 'Я отправляю готовые работы по России и принимаю заказы на международную доставку. Стоимость доставки не входит в стоимость картины и рассчитывается отдельно в зависимости от страны назначения, размера и способа отправки. Перед покупкой я сообщу стоимость и варианты доставки.',
    contactTitle: 'Контакты',
    contactText: 'Хотите приобрести работу? Напишите мне — я отвечу на вопросы о картине, оплате и доставке.',
    footerTag: 'Текстильные картины ручной работы', contactLink: 'Контакты',
    back: '← Все работы',
    sSize: 'Размер', sFrame: 'Рама', sPrice: 'Цена', sStatus: 'Статус', approx: 'около', included: 'включена', notIncluded: 'без рамы',
    buy: 'Купить',
    buyCaption: 'Напишите мне название работы — я подтвержу наличие, оплату и доставку.',
    askShipping: 'Задать вопрос о доставке →',
    shipPlate: 'Возможна международная доставка. Стоимость рассчитывается отдельно в зависимости от страны.',
    aboutArt: 'О работе', otherWorks: 'Другие работы',
    bannerTitle: 'Хотите похожую?', bannerBtn: 'Картины на заказ →',
    sheetTitle: 'Где вам удобно написать?', recommended: 'быстрее всего', close: 'Закрыть',
    photos: ['Работа', 'Фактура', 'В интерьере', 'Рама'],
    // Готовые сообщения: копируются в буфер и подставляются в Telegram
    msgLabel: 'Мы скопируем сообщение', copyBtn: 'Скопировать',
    copyHint: 'Вставьте сообщение в чат — я подтвержу наличие, оплату и доставку.',
    copied: 'Текст сообщения скопирован — вставьте его в чат',
    msgBuy: 'Здравствуйте! Меня интересует работа «{title}» ({price}).',
    msgBuyNoPrice: 'Здравствуйте! Меня интересует работа «{title}». Подскажите, пожалуйста, цену.',
    msgShipping: 'Здравствуйте! Подскажите, пожалуйста, стоимость доставки работы «{title}». Я нахожусь в: ',
    msgSimilar: 'Здравствуйте! Мне понравилась работа «{title}». Можно заказать похожую?',
    msgReorder: 'Здравствуйте! Хочу заказать повтор работы «{title}».',
    msgCustom: 'Здравствуйте! Хочу обсудить картину на заказ.',
    // Страница 404
    nfEyebrow: 'Страница не найдена',
    nfTitle: 'Эта работа уже нашла свой дом',
    nfText: 'Возможно, картина уже продана или страница переехала. Загляните в готовые работы — или напишите мне, и я создам похожую специально для вас.',
    nfBtn: 'Смотреть готовые работы →',
    nfTg: 'Написать в Telegram',
    nfNote: 'Если вы пришли по пину из Pinterest — пришлите мне его скриншот, и я подскажу, что похожее есть сейчас.',
    // Заголовок главной во вкладке и поиске
    homeTitle: 'ZosyaHandmadePictures — текстильные картины ручной работы',
    langName: 'Русский',
    // Cookies и Метрика
    consentText: 'Я использую cookies и Яндекс Метрику, чтобы понимать, сколько людей заходит на сайт и какие работы им интересны.',
    consentAccept: 'Принять', consentDecline: 'Отклонить', consentMore: 'Подробнее',
    consentReset: 'Изменить решение о cookies',
    consentResetDone: 'Готово. Выбор появится внизу страницы.',
    // Политика конфиденциальности ({site}, {owner}, {contact} подставляются при сборке)
    privacyLink: 'Политика конфиденциальности',
    privacyTitle: 'Политика конфиденциальности',
    privacyUpdated: 'Обновлено 13 октября 2026 г.',
    privacyOwnerDefault: 'Татьяна, автор ZosyaHandmadePictures',
    privacy: [
      ['Кто отвечает за данные', 'Сайт {site} ведёт {owner}. По любым вопросам о данных пишите: {contact}.'],
      ['Что собирается', 'Сайт не просит вводить имя, телефон или email и не хранит переписку. Если вы нажали «Принять» в уведомлении о cookies, сервис Яндекс Метрика собирает данные о посещении: IP-адрес, тип браузера и устройства, cookies, просмотренные страницы, действия на сайте и источник перехода. Если вы нажали «Отклонить», счётчик не загружается.'],
      ['Зачем', 'Чтобы понимать, сколько людей заходит на сайт, откуда они приходят и какие работы им интересны, и делать сайт удобнее. Данные не продаются и не используются для показа рекламы.'],
      ['Основание и срок', 'Статистика собирается только с вашего согласия. Отозвать его можно в любой момент кнопкой ниже. Собранные данные хранятся в Яндекс Метрике (ООО «ЯНДЕКС») по правилам этого сервиса.'],
      ['Переписка о покупке', 'Если вы пишете мне в Telegram или Instagram, переписка хранится в этих сервисах по их правилам. Я использую её только чтобы ответить на вопросы, оформить покупку и доставку.'],
      ['Хостинг', 'Сайт размещён на GitHub Pages (GitHub, Inc.). Как и любой веб-сервер, он получает IP-адрес при открытии страниц. Шрифты и остальные файлы сайта загружаются с того же сервера, без сторонних сервисов.'],
      ['Ваши права', 'Вы можете узнать, какие данные о вас обрабатываются, потребовать их исправления или удаления и отозвать согласие. Напишите: {contact} — я отвечу в течение 10 рабочих дней.']
    ]
  },
  en: {
    nav: ['Home', 'Available Art', 'Custom Art', 'About', 'FAQ', 'Delivery & Contact'],
    menu: 'Menu',
    cats: { all: 'All', animals: 'Animals', portraits: 'Portraits', landscapes: 'Landscapes', interior: 'Interior', kids: 'Kids', names: 'Names & Letters', masterpieces: 'Famous Masterpieces' },
    metaDesc: 'Original handmade textile wall art in the Japanese kinusaiga technique: fabric pictures after Van Gogh and Vermeer, fairy-tale scenes and animal portraits. Every piece is one of a kind — commissions welcome, worldwide shipping on request.',
    heroTitle: 'Original Handmade Textile Art',
    heroText: 'Unique artworks created by hand from carefully selected fabrics. Every piece is one of a kind.',
    heroBtn: 'Explore Available Art →',
    availTitle: 'Available Art', availSub: 'Original handmade textile artworks available for purchase.',
    origLine: 'Original handmade textile artwork',
    techLine: 'Created from carefully selected fabrics using the Kinusaiga-inspired textile technique.',
    framed: 'framed', framedCap: 'Framed', available: 'Available', sold: 'Sold', notForSale: 'Not for sale', outOfStock: 'Out of stock', cm: 'cm',
    priceOnRequest: 'Price on request',
    buyInquire: 'Buy / Inquire →', orderSimilar: 'Order a similar one →', orderRepeat: 'Order a remake →',
    exampleNote: 'This piece is shown as an example and is not for sale. A similar artwork can be discussed under Custom Art.',
    empty: 'No works in this category yet — message me and I’ll create one on request.',
    shipNote: 'International shipping available. Shipping cost is calculated separately depending on the destination.',
    customTitle: 'Custom Textile Art',
    customText: 'I create unique textile artworks on request, adapting the composition, colour palette and size to your space. You can choose a subject or share your own idea.',
    customBtn: 'Discuss a custom artwork →',
    kinds: ['Animal', 'Portrait', 'Landscape', 'Interior', 'Kids'],
    artTitleTail: 'Original Handmade Textile Art',
    customLetters: 'Name decor for a child’s room: each letter is 20 × 20 cm — {price} per letter.',
    aboutTitle: 'About the Artist',
    aboutText: 'My name is Tanya, and I am the artist behind ZosyaHandmadePictures. My journey into textile art began in 2014, when I discovered the Kinusaiga technique and started exploring fabric as an artistic medium. Over the years, my technique and visual style have evolved. Today I work with larger fabric shapes, expressive forms and carefully selected colour palettes. For me, fabric is more than a material — it is a way to create art through colour, texture and form. Each artwork is handmade and one of a kind.',
    signature: 'Tanya',
    faqTitle: 'Kinusaiga: the art of painting with fabric',
    faq: [
      { q: 'What is kinusaiga?', a: [
        'Kinusaiga is a traditional Japanese technique of creating pictures from pieces of fabric.',
        'Japanese artisans originally used old, worn-out kimonos, giving precious fabrics a second life. Pieces of silk were tucked into grooves carved into a soft wooden board to form an image.',
        'Modern kinusaiga differs a little from the original technique. Today it mostly uses cotton, as well as satin, velvet and other fabrics, and the base is a foam board with cuts that hold the fabric in place.',
        'In essence, kinusaiga is the art of creating textile pictures where every piece of fabric becomes part of a single composition.'
      ] },
      { q: 'How is an artwork made?', a: [
        'Each piece goes through a step-by-step process, usually four to six main stages.',
        { steps: [
          ['Choosing the design', 'It all starts with an idea and the image that will become the basis of the artwork. At this stage I plan the composition and work out the main elements and details.'],
          ['Building the colour palette', 'Every artwork gets its own palette of fabrics. It’s not only about the right colours — texture, weight and the character of each fabric matter too.'],
          ['Selecting fabrics', 'I use fabrics from my own collection or source them specially for a particular piece, depending on the design, the colour scheme and the result I want to achieve.'],
          ['Making the picture', 'The most creative and labour-intensive stage. Each piece of fabric is chosen, cut and carefully tucked into the base, until the separate elements come together into one picture.'],
          ['Framing', 'The frame is chosen individually for every artwork and is also finished with fabric, so that it complements the image.'],
          ['Preparing for sale', 'Finally, the finished artwork is photographed and prepared for sale. Every picture is shipped in its own box, beautifully packed.']
        ] }
      ] },
      { q: 'How long does it take to make one artwork?', a: [
        'I have been working in kinusaiga for {years} years, so one piece usually takes one to three working days.',
        'The time depends on the complexity of the design, the number of elements, the composition and the availability of the right fabrics. It covers the full cycle — from preparing materials to framing the finished picture.'
      ] },
      { q: 'What sizes are available?', a: [
        'My artworks most often come in these sizes:',
        { list: ['small — about 25 × 25 cm (10 × 10 in);', 'medium — about 30 × 40 cm (12 × 16 in);', 'large — about 45 × 32 cm (18 × 13 in).'] },
        'Every piece is individual, and the size depends on the composition and the chosen image. The exact size is listed on each artwork’s page.'
      ] },
      { q: 'Can I commission an artwork from my own design?', a: [
        'Yes, of course! Send me an image or reference you like, and we’ll discuss whether it can be translated into kinusaiga.',
        'If the image works for the technique, we’ll agree on the composition, colour palette, fabrics and other details of the future artwork.',
        'Please note that not every image can be fully adapted to kinusaiga — it depends on the design and its level of detail.'
      ] },
      { q: 'Can you make a pet portrait from a photo?', a: [
        'Kinusaiga is not about copying a photograph precisely, the way a painted portrait would. It is a decorative art built on shapes, colours and fabric textures, and not every detail of a photo can be rendered in textile.',
        'That’s why I don’t make exact pet portraits from photos. But we can discuss a stylised composition if the original image suits the technique.'
      ] },
      { q: 'Do you ship internationally?', a: [
        'Yes! I ship my artworks within Russia and to other countries.',
        'International shipping is arranged individually and paid separately; the cost depends on the destination, the parcel size and the shipping method. We agree on the timing and the most convenient delivery option in advance.'
      ] }
    ],
    shipTitle: 'Shipping',
    shipText: 'I offer shipping within Russia and international shipping. Shipping is not included in the artwork price and is calculated separately depending on the destination, size and shipping method. Please contact me before purchase to receive shipping options and a shipping quote.',
    contactTitle: 'Contact',
    contactText: 'Interested in an artwork? Feel free to contact me with any questions about availability, purchase or shipping.',
    footerTag: 'Original handmade textile art', contactLink: 'Contact',
    back: '← All artworks',
    sSize: 'Size', sFrame: 'Frame', sPrice: 'Price', sStatus: 'Status', approx: 'approx.', included: 'included', notIncluded: 'not included',
    buy: 'Buy',
    buyCaption: 'Send me the artwork title — I’ll confirm availability, payment and shipping.',
    askShipping: 'Ask about shipping →',
    shipPlate: 'International shipping is available. Shipping is calculated separately depending on the destination.',
    aboutArt: 'About this artwork', otherWorks: 'Other works',
    bannerTitle: 'Want something similar?', bannerBtn: 'Custom Art →',
    sheetTitle: 'Where would you like to message me?', recommended: 'fastest reply', close: 'Close',
    photos: ['Artwork', 'Texture detail', 'In interior', 'Frame'],
    msgLabel: 'We’ll copy this message', copyBtn: 'Copy',
    copyHint: 'Paste the message into the chat — I’ll confirm availability, payment and shipping.',
    copied: 'Message copied — paste it into the chat',
    msgBuy: 'Hello! I’m interested in the artwork “{title}” ({price}).',
    msgBuyNoPrice: 'Hello! I’m interested in the artwork “{title}”. Could you tell me the price?',
    msgShipping: 'Hello! Could you tell me the shipping cost for “{title}”? I’m based in: ',
    msgSimilar: 'Hello! I love “{title}”. Could I order a similar piece?',
    msgReorder: 'Hello! I’d like to order a remake of “{title}”.',
    msgCustom: 'Hello! I’d like to discuss a custom artwork.',
    nfEyebrow: 'Page not found',
    nfTitle: 'This artwork has already found its home',
    nfText: 'The piece may have been sold, or the page has moved. Take a look at the available works — or message me and I’ll create a similar one just for you.',
    nfBtn: 'Explore Available Art →',
    nfTg: 'Message on Telegram',
    nfNote: 'Came from a Pinterest pin? Send me a screenshot and I’ll show you what similar pieces are available now.',
    homeTitle: 'ZosyaHandmadePictures — Original Handmade Textile Art',
    langName: 'English',
    consentText: 'I use cookies and Yandex Metrica analytics to understand how many people visit the site and which artworks they like.',
    consentAccept: 'Accept', consentDecline: 'Decline', consentMore: 'Learn more',
    consentReset: 'Change cookie preferences',
    consentResetDone: 'Done. The choice will appear at the bottom of the page.',
    privacyLink: 'Privacy policy',
    privacyTitle: 'Privacy policy',
    privacyUpdated: 'Last updated: October 13, 2026',
    privacyOwnerDefault: 'Tanya, the artist behind ZosyaHandmadePictures',
    privacy: [
      ['Who is responsible', 'The website {site} is run by {owner}. For any questions about your data, contact: {contact}.'],
      ['What is collected', 'The site does not ask for your name, phone number or email and does not store any messages. If you click “Accept” in the cookie notice, Yandex Metrica collects visit data: IP address, browser and device type, cookies, pages viewed, actions on the site and the referring source. If you click “Decline”, the analytics script is not loaded.'],
      ['Why', 'To understand how many people visit, where they come from and which artworks interest them, and to improve the site. The data is never sold or used for advertising.'],
      ['Legal basis and retention', 'Analytics runs only with your consent (GDPR Art. 6(1)(a)). You can withdraw it at any time with the button below. Collected data is stored by Yandex Metrica (YANDEX LLC) under its own terms.'],
      ['Messages about purchases', 'If you message me on Telegram or Instagram, the conversation is stored by those services under their terms. I use it only to answer your questions and arrange purchase and shipping.'],
      ['Hosting', 'The site is hosted on GitHub Pages (GitHub, Inc.). Like any web server, it receives your IP address when pages are loaded. Fonts and all other files are served from the same server, with no third-party services.'],
      ['Your rights', 'You can ask which data about you is processed, have it corrected or deleted, and withdraw your consent. Contact: {contact}. You also have the right to lodge a complaint with your local data protection authority.']
    ]
  }
};

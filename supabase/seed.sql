-- Начальные данные из ТЗ (редакция 19.12.2026). Выполнить после schema.sql.
-- Всё ниже потом правится в админ-панели без изменения кода.

insert into courses (slug, name, summary, skills, direction, formats, age_min, age_max, age_note, lesson_minutes, lesson_note, trial_price, trial_free, price_on_request, color, is_sport, sort) values
('lego-wedo', '{"ru":"LEGO WeDo 2.0","kk":"LEGO WeDo 2.0","en":"LEGO WeDo 2.0"}',
 '{"ru":"Первое знакомство с роботами: собираем модели и оживляем их визуальным программированием.","kk":"Роботтармен алғашқы танысу: модельдер құрастырып, визуалды бағдарламалау арқылы жандандырамыз.","en":"A first step into robotics: build models and bring them to life with visual coding."}',
 '{"ru":["Конструирование","Механизмы","Датчики","Основы визуального программирования"],"kk":["Құрастыру","Механизмдер","Датчиктер","Визуалды бағдарламалау негіздері"],"en":["Building","Mechanisms","Sensors","Visual programming basics"]}',
 'robotics', '{offline}', 5, 8, null, 90, null, 2500, false, false, '#FFC400', false, 1),
('lego-spike-prime', '{"ru":"LEGO SPIKE Prime","kk":"LEGO SPIKE Prime","en":"LEGO SPIKE Prime"}',
 '{"ru":"Инженерная сборка, алгоритмы и управление роботами с датчиками.","kk":"Инженерлік құрастыру, алгоритмдер және датчиктері бар роботтарды басқару.","en":"Engineering builds, algorithms and sensor-driven robot control."}',
 '{"ru":["Инженерная сборка","Алгоритмы","Датчики","Управление роботами"],"kk":["Инженерлік құрастыру","Алгоритмдер","Датчиктер","Роботтарды басқару"],"en":["Engineering builds","Algorithms","Sensors","Robot control"]}',
 'robotics', '{offline}', 9, 17, null, 120, null, 2500, false, false, '#009DA8', false, 2),
('lego-mindstorms-ev3', '{"ru":"LEGO Mindstorms EV3","kk":"LEGO Mindstorms EV3","en":"LEGO Mindstorms EV3"}',
 '{"ru":"Автономные роботы, алгоритмы управления и инженерные задачи.","kk":"Автономды роботтар, басқару алгоритмдері және инженерлік есептер.","en":"Autonomous robots, control algorithms and engineering challenges."}',
 '{"ru":["Автономные роботы","Алгоритмы управления","Инженерные задачи"],"kk":["Автономды роботтар","Басқару алгоритмдері","Инженерлік есептер"],"en":["Autonomous robots","Control algorithms","Engineering challenges"]}',
 'robotics', '{offline}', 9, 17, null, 120, null, 2500, false, false, '#0075D4', false, 3),
('vex-iq', '{"ru":"VEX IQ","kk":"VEX IQ","en":"VEX IQ"}',
 '{"ru":"Механика, программирование в VEXcode, датчики и командные проекты.","kk":"Механика, VEXcode-та бағдарламалау, датчиктер және командалық жобалар.","en":"Mechanics, VEXcode programming, sensors and team projects."}',
 '{"ru":["Механика","VEXcode","Датчики","Командные проекты"],"kk":["Механика","VEXcode","Датчиктер","Командалық жобалар"],"en":["Mechanics","VEXcode","Sensors","Team projects"]}',
 'robotics', '{offline}', 10, 17,
 '{"ru":"Возраст уточняется: в материалах также указано 9–15 лет.","kk":"Жасы нақтыланады: материалдарда 9–15 жас деп те көрсетілген.","en":"Age range being confirmed: materials also state 9–15."}',
 120, null, 2500, false, false, '#E2492F', false, 4),
('arduino', '{"ru":"Arduino","kk":"Arduino","en":"Arduino"}',
 '{"ru":"Электроника, схемотехника и программирование микроконтроллеров на C++.","kk":"Электроника, схемотехника және C++ тілінде микроконтроллерлерді бағдарламалау.","en":"Electronics, circuit design and microcontroller programming in C++."}',
 '{"ru":["Электроника","Схемотехника","C++","Микроконтроллеры"],"kk":["Электроника","Схемотехника","C++","Микроконтроллерлер"],"en":["Electronics","Circuit design","C++","Microcontrollers"]}',
 'electronics', '{offline}', 13, 17, null, 90, null, 2500, false, false, '#00878F', false, 5),
('python', '{"ru":"Python","kk":"Python","en":"Python"}',
 '{"ru":"Программирование с нуля: алгоритмы, приложения и мини-проекты. Онлайн и офлайн.","kk":"Нөлден бағдарламалау: алгоритмдер, қосымшалар және шағын жобалар. Онлайн және офлайн.","en":"Programming from scratch: algorithms, apps and mini projects. Online and in person."}',
 '{"ru":["Программирование с нуля","Алгоритмы","Приложения","Мини-проекты"],"kk":["Нөлден бағдарламалау","Алгоритмдер","Қосымшалар","Шағын жобалар"],"en":["Programming from scratch","Algorithms","Apps","Mini projects"]}',
 'programming', '{offline,online}', 10, 17, null, 60, null, 2500, false, false, '#3B6FD8', false, 6),
('sport-robotics', '{"ru":"Спортивная робототехника","kk":"Спорттық робототехника","en":"Competitive robotics"}',
 '{"ru":"Подготовка к чемпионатам на LEGO EV3, SPIKE Prime и VEX IQ.","kk":"LEGO EV3, SPIKE Prime және VEX IQ бойынша чемпионаттарға дайындық.","en":"Championship training on LEGO EV3, SPIKE Prime and VEX IQ."}',
 '{"ru":["LEGO EV3, SPIKE Prime, VEX IQ","Подготовка к чемпионатам"],"kk":["LEGO EV3, SPIKE Prime, VEX IQ","Чемпионаттарға дайындық"],"en":["LEGO EV3, SPIKE Prime, VEX IQ","Championship training"]}',
 'robotics', '{offline}', 9, 17, null, null, null, 2500, false, false, '#0B2F63', true, 7),
('research-junior', '{"ru":"TechLab Research Junior","kk":"TechLab Research Junior","en":"TechLab Research Junior"}',
 '{"ru":"STEM-исследования: IoT, AI, робототехника и анализ данных — от идеи до защиты проекта.","kk":"STEM-зерттеулер: IoT, AI, робототехника және деректерді талдау — идеядан жобаны қорғауға дейін.","en":"STEM research in IoT, AI, robotics and data analysis, from idea to project defence."}',
 '{"ru":["STEM-исследования","IoT","AI","Робототехника","Анализ данных"],"kk":["STEM-зерттеулер","IoT","AI","Робототехника","Деректерді талдау"],"en":["STEM research","IoT","AI","Robotics","Data analysis"]}',
 'research', '{offline}', 9, 17, null, null,
 '{"ru":"2 раза в неделю","kk":"Аптасына 2 рет","en":"Twice a week"}', null, true, true, '#6B3FC4', false, 8)
on conflict (slug) do nothing;

-- Абонементы (₸)
insert into tariffs (course_id, lessons, price, sort)
select c.id, t.lessons, t.price, t.lessons from courses c
join (values
  ('lego-wedo',1,5500),('lego-wedo',4,20000),('lego-wedo',8,35000),('lego-wedo',12,52500),
  ('lego-spike-prime',1,6500),('lego-spike-prime',4,25000),('lego-spike-prime',8,40000),('lego-spike-prime',12,60000),
  ('lego-mindstorms-ev3',1,6500),('lego-mindstorms-ev3',4,25000),('lego-mindstorms-ev3',8,40000),('lego-mindstorms-ev3',12,60000),
  ('vex-iq',1,5500),('vex-iq',4,25000),('vex-iq',8,40000),('vex-iq',12,60000),
  ('arduino',1,6500),('arduino',4,25000),('arduino',8,40000),('arduino',12,55000),
  ('sport-robotics',4,25000),('sport-robotics',8,45000),('sport-robotics',12,70000),
  ('python',8,35000),('python',12,48000),('python',24,89000),('python',48,171000)
) as t(slug,lessons,price) on t.slug = c.slug
where not exists (select 1 from tariffs x where x.course_id = c.id);

-- Категории соревнований: даты не заполнены до подтверждения организаторами
insert into competitions (category, title, age_min, age_max, registration, confirmed)
select v.c, jsonb_build_object('ru', v.c, 'kk', v.c, 'en', v.c), 9, 17, 'tbc', false
from (values ('Astana Tech Cup'),('Роботек'),('Alem Tech Fest'),('WRO'),('FIRST LEGO League'),('VEX IQ Robotics Competition')) v(c)
where not exists (select 1 from competitions);

insert into settings (key, value) values
('contacts', '{"address":{"ru":"г. Астана, ул. Алихан Бокейхана, 17/1, ВП-7, возле 2-го подъезда","kk":"Астана қ., Әлихан Бөкейхан к-сі, 17/1, ТҮ-7, 2-кіреберіс жанында","en":"Astana, 17/1 Alikhan Bokeikhan St., unit 7, by entrance 2"},"whatsapp":"77779856129","whatsapp_display":"+7 777 985 61 29","instagram":"techlab_astana"}'),
('map', '{"lat":null,"lon":null,"query":"Астана, улица Алихан Бокейхана, 17/1","confirmed":false}')
on conflict (key) do nothing;

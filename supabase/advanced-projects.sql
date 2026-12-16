-- PakSpark advanced university project listings.
-- Project images are genuine third-party prototype/reference photographs.
-- Confirm image reuse permissions and keep attribution before commercial promotion.
insert into public.projects
(slug,title,category,summary,description,specifications,bom,difficulty,estimated_days,price_amount,currency,featured,published,image_path)
values
('radar-system','Ultrasonic Radar Detection System','Radar & Sensing',
'Build a rotating 180° object-scanning demonstrator with live radar visualization.',
'Use an ultrasonic sensor on a servo to scan for nearby objects and stream angle and distance readings to a desktop display. This is an ultrasonic sonar demonstrator, not a radio-frequency radar.',
'{"scan":"180-degree servo sweep","sensor":"HC-SR04 ultrasonic ranging","visualization":"Live desktop radar display","extensions":"Object alerts, logging, ESP32 wireless dashboard"}'::jsonb,
'["Arduino Uno or ESP32","HC-SR04 ultrasonic sensor","SG90 servo","Buzzer and LEDs","Laptop dashboard"]'::jsonb,
'Intermediate',21,null,'PKR',true,true,'https://egecoskun.tech/assets/servo-radar.jpg'),
('dual-axis-solar-tracker','Dual-Axis Sun-Tracking Mini Solar System','Power & Energy',
'Build a compact solar panel platform that follows the Sun on two axes.',
'Use light sensors and motor control to orient a mini solar panel. Measure voltage, current and energy output and compare the tracker with a fixed panel.',
'{"tracking":"Dual-axis closed-loop tracking","sensors":"Four LDR sensors","measurement":"Voltage, current and energy comparison","controller":"Arduino or ESP32"}'::jsonb,
'["Arduino or ESP32","Mini solar panel","Four LDR sensors","Two geared servos or stepper motors","Motor drivers","Voltage/current sensor"]'::jsonb,
'Intermediate',28,null,'PKR',true,true,'https://mdpi-res.com/processes/processes-08-01309/article_deploy/html/images/processes-08-01309-g003-550.jpg'),
('raspberry-pi-ai-assistant','Raspberry Pi AI Voice Assistant','AI & Computing',
'Create an Alexa-style desktop assistant with wake-word detection and spoken AI responses.',
'Build a voice-first assistant with speech recognition, an AI conversation engine, text-to-speech and an optional touchscreen or OLED. AI inference may use a cloud API or a separate capable computer; a standard Raspberry Pi is not assumed to run a large model locally.',
'{"platform":"Raspberry Pi 4 or 5","pipeline":"Wake word, speech-to-text, AI response, text-to-speech","interface":"Microphone, speaker, optional touchscreen or OLED","extensions":"Timers, weather, reminders and smart-home GPIO"}'::jsonb,
'["Raspberry Pi 4 or 5","USB microphone or microphone array","Speaker","microSD card","Optional touchscreen or OLED","Stable power supply"]'::jsonb,
'Advanced',42,null,'PKR',true,true,'https://kaifeng-jia.github.io/ECE5725/pics/object.jpg'),
('intelligent-traffic-management','Intelligent Traffic Management System','Smart Cities & Automation',
'Create a tabletop smart intersection with camera-based vehicle detection and adaptive traffic lights.',
'Detect vehicle density using a camera or sensors and dynamically adjust signal timing. Optional extensions include emergency-vehicle priority, vehicle counting and a monitoring dashboard. This is a laboratory demonstrator, not equipment for controlling public-road signals.',
'{"detection":"Camera-based vehicle detection or sensor counting","control":"Adaptive signal timing","extensions":"Emergency priority and live dashboard","safety":"Tabletop demonstrator only"}'::jsonb,
'["Raspberry Pi or laptop","Camera","Arduino/ESP32 or relay driver","LED traffic signals","Miniature road model","Toy vehicles"]'::jsonb,
'Advanced',42,null,'PKR',true,true,'https://d112y698adiu2z.cloudfront.net/photos/production/software_photos/004/120/949/datas/original.jpeg')
on conflict(slug) do update set
title=excluded.title,category=excluded.category,summary=excluded.summary,description=excluded.description,
specifications=excluded.specifications,bom=excluded.bom,difficulty=excluded.difficulty,
estimated_days=excluded.estimated_days,published=true,image_path=excluded.image_path;

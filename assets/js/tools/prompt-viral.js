/* ============================================
   PROMPT STUDIO - Prompt Viral (Native)
   100 Prompt AI untuk Video & Gambar Viral
   Sumber: Spreadsheet 100 Prompt AI Viral
   ============================================ */

WTS.Tools = WTS.Tools || {};
WTS.Tools.PromptViral = {
  DATA_VIDEO: [
    { cat:"Product Showcase", t:"Iced Coffee Pour", p:"A cinematic close-up video of iced coffee being poured into a clear glass with slow-motion splash, soft morning light, premium café atmosphere, realistic liquid physics, shallow depth of field, rich texture, elegant product movement, high detail, 9:16.", neg:"blurry, low detail, distorted glass, extra hands, text, watermark, logo", hook:"visual hook pembuka", niche:"food, beverage, cafe", level:"Mudah", viral:"Tinggi", spec:"6-8 detik, 9:16" },
    { cat:"Product Showcase", t:"Perfume Hero Shot", p:"Luxury perfume bottle on a reflective black surface, dramatic spotlight, floating mist, slow camera push-in, premium fashion campaign mood, ultra realistic glass reflections, elegant shadows, cinematic ad style, 9:16.", neg:"cheap lighting, dust, extra objects, text, watermark, deformed bottle", hook:"premium reveal", niche:"beauty, fragrance, personal brand", level:"Menengah", viral:"Tinggi", spec:"5-7 detik, 9:16" },
    { cat:"UGC Style", t:"Unboxing Gadget", p:"Realistic UGC-style handheld video of a creator opening a new wireless earbud box on a clean desk, natural room light, authentic hand movement, casual excitement, close-up product details, social-first framing, 9:16.", neg:"studio lighting, fake hands, blur, duplicate objects, text overlay, watermark", hook:"authentic first impression", niche:"tech, gadget, affiliate", level:"Mudah", viral:"Tinggi", spec:"8-12 detik, 9:16" },
    { cat:"Before-After", t:"Room Makeover", p:"A stylish before-and-after transformation of a small bedroom into a cozy minimalist workspace, smooth transitions, warm daylight, realistic interior details, visually satisfying progression, modern lifestyle aesthetic, 9:16.", neg:"messy anatomy, broken furniture, flicker, text, watermark, distorted room", hook:"transformasi memuaskan", niche:"interior, property, lifestyle", level:"Menengah", viral:"Tinggi", spec:"8-10 detik, 9:16" },
    { cat:"Food Visual", t:"Burger Assembly", p:"Macro cinematic video of a gourmet burger being assembled layer by layer, melting cheese, glossy bun, sizzling patty, dramatic side lighting, rich textures, slow motion food advertisement style, 9:16.", neg:"burnt texture, extra ingredients, text, logo, low detail, watermark", hook:"satisfying build-up", niche:"food, restaurant, culinary brand", level:"Menengah", viral:"Tinggi", spec:"6-8 detik, 9:16" },
    { cat:"Branding Visual", t:"Skincare Morning Ritual", p:"Soft cinematic video of a morning skincare routine with elegant bottle close-ups, natural bathroom light, clean white tones, fresh skin texture, calm luxury beauty mood, premium brand storytelling, 9:16.", neg:"plastic skin, messy background, extra fingers, text, watermark, oversaturation", hook:"aspirational lifestyle", niche:"beauty, skincare, wellness", level:"Mudah", viral:"Tinggi", spec:"7-9 detik, 9:16" },
    { cat:"Storytelling", t:"Freelancer Workday", p:"Mini-documentary style video following a freelancer working from a café, laptop setup, typing, coffee sip, note-taking, urban ambience, natural motion, relatable productive day narrative, 9:16.", neg:"staged acting, blur, duplicate limbs, text, watermark, extreme contrast", hook:"day in the life", niche:"personal brand, freelancer, productivity", level:"Mudah", viral:"Sedang", spec:"10-15 detik, 9:16" },
    { cat:"Educational Hook", t:"Marketing Tips Intro", p:"Fast-paced visual intro for a marketing tips video, floating analytics charts, laptop screen, pointing gestures, clean office background, energetic business creator vibe, modern content creator style, 9:16.", neg:"messy charts, unreadable text, extra fingers, glitch, watermark", hook:"stop-scroll business hook", niche:"marketing, edukasi, personal brand", level:"Menengah", viral:"Sedang", spec:"4-6 detik, 9:16" },
    { cat:"Travel Mood", t:"Sunrise Beach Walk", p:"Cinematic travel video of a person walking along the beach at sunrise, golden light, gentle waves, soft breeze, dreamy lens flare, slow-motion footsteps, calm aspirational lifestyle, 9:16.", neg:"crowded beach, distortion, blur, text, watermark, harsh shadows", hook:"escapist emotion", niche:"travel, resort, lifestyle", level:"Mudah", viral:"Sedang", spec:"6-9 detik, 9:16" },
    { cat:"Product Demo", t:"Smartwatch Features", p:"Clean tech commercial video demonstrating a smartwatch screen, wrist close-ups, workout scene, notification animation, sleek metallic reflections, premium modern lighting, high-end product demo feel, 9:16.", neg:"broken UI, unreadable icons, extra limbs, text, watermark, blur", hook:"feature showcase", niche:"tech, gadget, e-commerce", level:"Menengah", viral:"Sedang", spec:"7-10 detik, 9:16" },
    { cat:"Fashion Visual", t:"Streetwear Outfit", p:"Editorial fashion video of a model walking through an urban street in modern streetwear, dynamic camera movement, cool tones, confident body language, premium campaign style, stylish motion blur, 9:16.", neg:"deformed body, extra limbs, bad clothing folds, text, watermark", hook:"confidence and style", niche:"fashion, personal brand, clothing brand", level:"Menengah", viral:"Tinggi", spec:"6-8 detik, 9:16" },
    { cat:"Property Tour", t:"Modern Living Room", p:"Smooth walkthrough video of a modern minimalist living room with natural daylight, elegant furniture, clean architecture, wide lens movement, premium property showcase, realistic interior styling, 9:16.", neg:"warped walls, duplicate furniture, blur, text, watermark, dark room", hook:"premium property reveal", niche:"property, interior, real estate", level:"Menengah", viral:"Sedang", spec:"7-10 detik, 9:16" },
    { cat:"Problem-Solution", t:"Messy Desk to Organized", p:"A satisfying transformation from a cluttered desk to a clean organized productivity setup, quick cuts, cable management close-ups, soft office light, realistic textures, highly shareable visual satisfaction, 9:16.", neg:"duplicate items, unstable camera, blur, text, watermark", hook:"problem to solution", niche:"productivity, office, gadget", level:"Mudah", viral:"Tinggi", spec:"5-7 detik, 9:16" },
    { cat:"Seasonal Campaign", t:"Ramadan Gift Box", p:"Warm festive commercial video of a premium Ramadan gift box opening, elegant ribbon movement, golden accents, soft lantern bokeh, intimate family gifting mood, refined product focus, 9:16.", neg:"religious symbols errors, clutter, text, watermark, low detail", hook:"seasonal gifting emotion", niche:"gift, hampers, retail brand", level:"Menengah", viral:"Sedang", spec:"6-8 detik, 9:16" },
    { cat:"Food Visual", t:"Noodle Pull", p:"Ultra close-up video of hot noodles being lifted with steam rising, glossy sauce, cinematic kitchen lighting, mouthwatering texture, slow motion stretch, satisfying food content, 9:16.", neg:"strange noodles, blur, extra chopsticks, text, watermark", hook:"satisfying texture moment", niche:"food, culinary creator, restaurant", level:"Mudah", viral:"Tinggi", spec:"4-6 detik, 9:16" },
    { cat:"Luxury Lifestyle", t:"Watch and Coffee Desk", p:"Luxury lifestyle video featuring an elegant watch, espresso cup, leather notebook, and soft morning sunlight on a wooden desk, slow dolly motion, premium masculine aesthetic, 9:16.", neg:"cheap props, extra objects, blur, text, watermark", hook:"quiet luxury mood", niche:"watch, men's lifestyle, personal brand", level:"Menengah", viral:"Sedang", spec:"6-8 detik, 9:16" },
    { cat:"Storytelling", t:"Small Business Packing Orders", p:"Authentic small business story video showing hands packing online orders, tissue wrapping, thank-you card, shipping label, warm studio light, emotional handmade brand feeling, 9:16.", neg:"broken hands, unreadable labels, text overlay, watermark, blur", hook:"behind the brand", niche:"UMKM, handmade, e-commerce", level:"Mudah", viral:"Tinggi", spec:"8-10 detik, 9:16" },
    { cat:"Fitness Visual", t:"Workout Energy", p:"High-energy fitness video of a person doing intense gym training, close-ups of sneakers, grip, sweat, determined expression, dramatic contrast, motivational sports commercial feel, 9:16.", neg:"deformed body, extra weights, text, watermark, blur", hook:"energy burst", niche:"fitness, activewear, supplement", level:"Menengah", viral:"Sedang", spec:"5-8 detik, 9:16" },
    { cat:"Beauty Demo", t:"Lip Tint Application", p:"Beauty close-up of lip tint being applied smoothly, natural skin texture, soft daylight, elegant handheld framing, glossy result reveal, premium clean beauty ad style, 9:16.", neg:"plastic lips, bad anatomy, extra fingers, text, watermark", hook:"instant result reveal", niche:"beauty, skincare, makeup", level:"Menengah", viral:"Tinggi", spec:"5-7 detik, 9:16" },
    { cat:"Educational Hook", t:"Finance Tips Intro", p:"Short-form finance content intro with calculator, notebook, typing on laptop, phone notifications, clean desk movement, sharp modern business visuals supporting an educational talking-head format, 9:16.", neg:"messy UI, unreadable numbers, text, watermark, blur", hook:"credibility opening", niche:"finance, edukasi, bisnis", level:"Mudah", viral:"Sedang", spec:"4-6 detik, 9:16" },
    { cat:"Product Showcase", t:"Sneaker Reveal", p:"Stylized product reveal of fresh white sneakers rotating slowly on a concrete surface with urban lighting, dramatic shadow play, crisp fabric texture, premium street commercial mood, 9:16.", neg:"distorted shoe, dirt, blur, text, watermark, duplicate laces", hook:"fresh drop reveal", niche:"fashion, footwear, e-commerce", level:"Menengah", viral:"Tinggi", spec:"5-7 detik, 9:16" },
    { cat:"Cinematic B-roll", t:"Coffee Shop Atmosphere", p:"Cozy cinematic b-roll of a coffee shop interior, barista pouring espresso, warm tungsten light, soft chatter ambience, shallow depth of field, inviting lifestyle branding mood, 9:16.", neg:"crowded frame, blur, text, watermark, inconsistent lighting", hook:"atmosphere selling", niche:"cafe, hospitality, lifestyle", level:"Mudah", viral:"Sedang", spec:"8-10 detik, 9:16" },
    { cat:"Tutorial Support", t:"Design Process", p:"A creator sketching design ideas on a tablet, switching between mood board, color selection, and final layout, smooth hand movement, clean desk setup, professional creative workflow, 9:16.", neg:"bad UI, extra stylus, blur, watermark, unreadable screen", hook:"process reveal", niche:"design, creative service, freelancer", level:"Menengah", viral:"Sedang", spec:"7-9 detik, 9:16" },
    { cat:"Emotional Visual", t:"Gift Moment", p:"Heartwarming scene of a daughter giving a gift box to her mother in a softly lit living room, gentle smiles, intimate eye contact, emotional commercial storytelling, natural movement, 9:16.", neg:"awkward faces, extra fingers, blur, text, watermark", hook:"human connection", niche:"gift, family brand, campaign", level:"Menengah", viral:"Sedang", spec:"6-8 detik, 9:16" },
    { cat:"Product Demo", t:"Portable Blender", p:"Demonstration video of a portable blender making a fruit smoothie, colorful ingredients dropping in, clean kitchen background, smooth close-ups, healthy lifestyle branding, 9:16.", neg:"spilled mess, strange fruit, blur, text, watermark", hook:"instant utility demo", niche:"kitchen gadget, healthy lifestyle", level:"Mudah", viral:"Sedang", spec:"6-8 detik, 9:16" },
    { cat:"Hospitality", t:"Hotel Room Arrival", p:"A luxury hotel room arrival sequence, curtains opening to city view, suitcase rolling in, bed details, welcome drink on table, cinematic hospitality advertising style, 9:16.", neg:"warped room, blur, text, watermark, duplicate furniture", hook:"arrival fantasy", niche:"hotel, travel, hospitality", level:"Menengah", viral:"Sedang", spec:"7-10 detik, 9:16" },
    { cat:"Personal Branding", t:"Speaker Preparing for Webinar", p:"A professional creator preparing for a webinar, adjusting microphone, checking slides, taking notes, confident calm energy, modern home office lighting, expert personal brand tone, 9:16.", neg:"bad laptop, extra fingers, blur, text, watermark", hook:"expert at work", niche:"coach, consultant, educator", level:"Mudah", viral:"Sedang", spec:"7-9 detik, 9:16" },
    { cat:"Retail Visual", t:"Boutique Shopping Scene", p:"Elegant boutique shopping scene with hands browsing curated clothing racks, textured fabrics, warm upscale lighting, tasteful movement, premium fashion retail mood, 9:16.", neg:"crowded store, deformed clothes, blur, text, watermark", hook:"aspirational browsing", niche:"fashion retail, boutique", level:"Mudah", viral:"Sedang", spec:"6-8 detik, 9:16" },
    { cat:"Food Prep", t:"Matcha Whisking", p:"Calming close-up of matcha being whisked in a ceramic bowl, soft natural window light, fine foam texture, mindful aesthetic, soothing slow visual content, 9:16.", neg:"messy liquid, blur, text, watermark, bad hands", hook:"calming ritual", niche:"beverage, cafe, wellness", level:"Mudah", viral:"Sedang", spec:"5-7 detik, 9:16" },
    { cat:"Tech Lifestyle", t:"Creator Editing Video", p:"A content creator editing short-form video on a laptop with dual-screen setup, keyboard close-ups, timeline scrubbing, moody desk lighting, focused modern productivity aesthetic, 9:16.", neg:"broken interface, blur, extra fingers, text, watermark", hook:"behind-the-scenes workflow", niche:"creator, freelancer, tech", level:"Menengah", viral:"Sedang", spec:"8-10 detik, 9:16" },
    { cat:"Automotive", t:"Car Detail Wash", p:"Premium automotive detail wash video, water beads on glossy black car surface, foam rinse, wheel close-up, dramatic reflections, high-end car care advertisement feel, 9:16.", neg:"warped car, blur, text, watermark, bad reflections", hook:"satisfying shine", niche:"automotive, detailing, car care", level:"Menengah", viral:"Tinggi", spec:"6-8 detik, 9:16" },
    { cat:"Wellness", t:"Spa Relaxation", p:"Soft luxury wellness video inside a modern spa, towel folds, herbal tea steam, candle glow, gentle hand movement, peaceful premium relaxation atmosphere, 9:16.", neg:"cheap decor, blur, text, watermark, clutter", hook:"calm luxury", niche:"spa, wellness, hospitality", level:"Mudah", viral:"Sedang", spec:"6-9 detik, 9:16" },
    { cat:"Craft Process", t:"Pottery Making", p:"Artisan documentary-style video of pottery being shaped by hand on a spinning wheel, clay texture close-up, earthy studio light, highly tactile handmade process, 9:16.", neg:"broken hands, messy frame, text, watermark, blur", hook:"satisfying making process", niche:"craft, handmade, UMKM", level:"Menengah", viral:"Tinggi", spec:"8-10 detik, 9:16" },
    { cat:"Service Business", t:"Barber Transformation", p:"Sharp barbershop transformation video from overgrown hair to clean fade cut, clipper close-ups, mirror reveal, modern masculine interior, premium grooming ad style, 9:16.", neg:"bad anatomy, extra tools, blur, text, watermark", hook:"clear before-after service", niche:"barber, grooming, service business", level:"Menengah", viral:"Tinggi", spec:"7-9 detik, 9:16" },
    { cat:"Food Packaging", t:"Snack Flat Lay Animation", p:"Playful product animation of packaged snacks sliding into frame on bright colorful background, dynamic movement, crisp shadows, fun commercial style for social media, 9:16.", neg:"wrinkled package, blur, text, watermark, duplicate objects", hook:"energetic product pop", niche:"FMCG, snack brand, retail", level:"Menengah", viral:"Sedang", spec:"4-6 detik, 9:16" },
    { cat:"Luxury Interior", t:"Architectural Staircase", p:"Cinematic shot of a luxury architectural staircase with sunlight patterns, smooth camera glide, clean lines, premium residential design mood, minimal and sophisticated, 9:16.", neg:"warped architecture, blur, text, watermark, extra furniture", hook:"design admiration", niche:"property, architecture, interior", level:"Menengah", viral:"Sedang", spec:"5-8 detik, 9:16" },
    { cat:"Pet Content", t:"Dog Cafe Moment", p:"Adorable realistic video of a happy dog sitting in a pet-friendly café, owner interaction, natural daylight, playful expressions, wholesome social media content, 9:16.", neg:"mutated dog, extra limbs, text, watermark, blur", hook:"cute stop-scroll moment", niche:"pet brand, cafe, lifestyle", level:"Mudah", viral:"Tinggi", spec:"5-7 detik, 9:16" },
    { cat:"Event Promo", t:"Creative Workshop Teaser", p:"Fast-paced teaser for a creative workshop event, name tags, notebook scribbles, speaker mic check, audience laughter, energetic montage with inspiring professional vibe, 9:16.", neg:"crowd distortion, blur, text, watermark, awkward faces", hook:"FOMO teaser", niche:"event, workshop, edukasi", level:"Menengah", viral:"Sedang", spec:"6-8 detik, 9:16" },
    { cat:"Product Detail", t:"Leather Bag Craftsmanship", p:"Macro luxury video of a leather bag detail, zipper glide, stitching close-up, hand carrying motion, warm directional light, premium craftsmanship storytelling, 9:16.", neg:"cheap texture, broken bag, blur, text, watermark", hook:"craftsmanship value", niche:"fashion, leather goods, retail", level:"Menengah", viral:"Sedang", spec:"6-8 detik, 9:16" },
    { cat:"Learning Content", t:"Language Learning Routine", p:"A productive language-learning routine video with notebook, phone flashcards, coffee, highlighted textbook, clean desk overhead angles, calm disciplined study vibe, 9:16.", neg:"messy desk, blur, text, watermark, unreadable pages", hook:"motivational routine", niche:"edukasi, app belajar, personal brand", level:"Mudah", viral:"Sedang", spec:"7-9 detik, 9:16" },
    { cat:"Product Showcase", t:"Candle Lighting", p:"Cozy home product video of a scented candle being lit, soft shadows, warm evening ambiance, smoke curl detail, intimate lifestyle storytelling, premium home fragrance mood, 9:16.", neg:"bad flame, blur, text, watermark, extra objects", hook:"cozy atmosphere hook", niche:"home decor, candle brand, lifestyle", level:"Mudah", viral:"Sedang", spec:"5-7 detik, 9:16" },
    { cat:"Professional Services", t:"Consultant Client Meeting", p:"Professional service branding video of a consultant meeting a client in a bright office, handshake, discussion notes, laptop presentation, confident and trustworthy business atmosphere, 9:16.", neg:"awkward hands, blur, text, watermark, strange faces", hook:"trust and professionalism", niche:"agency, consultant, B2B", level:"Menengah", viral:"Sedang", spec:"7-10 detik, 9:16" },
    { cat:"Beauty Visual", t:"Hair Serum Shine", p:"Close-up beauty commercial of hair serum applied to glossy healthy hair, smooth strand movement, soft backlight, luxurious beauty campaign mood, realistic shine and texture, 9:16.", neg:"plastic hair, blur, text, watermark, extra hands", hook:"instant glossy payoff", niche:"beauty, hair care", level:"Menengah", viral:"Tinggi", spec:"5-7 detik, 9:16" },
    { cat:"Home Living", t:"Morning Kitchen Scene", p:"Sunlit morning kitchen routine with fresh fruit, toast, pouring tea, natural domestic movement, airy home living aesthetic, wholesome and aspirational social video, 9:16.", neg:"messy background, blur, text, watermark, warped room", hook:"soft aspirational morning", niche:"home, family, kitchen brand", level:"Mudah", viral:"Sedang", spec:"7-9 detik, 9:16" },
    { cat:"Startup Visual", t:"Team Brainstorming", p:"Modern startup team brainstorming in a glass meeting room, sticky notes, sketching ideas, laughter, laptop planning, energetic but professional company culture montage, 9:16.", neg:"awkward faces, blur, text, watermark, duplicate hands", hook:"team energy", niche:"startup, SaaS, employer brand", level:"Menengah", viral:"Sedang", spec:"6-8 detik, 9:16" },
    { cat:"Product Utility", t:"Portable Projector at Night", p:"A portable projector turning a blank wall into a cozy movie night scene, dim warm room light, popcorn, soft blankets, magical home entertainment atmosphere, 9:16.", neg:"bad projection, blur, text, watermark, warped wall", hook:"instant lifestyle use case", niche:"tech, gadget, home entertainment", level:"Menengah", viral:"Sedang", spec:"7-9 detik, 9:16" },
    { cat:"Jewelry Visual", t:"Gold Ring Close-up", p:"Luxury macro video of a gold ring catching light on a velvet surface, slow elegant rotation, sparkling reflections, premium jewelry campaign style, ultra refined detail, 9:16.", neg:"fake sparkle, blur, text, watermark, distorted ring", hook:"luxury sparkle", niche:"jewelry, fashion, retail", level:"Menengah", viral:"Tinggi", spec:"4-6 detik, 9:16" },
    { cat:"Food Story", t:"Bakery Morning Prep", p:"Warm artisan bakery opening sequence with flour dust, dough kneading, tray arrangement, early morning light, handcrafted food storytelling, intimate small business atmosphere, 9:16.", neg:"messy anatomy, blur, text, watermark, bad dough", hook:"crafted with care", niche:"bakery, food brand, UMKM", level:"Menengah", viral:"Sedang", spec:"8-10 detik, 9:16" },
    { cat:"Outdoor Brand", t:"Hiking Gear Action", p:"Adventure lifestyle video of a hiker using outdoor gear on a mountain trail, wind movement, wide scenic backdrop, rugged confidence, modern outdoor brand ad style, 9:16.", neg:"unsafe pose, blur, text, watermark, warped landscape", hook:"adventure aspiration", niche:"outdoor, travel gear, apparel", level:"Menengah", viral:"Sedang", spec:"6-9 detik, 9:16" },
    { cat:"Call to Action", t:"Limited Offer Visual", p:"Clean promotional social video showing a premium product on a minimal background with fast push-ins, subtle countdown-style energy, elegant spotlight, urgency without clutter, 9:16.", neg:"loud graphics, text in image, watermark, blur, extra objects", hook:"urgent premium promo", niche:"e-commerce, campaign, retail", level:"Mudah", viral:"Sedang", spec:"4-6 detik, 9:16" },
  ],

  DATA_GAMBAR: [
    { cat:"Branding Visual", t:"Natural Skincare Bottles", p:"Premium editorial product photo of natural skincare bottles on a clean stone surface, soft daylight, elegant shadows, minimal luxury composition, realistic packaging, beauty campaign mood, 4k.", neg:"blur, low resolution, extra objects, text, watermark, distorted bottle", hook:"clean premium identity", niche:"beauty, skincare, personal brand", level:"Mudah", viral:"Tinggi", spec:"1:1 atau 4:5" },
    { cat:"Product Hero", t:"Iced Coffee Poster", p:"Commercial food photograph of an iced coffee in a transparent cup with soft condensation, floating coffee beans, warm sunlight, premium café branding style, high detail, 4:5.", neg:"messy liquid, blur, text, watermark, bad hands, duplicate beans", hook:"refreshing product highlight", niche:"food, beverage, cafe", level:"Mudah", viral:"Tinggi", spec:"4:5" },
    { cat:"Fashion Editorial", t:"Streetwear Portrait", p:"Urban fashion editorial portrait of a confident young adult in modern streetwear, dramatic city background, clean composition, stylish posture, magazine-quality lighting, high detail, 4:5.", neg:"bad anatomy, extra limbs, blur, text, watermark, broken clothing", hook:"attitude and style", niche:"fashion, clothing brand, personal brand", level:"Menengah", viral:"Tinggi", spec:"4:5" },
    { cat:"Product Hero", t:"Wireless Earbuds", p:"Sleek commercial product render of wireless earbuds in charging case on a reflective dark surface, premium lighting, subtle blue glow, minimalist high-tech advertising feel, ultra realistic, 1:1.", neg:"cheap plastic, blur, text, watermark, distorted case", hook:"high-tech premium feel", niche:"tech, gadget, e-commerce", level:"Menengah", viral:"Sedang", spec:"1:1" },
    { cat:"Food Visual", t:"Burger Hero Shot", p:"Mouthwatering burger hero shot with melting cheese, glossy bun, dramatic side lighting, dark moody background, high-detail food advertising style, realistic texture, 4:5.", neg:"burnt food, blur, text, watermark, extra ingredients", hook:"crave-inducing visual", niche:"food, restaurant, culinary brand", level:"Mudah", viral:"Tinggi", spec:"4:5" },
    { cat:"Luxury Product", t:"Perfume Bottle", p:"Luxury perfume bottle on glossy black marble with dramatic spotlight and subtle mist, elegant reflections, premium fragrance campaign style, ultra detailed, 4k.", neg:"cheap glass, blur, text, watermark, extra objects", hook:"mysterious luxury", niche:"beauty, fragrance, retail", level:"Menengah", viral:"Tinggi", spec:"4:5" },
    { cat:"Lifestyle Branding", t:"Freelancer Desk Setup", p:"Aesthetic freelancer desk setup with laptop, notebook, coffee cup, natural light from the side, calm productive atmosphere, modern creator workspace, realistic textures, 4:5.", neg:"messy desk, blur, text, watermark, broken laptop", hook:"relatable productive mood", niche:"personal brand, freelancer, productivity", level:"Mudah", viral:"Sedang", spec:"4:5" },
    { cat:"Property Visual", t:"Minimalist Living Room", p:"Bright minimalist living room interior with elegant sofa, wood textures, large window, natural daylight, clean styling, architectural photography quality, 4:5.", neg:"warped walls, blur, text, watermark, duplicate furniture", hook:"premium clean interior", niche:"property, interior, real estate", level:"Menengah", viral:"Sedang", spec:"4:5" },
    { cat:"Beauty Campaign", t:"Lip Tint Close-up", p:"Beauty advertising close-up of glossy lip tint on naturally textured lips, soft daylight, minimal palette, clean premium makeup campaign, high detail, 4:5.", neg:"plastic skin, blur, extra lips, text, watermark", hook:"instant result visual", niche:"beauty, makeup, skincare", level:"Menengah", viral:"Tinggi", spec:"4:5" },
    { cat:"Travel Mood", t:"Sunrise Beach", p:"Cinematic travel still of a person walking on a quiet beach at sunrise, golden light, soft ocean waves, dreamy atmosphere, aspirational and peaceful, 4:5.", neg:"crowded beach, blur, text, watermark, distorted body", hook:"escape and calm", niche:"travel, hospitality, lifestyle", level:"Mudah", viral:"Sedang", spec:"4:5" },
    { cat:"Food Flat Lay", t:"Healthy Breakfast", p:"Bright overhead flat lay of a healthy breakfast with granola bowl, fresh fruit, coffee, linen texture, clean natural light, premium social media food styling, 1:1.", neg:"messy layout, blur, text, watermark, extra plates", hook:"clean healthy aspiration", niche:"food, nutrition, cafe", level:"Mudah", viral:"Sedang", spec:"1:1" },
    { cat:"Product Context", t:"Portable Blender in Kitchen", p:"Portable blender placed in a bright modern kitchen with fresh fruit around it, clean commercial composition, healthy lifestyle mood, realistic product proportions, 4:5.", neg:"warped kitchen, blur, text, watermark, broken appliance", hook:"use-case clarity", niche:"kitchen gadget, healthy lifestyle", level:"Mudah", viral:"Sedang", spec:"4:5" },
    { cat:"Jewelry Visual", t:"Gold Ring on Velvet", p:"Luxury macro photo of a gold ring resting on deep velvet fabric, sparkling reflections, elegant shadows, refined jewelry campaign quality, ultra detailed, 1:1.", neg:"distorted ring, blur, text, watermark, fake sparkle", hook:"small object, big luxury", niche:"jewelry, fashion, retail", level:"Menengah", viral:"Tinggi", spec:"1:1" },
    { cat:"Hospitality", t:"Hotel Room Window View", p:"Premium hotel room interior with curtains opening to a city skyline view, soft morning light, tidy bed, elegant hospitality photography, realistic luxury feel, 4:5.", neg:"warped room, blur, text, watermark, duplicate decor", hook:"arrival fantasy", niche:"hotel, travel, hospitality", level:"Menengah", viral:"Sedang", spec:"4:5" },
    { cat:"Coffee Branding", t:"Barista Pouring Espresso", p:"Warm café editorial image of a barista pouring espresso into a ceramic cup, rich crema, tungsten lighting, cozy intimate coffee shop atmosphere, 4:5.", neg:"bad hands, blur, text, watermark, messy shot", hook:"craft and atmosphere", niche:"cafe, coffee brand, lifestyle", level:"Mudah", viral:"Sedang", spec:"4:5" },
    { cat:"Fitness Poster", t:"Gym Training Pose", p:"High-energy sports campaign image of an athlete in a gym, dramatic side lighting, powerful pose, sweat detail, modern fitness brand look, 4:5.", neg:"bad anatomy, blur, text, watermark, extra limbs", hook:"strength and drive", niche:"fitness, activewear, supplement", level:"Menengah", viral:"Sedang", spec:"4:5" },
    { cat:"Service Business", t:"Barber Result Portrait", p:"Sharp portrait of a man after a premium barbershop haircut, clean fade detail, masculine studio lighting, polished grooming campaign quality, 4:5.", neg:"bad anatomy, blur, text, watermark, strange hairline", hook:"fresh transformation", niche:"barber, grooming, service business", level:"Menengah", viral:"Tinggi", spec:"4:5" },
    { cat:"Craft Product", t:"Handmade Pottery", p:"Artisan pottery product photo with handmade ceramic cups on rustic linen, earthy tones, soft natural light, tactile texture, premium craft brand look, 4:5.", neg:"warped pottery, blur, text, watermark, clutter", hook:"handmade authenticity", niche:"craft, handmade, UMKM", level:"Mudah", viral:"Sedang", spec:"4:5" },
    { cat:"Food Campaign", t:"Ramen Bowl", p:"Dramatic ramen bowl hero image with steam, chopsticks lifting noodles, rich broth texture, dark moody background, high-end food poster style, 4:5.", neg:"messy noodles, blur, text, watermark, extra chopsticks", hook:"deep comfort food craving", niche:"food, restaurant, culinary", level:"Menengah", viral:"Tinggi", spec:"4:5" },
    { cat:"Personal Brand", t:"Speaker Portrait at Desk", p:"Professional editorial portrait of a speaker sitting at a modern desk with laptop and microphone, confident expression, soft premium office lighting, trustworthy expert vibe, 4:5.", neg:"awkward face, blur, text, watermark, extra fingers", hook:"expert positioning", niche:"coach, consultant, educator", level:"Mudah", viral:"Sedang", spec:"4:5" },
    { cat:"Product Hero", t:"Portable Projector Scene", p:"Portable projector in a cozy dim room casting a movie scene on a wall, popcorn and blanket in frame, warm ambient light, aspirational home entertainment vibe, 4:5.", neg:"bad projection, blur, text, watermark, warped wall", hook:"lifestyle use case", niche:"tech, gadget, home entertainment", level:"Menengah", viral:"Sedang", spec:"4:5" },
    { cat:"Beauty Product", t:"Hair Serum Bottle", p:"Elegant hair serum bottle with glossy golden dropper on a smooth neutral surface, soft backlight, clean beauty campaign style, refined minimalism, 4:5.", neg:"distorted bottle, blur, text, watermark, extra objects", hook:"clean results promise", niche:"beauty, hair care", level:"Mudah", viral:"Sedang", spec:"4:5" },
    { cat:"Workspace Style", t:"Video Editing Setup", p:"Moody video editing setup with laptop timeline, second monitor, keyboard, warm practical lights, focused creator workspace aesthetic, realistic detail, 4:5.", neg:"broken screen, blur, text, watermark, messy desk", hook:"behind-the-scenes professionalism", niche:"creator, editor, freelancer", level:"Menengah", viral:"Sedang", spec:"4:5" },
    { cat:"Outdoor Lifestyle", t:"Hiker with Gear", p:"Adventure campaign still of a hiker standing on a mountain trail with modern outdoor gear, crisp air, dramatic landscape, strong aspirational travel brand feel, 4:5.", neg:"unsafe pose, blur, text, watermark, distorted landscape", hook:"aspiration and freedom", niche:"outdoor, travel gear, apparel", level:"Menengah", viral:"Sedang", spec:"4:5" },
    { cat:"Home Decor", t:"Scented Candle Table", p:"Cozy home aesthetic image of a scented candle on a wooden side table with books and warm lamp glow, evening atmosphere, premium lifestyle styling, 4:5.", neg:"bad flame, blur, text, watermark, clutter", hook:"comfort and warmth", niche:"home decor, candle brand, lifestyle", level:"Mudah", viral:"Sedang", spec:"4:5" },
    { cat:"Retail Visual", t:"Boutique Clothing Rack", p:"Stylish boutique interior with curated neutral clothing rack, elegant hangers, warm upscale lighting, clean retail merchandising composition, 4:5.", neg:"messy store, blur, text, watermark, warped clothing", hook:"aspirational browsing", niche:"fashion retail, boutique", level:"Mudah", viral:"Sedang", spec:"4:5" },
    { cat:"Pet Brand", t:"Cute Dog Cafe Portrait", p:"Wholesome lifestyle portrait of a happy dog sitting in a pet-friendly café, soft daylight, charming expression, clean composition, social media friendly detail, 4:5.", neg:"mutated dog, blur, text, watermark, extra limbs", hook:"cute attention grabber", niche:"pet brand, cafe, lifestyle", level:"Mudah", viral:"Tinggi", spec:"4:5" },
    { cat:"Business Visual", t:"Startup Meeting Room", p:"Modern startup meeting room with team members brainstorming around glass wall notes, natural office light, dynamic but professional editorial composition, 4:5.", neg:"awkward faces, blur, text, watermark, duplicate hands", hook:"team collaboration signal", niche:"startup, SaaS, company branding", level:"Menengah", viral:"Sedang", spec:"4:5" },
    { cat:"Food Packaging", t:"Colorful Snack Packaging", p:"Playful FMCG advertising image of colorful snack packaging on bright bold background, crisp studio shadows, energetic composition, premium commercial clarity, 1:1.", neg:"wrinkled package, blur, text, watermark, messy composition", hook:"shelf standout look", niche:"FMCG, snack brand, retail", level:"Mudah", viral:"Sedang", spec:"1:1" },
    { cat:"Learning Visual", t:"Study Routine Desk", p:"Calm productive flat lay of language learning materials, notebook, coffee, flashcards, pens, tidy desk layout, natural daylight, motivational study aesthetic, 1:1.", neg:"messy desk, blur, text, watermark, unreadable pages", hook:"discipline and progress", niche:"edukasi, app belajar, personal brand", level:"Mudah", viral:"Sedang", spec:"1:1" },
    { cat:"Product Hero", t:"Leather Bag Close-up", p:"Luxury leather bag product shot with visible stitching, premium texture, elegant shadow, neutral refined background, fashion craftsmanship campaign quality, 4:5.", neg:"cheap texture, blur, text, watermark, broken zipper", hook:"craftsmanship value", niche:"fashion, leather goods, retail", level:"Menengah", viral:"Sedang", spec:"4:5" },
    { cat:"Architecture", t:"Architectural Staircase", p:"Minimal modern architectural staircase with strong sunlight patterns, clean geometric lines, sophisticated interior design photography, luxurious calm mood, 4:5.", neg:"warped architecture, blur, text, watermark, clutter", hook:"design admiration", niche:"property, architecture, interior", level:"Menengah", viral:"Sedang", spec:"4:5" },
    { cat:"Food Craft", t:"Artisan Bakery Bread", p:"Warm artisanal bakery image with freshly baked sourdough bread on rustic wooden board, flour dust, morning light, handcrafted premium food styling, 4:5.", neg:"burnt bread, blur, text, watermark, clutter", hook:"fresh handmade appeal", niche:"bakery, food brand, UMKM", level:"Mudah", viral:"Sedang", spec:"4:5" },
    { cat:"Beauty Portrait", t:"Glowing Skincare Portrait", p:"Clean soft beauty portrait of a woman with glowing natural skin, minimal makeup, soft neutral background, premium skincare campaign aesthetic, high detail, 4:5.", neg:"plastic skin, blur, text, watermark, bad anatomy", hook:"healthy skin aspiration", niche:"beauty, skincare, personal brand", level:"Menengah", viral:"Tinggi", spec:"4:5" },
    { cat:"Hospitality", t:"Spa Setup with Tea", p:"Luxury wellness image with folded towels, herbal tea, candlelight, soft beige textures, calm spa environment, premium hospitality photography, 4:5.", neg:"cheap decor, blur, text, watermark, clutter", hook:"calm and comfort", niche:"spa, wellness, hospitality", level:"Mudah", viral:"Sedang", spec:"4:5" },
    { cat:"Coffee Visual", t:"Matcha Bowl Ritual", p:"Slow living aesthetic image of matcha being whisked in a ceramic bowl, gentle daylight, clean Japanese-inspired styling, soothing minimal composition, 4:5.", neg:"messy liquid, blur, text, watermark, bad hands", hook:"calm ritual hook", niche:"beverage, cafe, wellness", level:"Mudah", viral:"Sedang", spec:"4:5" },
    { cat:"Professional Service", t:"Consultant Meeting Client", p:"Trustworthy business editorial image of a consultant explaining a strategy document to a client in a bright office, modern professional style, realistic details, 4:5.", neg:"awkward hands, blur, text, watermark, strange faces", hook:"clarity and trust", niche:"agency, consultant, B2B", level:"Menengah", viral:"Sedang", spec:"4:5" },
    { cat:"Product Hero", t:"Gold Watch on Desk", p:"Quiet luxury product image of a gold watch beside espresso and leather notebook on a walnut desk, warm morning light, refined masculine editorial aesthetic, 4:5.", neg:"cheap props, blur, text, watermark, distorted watch", hook:"subtle prestige", niche:"watch, men's lifestyle, retail", level:"Menengah", viral:"Sedang", spec:"4:5" },
    { cat:"Beauty Campaign", t:"Hair Shine Result", p:"Glossy beauty close-up of healthy hair catching soft backlight, smooth texture, luxurious shine, premium haircare campaign visual, highly realistic, 4:5.", neg:"plastic hair, blur, text, watermark, extra hands", hook:"visible beauty result", niche:"beauty, hair care", level:"Menengah", viral:"Tinggi", spec:"4:5" },
    { cat:"Food Lifestyle", t:"Morning Kitchen Breakfast", p:"Sunlit kitchen breakfast scene with toast, tea, fruit, airy home setting, natural candid arrangement, wholesome modern lifestyle branding, 4:5.", neg:"messy room, blur, text, watermark, extra objects", hook:"soft aspirational morning", niche:"home, kitchen brand, family lifestyle", level:"Mudah", viral:"Sedang", spec:"4:5" },
    { cat:"Event Promo", t:"Creative Workshop Scene", p:"Energetic event editorial image showing a creative workshop with notebooks, speaker stage, engaged audience, warm inspiring atmosphere, modern professional visual, 4:5.", neg:"crowd distortion, blur, text, watermark, awkward faces", hook:"FOMO and inspiration", niche:"event, workshop, edukasi", level:"Menengah", viral:"Sedang", spec:"4:5" },
    { cat:"Automotive", t:"Black Car with Water Beads", p:"Premium automotive close-up of glossy black car surface with water beads and dramatic reflections, high-end car care campaign look, ultra detailed, 4:5.", neg:"warped car, blur, text, watermark, bad reflections", hook:"satisfying shine", niche:"automotive, detailing, car care", level:"Menengah", viral:"Tinggi", spec:"4:5" },
    { cat:"Luxury Campaign", t:"Ramadan Gift Box", p:"Premium festive gift box with elegant ribbon, golden lantern bokeh, warm ambient lighting, tasteful seasonal campaign styling, luxurious and heartfelt, 4:5.", neg:"cheap decor, blur, text, watermark, clutter", hook:"seasonal gifting emotion", niche:"gift, hampers, retail brand", level:"Menengah", viral:"Sedang", spec:"4:5" },
    { cat:"Personal Branding", t:"Creator with Microphone", p:"Modern studio portrait of a content creator with microphone and laptop, clean background, confident approachable expression, premium personal brand visual, 4:5.", neg:"awkward face, blur, text, watermark, extra fingers", hook:"expert but approachable", niche:"creator, coach, educator", level:"Mudah", viral:"Sedang", spec:"4:5" },
    { cat:"Food Product", t:"Packaged Cookies", p:"Clean e-commerce product image of premium packaged cookies on a soft neutral background, controlled shadows, realistic packaging, minimal commercial style, 1:1.", neg:"wrinkled pack, blur, text, watermark, extra objects", hook:"simple product clarity", niche:"FMCG, bakery, retail", level:"Mudah", viral:"Sedang", spec:"1:1" },
    { cat:"Travel Brand", t:"Suitcase in Hotel Lobby", p:"Elegant travel editorial image of a suitcase in a stylish hotel lobby with soft golden lighting, polished floor reflections, refined journey atmosphere, 4:5.", neg:"warped lobby, blur, text, watermark, extra people", hook:"journey begins", niche:"travel, hotel, hospitality", level:"Menengah", viral:"Sedang", spec:"4:5" },
    { cat:"Tech Brand", t:"Smartwatch on Wrist", p:"Modern sleek tech image of a smartwatch on wrist during a workout break, premium metallic detail, clean athletic context, product-focused yet lifestyle-driven, 4:5.", neg:"bad anatomy, blur, text, watermark, broken screen", hook:"utility plus aspiration", niche:"tech, fitness, gadget", level:"Menengah", viral:"Sedang", spec:"4:5" },
    { cat:"Product Hero", t:"Minimal Ceramic Mug", p:"Minimal Scandinavian-style product photo of a ceramic mug on a pale wood table with soft daylight and clean negative space, premium lifestyle composition, 4:5.", neg:"warped mug, blur, text, watermark, clutter", hook:"simple tasteful calm", niche:"homeware, lifestyle, craft", level:"Mudah", viral:"Sedang", spec:"4:5" },
    { cat:"Professional Brand", t:"Team Handshake", p:"Corporate trust-building image of two professionals shaking hands after a meeting in a bright modern office, clean composition, premium business editorial feel, 4:5.", neg:"awkward hands, blur, text, watermark, strange faces", hook:"partnership and confidence", niche:"agency, consultant, B2B", level:"Mudah", viral:"Sedang", spec:"4:5" },
    { cat:"Call to Action", t:"Limited Offer Product Poster", p:"Clean premium promo poster featuring a hero product on minimal background with spotlight and subtle urgency mood, lots of negative space for later text placement, commercial quality, 4:5.", neg:"embedded text, watermark, blur, clutter, cheap lighting", hook:"promo-ready composition", niche:"e-commerce, retail, campaign", level:"Mudah", viral:"Sedang", spec:"4:5" },
  ],

  state: { type: 'video', cat: 'all', q: '', level: 'all', viral: 'all' },
  current: null,

  init() {},
  mount() { this.renderSidebar(); this.renderCanvas(); },
  unmount() {
    const c = document.querySelector('.canvas-container');
    if (c) { c.style.alignItems=''; c.style.justifyContent=''; c.style.padding=''; c.style.overflowY=''; c.style.display=''; }
    WTS.State.setToolState('prompt-viral', this.state);
  },
  captureState() { return JSON.parse(JSON.stringify(this.state)); },
  restoreState(s) { if (s) { this.state = Object.assign(this.state, s); this.renderSidebar(); this.renderCanvas(); } },
  reset() { this.state = { type: 'video', cat: 'all', q: '', level: 'all', viral: 'all' }; this.renderSidebar(); this.renderCanvas(); },
  showExport() { WTS.Notify.info('Gunakan tombol Salin pada setiap prompt'); },

  _esc(s) { return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); },

  get DATA() {
    return this.state.type === 'video' ? this.DATA_VIDEO : this.DATA_GAMBAR;
  },

  get ALL() {
    return [...this.DATA_VIDEO.map(p => ({...p, type:'video'})), ...this.DATA_GAMBAR.map(p => ({...p, type:'gambar'}))];
  },

  getCategories() {
    const cats = new Map();
    this.DATA.forEach(p => {
      if (!cats.has(p.cat)) cats.set(p.cat, []);
      cats.get(p.cat).push(p);
    });
    return Array.from(cats.entries()).map(([name, items]) => ({ name, count: items.length }));
  },

  renderSidebar() {
    const sidebar = document.querySelector('.sidebar-content');
    if (!sidebar) return;
    const total = this.DATA.length;
    const cats = this.getCategories();
    sidebar.innerHTML = `
      <div class="section-divider">Prompt Viral</div>
      <div style="padding:12px;background:var(--bg-input);border-radius:var(--radius);font-size:13px;line-height:1.6;color:var(--text-secondary)">
        <strong style="color:var(--accent)">100 prompt AI viral</strong> untuk video & gambar. Siap pakai untuk Midjourney, DALL-E, Sora, Runway, Bing Image Creator.
      </div>

      <div class="section-divider">Tipe Konten</div>
      <div class="btn-row">
        <button class="${this.state.type === 'video' ? 'btn-primary' : 'btn-secondary'} btn-block" data-type="video" style="font-size:12px;padding:8px">🎬 Video (${this.DATA_VIDEO.length})</button>
        <button class="${this.state.type === 'gambar' ? 'btn-primary' : 'btn-secondary'} btn-block" data-type="gambar" style="font-size:12px;padding:8px">🖼️ Gambar (${this.DATA_GAMBAR.length})</button>
      </div>

      <div class="text-stats" style="grid-template-columns:1fr 1fr;margin-top:12px">
        <div class="stat-card"><div class="label">Total ${this.state.type}</div><div class="value">${total}</div></div>
        <div class="stat-card"><div class="label">Kategori</div><div class="value">${cats.length}</div></div>
      </div>

      <div class="section-divider">Filter Level</div>
      <div class="btn-row">
        <button class="${this.state.level === 'all' ? 'btn-primary' : 'btn-secondary'} btn-block" data-level="all" style="font-size:11px;padding:6px">Semua</button>
        <button class="${this.state.level === 'Mudah' ? 'btn-primary' : 'btn-secondary'} btn-block" data-level="Mudah" style="font-size:11px;padding:6px">Mudah</button>
        <button class="${this.state.level === 'Menengah' ? 'btn-primary' : 'btn-secondary'} btn-block" data-level="Menengah" style="font-size:11px;padding:6px">Menengah</button>
      </div>

      <div class="section-divider">Filter Potensi Viral</div>
      <div class="btn-row">
        <button class="${this.state.viral === 'all' ? 'btn-primary' : 'btn-secondary'} btn-block" data-viral="all" style="font-size:11px;padding:6px">Semua</button>
        <button class="${this.state.viral === 'Tinggi' ? 'btn-primary' : 'btn-secondary'} btn-block" data-viral="Tinggi" style="font-size:11px;padding:6px">Tinggi</button>
        <button class="${this.state.viral === 'Sedang' ? 'btn-primary' : 'btn-secondary'} btn-block" data-viral="Sedang" style="font-size:11px;padding:6px">Sedang</button>
      </div>

      <div class="section-divider">Filter Kategori</div>
      <div id="pv-cat-list" style="display:flex;flex-direction:column;gap:4px;max-height:200px;overflow-y:auto">
        <div class="element-list-item ${this.state.cat === 'all' ? 'selected' : ''}" data-cat="all" style="cursor:pointer">
          <span class="name">📋 Semua</span>
          <span class="tool-badge">${total}</span>
        </div>
        ${cats.map(c => `
          <div class="element-list-item ${this.state.cat === c.name ? 'selected' : ''}" data-cat="${c.name}" style="cursor:pointer">
            <span class="name">${c.name}</span>
            <span class="tool-badge">${c.count}</span>
          </div>
        `).join('')}
      </div>

      <div class="section-divider">Tips</div>
      <div style="font-size:12px;color:var(--text-muted);line-height:1.6">
        <p style="margin-bottom:6px">• Salin prompt utama, ganti tema/warna.</p>
        <p style="margin-bottom:6px">• Gunakan negative prompt untuk hasil lebih bersih.</p>
        <p style="margin-bottom:6px">• Tambah CTA/logo di desain akhir, bukan di prompt visual.</p>
        <p>• Formula: Subject + action + environment + lighting + mood + camera + quality + aspect ratio.</p>
      </div>
    `;
    sidebar.querySelectorAll('[data-type]').forEach(el => {
      el.onclick = () => {
        this.state.type = el.dataset.type;
        this.state.cat = 'all';
        this.renderSidebar();
        this.renderCanvas();
      };
    });
    sidebar.querySelectorAll('[data-level]').forEach(el => {
      el.onclick = () => { this.state.level = el.dataset.level; this.renderSidebar(); this.renderCanvas(); };
    });
    sidebar.querySelectorAll('[data-viral]').forEach(el => {
      el.onclick = () => { this.state.viral = el.dataset.viral; this.renderSidebar(); this.renderCanvas(); };
    });
    sidebar.querySelectorAll('[data-cat]').forEach(el => {
      el.onclick = () => { this.state.cat = el.dataset.cat; this.renderSidebar(); this.renderCanvas(); };
    });
  },

  visibleItems() {
    const q = this.state.q.trim().toLowerCase();
    let items = this.DATA;
    if (this.state.cat !== 'all') items = items.filter(p => p.cat === this.state.cat);
    if (this.state.level !== 'all') items = items.filter(p => p.level === this.state.level);
    if (this.state.viral !== 'all') items = items.filter(p => p.viral === this.state.viral);
    if (q) items = items.filter(p => (p.t + ' ' + p.p + ' ' + p.cat + ' ' + p.niche).toLowerCase().includes(q));
    return items;
  },

  renderCanvas() {
    const container = document.querySelector('.canvas-container');
    if (!container) return;
    container.style.alignItems = 'flex-start';
    container.style.justifyContent = 'flex-start';
    container.style.padding = '0';
    container.style.overflowY = 'auto';
    container.style.display = 'block';

    if (!document.getElementById('pv-styles')) {
      const style = document.createElement('style');
      style.id = 'pv-styles';
      style.textContent = `
        .pv-root { max-width: 1200px; margin: 0 auto; padding: 20px; width: 100%; }
        .pv-search-wrap { position: relative; margin-bottom: 16px; }
        .pv-search { width: 100%; padding: 12px 16px 12px 42px; border-radius: 999px; border: 1.5px solid var(--border); background: var(--bg-input); color: var(--text-primary); font-size: 14px; outline: none; font-family: inherit; }
        .pv-search:focus { border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-soft); }
        .pv-search-icon { position: absolute; left: 16px; top: 50%; transform: translateY(-50%); opacity: 0.6; font-size: 16px; pointer-events: none; }
        .pv-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: 12px; }
        .pv-card { background: var(--bg-panel); border: 1px solid var(--border); border-radius: 12px; padding: 14px; display: flex; flex-direction: column; transition: transform 0.2s, box-shadow 0.2s, border-color 0.2s; }
        .pv-card:hover { transform: translateY(-2px); box-shadow: var(--shadow); border-color: var(--accent); }
        .pv-card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; gap: 8px; flex-wrap: wrap; }
        .pv-cat-badge { font-size: 10px; font-weight: 700; color: var(--accent); background: var(--accent-soft); padding: 3px 8px; border-radius: 999px; white-space: nowrap; }
        .pv-viral-badge { font-size: 10px; font-weight: 700; padding: 3px 8px; border-radius: 999px; white-space: nowrap; }
        .pv-viral-Tinggi { background: rgba(239, 68, 68, 0.15); color: #ef4444; }
        .pv-viral-Sedang { background: rgba(245, 158, 11, 0.15); color: #f59e0b; }
        .pv-card-title { font-size: 14px; font-weight: 700; line-height: 1.3; margin-bottom: 6px; color: var(--text-primary); }
        .pv-card-text { font-size: 11px; color: var(--text-muted); line-height: 1.5; margin-bottom: 8px; flex: 1; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
        .pv-card-meta { display: flex; gap: 8px; font-size: 10px; color: var(--text-muted); margin-bottom: 8px; flex-wrap: wrap; }
        .pv-card-meta span { background: var(--bg-input); padding: 2px 6px; border-radius: 4px; }
        .pv-card-actions { display: flex; gap: 6px; }
        .pv-btn { display: inline-flex; align-items: center; justify-content: center; gap: 5px; border-radius: 8px; padding: 7px 12px; font-weight: 600; font-size: 12px; border: 1px solid transparent; cursor: pointer; transition: all 0.2s; font-family: inherit; }
        .pv-btn-primary { background: var(--accent); color: #fff; flex: 1; }
        .pv-btn-primary:hover { background: var(--accent-hover); }
        .pv-empty { text-align: center; padding: 60px 20px; color: var(--text-muted); }
        .pv-empty .icon { font-size: 48px; opacity: 0.3; margin-bottom: 12px; }
        .pv-modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.6); backdrop-filter: blur(4px); z-index: 500; display: none; align-items: center; justify-content: center; padding: 20px; }
        .pv-modal-overlay.open { display: flex; }
        .pv-modal { background: var(--bg-panel); border: 1px solid var(--border); border-radius: 12px; max-width: 720px; width: 100%; max-height: 85vh; overflow-y: auto; padding: 24px; position: relative; box-shadow: var(--shadow-lg); }
        .pv-modal-close { position: absolute; top: 16px; right: 16px; width: 32px; height: 32px; border-radius: 50%; border: 1px solid var(--border); background: var(--bg-panel); color: var(--text-primary); cursor: pointer; font-size: 16px; }
        .pv-modal h3 { font-size: 18px; font-weight: 700; margin: 8px 0 6px; padding-right: 40px; }
        .pv-modal-meta { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 14px; }
        .pv-modal-meta span { font-size: 11px; background: var(--bg-input); padding: 4px 8px; border-radius: 4px; color: var(--text-secondary); }
        .pv-section { margin-bottom: 14px; }
        .pv-section-label { font-size: 11px; font-weight: 700; color: var(--accent); text-transform: uppercase; letter-spacing: 0.04em; margin-bottom: 6px; }
        .pv-prompt-box { background: var(--bg-input); border: 1px solid var(--border); border-radius: 8px; padding: 12px; font-size: 13px; line-height: 1.6; color: var(--text-primary); font-family: var(--font-mono); white-space: pre-wrap; max-height: 200px; overflow-y: auto; }
        .pv-neg-box { background: rgba(239, 68, 68, 0.08); border: 1px solid rgba(239, 68, 68, 0.3); border-radius: 8px; padding: 10px; font-size: 12px; color: #fca5a5; }
        .pv-modal-actions { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 16px; }
        @media (max-width: 768px) { .pv-grid { grid-template-columns: 1fr; } .pv-root { padding: 12px; } }
      `;
      document.head.appendChild(style);
    }

    const items = this.visibleItems();
    let html = `<div class="pv-root">
      <div class="pv-search-wrap">
        <span class="pv-search-icon">🔍</span>
        <input class="pv-search" type="search" placeholder="Cari prompt ${this.state.type}... mis. coffee, fashion, skincare" value="${this._esc(this.state.q)}" id="pv-search-input">
      </div>
    `;

    if (items.length === 0) {
      html += `<div class="pv-empty">
        <div class="icon">🔎</div>
        <h3>Belum ada prompt yang cocok</h3>
        <p>Coba kata kunci lain atau ubah filter.</p>
      </div>`;
    } else {
      html += `<div class="pv-grid">${items.map(p => this.cardHtml(p)).join('')}</div>`;
    }

    html += `</div>
    <div class="pv-modal-overlay" id="pv-modal-overlay">
      <div class="pv-modal">
        <button class="pv-modal-close" id="pv-modal-close">✕</button>
        <span class="pv-cat-badge" id="pv-m-cat"></span>
        <h3 id="pv-m-title"></h3>
        <div class="pv-modal-meta" id="pv-m-meta"></div>
        <div class="pv-section">
          <div class="pv-section-label">✅ Prompt Utama <small style="font-weight:400;color:var(--text-muted)">— bisa diedit</small></div>
          <textarea class="pv-prompt-box" id="pv-m-prompt-edit" style="width:100%;min-height:120px;resize:vertical;font-family:var(--font-mono);font-size:13px;line-height:1.6;background:var(--bg-input);border:1px solid var(--border);border-radius:8px;padding:12px;color:var(--text-primary);outline:none"></textarea>
        </div>
        <div class="pv-section">
          <div class="pv-section-label">🚫 Negative Prompt <small style="font-weight:400;color:var(--text-muted)">— bisa diedit</small></div>
          <textarea class="pv-neg-box" id="pv-m-neg-edit" style="width:100%;min-height:60px;resize:vertical;font-size:12px;line-height:1.5;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.3);border-radius:8px;padding:10px;color:#fca5a5;outline:none;font-family:var(--font-mono)"></textarea>
        </div>
        <div class="pv-modal-actions">
          <button class="pv-btn pv-btn-primary" id="pv-m-copy">📋 Salin Prompt</button>
          <button class="pv-btn pv-btn-primary" id="pv-m-copy-neg" style="background:var(--bg-elevated);border:1px solid var(--border);color:var(--text-primary)">📋 Salin Negative</button>
          <button class="pv-btn pv-btn-primary" id="pv-m-reset" style="background:var(--bg-elevated);border:1px solid var(--border);color:var(--text-primary)">↺ Reset</button>
        </div>
      </div>
    </div>`;

    container.innerHTML = html;
    this.bindCanvasEvents();
  },

  cardHtml(p) {
    const preview = p.p.substring(0, 120);
    return `<div class="pv-card" data-id="${this._esc(p.t)}">
      <div class="pv-card-head">
        <span class="pv-cat-badge">${this._esc(p.cat)}</span>
        <span class="pv-viral-badge pv-viral-${p.viral}">🔥 ${p.viral}</span>
      </div>
      <h3 class="pv-card-title">${this._esc(p.t)}</h3>
      <p class="pv-card-text">${this._esc(preview)}...</p>
      <div class="pv-card-meta">
        <span>📍 ${this._esc(p.niche)}</span>
        <span>📊 ${p.level}</span>
        <span>📐 ${this._esc(p.spec)}</span>
      </div>
      <div class="pv-card-actions">
        <button class="pv-btn pv-btn-primary" data-act="open">👁️ Lihat & Salin</button>
      </div>
    </div>`;
  },

  bindCanvasEvents() {
    const root = document.querySelector('.pv-root');
    if (!root) return;
    const search = document.getElementById('pv-search-input');
    if (search) {
      let deb = null;
      search.addEventListener('input', e => {
        clearTimeout(deb);
        deb = setTimeout(() => {
          this.state.q = e.target.value;
          this.renderCanvas();
          const ns = document.getElementById('pv-search-input');
          if (ns) { ns.focus(); ns.setSelectionRange(ns.value.length, ns.value.length); }
        }, 150);
      });
    }
    root.querySelectorAll('.pv-card').forEach(card => {
      card.querySelector('[data-act="open"]').onclick = () => {
        const title = card.dataset.id;
        const p = this.DATA.find(x => x.t === title);
        if (p) this.openModal(p);
      };
    });
    document.getElementById('pv-modal-close')?.addEventListener('click', () => this.closeModal());
    document.getElementById('pv-modal-overlay')?.addEventListener('click', e => {
      if (e.target.id === 'pv-modal-overlay') this.closeModal();
    });
    document.getElementById('pv-m-copy')?.addEventListener('click', () => {
      const ta = document.getElementById('pv-m-prompt-edit');
      if (ta) this.copyText(ta.value, 'Prompt disalin!');
    });
    document.getElementById('pv-m-copy-neg')?.addEventListener('click', () => {
      const ta = document.getElementById('pv-m-neg-edit');
      if (ta) this.copyText(ta.value, 'Negative prompt disalin!');
    });
    document.getElementById('pv-m-reset')?.addEventListener('click', () => {
      if (this.current) {
        document.getElementById('pv-m-prompt-edit').value = this.current.p;
        document.getElementById('pv-m-neg-edit').value = this.current.neg;
        WTS.Notify.info('Direset ke original');
      }
    });
  },

  openModal(p) {
    this.current = p;
    document.getElementById('pv-m-cat').textContent = p.cat;
    document.getElementById('pv-m-title').textContent = p.t;
    document.getElementById('pv-m-meta').innerHTML = `
      <span>🎯 ${this._esc(p.hook)}</span>
      <span>📍 ${this._esc(p.niche)}</span>
      <span>📊 ${p.level}</span>
      <span>🔥 ${p.viral}</span>
      <span>📐 ${this._esc(p.spec)}</span>
    `;
    document.getElementById('pv-m-prompt-edit').value = p.p;
    document.getElementById('pv-m-neg-edit').value = p.neg;
    document.getElementById('pv-modal-overlay').classList.add('open');
    setTimeout(() => document.getElementById('pv-m-prompt-edit')?.focus(), 60);
  },

  closeModal() {
    document.getElementById('pv-modal-overlay')?.classList.remove('open');
    this.current = null;
  },

  copyText(text, msg) {
    const fallback = () => {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        WTS.Notify.success(msg || 'Disalin!');
      } catch(e) { WTS.Notify.error('Gagal menyalin'); }
    };
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => WTS.Notify.success(msg || 'Disalin!')).catch(fallback);
    } else { fallback(); }
  },
};

console.log('Prompt Viral loaded -', WTS.Tools.PromptViral.DATA_VIDEO.length, 'video +', WTS.Tools.PromptViral.DATA_GAMBAR.length, 'gambar');

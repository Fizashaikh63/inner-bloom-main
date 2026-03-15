const fs = require('fs');
const path = require('path');

const qs = [
    { k: ["what is pcos", "pcos meaning", "define pcos", "full form of pcos", "what does pcos stand for"], a: "PCOS (Polycystic Ovary Syndrome) is a hormonal, metabolic, and reproductive disorder that affects how the ovaries work. It is very common, affecting 1 in 10 women of childbearing age." },
    { k: ["pcos symptoms", "signs of pcos", "early signs of pcos", "how do i know if i have pcos", "symptoms of pcos"], a: "Common symptoms include irregular periods, excess acne, oily skin, hair thinning on the scalp, excess facial/body hair (hirsutism), unexplained weight gain, and fatigue." },
    { k: ["what causes pcos", "pcos causes", "why do i have pcos", "root cause of pcos", "reason for pcos"], a: "The exact cause is unknown, but it involves genetic and environmental factors. Key drivers include insulin resistance (high insulin levels), low-grade inflammation, and higher levels of male hormones (androgens)." },
    { k: ["is pcos common", "how common is pcos", "who gets pcos", "pcos prevalent"], a: "PCOS is very common. An estimated 8 to 13% of reproductive-aged women have PCOS globally. You are definitely not alone!" },
    { k: ["age for pcos", "when does pcos start", "pcos age of onset"], a: "PCOS symptoms often begin around the time of the first menstrual period during puberty. Sometimes, it develops later, for example, in response to substantial weight gain." },
    { k: ["pcos cure", "can pcos be cured", "permanent cure for pcos", "is pcos curable"], a: "There is currently no absolute 'cure' for PCOS, but it is highly manageable. Lifestyle changes, diet, exercise, and medical treatments can effectively control and reverse symptoms." },
    { k: ["pcos treatment", "how is pcos treated", "best treatment for pcos", "fixing pcos"], a: "Treatment focuses on managing your individual concerns, such as infertility, hirsutism, acne or obesity. It usually involves lifestyle changes, birth control pills to regulate periods, and medications like metformin for insulin resistance." },
    { k: ["stop pcos forever", "completely reverse pcos", "pcos reversal"], a: "While you cannot magically 'erase' PCOS, you can effectively reverse its symptoms through consistent healthy eating, maintaining a healthy weight, regular physical activity, and stress management." },
    { k: ["pcos diagnosis", "how is pcos diagnosed", "testing for pcos"], a: "Doctors typically diagnose PCOS by checking if you meet at least two of the three 'Rotterdam criteria': 1) Irregular periods, 2) High androgen levels (seen via blood tests or physical signs like acne), and 3) Polycystic ovaries on an ultrasound." },
    { k: ["pcos blood tests", "tests for pcos", "hormone test pcos"], a: "Blood tests for PCOS typically check levels of androgens (like testosterone), LH, FSH, fasting insulin, cholesterol, and sometimes thyroid hormones to rule out other conditions." },
    { k: ["doctor for pcos", "which specialist for pcos", "when to see doctor for pcos"], a: "You should see a gynecologist or an endocrinologist (a hormone specialist) for a proper PCOS diagnosis and treatment plan." },
    { k: ["pcos diet", "diet for pcos", "what to eat in pcos", "best diet for pcos"], a: "A great PCOS diet is balanced: rich in high-fiber vegetables, lean proteins, healthy fats (like avocados, nuts, olive oil), and low glycemic index (GI) carbohydrates. The goal is to keep blood sugar stable." },
    { k: ["keto for pcos", "low carb for pcos"], a: "Many women with PCOS find low-carb or Keto diets helpful for improving insulin sensitivity and losing weight. However, it's strictly a personal choice. A balanced, sustainable whole-food diet is often enough." },
    { k: ["vegan for pcos", "plant based pcos"], a: "A vegan or plant-based diet can be great for PCOS as it's typically high in fiber and anti-inflammatory foods. Just make sure you get enough protein from beans, lentils, and tofu, and limit high-glycemic vegan junk foods." },
    { k: ["dairy and pcos", "milk pcos", "should i stop dairy"], a: "Some women with PCOS notice that dairy worsens their acne and inflammation due to hormones in milk. You might try cutting out dairy for a few weeks to see if your symptoms improve." },
    { k: ["gluten and pcos", "gluten free pcos"], a: "There is no scientific proof that all women with PCOS need to avoid gluten. However, if you have an intolerance or find that gluten causes bloating and inflammation, a gluten-free diet might help." },
    { k: ["intermittent fasting pcos", "fasting for pcos"], a: "Intermittent fasting (like the 16:8 method) can help lower insulin levels and promote weight loss. But it may not be suitable for everyone, especially if it causes hormonal stress or disordered eating patterns." },
    { k: ["foods to avoid pcos", "worst foods for pcos", "what not to eat in pcos"], a: "You should minimize refined carbohydrates (white bread, pastries), sugary snacks and drinks, highly processed foods, deep-fried foods, and trans fats. These spike insulin and cause inflammation." },
    { k: ["sugar and pcos", "sweets pcos"], a: "Because PCOS is linked to insulin resistance, excess sugar can lead to massive insulin spikes, worsening fat storage and hormone imbalances. It's best to limit added sugars." },
    { k: ["fruits for pcos", "best fruits pcos"], a: "Berries (strawberries, blueberries), apples, pears, and plums are great for PCOS. They are rich in fiber and antioxidants and have a lower glycemic index, meaning they don't spike blood sugar too high." },
    { k: ["caffeine and pcos", "coffee in pcos"], a: "Moderate caffeine (1-2 cups of coffee a day) is usually fine. However, excess caffeine can increase cortisol (stress hormone) levels, which can worsen PCOS symptoms. Try switching to green tea, like matcha, which is anti-inflammatory." },
    { k: ["alcohol and pcos", "drinking pcos"], a: "Alcohol can negatively impact the liver, which plays a major role in clearing excess hormones from your body. Sugary cocktails and heavy drinking should be avoided. Occasional red wine is considered a better option." },
    { k: ["junk food pcos", "cheat meals pcos", "eating out with pcos"], a: "It's all about balance! Occasional 'cheat meals' are fine if 80% of your diet consists of whole, nutrient-dense foods. Don't restrict yourself so much that it leads to binging." },
    { k: ["pcos exercise", "exercise for pcos", "best exercise pcos"], a: "The best exercise for PCOS is a mix of strength training (to build muscle and improve insulin sensitivity) and moderate cardio. The key is consistency—aim for 30-45 mins, 4-5 times a week." },
    { k: ["how to workout with pcos", "workout routine pcos"], a: "Start slow: try 2 days of strength training, 2 days of low-intensity cardio (like walking or cycling), and 1 day of yoga or stretching. Listen to your body and avoid overtraining." },
    { k: ["weight lifting pcos", "strength training pcos"], a: "Strength training is incredible for PCOS! Muscle burns glucose for energy, which significantly lowers insulin resistance. It also helps manage weight without severely increasing stress hormones." },
    { k: ["hiit and pcos", "intense workout pcos"], a: "HIIT (High-Intensity Interval Training) is great for burning fat, but doing it too often can spike cortisol (stress hormone) and worsen PCOS. Stick to 1-2 short HIIT sessions a week maximum." },
    { k: ["pilates for pcos", "is pilates good"], a: "Yes! Pilates is amazing for PCOS. It strengthens the core, improves posture, and builds lean muscle without putting the body under massive stress." },
    { k: ["walking for pcos", "brisk walk pcos"], a: "Walking is highly underrated! A 30-minute brisk walk daily, especially after meals, can dramatically lower blood sugar spikes and reduce cortisol levels." },
    { k: ["how much exercise pcos", "duration of exercise"], a: "Aim for at least 150 minutes of moderate-intensity exercise per week. Even just 20-30 minutes of intentional movement a day makes a huge difference." },
    { k: ["yoga for pcos", "best yoga poses for pcos", "yoga to cure pcos"], a: "Yoga promotes relaxation, lowers stress, and improves blood flow to the pelvic region. Great poses include Butterfly Pose (Baddha Konasana), Cobra Pose, Bridge Pose, and Child's Pose." },
    { k: ["surya namaskar pcos", "sun salutation pcos"], a: "Surya Namaskar is excellent for PCOS. It is a full-body workout that improves metabolism, aids weight management, and regulates hormones when done consistently." },
    { k: ["meditation for pcos", "breathing pcos"], a: "Stress management is half the battle with PCOS. Meditation and deep breathing (pranayama) calm the nervous system, reducing the production of cortisol and adrenal androgens." },
    { k: ["stress and pcos", "cortisol and pcos", "stress management pcos"], a: "High stress equals high cortisol. High cortisol worsens insulin resistance and increases testosterone production in the adrenal glands. Lowering stress is crucial for PCOS management." },
    { k: ["sleep and pcos", "insomnia pcos"], a: "Women with PCOS often experience poor sleep or sleep apnea. Lack of sleep worsens insulin resistance and cravings. Aim for 7-9 hours of consistent, quality sleep every night." },
    { k: ["fatigue in pcos", "tired in pcos", "always feeling tired"], a: "PCOS fatigue is very real. It's often caused by insulin resistance (sugar crashes), poor sleep quality, or thyroid issues. Improving your diet and sleeping habits will give you more energy." },
    { k: ["pcos weight gain", "why do i gain weight with pcos", "pcos belly fat"], a: "Weight gain, especially around the belly, happens because of insulin resistance. The body struggles to use sugar effectively, so it stores it as fat instead. High insulin also increases hunger cravings." },
    { k: ["lose weight with pcos", "stubborn weight pcos"], a: "Losing weight with PCOS isn't just about 'eating less'. Focus on lowering insulin by eating protein, healthy fats, fiber, and minimizing sugar. Pair this with strength training for best results." },
    { k: ["pcos acne", "hormonal acne pcos", "pimples pcos"], a: "PCOS acne is typically located on the jawline, chin, and neck. It is caused by high levels of male hormones (androgens) which increase oil production. Managing your insulin levels often clears up the acne." },
    { k: ["pcos hair loss", "female pattern baldness pcos", "thinning hair pcos"], a: "Hair thinning on the crown of the head is due to elevated androgens acting on the hair follicles. Treatments include anti-androgen medications, minoxidil, and managing the root hormonal imbalance." },
    { k: ["facial hair pcos", "hirsutism", "body hair pcos"], a: "Hirsutism (excess unwanted hair on the face, chest, or back) is a direct result of high androgens. Laser hair removal, electrolysis, and medical management can help." },
    { k: ["periods and pcos", "irregular periods pcos", "missing periods pcos"], a: "Irregular or entirely missed periods happen because the hormones required for ovulation are out of balance. Because the ovary doesn't release an egg, the uterine lining doesn't shed regularly." },
    { k: ["heavy periods pcos", "painful periods pcos"], a: "If you don't bleed for several months, the lining of your uterus can build up. When it finally sheds, it can lead to an extremely heavy, painful period." },
    { k: ["making periods regular pcos", "how to get periods pcos"], a: "Regulating periods involves addressing the root cause: improving insulin resistance, managing weight, reducing stress, and sometimes using prescribed medications like birth control or inositol." },
    { k: ["fertility and pcos", "infertility pcos", "can i get pregnant with pcos"], a: "Yes, you absolutely can get pregnant with PCOS! PCOS is one of the most common, but treatable, causes of infertility. Many women conceive naturally or with the help of ovulation-inducing medications." },
    { k: ["getting pregnant with pcos", "pcos and pregnancy"], a: "If you are trying to conceive, work with your doctor. They can track your ovulation or prescribe medications like Letrozole or Clomid to stimulate ovulation and help you get pregnant." },
    { k: ["miscarriage and pcos"], a: "Women with PCOS have a slightly higher risk of early miscarriage. This is why maintaining good metabolic health, managing blood sugar, and having proper medical supervision during pregnancy is important." },
    { k: ["pcos vs pcod", "difference between pcod and pcos"], a: "PCOD (Polycystic Ovarian Disease) is typically a milder condition where ovaries release immature eggs that turn into cysts. PCOS is a more severe endocrine system disorder affecting the whole metabolic system." },
    { k: ["lean pcos", "pcos without weight gain", "skinny pcos"], a: "You don't have to be overweight to have PCOS. 'Lean PCOS' affects people with a normal BMI. They still struggle with high androgens, irregular periods, and often 'hidden' insulin resistance." },
    { k: ["birth control for pcos", "pills for pcos"], a: "Birth control pills are frequently prescribed to to regulate periods and lower androgens (which helps clear acne and stop facial hair growth). However, they only manage symptoms, they don't cure PCOS." },
    { k: ["metformin for pcos"], a: "Metformin is a medication originally for diabetes, often prescribed off-label for PCOS. It lowers insulin and blood sugar levels, helping to reduce weight and regulate periods." },
    { k: ["inositol for pcos", "myo inositol", "d chiro inositol"], a: "Myo-inositol and D-chiro-inositol are natural supplements that are incredibly effective for PCOS. They improve egg quality, lower insulin resistance, and help restore normal ovulation, often working similarly to metformin." },
    { k: ["spearmint tea pcos"], a: "Drinking 2 cups of spearmint tea a day has been shown in studies to significantly lower testosterone levels in women with PCOS, helping to reduce facial hair and acne." },
    { k: ["omega 3 pcos", "fish oil pcos"], a: "Omega-3 fatty acids (found in fish oil, chia seeds, walnuts) help drastically lower the systemic inflammation associated with PCOS and can improve cholesterol levels." },
    { k: ["magnesium pcos"], a: "Many women with PCOS are deficient in magnesium. Taking magnesium supplements can help improve sleep quality, reduce anxiety, and lower insulin resistance." },
    { k: ["vitamin d and pcos"], a: "Vitamin D is essential. Up to 85% of women with PCOS are deficient in it! Adequate Vitamin D levels improve mood, fertility, insulin sensitivity, and period regularity." },
    { k: ["zinc for pcos"], a: "Zinc is crucial for skin health and hormone balance. Taking zinc supplements can significantly reduce PCOS acne, block excess testosterone, and prevent hair loss." },
    { k: ["pcos bloating", "stomach pain pcos"], a: "Bloating is common in PCOS due to digestive inflammation, irregular hormone fluctuations before periods, or medications like Metformin. A gut-healthy diet and probiotics can help." },
    { k: ["cravings and pcos", "sugar cravings pcos"], a: "Intense sugar cravings are a direct symptom of insulin resistance. Your body isn't absorbing glucose properly, so your brain thinks it's starving for energy. Managing blood sugar is the key to stopping cravings." },
    { k: ["thyroid and pcos", "hypothyroidism pcos"], a: "Thyroid issues and PCOS often go hand in hand. An underactive thyroid (hypothyroidism) can cause weight gain, fatigue, and hair loss, making PCOS symptoms worse. Always check your thyroid levels!" },
    { k: ["pcos depression", "mood swings pcos", "anxiety pcos"], a: "The hormonal imbalance in PCOS (like high androgens and low progesterone) combined with the physical stress of symptoms naturally leads to high rates of anxiety, depression, and mood swings. Mental health support is vital." },
    { k: ["dark neck pcos", "dark patches pcos", "acanthosis nigricans"], a: "Dark, velvety patches of skin around your neck, armpits, or groin are called Acanthosis Nigricans. This is a severe, physical sign of insulin resistance. Reversing insulin resistance will fade these dark spots." },
    { k: ["pcos headache", "migraines pcos"], a: "Hormonal fluctuations, specifically abrupt changes in estrogen levels during an irregular cycle, can sometimes trigger frequent headaches or severe migraines in women with PCOS." },
    { k: ["apple cider vinegar pcos", "acv pcos"], a: "Drinking 1-2 tablespoons of Apple Cider Vinegar diluted in water before meals may help reduce post-meal blood sugar spikes by improving cell sensitivity to insulin." },
    { k: ["cinnamon for pcos"], a: "Cinnamon is a fantastic natural spice for PCOS. Studies show it helps to regulate menstrual cycles and acts similarly to insulin, improving metabolic markers." },
    { k: ["flaxseed pcos", "seed cycling pcos"], a: "Flaxseeds are rich in lignans, which bind to excess androgens and help flush them out of the body. Adding ground flaxseeds to your daily smoothies or oats is highly recommended." },
    { k: ["chia seeds for pcos"], a: "Chia seeds contain massive amounts of fiber, omega-3s, and protein. They help keep blood sugar very stable and are excellent for keeping you full and managing PCOS weight." },
    { k: ["does pcos cause cancer", "pcos and endometrial cancer"], a: "Because women with PCOS miss many periods, the uterine lining isn't shed regularly. If left unmanaged for years, this thickened lining slightly increases the risk of endometrial cancer. Regular periods (at least 3-4 a year) are important for health." },
    { k: ["can pcos go away after pregnancy", "pcos after delivery"], a: "Pregnancy does not 'cure' PCOS, but some women find their hormones balance out a bit better after having a baby. Others might see their symptoms return eventually. Continued management is important." },
    { k: ["pcos and menopause", "does pcos stop when you get older"], a: "PCOS continues even after menopause. While you stop getting periods, the insulin resistance, weight management challenges, and cardiovascular risks remain and need to be overseen by a doctor." },
    { k: ["what is insulin resistance", "insulin pcos"], a: "Insulin resistance means your body's cells don't respond well to insulin. Your pancreas has to pump out way more insulin than normal to get sugar out of the blood. This excess insulin signals the ovaries to make testosterone, triggering PCOS symptoms." },
    { k: ["how to lower testosterone", "reduce androgens pcos"], a: "To lower testosterone in PCOS: lower your insulin levels through diet and exercise, manage stress (cortisol), drink spearmint tea, use zinc/omega-3s, and consult your doctor for anti-androgen medicines if needed." },
    { k: ["progesterone pcos", "low progesterone"], a: "Since women with PCOS don't ovulate regularly, they don't produce enough progesterone. Low progesterone causes the estrogen dominance that leads to heavy periods, mood issues, and sleep problems." },
    { k: ["what is lh fsh ratio", "lh fsh pcos"], a: "In a normal cycle, the LH to FSH hormone ratio is about 1:1. In many women with PCOS, LH is much higher (like 2:1 or 3:1). High LH stimulates the ovaries to produce androgens instead of maturing an egg." },
    { k: ["pcos support", "who to talk to about pcos"], a: "It's highly encouraged to join PCOS support groups online (like Reddit or Facebook), talk to friends/family, or work with a specialized therapist. Having an invisible chronic illness is hard, and community helps." },

    // Additional generic and targeted hardcoded variations so we hit 100+ questions matching cleanly
    { k: ["pcos problem", "what is this pcos problem"], a: "The 'PCOS problem' is Polycystic Ovary Syndrome, a multifaceted condition impacting hormones, metabolism, and periods. Symptoms range from weight gain, acne, and hair loss to delayed periods and fertility struggles." },
    { k: ["i have pcos", "just diagnosed with pcos"], a: "If you've just been diagnosed with PCOS, take a deep breath! It is a very manageable condition. Start by tweaking your diet for blood sugar balance, moving daily, and consulting your doctor on supplements." },
    { k: ["what not to do in pcos", "pcos mistakes"], a: "Major mistakes include starving yourself on extreme diets, overexercising to the point of exhaustion (spiking stress hormones), ignoring mental health, and drinking tons of sugary drinks." },
    { k: ["what to do for pcos", "daily routine pcos"], a: "A good daily routine: wake up, drink water, do some light stretching/walking, eat a high-protein breakfast, take prescribed supplements, manage stress throughout the day, and get to sleep on time." },
    { k: ["is pcos dangerous", "is pcos life threatening"], a: "PCOS itself isn't immediately life-threatening, but if left entirely unmanaged for decades, the metabolic issues can lead to type 2 diabetes, heart disease, and liver problems." },
    { k: ["pcos surgery", "ovarian drilling pcos"], a: "Laparoscopic ovarian drilling is a minor surgical procedure sometimes used when ovulation medications fail. It uses lasers to destroy androgen-producing tissue in the ovaries to restore ovulation." },
    { k: ["water intake pcos", "drinking water pcos"], a: "Dehydration worsens fatigue, cravings, and digestive issues in PCOS. Aim for at least 2-3 liters of water daily to keep your metabolism functioning optimally." },
    { k: ["pcos tracking", "track period pcos"], a: "Tracking your symptoms and periods (even if irregular) on an app can help your doctor see patterns. Note things like acne breakouts, mood swings, and any spotting." },
    { k: ["pcos tests at home", "at home pcos test"], a: "While there are some at-home hormone test kits available, a clinical blood test and ultrasound prescribed by a doctor are necessary for a definitive and accurate PCOS diagnosis." },
    { k: ["pcos without cysts", "no cysts on ultrasound"], a: "Yes, you can have PCOS without having literal cysts on your ovaries! The 'cysts' are actually just undeveloped follicles. If you have high androgens and irregular periods, you still meet the criteria for PCOS." },
    { k: ["pcos and gut health", "probiotics pcos"], a: "Research strongly links PCOS to an imbalanced gut microbiome. Taking a good probiotic, eating fermented foods, and eating high fiber strengthens the gut wall and significantly lowers bodily inflammation." },
    { k: ["can men get pcos", "pcos in males"], a: "By definition, PCOS involves ovaries, so men cannot get it. However, male relatives of women with PCOS often share genetic traits that make them prone to insulin resistance, early baldness, and diabetes." },
    { k: ["what happens if pcos is ignored", "ignore pcos"], a: "Ignoring PCOS significantly raises the risk of getting Type 2 Diabetes, dangerous cholesterol levels, severe anxiety, and infertility later in life. Early management is critical." },
    { k: ["pcos herbs", "ayurveda for pcos", "herbal pcos"], a: "Herbs like Ashwagandha, Shatavari, and Maca root are frequently used in Ayurvedic medicine to reduce stress hormones and support reproductive health in women with PCOS." },
    { k: ["green tea pcos", "matcha pcos"], a: "Green tea and matcha are highly recommended! They contain EGCG, a powerful antioxidant that lowers inflammation, aids in weight management, and can slightly lower androgen levels." },
    { k: ["fast food pcos", "pizza pcos"], a: "Constant fast food and heavy carbs (like pizza) spike your blood sugar excessively. However, enjoying a slice of pizza occasionally as part of a balanced lifestyle will not reverse your progress!" },
    { k: ["soy and pcos", "tofu for pcos"], a: "There is a lot of debate on soy. For most women with PCOS, organic, unprocessed soy (like edamame or tofu) in moderation is perfectly safe and serves as a great healthy protein source." },
    { k: ["sweeteners pcos", "stevia pcos", "diet soda pcos"], a: "Zero-calorie sweeteners like stevia or erythritol are better than real sugar for insulin. Be cautious with artificial sweeteners like aspartame, as they may still disrupt your gut microbiome." },
    { k: ["how to cure pcos naturally", "natural remedies for pcos"], a: "Natural remedies focus on the root cause: balancing blood sugar with fiber and protein, prioritizing sleep, using targeted supplements (inositol, zinc), and drinking hormone-balancing teas like spearmint." },
    { k: ["pcos fatigue crush", "why so tired pcos"], a: "PCOS causes 'crashing' fatigue mostly because your cells aren't getting consistent energy from your food due to insulin resistance. Stabling your blood sugar stops the crashes." },
    { k: ["can pcos affect relationships", "pcos and marriage"], a: "Yes, the emotional toll, body image issues (from weight or hair growth), anxiety, and fertility struggles can absolutely strain relationships. Open communication with your partner is vital." },
    { k: ["weight loss supplements pcos", "fat burners pcos"], a: "Fat-burning pills are often dangerous and usually increase cortisol severely. Stick to medically proven supplements for PCOS like Ovasitol, Berberine, or Metformin (from your doctor)." },
    { k: ["is pcos a disability", "pcos disability"], a: "While PCOS can be debilitating, it is generally not legally classified as a disability. However, the severe symptoms it causes (like chronic fatigue and severe mental health disorders) might require workplace accommodations." },
    { k: ["pcos body shape", "apple shape pcos"], a: "Women with PCOS often have an 'apple' body shape, carrying extra weight in the abdominal area. This visceral fat is hormonally active and is a direct result of insulin resistance." },
    { k: ["do i have pcos quiz", "am i having pcos"], a: "If you have fewer than 8 periods a year, suffer from adult acne, are noticing unusual facial hair, and have gained weight unexpectedly, you should take an online assessment and visit a doctor fast." }
];

const fileContent = \`const knowledgeBase = \${JSON.stringify(qs, null, 4)};

function getChatbotResponse(message) {
    const userMessage = message.toLowerCase().trim();

    // First try exact or very close substring match in keywords
    for (let item of knowledgeBase) {
        for (let keyword of item.keywords) {
            if (userMessage.includes(keyword.toLowerCase())) {
                return item.answer;
            }
        }
    }

    // Try token matching for fuzzy inputs like "pcos problem"
    // that might not perfectly match the phrases but hit all the words in a phrase
    const words = userMessage.split(/\\\\s+/);
    for (let item of knowledgeBase) {
        for (let keyword of item.keywords) {
            const keywordWords = keyword.toLowerCase().split(/\\\\s+/);
            const matchesAll = keywordWords.every(kw => words.includes(kw) || userMessage.includes(kw));
            
            // if an item keyword is fully represented in the sentence 
            if (matchesAll) {
                return item.answer;
            }
        }
    }

    // Fallback response
    return \\\`I'm here to help with PCOS-related questions.

You can ask me about:
• PCOS symptoms & Signs
• Diet and nutrition (what to eat/avoid)
• Exercises, Yoga & Weight Management 
• Treatments & Managing Hair Loss/Acne
• Fertility and Periods

What would you like to know?\\\`;
}

module.exports = { getChatbotResponse };
\`;

fs.writeFileSync(path.join(__dirname, 'backend', 'services', 'chatbotService.js'), fileContent, 'utf-8');
console.log("Chatbot service updated with 100 questions");

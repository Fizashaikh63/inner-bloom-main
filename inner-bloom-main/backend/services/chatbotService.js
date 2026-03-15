const knowledgeBase = [

    {
        questions: [
            "what is pcos",
            "define pcos",
            "pcos meaning",
            "about pcos"
        ],
        answer: `PCOS (Polycystic Ovary Syndrome) is a hormonal condition that affects how the ovaries work.

Women with PCOS may experience:
• Irregular or missed periods
• Acne or oily skin
• Weight gain
• Hair thinning or excess facial hair
• Difficulty ovulating

PCOS symptoms can often be managed with healthy lifestyle habits and proper medical care.`
    },

    {
        questions: [
            "pcos symptoms",
            "what are pcos symptoms",
            "signs of pcos",
            "symptoms of pcos"
        ],
        answer: `Common symptoms of PCOS include:

• Irregular periods
• Acne or oily skin
• Excess facial or body hair
• Hair thinning
• Weight gain
• Fatigue

If multiple symptoms appear, consulting a doctor is recommended.`
    },

    {
        questions: [
            "pcos diet",
            "best diet for pcos",
            "diet for pcos",
            "what diet is good for pcos"
        ],
        answer: `A balanced diet can help manage PCOS.

Recommended foods:
• Whole grains
• Fresh vegetables
• Lean proteins
• Nuts and seeds
• Healthy fats

Avoid sugary drinks and highly processed foods.`
    },

    {
        questions: [
            "protein foods pcos",
            "protein rich foods for pcos",
            "what protein foods help pcos",
            "protein sources for pcos"
        ],
        answer: `Protein helps maintain stable blood sugar levels.

Good protein sources include:
• Eggs
• Lentils
• Beans
• Tofu
• Chicken
• Greek yogurt`
    },

    {
        questions: [
            "exercise for pcos",
            "pcos workout",
            "best exercise for pcos",
            "physical activity for pcos"
        ],
        answer: `Regular exercise helps improve insulin sensitivity and hormone balance.

Recommended exercises:
• Brisk walking
• Cycling
• Yoga
• Swimming
• Strength training

Aim for about 30 minutes of activity most days.`
    },

    {
        questions: [
            "yoga for pcos",
            "best yoga for pcos"
        ],
        answer: `Helpful yoga poses for PCOS include:

• Butterfly pose
• Cobra pose
• Bridge pose
• Child's pose
• Surya Namaskar

Yoga can help reduce stress and improve hormone balance.`
    },

    {
        questions: [
            "pcos causes",
            "what causes pcos"
        ],
        answer: `The exact cause of PCOS is not fully known, but possible factors include:

• Hormonal imbalance
• Insulin resistance
• Genetics
• Lifestyle factors
• High stress levels`
    },

    {
        questions: [
            "pcos treatment",
            "how to treat pcos",
            "pcos cure"
        ],
        answer: `PCOS has no permanent cure, but symptoms can be managed.

Helpful strategies include:
• Healthy diet
• Regular exercise
• Stress management
• Medical guidance from a doctor`
    }

]

function getChatbotResponse(message) {

    const userMessage = message
        .toLowerCase()
        .replace(/[^\w\s]/g, "")
        .trim()

    let bestMatch = null
    let bestScore = 0

    for (let item of knowledgeBase) {

        for (let question of item.questions) {

            const words = question.split(" ")
            let score = 0

            for (let word of words) {

                if (userMessage.includes(word)) {
                    score++
                }

            }

            if (score > bestScore) {
                bestScore = score
                bestMatch = item
            }

        }

    }

    if (bestMatch && bestScore >= 2) {
        return bestMatch.answer
    }

    const fallbackResponses = [
        "That's an interesting question. Could you try asking it in another way?",
        "I'm here to help with PCOS information. Could you rephrase your question?",
        "I want to give the best answer possible. Could you ask your question differently?",
        "I'm still learning. Try asking about PCOS symptoms, diet, exercise, or lifestyle tips."
    ]

    return fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)]

}

module.exports = { getChatbotResponse }
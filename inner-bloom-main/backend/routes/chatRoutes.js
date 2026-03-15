const express = require("express")
const router = express.Router()
const { getChatbotResponse } = require("../services/chatbotService")

router.post("/chat", (req, res) => {

    const { message } = req.body

    const reply = getChatbotResponse(message)

    res.json({ reply })

})

module.exports = router
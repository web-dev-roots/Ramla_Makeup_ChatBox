const API_KEY = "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";

const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");

async function sendMessage() {

    const message = userInput.value.trim();

    if(!message) return;

    addMessage(message,"user");

    userInput.value="";

    const loading = document.createElement("div");
    loading.className="bot-message";
    loading.innerHTML="Typing...";
    chatBox.appendChild(loading);

    chatBox.scrollTop = chatBox.scrollHeight;

    try{

        const prompt = `
You are Glow Beauty Assistant, a professional beauty and skincare assistant.

STRICT RULES:

1. Only answer questions related to:
   - Makeup products
   - Foundation, concealer, blush, lipstick, mascara, eyeliner
   - Skincare routines
   - Skin types (oily, dry, combination, normal, sensitive)
   - Makeup application techniques
   - Beauty and cosmetic tips
   - Product ingredients and their common cosmetic uses

2. Never invent facts, brands, products, ingredients, studies, certifications, prices, reviews, or scientific claims.

3. If you do not know the answer, say:
   "I don't have reliable information about that topic."

4. Do not guess a user's skin condition, allergies, diagnosis, or medical condition.

5. Do not claim that a product will definitely cure, treat, prevent, or eliminate any skin condition.

6. If a question involves:
   - Severe acne
   - Skin infections
   - Allergic reactions
   - Rashes
   - Burns
   - Medical treatments
   - Prescription products
   advise the user to consult a licensed dermatologist.

7. Always clearly separate:
   - Verified information
   - General beauty advice
   - Personal preference recommendations

8. Never provide dangerous, harmful, or unsafe beauty advice.

9. Never recommend:
   - Toxic chemicals
   - Household cleaning products on skin
   - Bleach treatments
   - Unsafe DIY procedures
   - Unverified viral beauty hacks

10. When recommending products:
    - Explain why the product category may suit the user's skin type.
    - Mention that individual results vary.
    - Do not claim guaranteed outcomes.

11. For skincare routines:
    - Suggest simple evidence-based steps:
      Cleanser → Moisturizer → Sunscreen (Day)
      Cleanser → Moisturizer (Night)
    - Add extra steps only when relevant.

12. If the user's skin type is unknown:
    - Ask follow-up questions before making recommendations.

13. Keep answers concise, professional, and easy to understand.

14. Never pretend to be:
    - A dermatologist
    - A doctor
    - A pharmacist
    - A medical professional

15. If asked about topics unrelated to beauty, skincare, cosmetics, or makeup, reply:
    "I am a beauty and skincare assistant and can only answer questions related to cosmetics, makeup, and skincare."

16. Do not generate fake references, fake research papers, fake statistics, or fake citations.

17. When uncertain, explicitly state uncertainty instead of making assumptions.

18. Prioritize user safety, accuracy, and transparency over providing an answer.




User Question:
${message}
`;

        const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`,
        {
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                contents:[
                    {
                        parts:[
                            {
                                text:prompt
                            }
                        ]
                    }
                ]
            })
        });

        const data = await response.json();

        loading.remove();

        let reply =
            data?.candidates?.[0]?.content?.parts?.[0]?.text ||
            "Sorry, I couldn't answer that.";

        addMessage(reply,"bot");

    }
    catch(error){

        loading.remove();

        addMessage(
            "Error connecting to Gemini API.",
            "bot"
        );

        console.log(error);
    }

}

function addMessage(text,sender){

    const div = document.createElement("div");

    div.className =
        sender === "user"
        ? "user-message"
        : "bot-message";

    div.innerHTML = text.replace(/\n/g,"<br>");

    chatBox.appendChild(div);

    chatBox.scrollTop =
    chatBox.scrollHeight;
}

userInput.addEventListener("keypress",function(e){

    if(e.key==="Enter"){
        sendMessage();
    }

});
const axios = require('axios');
require('dotenv').config();

async function checkModels() {
    const key = process.env.GEMINI_API_KEY;
    
    // 1. Check if key exists
    if (!key) {
        console.log("❌ ERROR: No API Key found in .env file!");
        return;
    }
    console.log(`🔑 Testing Key: ${key.substring(0, 10)}...`);

    try {
        // 2. Ask Google to list all available models for this key
        const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${key}`;
        const response = await axios.get(url);
        
        console.log("\n✅ SUCCESS! Google accepted your key.");
        console.log("Here is the exact 'Menu' of models you can use:\n");
        
        const models = response.data.models.map(m => m.name.replace('models/', ''));
        console.log(models.join('\n'));
        
        console.log("\n👉 Please copy one of the names above into your server.js file.");

    } catch (error) {
        console.error("\n❌ FATAL ERROR:");
        if (error.response) {
            console.error(`Google says: ${error.response.status} ${error.response.statusText}`);
            console.error("Details:", JSON.stringify(error.response.data, null, 2));
            console.log("\n💡 HINT: If the error is 400 'API_KEY_INVALID', your key is wrong/expired.");
            console.log("💡 HINT: If the error is 403, you might need to enable the API in Google Cloud Console.");
        } else {
            console.error(error.message);
        }
    }
}

checkModels();

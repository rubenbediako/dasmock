// Simple test to check if OpenAI API key is configured
const fs = require('fs');

try {
  console.log('🔍 Checking OpenAI API configuration...');
  
  // Check if .env.local exists
  if (fs.existsSync('.env.local')) {
    const envContent = fs.readFileSync('.env.local', 'utf8');
    
    if (envContent.includes('OPENAI_API_KEY=')) {
      const apiKeyLine = envContent.split('\n').find(line => line.startsWith('OPENAI_API_KEY='));
      if (apiKeyLine && apiKeyLine.length > 'OPENAI_API_KEY='.length) {
        const apiKey = apiKeyLine.split('=')[1].replace(/"/g, '');
        console.log('✅ OpenAI API Key found');
        console.log('✅ Key format:', apiKey.substring(0, 10) + '...');
        console.log('✅ Key length:', apiKey.length, 'characters');
        
        if (apiKey.startsWith('sk-')) {
          console.log('✅ API Key has correct format (starts with sk-)');
        } else {
          console.log('⚠️  API Key format might be incorrect (should start with sk-)');
        }
      } else {
        console.log('❌ OpenAI API Key is empty');
      }
    } else {
      console.log('❌ OPENAI_API_KEY not found in .env.local');
    }
  } else {
    console.log('❌ .env.local file not found');
  }
  
  console.log('\n🚀 To test the real API connection:');
  console.log('1. Open the exam creation page in the browser');
  console.log('2. Click the AI Assistant button');
  console.log('3. Type a message like "create questions about algebra"');
  console.log('4. Check if real AI questions are generated');
  
} catch (error) {
  console.error('❌ Error checking configuration:', error.message);
}

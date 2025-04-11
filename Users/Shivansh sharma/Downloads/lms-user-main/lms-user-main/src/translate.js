import axios from 'axios';

// Your API key from Google Cloud
const apiKey = 'YOUR_GOOGLE_API_KEY'; // Replace with your actual API key

// Function to translate text using the Google Translation API
export const translateText = async (text, targetLang) => {
  const url = `https://translation.googleapis.com/language/translate/v2?key=${apiKey}`;

  try {
    const response = await axios.post(url, {
      q: text,       // Text you want to translate
      target: targetLang,  // Target language (e.g., 'en', 'hi', 'es', etc.)
    });

    // Return the translated text
    return response.data.data.translations[0].translatedText;
  } catch (error) {
    console.error('Error translating text:', error);
    return null;  // Return null if there is an error
  }
};

// Function to translate the entire page
export const translatePage = async (targetLang) => {
  const elements = document.querySelectorAll('p, h1, h2, h3, button, span');  // Select all text elements on the page

  for (let element of elements) {
    const text = element.innerText || element.textContent;
    const translatedText = await translateText(text, targetLang);
    if (translatedText) {
      element.innerText = translatedText;  // Replace the original text with translated text
    }
  }
};

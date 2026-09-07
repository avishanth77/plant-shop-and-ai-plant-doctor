import api from './axios';

/**
 * Sends a plant leaf image to the AI Plant Doctor analysis endpoint.
 * @param {File|Blob} imageFile - The plant leaf image file or blob
 * @returns {Promise<Object>} Analysis result from Gemini Vision
 */
export async function analyzePlantImage(imageFile) {
  const formData = new FormData();
  formData.append('image', imageFile);

  const response = await api.post('/api/plant-doctor/analyze/', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    // Increased timeout for vision model inference
    timeout: 60000,
  });

  return response.data;
}

/**
 * Sends a message to the AI Plant Doctor Chatbot (Dr. Flora).
 * @param {Object} params
 * @param {string} params.message - User's input question
 * @param {Array} [params.history] - Array of past messages { role: 'user'|'model', text: string }
 * @param {Object} [params.diagnosisContext] - Optional diagnosis result object
 * @returns {Promise<{reply: string}>}
 */
export async function chatWithPlantDoctor({ message, history = [], diagnosisContext = null }) {
  const response = await api.post('/api/plant-doctor/chat/', {
    message,
    history,
    diagnosis_context: diagnosisContext,
  }, {
    timeout: 45000,
  });

  return response.data;
}

export default {
  analyzePlantImage,
  chatWithPlantDoctor,
};


const { SharpApiCoreService, SharpApiJobTypeEnum } = require('@sharpapi/sharpapi-node-core');

/**
 * Service for generating product descriptions using SharpAPI.com
 */
class SharpApiProductDescriptionService extends SharpApiCoreService {
  /**
   * Creates a new SharpApiProductDescriptionService instance
   * @param {string} apiKey - Your SharpAPI API key
   * @param {string} [apiBaseUrl='https://sharpapi.com/api/v1'] - API base URL
   */
  constructor(apiKey, apiBaseUrl = 'https://sharpapi.com/api/v1') {
    super(apiKey, apiBaseUrl, '@sharpapi/sharpapi-node-product-description/1.0.1');
  }

  /**
   * Generates a professional product description based on the provided product data.
   * Perfect for e-commerce platforms, product catalogs, and marketing materials.
   *
   * @param {string} productData - Product details and key information
   * @param {string|null} language - Output language (default: English)
   * @param {number|null} maxLength - Maximum character length
   * @param {string|null} voiceTone - Tone of the description (e.g., 'Professional', 'Casual')
   * @param {string|null} context - Additional context for the AI
   * @returns {Promise<string>} - The status URL.
   */
  async generateProductDescription(productData, language = null, maxLength = null, voiceTone = null, context = null) {
    const data = { content: productData };
    if (language) data.language = language;
    if (maxLength) data.max_length = maxLength;
    if (voiceTone) data.voice_tone = voiceTone;
    if (context) data.context = context;

    const response = await this.makeRequest('POST', SharpApiJobTypeEnum.ECOMMERCE_PRODUCT_DESCRIPTION.url, data);
    return this.parseStatusUrl(response);
  }
}

module.exports = { SharpApiProductDescriptionService };

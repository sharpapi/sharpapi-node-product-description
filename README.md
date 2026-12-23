![SharpAPI GitHub cover](https://sharpapi.com/sharpapi-github-php-bg.jpg "SharpAPI Node.js Client")

# Product Description Generator API for Node.js

## 🛍️ Generate professional product descriptions — powered by SharpAPI AI.

[![npm version](https://img.shields.io/npm/v/@sharpapi/sharpapi-node-product-description.svg)](https://www.npmjs.com/package/@sharpapi/sharpapi-node-product-description)
[![License](https://img.shields.io/npm/l/@sharpapi/sharpapi-node-product-description.svg)](LICENSE)

**SharpAPI Product Description Generator** creates compelling, SEO-optimized product descriptions for e-commerce platforms. Automates content creation for product listings, improving conversion rates and reducing manual copywriting effort.

Learn more about the [Product Description Generator API](https://sharpapi.com/en/catalog/ai/e-commerce/product-description-generator) on SharpAPI.com.

---

## 📋 Table of Contents

1. [Requirements](#requirements)
2. [Installation](#installation)
3. [Usage](#usage)
4. [API Documentation](#api-documentation)
5. [Examples](#examples)
6. [Error Handling](#error-handling)
7. [Use Cases](#use-cases)
8. [API Endpoint](#api-endpoint)
9. [Related Packages](#related-packages)
10. [License](#license)

---

## Requirements

- Node.js >= 16.x
- npm or yarn

---

## Installation

### Step 1. Install the package via npm:

```bash
npm install @sharpapi/sharpapi-node-product-description
```

### Step 2. Get your API key

Visit [SharpAPI.com](https://sharpapi.com/) to get your API key.

---

## Usage

```javascript
const { SharpApiProductDescriptionService } = require('@sharpapi/sharpapi-node-product-description');

const apiKey = process.env.SHARP_API_KEY; // Store your API key in environment variables
const service = new SharpApiProductDescriptionService(apiKey);

const productInfo = 'Laptop, 16GB RAM, 512GB SSD';

async function processText() {
  try {
    // Submit processing job
    const statusUrl = await service.generateProductDescription(productInfo);
    console.log('Job submitted. Status URL:', statusUrl);

    // Fetch results (polls automatically until complete)
    const result = await service.fetchResults(statusUrl);
    console.log('Result:', result.getResultJson());
  } catch (error) {
    console.error('Error:', error.message);
  }
}

processText();
```

---

## API Documentation

### Methods

The service provides methods for processing content asynchronously. All methods return a status URL for polling results.

**Method:** `generateProductDescription(productData, language?, maxLength?, voiceTone?, context?)`

**Parameters:**
- `productData` (string, required): Product name and details
- `language` (string, optional): Output language
- `maxLength` (number, optional): Maximum length in characters
- `voiceTone` (string, optional): Desired tone (e.g., professional, casual)
- `context` (string, optional): Currently ignored by this endpoint

For complete API specifications, see the [Postman Documentation](https://documenter.getpostman.com/view/31106842/2s9Ye8faUp).

### Response Format

The API returns structured JSON data. Response format varies by endpoint - see documentation for details.

---

## Examples

### Basic Example

```javascript
const { SharpApiProductDescriptionService } = require('@sharpapi/sharpapi-node-product-description');

const service = new SharpApiProductDescriptionService(process.env.SHARP_API_KEY);

// Customize polling behavior if needed
service.apiJobStatusPollingWait = 180; // Wait up to 3 minutes (seconds)

// Use the service
// ... (implementation depends on specific service)
```

For more examples, visit the [Product Page](https://sharpapi.com/en/catalog/ai/e-commerce/product-description-generator).

---

## Error Handling

API errors throw `SharpApiError` (from `@sharpapi/sharpapi-node-core`) with `statusCode` and `message`; a 402 (quota too low) also has `estimatedWords` and `remainingWords`. `fetchResults()` resolves for failed jobs too, so check `job.getStatus()`; it throws a 408 when polling times out.

---

## Use Cases

- **Product Listings**: Create detailed, persuasive product descriptions
- **Bulk Upload**: Generate descriptions for large product catalogs
- **SEO Optimization**: Create keyword-rich descriptions for better rankings
- **Marketplace**: Adapt descriptions for different selling platforms
- **Content Localization**: Generate descriptions in multiple languages
- **A/B Testing**: Create variations for conversion optimization

---

## API Endpoint

**POST** `/ecommerce/product_description`

For detailed API specifications, refer to:
- [Postman Documentation](https://documenter.getpostman.com/view/31106842/2s9Ye8faUp)
- [Product Page](https://sharpapi.com/en/catalog/ai/e-commerce/product-description-generator)

---

## Related Packages

- [@sharpapi/sharpapi-node-product-intro](https://www.npmjs.com/package/@sharpapi/sharpapi-node-product-intro)
- [@sharpapi/sharpapi-node-product-categories](https://www.npmjs.com/package/@sharpapi/sharpapi-node-product-categories)
- [@sharpapi/sharpapi-node-seo-tags](https://www.npmjs.com/package/@sharpapi/sharpapi-node-seo-tags)

Related APIs on SharpAPI.com:

- [Product Categorization API](https://sharpapi.com/en/catalog/ai/e-commerce/product-categorization)
- [Product Review Sentiment Checker API](https://sharpapi.com/en/catalog/ai/e-commerce/product-review-sentiment-checker)
- [SEO & Social Media Tags Generator API](https://sharpapi.com/en/catalog/ai/seo/seo-social-media-tags-generator)

---

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

---

## Support

- **Documentation**: [SharpAPI.com Documentation](https://sharpapi.com/documentation)
- **Issues**: [GitHub Issues](https://github.com/sharpapi/sharpapi-node-product-description/issues)
- **Email**: contact@sharpapi.com

---

**Powered by [SharpAPI](https://sharpapi.com/) - AI-Powered API Workflow Automation**

const { SharpApiProductDescriptionService } = require('../src');
const { version } = require('../package.json');

describe('SharpApiProductDescriptionService', () => {
  const response = { data: { status_url: 'https://sharpapi.com/api/v1/ecommerce/product_description/job/status/abc' } };

  test('posts the product data to /ecommerce/product_description and returns the status URL', async () => {
    const service = new SharpApiProductDescriptionService('test-api-key');
    const makeRequest = jest.spyOn(service, 'makeRequest').mockResolvedValue(response);

    const statusUrl = await service.generateProductDescription('Lightweight running shoes, breathable mesh upper');

    expect(makeRequest).toHaveBeenCalledWith('POST', '/ecommerce/product_description', {
      content: 'Lightweight running shoes, breathable mesh upper',
    });
    expect(statusUrl).toBe(response.data.status_url);
  });

  test('sends the optional parameters under their API field names', async () => {
    const service = new SharpApiProductDescriptionService('test-api-key');
    const makeRequest = jest.spyOn(service, 'makeRequest').mockResolvedValue(response);

    await service.generateProductDescription('Running shoes', 'German', 500, 'Professional', 'Mention free returns.');

    expect(makeRequest).toHaveBeenCalledWith('POST', '/ecommerce/product_description', {
      content: 'Running shoes',
      language: 'German',
      max_length: 500,
      voice_tone: 'Professional',
      context: 'Mention free returns.',
    });
  });

  test('sends the package version in the User-Agent', () => {
    const service = new SharpApiProductDescriptionService('test-api-key');

    expect(service.userAgent).toBe(`@sharpapi/sharpapi-node-product-description/${version}`);
  });
});

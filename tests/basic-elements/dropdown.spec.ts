import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('https://playwright-playground.com/basic/dropdown');
})

// DD-001 - Verify country selection by visible label
test('should select Germany by visible label', async ({ page }) => {

    const countryName = 'Germany';
    const countryDropDown = page.getByLabel('country');

    await countryDropDown.selectOption({ label: countryName });
    await expect(countryDropDown).toHaveValue(countryName);

    await expect(page.locator('.test-card').filter({ hasText: 'Country' }).locator('.result')).toHaveText(`Selected country: ${countryName}`);

});

// DD-002 - Verify country selection by value
test('should select United States by value', async ({ page }) => {

    const countryName = 'United States';
    const countryDropDown = page.getByLabel('country');

    await countryDropDown.selectOption(countryName);
    await expect(countryDropDown).toHaveValue(countryName);

    await expect(page.locator('.test-card').filter({ hasText: 'Country' }).locator('.result')).toHaveText(`Selected country: ${countryName}`);

});

// DD-003 - Verify multiple language selection
test('should select English and Spanish in the languages dropdown', async ({ page }) => {

    const languages = ['English', 'Spanish'];
    const languagesDropDown = page.getByLabel('Languages you speak');

    await languagesDropDown.selectOption(languages);
    await expect(languagesDropDown).toHaveValues(languages);

    await expect(page.getByTestId('languages-result')).toHaveText(`Selected languages: ${languages.join(', ')}`);

});

// DD-004 - Verify custom shirt-size dropdown selection
test('should select Large from the custom shirt-size dropdown', async ({ page }) => {

    const shirtSize = 'Large';

    await page.locator('#shirt-size-button').click();
    await page.getByRole('option', { name: shirtSize }).click();

    await expect(page.getByTestId('size-result')).toHaveText(`Selected size: ${shirtSize}`);

});
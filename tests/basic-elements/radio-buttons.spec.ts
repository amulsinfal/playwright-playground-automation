import { test, expect } from '@playwright/test';

const RADIOBUTTONS_URL = 'https://playwright-playground.com/basic/radio-buttons';

test.beforeEach(async ({ page }) => {
    await page.goto(RADIOBUTTONS_URL);
})

// RAD-001 - Verify no browser is selected by default
test('should verify that no browser is selected by default', async ({ page }) => {

    const browserNames = ['Chrome', 'Firefox', 'Safari', 'Internet Explorer'];

    for (const browserName of browserNames) {
        await expect(page.getByRole('radio', { name: browserName })).not.toBeChecked();
    }
});

// RAD-002 - Verify Firefox radio button selection
test('should select Firefox and verify its checked state', async ({ page }) => {

    const firefoxRadioOption = page.getByRole('radio', { name: 'Firefox' });

    await firefoxRadioOption.check();
    await expect(firefoxRadioOption).toBeChecked();

});

// RAD-003 - Verify selecting Safari deselects Firefox
test('should select Safari and verify Firefox is automatically deselected', async ({ page }) => {

    const firefoxRadioOption = page.getByRole('radio', { name: 'Firefox' });
    const safariRadioOption = page.getByRole('radio', { name: 'Safari' });

    await firefoxRadioOption.check();
    await expect(firefoxRadioOption).toBeChecked();

    await safariRadioOption.check();
    await expect(safariRadioOption).toBeChecked();
    await expect(firefoxRadioOption).not.toBeChecked();

});

// RAD-004 - Verify Internet Explorer radio button is disabled
test('should verify that the Internet Explorer radio button is disabled', async ({ page }) => {

    await expect(page.getByRole('radio', { name: 'Internet Explorer' })).toBeDisabled();

});

// RAD-005 - Verify all enabled browser radio buttons are enabled
test('should verify that all enabled browser radio buttons are enabled', async ({ page }) => {

    const browserNames = ['Chrome', 'Firefox', 'Safari'];

    for (const browserName of browserNames) {
        await expect(page.getByRole('radio', { name: browserName })).toBeVisible();
        await expect(page.getByRole('radio', { name: browserName })).toBeEnabled();
    }

});

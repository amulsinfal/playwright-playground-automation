import { test, expect } from '@playwright/test';

const CHECKBOXES_URL = 'https://playwright-playground.com/basic/checkboxes';

test.beforeEach(async ({ page }) => {
    await page.goto(CHECKBOXES_URL);
})


// CHK-001 - Check both checkboxes
test('should check both checkboxes and verify their checked state', async ({ page }) => {
    const subscribeCheckbox = page.getByRole('checkbox', { name: 'Subscribe to newsletter' });
    const termsCheckbox = page.getByRole('checkbox', { name: 'Accept terms and conditions' });

    await subscribeCheckbox.check()
    await termsCheckbox.check()

    await expect(subscribeCheckbox).toBeChecked();
    await expect(termsCheckbox).toBeChecked();
})

// CHK-002 - Verify Current state summary
test('should verify the Current state card reports both checkboxes as checked', async ({ page }) => {
    const subscribeCheckbox = page.getByRole('checkbox', { name: 'Subscribe to newsletter' });
    const termsCheckbox = page.getByRole('checkbox', { name: 'Accept terms and conditions' });

    await subscribeCheckbox.check()
    await termsCheckbox.check()

    await expect(page.locator('.test-card p').filter({ hasText: 'Newsletter' })).toHaveText('Newsletter: checked');
    await expect(page.locator('.test-card p').filter({ hasText: 'Terms' })).toHaveText('Terms: checked');

})

// CHK-003 - Check an already checked checkbox
test('should keep the checkbox checked when check() is called again', async ({ page }) => {

    const subscribeCheckbox = page.getByRole('checkbox', { name: 'Subscribe to newsletter' });
    await subscribeCheckbox.check()
    await subscribeCheckbox.check()

    await expect(subscribeCheckbox).toBeChecked();

})

// CHK-004 - Uncheck newsletter checkbox
test('should uncheck the newsletter checkbox while keeping the terms checkbox checked', async ({ page }) => {
    const subscribeCheckbox = page.getByRole('checkbox', { name: 'Subscribe to newsletter' });
    const termsCheckbox = page.getByRole('checkbox', { name: 'Accept terms and conditions' });

    await subscribeCheckbox.check()
    await termsCheckbox.check()

    await expect(subscribeCheckbox).toBeChecked();
    await expect(termsCheckbox).toBeChecked();

    await subscribeCheckbox.uncheck()
    await expect(subscribeCheckbox).not.toBeChecked();
    await expect(termsCheckbox).toBeChecked();

});

// CHK-005 - Use setChecked() with a boolean variable
test('should set the terms checkbox state using a boolean variable', async ({ page }) => {

    const termsCheckbox = page.getByRole('checkbox', { name: 'Accept terms and conditions' });
    const shouldBeChecked = true;

    await termsCheckbox.setChecked(shouldBeChecked);

    await expect(termsCheckbox).toBeChecked();

});

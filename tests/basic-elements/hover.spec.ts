import { test, expect } from '@playwright/test';

const HOVERURL = 'https://playwright-playground.com/basic/hover';

test.beforeEach(async ({ page }) => {

    await page.goto(HOVERURL);

})

// HOV-001 – Basic hover
test('should display active state when hovering over the box', async ({ page }) => {

    await page.getByText('Hover over me').hover();
    await expect(page.getByText('Hover state: active')).toBeVisible();

});

// HOV-002 – Mouse leaves hover area
test('should display inactive state when moving the mouse away', async ({ page }) => {

    await page.getByText('Hover over me').hover();
    await expect(page.getByText('Hover state: active')).toBeVisible();

    await page.getByRole('heading', { name: 'Basic hover' }).hover();
    await expect(page.getByText('Hover state: inactive')).toBeVisible();

});

// HOV-003 – Hover menu visibility
test('should display menu options when hovering over the trigger', async ({ page }) => {

    await page.getByText('Move mouse here').hover();
    await expect(page.locator('.hover-menu-content')).toBeVisible();

});

// HOV-004 – Select menu option
test('should select Option 2 from the hover menu', async ({ page }) => {

    const optionToSelect = 'Option 2';

    await page.getByText('Move mouse here').hover();
    await page.getByRole('button', { name: optionToSelect }).click();

    await expect(page.getByTestId('hover-menu-result')).toHaveText(`Menu choice: ${optionToSelect}`);

});

// HOV-005 – Tooltip behavior
test('should display and hide the shipping information tooltip on hover', async ({ page }) => {

    await page.getByRole('button', { name: 'Shipping info' }).hover();
    await expect(page.locator('#shipping-tooltip')).toBeVisible();

    await page.getByRole('heading', { name: 'Tooltip' }).hover();
    await expect(page.locator('#shipping-tooltip')).not.toBeVisible();

});
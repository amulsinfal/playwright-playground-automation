import { test, expect } from '@playwright/test';

const BUTTON_URL = 'https://playwright-playground.com/basic/buttons';
test.beforeEach(async ({ page }) => {
    await page.goto(BUTTON_URL);
})

// BTN-001: Verify Buttons page loads
test('should display button page correctly', async ({ page }) => {

    await expect(page).toHaveTitle('Buttons · QA Playground');

})

// BTN-002: Click "Click me" and assert the result message.
test('should display "Button Clicked" message', async ({ page }) => {

    const clickMeButton = page.getByRole('button', { name: 'Click me', exact: true });

    await clickMeButton.click();

    await expect(page.getByTestId('button-result')).toContainText('Button clicked');

})

// BTN-003	Click the Primary action button and verify "Primary Button Clicked" message appears
test('should display "Primary Button Clicked" message', async ({ page }) => {

    const primaryActionButton = page.getByRole('button', { name: 'Primary action', exact: true });

    await primaryActionButton.click();

    await expect(page.getByTestId('button-result')).toContainText('Primary button clicked');

})

// BTN-004	Verify "Disabled Button" is disabled.
test('should verify that "Disabled Button" button is disabled', async ({ page }) => {

    const disabledButton = page.getByRole('button', { name: 'Disabled button', exact: true });
    await expect(disabledButton).toBeDisabled();

})

//BTN-005 Verify Single-click action and verify no message is displayed.
test('should not display message on a single-click action', async ({ page }) => {

    const doubleClickMeButton = page.getByRole('button', { name: 'Double click me' });

    // Single clicking the button
    await doubleClickMeButton.click();

    // Message should be not displayed
    await expect(page.getByTestId('button-result')).not.toBeVisible();

})


// BTN-006: Verify Double-click action and verify appropriate messages appears.
test('should display message only on a double-click action', async ({ page }) => {

    const doubleClickMeButton = page.getByRole('button', { name: 'Double click me' });

    // Double clicking the button
    await doubleClickMeButton.dblclick();

    // Message should be displayed
    await expect(page.getByTestId('button-result')).toContainText('Double click detected');
})

// BTN-007: Verify right-click action
test('should display message only on a right-click action', async ({ page }) => {

    const rightClickMeButton = page.getByRole('button', { name: 'Right click me' });

    // Right clicking on the button
    await rightClickMeButton.click({ button: 'right' });

    // Message should be displayed
    await expect(page.getByTestId('button-result')).toContainText('Right click detected');
})
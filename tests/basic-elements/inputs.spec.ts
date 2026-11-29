import { test, expect } from '@playwright/test';

const INPUT_URL = 'https://playwright-playground.com/basic/inputs';
test.beforeEach(async ({ page }) => {
    await page.goto(INPUT_URL);
})


// INP-001 – Username
test('should enter username and display it in the result', async ({ page }) => {

    const usernameText = 'johndoe';
    const usernameTextBox = page.getByRole('textbox', { name: 'Username' });

    await usernameTextBox.fill(usernameText);

    await expect(usernameTextBox).toHaveValue(usernameText);
    await expect(page.getByTestId('username-result')).toContainText(usernameText);
})

// INP-002 – Email, password, number and date
test('should fill email, password, number and date fields and display the correct summary', async ({ page }) => {

    const emailText = 'johndoe@email.com';
    const passwordText = 'johndoe123';
    const numberText = '14';
    const dateText = '2026-12-15';

    const emailTextBox = page.getByLabel('Email');
    await emailTextBox.fill(emailText);
    await expect(emailTextBox).toHaveValue(emailText);
    await expect(page.getByRole('listitem').filter({ hasText: 'Email' }).getByTestId('result-email')).toHaveText(emailText);

    const passwordTextBox = page.getByLabel('Password');
    await passwordTextBox.fill(passwordText);
    await expect(passwordTextBox).toHaveValue(passwordText);
    await expect(page.getByRole('listitem').filter({ hasText: 'Password' }).getByTestId('result-password')).toHaveText('••••••••')

    const numberTextBox = page.getByLabel('Number');
    await numberTextBox.fill(numberText);
    await expect(numberTextBox).toHaveValue(numberText);
    await expect(page.getByRole('listitem').filter({ hasText: 'Number' }).getByTestId('result-number')).toHaveText(numberText)

    const dateTextBox = page.getByLabel('Date');
    await dateTextBox.fill(dateText);
    await expect(dateTextBox).toHaveValue(dateText);
    await expect(page.getByRole('listitem').filter({ hasText: 'Date' }).getByTestId('result-date')).toHaveText(dateText)

})

// INP-003 - Password masking
test('should display the password masked in the summary', async ({ page }) => {

    const passwordText = 'johndoe123';
    const passwordTextBox = page.getByLabel('Password');

    await passwordTextBox.fill(passwordText);

    await expect(passwordTextBox).toHaveValue(passwordText);

    await expect(page.getByRole('listitem').filter({ hasText: 'Password' }).getByTestId('result-password')).toHaveText('••••••••');

    await expect(page.getByRole('listitem').filter({ hasText: 'Password' }).getByTestId('result-password')).not.toHaveText(passwordText);
})

// INP-004 - Range slider
test('should set the range slider to 75 and update the badge and summary', async ({ page }) => {

    const rangeText = '75';
    const rangeField = page.getByLabel('Range');

    await rangeField.fill(rangeText);

    await expect(rangeField).toHaveValue(rangeText);

    await expect(page.getByTestId('range-input')).toHaveValue(rangeText);

    await expect(page.getByRole('listitem').filter({ hasText: 'Range' }).getByTestId('result-range')).toHaveText(rangeText);


})

// INP-005 - Clearing email
test('should clear the email field and display N/A in the summary', async ({ page }) => {

    const emailText = 'johndoe@email.com';
    const emailTextBox = page.getByLabel('Email');

    await emailTextBox.fill(emailText);

    await expect(page.getByRole('listitem').filter({ hasText: 'Email' }).getByTestId('result-email')).toHaveText(emailText);

    await emailTextBox.clear();

    await expect(page.getByRole('listitem').filter({ hasText: 'Email' }).getByTestId('result-email')).toHaveText('N/A');
})
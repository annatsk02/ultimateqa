import { expect, type Locator, type Page } from '@playwright/test';

export class ForgotPasswordPage {
    readonly page: Page;
    readonly emailField: Locator;
    readonly submitBtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.emailField = page.locator('id="user[email]"');
        this.submitBtn = page.getByRole('button', { name: 'Submit' });
    }

    async goto() {
        await this.page.goto('/users/password/new');
    }

    async enterEmail(email: string) {
        await this.emailField.fill(email)
    }

    async clickSubmitBtn() {
        await this.submitBtn.click()
    }
}

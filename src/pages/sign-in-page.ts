import { expect, type Locator, type Page } from '@playwright/test';

export class SignInPage {
    readonly page: Page;
    readonly emailField: Locator;
    readonly passwordField: Locator;
    readonly rememberMeCheckbox: Locator;
    readonly forgotPasswordLink: Locator;
    readonly signUpLink: Locator;
    readonly signInLink: Locator;
    readonly signInBtn: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.emailField = page.locator('id="user[email]"');
        this.passwordField = page.locator('id="user[password]"');
        this.rememberMeCheckbox = page.locator('id="user[remember_me]"');
        this.forgotPasswordLink = page.locator('a[href="/users/password/new"]');
        this.signUpLink = page.locator('a[href="/users/sign_up"]');
        this.signInLink = page.locator('a[href="/users/sign_in"]');
        this.signInBtn = page.getByRole('button', { name: 'Sign in' });
        this.errorMessage = page.locator('class="form-error__list-item"')
    }

    async goto() {
        await this.page.goto('/users/sign_in');
    }

    async enterEmail(email: string) {
        await this.emailField.fill(email)
    }

    async enterPassword(password: string) {
        await this.passwordField.fill(password)
    }

    async clickRememberMeCheckbox() {
        await this.rememberMeCheckbox.click()
    }

    async clickForgotPasswordLink() {
        await this.forgotPasswordLink.click()
    }

    async clickSignUpLink() {
        await this.signUpLink.click()
    }

    async clickSignInBtn() {
        await this.signInBtn.click()
    }

    async verifyErrorMessage(expectedMessage: string) {
        await expect(this.errorMessage).toHaveText(expectedMessage);
    }
}

import { expect, type Locator, type Page } from '@playwright/test';

export class SignUpPage {
    readonly page: Page;
    readonly firstNameField: Locator;
    readonly lastNameField: Locator;
    readonly emailField: Locator;
    readonly passwordField: Locator;
    readonly termsCheckbox: Locator;
    readonly signUpLink: Locator;
    readonly signInLink: Locator;
    readonly signUpBtn: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.firstNameField = page.locator('[id="user[first_name]"]');
        this.lastNameField = page.locator('[id="user[last_name]"]');
        this.emailField = page.locator('[id="user[email]"]');
        this.passwordField = page.locator('[id="user[password]"]');
        this.termsCheckbox = page.locator('[id="user[terms]"]');
        this.signUpLink = page.locator('a[href="/users/sign_up"]');
        this.signInLink = page.locator('a[href="/users/sign_in"]');
        this.signUpBtn = page.getByRole('button', { name: 'Sign up' });
        this.errorMessage = page.locator('.form-error__list-item');
    }

    async goto() {
        await this.page.goto('/users/sign_up');
    }

    async enterFirstName(firstName: string) {
        await this.firstNameField.fill(firstName)
    }

    async enterLastName(lastName: string) {
        await this.lastNameField.fill(lastName)
    }

    async enterEmail(email: string) {
        await this.emailField.fill(email)
    }

    async enterPassword(password: string) {
        await this.passwordField.fill(password)
    }

    async clickTermsCheckbox() {
        await this.termsCheckbox.click()
    }

    async clickSignUpLink() {
        await this.signUpLink.click()
    }

    async clickSignInLink() {
        await this.signInLink.click()
    }

    async clickSignUpBtn() {
        await this.signUpBtn.click()
    }

    async verifyErrorMessage(expectedMessage: string) {
        await expect(this.errorMessage).toHaveText(expectedMessage);
    }
}

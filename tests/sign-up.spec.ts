import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { SignUpPage } from '../src/pages/sign-up-page';
import { buildUser } from '../src/helpers/user-data';

let signUpPage: SignUpPage;

test.beforeEach(async ({ page }, testInfo) => {
    console.log(`Running ${testInfo.title}`);
    signUpPage = new SignUpPage(page);
    await signUpPage.goto();
});

test('Sign up with 8-characters password', async ({ page }) => {
    signUpPage = new SignUpPage(page);
    const user = buildUser({ password: faker.internet.password({ length: 8 }) });

    await signUpPage.enterFirstName(user.firstName)
    await signUpPage.enterLastName(user.lastName)
    await signUpPage.enterEmail(user.email)
    await signUpPage.enterPassword(user.password)
    await signUpPage.clickTermsCheckbox()

    await signUpPage.clickSignUpBtn()

    await expect(page.getByRole('link', { name: 'My Dashboard' }).first()).toBeVisible();
});

test('Sign up with 7-characters password', async ({ page }) => {
    signUpPage = new SignUpPage(page);
    const user = buildUser({ password: faker.internet.password({ length: 7 }) });

    await signUpPage.enterFirstName(user.firstName)
    await signUpPage.enterLastName(user.lastName)
    await signUpPage.enterEmail(user.email)
    await signUpPage.enterPassword(user.password)
    await signUpPage.clickTermsCheckbox()

    await signUpPage.clickSignUpBtn()
});

test('Sign up without accepted policy', async ({ page }) => {
    signUpPage = new SignUpPage(page);
    const user = buildUser({ password: faker.internet.password({ length: 8 }) });

    await signUpPage.enterFirstName(user.firstName)
    await signUpPage.enterLastName(user.lastName)
    await signUpPage.enterEmail(user.email)
    await signUpPage.enterPassword(user.password)

    await signUpPage.clickSignUpBtn()
    await signUpPage.verifyErrorMessage("Terms must be accepted")
});

test('Sign up with password same as email', async ({ page }) => {
    signUpPage = new SignUpPage(page);
    const user = buildUser({ password: faker.internet.password({ length: 8 }) });

    await signUpPage.enterFirstName(user.firstName)
    await signUpPage.enterLastName(user.lastName)
    await signUpPage.enterEmail(user.email)
    await signUpPage.enterPassword(user.email)
    await signUpPage.clickTermsCheckbox()

    await signUpPage.clickSignUpBtn()
    await signUpPage.verifyErrorMessage("Password cannot be the same as email.")
});

test('Sign up without password', async ({ page }) => {
    signUpPage = new SignUpPage(page);
    const user = buildUser();

    await signUpPage.enterFirstName(user.firstName)
    await signUpPage.enterLastName(user.lastName)
    await signUpPage.enterEmail(user.email)
    await signUpPage.clickTermsCheckbox()

    await signUpPage.clickSignUpBtn()
    await signUpPage.verifyErrorMessage("Password can't be blank")
});

test('Sign up without email', async ({ page }) => {
    signUpPage = new SignUpPage(page);
    const user = buildUser({ password: faker.internet.password({ length: 8 }) });

    await signUpPage.enterFirstName(user.firstName)
    await signUpPage.enterLastName(user.lastName)
    await signUpPage.enterPassword(user.password)
    await signUpPage.clickTermsCheckbox()

    await signUpPage.clickSignUpBtn()
    await signUpPage.verifyErrorMessage("Email can't be blank")
});

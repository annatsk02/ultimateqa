import { test, expect } from '@playwright/test';
import { SignInPage } from '../src/pages/sign-in-page';
import { buildUser } from '../src/helpers/user-data';

const email = process.env.VALID_USER_EMAIL;
const password = process.env.VALID_USER_PASSWORD;

let signInPage: SignInPage;

if (!email || !password) {
  throw new Error('Missing VALID_USER_EMAIL or VALID_USER_PASSWORD in .env');
}

test.beforeEach(async ({ page }, testInfo) => {
  console.log(`Running ${testInfo.title}`);
  signInPage = new SignInPage(page);
  await signInPage.goto();
});

test('Sign in with correct credentials', async ({ page }) => {
  signInPage = new SignInPage(page)

  await signInPage.enterEmail(email)
  await signInPage.enterPassword(password)

  await signInPage.clickSignInBtn()

  await expect(page.getByRole('link', { name: 'My Dashboard' }).first()).toBeVisible();
});

test('Sign in with incorrect email', async ({ page }) => {
  signInPage = new SignInPage(page)
  const user = buildUser();
  
  await signInPage.enterEmail(user.email)
  await signInPage.enterPassword(password)

  await signInPage.clickSignInBtn()
  await signInPage.verifyErrorMessage("Invalid email or password.")
});

test('Sign in with incorrect password', async ({ page }) => {
  signInPage = new SignInPage(page)
  const user = buildUser();

  await signInPage.enterEmail(email)
  await signInPage.enterPassword(user.validPassword)

  await signInPage.clickSignInBtn()
  await signInPage.verifyErrorMessage("Invalid email or password.")
});

test('Sign in with empty email', async ({ page }) => {
  signInPage = new SignInPage(page)
  const user = buildUser();

  await signInPage.enterPassword(user.validPassword)

  await signInPage.clickSignInBtn()
  await signInPage.verifyErrorMessage("Invalid email or password.")
});

test('Sign in with empty password', async ({ page }) => {
  signInPage = new SignInPage(page)
  const user = buildUser();

  await signInPage.enterEmail(email)

  await signInPage.clickSignInBtn()
  await signInPage.verifyErrorMessage("Invalid email or password.")
});

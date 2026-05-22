import { faker } from '@faker-js/faker';

interface TestUser {
    firstName: string;
    lastName: string;
    email: string;
    validPassword: string;
    invalidPassword: string;
}

export const buildUser = (overrides: Partial<TestUser> = {}): TestUser => ({
  firstName: faker.person.firstName(),
  lastName: faker.person.lastName(),
  email: faker.internet.email(),
  validPassword: faker.internet.password({ length: 8 }),
  invalidPassword: faker.internet.password({ length: 7 }),
  ...overrides,
});

export const passwordOfLength = (length: number) =>
  faker.internet.password({ length });

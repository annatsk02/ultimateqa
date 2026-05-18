import { faker } from '@faker-js/faker';

interface TestUser {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
}

export const buildUser = (overrides: Partial<TestUser> = {}): TestUser => ({
  firstName: faker.person.firstName(),
  lastName: faker.person.lastName(),
  email: faker.internet.email(),
  password: faker.internet.password({ length: 12 }),
  ...overrides,
});

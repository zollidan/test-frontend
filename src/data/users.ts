import { faker } from "@faker-js/faker/locale/ru";
import { type User } from "../types/user";

faker.seed(123);

const createUser = (): User => {
  const gender = faker.helpers.arrayElement(["male", "female"] as const);
  return {
    id: crypto.randomUUID(),
    firstName: faker.person.firstName(gender),
    lastName: faker.person.lastName(gender),
    middleName: faker.person.middleName(gender),
    birthDate: faker.date
      .birthdate({ min: 18, max: 80, mode: "age" })
      .toISOString()
      .split("T")[0],
    gender: gender,
    inn: faker.string.numeric(12),
    snils: faker.string.numeric(11),
    email: faker.internet.email(),
    phoneNumber: faker.phone.number(),

    address: {
      city: faker.location.city(),
      street: faker.location.street(),
      house: faker.location.buildingNumber(),
      apartment: faker.helpers.maybe(() => faker.location.secondaryAddress()),
    },

    familyMembers: Array.from(
      { length: faker.number.int({ min: 0, max: 5 }) },
      () => ({
        id: crypto.randomUUID(),
        fullName: faker.person.fullName(),
        relation: faker.helpers.arrayElement([
          "spouse",
          "child",
          "parent",
        ] as const),
      }),
    ),
    education: Array.from(
      { length: faker.number.int({ min: 0, max: 3 }) },
      () => ({
        institution: faker.company.name(),
        degree: faker.helpers.arrayElement([
          "Bachelor's",
          "Master's",
          "PhD",
        ] as const),
        graduationYear: faker.number.int({ min: 1990, max: 2023 }),
      }),
    ),
    employment: Array.from(
      { length: faker.number.int({ min: 0, max: 3 }) },
      () => ({
        company: faker.company.name(),
        position: faker.person.jobTitle(),
        startDate: faker.date.past().toISOString().split("T")[0],
      }),
    ),

    isActive: faker.datatype.boolean(),
    registrationDate: faker.date.past().toISOString().split("T")[0],
  };
};

export const users = Array.from({ length: 20 }, () => createUser());

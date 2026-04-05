export type Degree = "Bachelor" | "Master" | "PhD";

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  middleName?: string;
  birthDate: string;
  gender: string;
  inn: string;
  snils: string;

  email: string;
  phoneNumber: string;
  address: {
    city: string;
    street: string;
    house: string;
    apartment?: string;
  };

  familyMembers: FamilyMember[];
  education: Education[];
  employment: Employment[];

  isActive: boolean;
  registrationDate: string;
}

interface FamilyMember {
  id: string;
  fullName: string;
  relation: "spouse" | "child" | "parent";
}

interface Education {
  institution: string;
  degree: string;
  graduationYear: number;
}

interface Employment {
  company: string;
  position: string;
  startDate: string;
}

export type UserFilters = {
  status?: "active" | "blocked";
  gender?: "male" | "female";
  city?: string;
};

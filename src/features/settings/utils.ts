import { AuthUser } from "@/store/types";
import { IUserFormSubmit } from "@/types/models/user";

export const userFormDefaultValues = (values?: IUserFormSubmit) => {
  const { firstName, lastName, avatarUrl, phoneNumber, email, displayName } = values ?? {};

  return {
    firstName: firstName ?? "",
    lastName: lastName ?? "",
    avatarUrl: avatarUrl ?? "",
    phoneNumber: phoneNumber ?? "",
    email: email ?? "",
    displayName: displayName ?? "",
  } as IUserFormSubmit;
};

export const setUserDataDefault = (values: AuthUser) => {
  const { firstName, lastName, avatarUrl, phoneNumber, email, displayName } = values;

  return {
    firstName,
    lastName,
    avatarUrl,
    phoneNumber,
    email,
    displayName,
  };
};

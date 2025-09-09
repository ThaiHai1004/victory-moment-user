export type IUserForm = {
  firstName: string;
  lastName: string;
  email: string;
  avatarUrl?: string;
  phoneNumber: string;
  displayName?: string;
  wallpaperUrl?: string;
};

export type IUserFormSubmit = IUserForm;

export type IAvatarData = {
  file: File | null;
  url?: string;
  preview: string;
};

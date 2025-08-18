import { MeFragment } from '@/data-access/generated/controller-types';

export type Concrete<Type> = {
  [Key in keyof Type]-?: Type[Key];
};

export type AuthUser = Omit<Concrete<MeFragment>, ''>;

export type IAuthUser = {
  current: AuthUser | null;
};

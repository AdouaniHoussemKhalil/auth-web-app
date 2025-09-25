import { useCallback, useState } from 'react';
import { UserDto } from '../api/models/UserDto';

export const getLocalStorageName = (key: string) => `auth:${key}`;

export const getLocalStorageItem = (key: string) => {
  const value = localStorage.getItem(getLocalStorageName(key));
  return value ? JSON.parse(value) : undefined;
};

export const removeUserInPasswordReset = () => {
    localStorage.removeItem(getLocalStorageName(localStorageKeys.userInPasswordResetId));
    localStorage.removeItem(getLocalStorageName(localStorageKeys.resetLink));
}

export const getAuthentificatedUser = () : UserDto => {
  return getLocalStorageItem(localStorageKeys.user) as UserDto;
} 

export const setLocalStorageItem = <T>(key: string, value: T) =>
  localStorage.setItem(getLocalStorageName(key), JSON.stringify(value));

export const useLocalStorage = <T>(key: string, defaultItem?: T) => {
  const [isInitFromLocalStorage, setIsInitFromLocalStorage] = useState(true);
  const [item, setter] = useState<T>(() => getLocalStorageItem(key) ?? defaultItem);
  const localStorageSetter = useCallback(
    (x: T) => {
      setIsInitFromLocalStorage(false);
      setter(x);
      setLocalStorageItem(key, x);
    },
    [key, setter, setIsInitFromLocalStorage]
  );
  return [item, localStorageSetter, item !== undefined && isInitFromLocalStorage] as const;
};

export const localStorageKeys = {
  user: 'user',
  token: 'token',
  userInPasswordResetId: 'userInPasswordResetId',
  resetLink: 'userResetLink'
};

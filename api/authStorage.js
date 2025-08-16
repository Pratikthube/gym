import * as Keychain from 'react-native-keychain';

export async function storeTokens(accessToken, refreshToken) {
  await Keychain.setGenericPassword('auth', JSON.stringify({ accessToken, refreshToken }));
}

export async function getTokens() {
  const creds = await Keychain.getGenericPassword();
  return creds ? JSON.parse(creds.password) : null;
}

export async function clearTokens() {
  await Keychain.resetGenericPassword();
}

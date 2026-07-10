import Account from '../schemas/account.schema.js';

export const registerAccount = async (accountDetails) => {
  const newAccount = await Account.create(accountDetails);
  return newAccount;
};

export const locateAccountByEmail = async (targetEmail) => {
  const foundAccount = await Account.findOne({ emailAddress: targetEmail });
  return foundAccount;
};
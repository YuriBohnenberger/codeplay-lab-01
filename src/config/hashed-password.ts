import bcrypt from 'bcryptjs';

export const hashedPassword = async (password: string): Promise<string> => {
  // Implementação de hash de senha (exemplo usando bcrypt)
  const pass = await bcrypt.hash(password, 10);
  return pass;
};
export type TokenCreatePayload = {
  username: string,
  user_id: number
}

export type TokenData = {
  username: string,
  user_id: number
}

export async function generate_token(payload:TokenCreatePayload) {
  return `${payload.user_id}`;
}

export async function validate_token(token: string): Promise<TokenData> {
  return { username: "", user_id: 1 };
}
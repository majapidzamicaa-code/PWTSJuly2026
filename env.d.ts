declare namespace NodeJS {
  interface ProcessEnv {
    baseURL: string;
    email: string;
    password: string;
    incorrectPassword: string;
    productName: string;
  }
}
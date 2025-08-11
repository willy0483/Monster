import z from "zod";

export interface products {
  name: string;
  slug: string;
  image: string;
  id: number;
}

export interface DetailsProducts {
  name: string;
  slug: string;
  image: string;
  description: string;
  price: string;
  stock: number;
  id: number;
}

export type FormState =
  | {
      error?: {
        email?: string[];
        password?: string[];
      };
      message?: string;
      success?: boolean;
      session?: Session;
    }
  | undefined;

export const LoginFormSchema = z.object({
  email: z.email({ message: "Please enter a valid email." }),
  password: z.string().min(1, {
    message: "Password field must not be empty.",
  }),
});

export type Session = {
  user: {
    id: string;
    name: string;
  };
  accessToken: string;
  refreshToken: string;
};

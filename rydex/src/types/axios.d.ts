import "axios";

declare module "axios" {
  interface AxiosRequestConfig {
    errorHandling?: "global" | "local" | "silent";
  }
}

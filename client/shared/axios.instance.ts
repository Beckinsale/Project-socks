import axios, { InternalAxiosRequestConfig, AxiosResponse } from 'axios';

const $api = axios.create({
  baseURL: 'http://localhost:3000/api',
  withCredentials: true,
});

let accessToken: string = '';

export function setAccessToken(newAccessToken: string): void {
  accessToken = newAccessToken;
}

$api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  if (!config.headers.Authorization) {
    config.headers.Authorization = 'Bearer ' + accessToken;
  }
  return config;
});

$api.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  async (error: any) => {
    const prevRequest = error.config;

    if (error.response?.status === 403 && !prevRequest.sent) {
      try {
        const response = await axios(
          'http://localhost:3000/api/tokens/refresh',
          {
            withCredentials: true,
          },
        );
        const { accessToken: newAccessToken } = response.data;
        setAccessToken(newAccessToken);
        prevRequest.sent = true;
        prevRequest.headers.Authorization = 'Bearer ' + newAccessToken;

        return $api(prevRequest);
      } catch (err) {
        return Promise.reject(err);
      }
    }
    return Promise.reject(error);
  },
);

export default $api;

// Use REACT_APP_API_BASE in development (via .env.development) so CRA can proxy requests.
// Fallback to the production API base when env var is not defined.
export const API_BASE = process.env.REACT_APP_API_BASE || "https://xpresshotelpos.com/cloudpms/";

export const API_CONFIG = {
  ApiUser: "pmsuser",
  ApiPass: "pms@123",
  HotelId: 1,
  FromDevice: "Web",
  NetworkType: "WiFi",
  ClientIp: "127.0.0.1",
  CreatedBy: 101,
};

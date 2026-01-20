import crypto from "crypto";

export const generateOtp = (length = 6) => {
  let otp = "";
  for (let i = 0; i < length; i++) {
    otp += crypto.randomInt(0, 10); // generates secure 0-9 digit
  }
  return otp;
};

export const hashOTP = (otp: string) => {
  return crypto.createHash("sha256").update(otp).digest("hex");
};

export const verifyOTP = (enteredOtp: string, hashedOtp: string) => {
  const enteredHash = crypto
    .createHash("sha256")
    .update(enteredOtp)
    .digest("hex");
  return enteredHash === hashedOtp;
};

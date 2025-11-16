import CryptoJS from "crypto-js";
// generating signature for esewa payment

export const createEsewaSignature = (req, res) => {
  const { total_amount, transaction_uuid, product_code } = req.body;
  const dataToSign = `total_amount=${total_amount},transaction_uuid=${transaction_uuid},product_code=${product_code}`;
  const key = process.env.ESEWA_SECRET_KEY;
  const signature = CryptoJS.HmacSHA256(dataToSign, key).toString(
    CryptoJS.enc.Base64
  );
  res.json({ signature });
};

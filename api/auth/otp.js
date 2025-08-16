 const generateOtp = async (mobile) => {
  try {
    new Promise((resolve, reject) => {
        if(mobile === "9527021561") {
          resolve("OK");
        } else {
          reject("Mobile number is not valid");
        }
    });
  } catch (error) {
   
  }
};

const verifyOtp = async (mobile, otp) => {
  try {
    new Promise((resolve, reject) => {
        if(mobile === "9527021561" && otp === "123456") {
          resolve("OK");
        } else {
          reject("Mobile number is not valid");
        }
    });
  } catch (error) {
   
  }
};  

export { generateOtp, verifyOtp };

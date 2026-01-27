import jwt from "jsonwebtoken";
import 'dotenv/config';
const secret = process.env.SECRET_KEY

function setUser(user) {

  const token =  jwt.sign({
    _id:user._id,
    email:user.email,  
  }, secret);
  console.log("Token Is : ",token)
  return token
}
function getUser(token) {
  console.log("Token is (get)",token)
    try{
  
 if(!token) return null;
    
 return jwt.verify(token, secret)
    }
    catch (error) {
    return null;
  }
}

export { setUser, getUser };

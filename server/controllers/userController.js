import validator from "validator";
import bcrypt from "bcrypt";
import { setUser } from "../services/auth.js";
import User from "../models/userModel.js";


async function handlesignUp(req, res) {
  const { username, email, password } = req.body;
  try {
    const existUser = await User.findOne({ email: email });

    if (existUser) {
      return res.status(400).json({ msg: "user already exist" });
    }
    
    
    const hashedPassword = await bcrypt.hash(password, 10);
    


    const user = await User.create({
      username: username,
      email: email,
      password: hashedPassword,
    });
      const token = setUser(user);
      console.log(token)
      res.cookie("token", token);
      return res.json({
      user: user,
      token: token,
    });
    } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "something wenr wrong" });
  }
}

async function handlelogin(req, res) {
  const { email, password } = req.body;

  console.log(password)
  try {
    const existUser = await User.findOne({ email: email });

    if (!existUser) {
      return res.status(404).json({ msg: "user notFound" });
    }

    const isMatcPassword = await bcrypt.compare(password, existUser.password);
    if (!isMatcPassword) {
      return res.status(401).json({ status: "invalid credentials" });
    }
    const token = setUser(existUser);
    res.cookie("token", token);

    return res.json({
      status: "login success",
       token: token,
      user: {
        _id: existUser._id,
        username: existUser.username,
        email: existUser.email,
      },
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "something went wrong" });
  }
}

async function logout(req,res){
try {
   res.clearCookie("token");
     return res.status(200).json({ msg: "Logout success" });
} catch (err) {
  console.log("error",err)
    res.status(500).json({ msg: err.message });

}
}
``
export { handlesignUp, handlelogin ,logout };
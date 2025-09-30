import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
//reset password link and mail
import crypto from 'crypto';
import nodemailer from 'nodemailer';


/////////////// forgot reset password ////////////////////

const resetTokens = new Map();
/////////////////////////////////////////

class UserController {

  
  static mess=(req,res)=>{
    res.json({message:"i am front end connected with backend"});
}


static GetAllDoc=async(req,res)=>
{
    try{

        const result=await User.find()
        res.send(result)
    }
    catch(error){
        console.log(error)
}    }

    static signup = async (req, res) => {
      try {
        const { username, password, role } = req.body;
  
        // Check if the user already exists
        const existingUser = await User.findOne({ username });
        if (existingUser) {
          return res.status(400).json({ message: "User already exists" });
        }
  
        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);
  
        // Create a new user
        const newUser = new User({ username, password: hashedPassword, role });
        await newUser.save();
  
        // Generate a JWT token
        const token = jwt.sign({ userId: newUser._id, role: newUser.role }, 'process.env.secret_key', { expiresIn: '1h' });
  
      
        res.cookie("token", token, {
          withCredentials: true,
          httpOnly: false,
        });
  
        res.status(201).json({ message: "User created successfully", success: true, user: newUser });
      } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
      }
    }
  


static async login(req, res) {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if (!user) return res.status(404).send('User not found');

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) return res.status(401).send('Invalid password');

  const token = jwt.sign({ userId: user._id, role: user.role }, 'process.env.secret_key', { expiresIn: '1h' });
  res.cookie('token', token, { httpOnly: false});
  res.cookie('username', username, { httpOnly: false});
  res.send('Logged in');
 //res.json({ username, token }); 
}



static async logout(req, res) {
  res.clearCookie('token');
  res.clearCookie('username');
  res.send('Logged out');
}






static async forgot_password(req, res) {
  const { username } = req.body;
  try {
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(404).send('User not found');
    }

    const token = crypto.randomBytes(20).toString('hex');
    const expires = Date.now() + 3600000; // 1 hour from now

    resetTokens.set(token, { username: user.username, expires });

    const transporter = nodemailer.createTransport({
      service: 'Gmail',
      auth: {
        user: 'zaidinnovates@gmail.com',
        pass: 'heme tnjp zmqf qhqf',
      },
    });

    const mailOptions = {
      to: user.username,
      from: 'sajidasharmeen45@gmail.com',
      subject: 'Password Reset',
      text: `You are receiving this because you (or someone else) have requested the reset of the password for your account.\n\n
        Please click on the following link, or paste this into your browser to complete the process:\n\n
        http://localhost:3000/reset/${token}\n\n
        If you did not request this, please ignore this email and your password will remain unchanged.\n`,
    };

    await transporter.sendMail(mailOptions);
    res.status(200).send('Recovery email sent.');
  } catch (err) {
    res.status(500).send('Error on the server.');
  }
}

static async reset_password(req, res) {
  const { token } = req.params;
  const { password } = req.body;

  const tokenData = resetTokens.get(token);

  if (!tokenData || tokenData.expires < Date.now()) {
    return res.status(400).send('Password reset token is invalid or has expired.');
  }

  try {
    const user = await User.findOne({ username: tokenData.username });
    if (!user) {
      return res.status(404).send('User not found');
    }

    user.password = bcrypt.hashSync(password, 8);

    await user.save();

    resetTokens.delete(token);

    res.status(200).send('Password has been updated.');
  } catch (err) {
    res.status(500).send('Error on the server.');
  }
}
}

export default UserController;



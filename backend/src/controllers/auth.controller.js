import bcrypt from 'bcrypt'
import User from '../models/user.model.js'

export const registerUser = async (req, res) => {
  try {

    console.log(req.body)

    const { fullName, username, email, password } = req.body

    const hashedPassword = await bcrypt.hash(password, 10)

    const user = await User.create({
      fullName,
      username,
      email,
      password: hashedPassword,
    })

    res.status(201).json({
      message: 'Register success',
      user,
    })

  } catch (error) {

    console.log(error)

    res.status(500).json({
      error: error.message,
    })
  }
}
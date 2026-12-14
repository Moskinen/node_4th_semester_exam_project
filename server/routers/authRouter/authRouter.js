import { Router } from 'express'
import db from '../../database/connection.js'
import { comparePassword, hashPassword } from '../../util/passwordUtil.js'

const router = Router()

router.post('/login', async (req, res) => {
    const { username, password } = req.body
    const user = db.prepare("SELECT * FROM users WHERE username = ?").get(username)

    if (!user || !(await comparePassword(password, user.password))) {
        return res.status(401).send({ errorMessage: "Wrong username or password" })
    }

    req.session.user = { username: user.username }
    res.send({ username: user.username })
})

router.post('/signup', async(req, res) => {
    const { username, password} = req.body
    const existingUser = db.prepare("SELECT id FROM users WHERE username = ?").get(username)

    if (existingUser) {
        return res.status(409).send({ errorMessage: "Username is not available" })
    }

    const hashedPassword = await hashPassword(password)
    db.prepare("INSERT INTO users (username, password) VALUES (?, ?)").run(username, hashedPassword)

    res.send({ username })
})

router.post('/logout', (req, res) => {
    req.session.destroy(() => res.send({ message: "Logged out"}))
})

export default router
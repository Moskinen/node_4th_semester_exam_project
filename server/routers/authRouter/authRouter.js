import { Router } from 'express'
import db from '../../database/connection.js'
import { comparePassword } from '../../util/passwordUtil.js'

const router = Router()

router.post('/auth/login', async (req, res) => {
    const { username, password } = req.body
    const user = db.prepare("SELECT * FROM users WHERE username = ?").get(username)

    if (!user || !(await comparePassword(password, user.password))) {
        return res.status(401).send({ errorMessage: "Wrong username or password" })
    }

    req.session.user = { username: user.username }
    res.send({ username: user.username })
})

router.post('/auth/logout', (req, res) => {
    req.session.destroy(() => res.send({ message: "Logged out"}))
})

export default router
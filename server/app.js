import 'dotenv/config'
import express from 'express'
const app = express()

const PORT = process.env.PORT ?? 8080

app.use(express.static('public'))
app.use(express.json())

import session from 'express-session'

 app.use(session({
   secret: process.env.SESSION_SECRET,
   resave: false,
   saveUninitialized: false,
   cookie: { secure: false }
 }))

import pagesRouter from './routers/pagesRouter/pagesRouter.js'
import authRouter from './routers/authRouter/authRouter.js'
import gamesRouter from './routers/gamesRouter/gamesRouter.js'
import puzzlesRouter from './routers/puzzlesRouter/puzzlesRouter.js'
app.use('/', pagesRouter)
app.use('/auth', authRouter)
app.use('/api/puzzles', puzzlesRouter)
app.use('/api/games', gamesRouter)




app.listen(PORT, (error) =>{
    if(error){
        console.log(error)
        return
    }
    console.log("Server is running on port ", PORT)
})
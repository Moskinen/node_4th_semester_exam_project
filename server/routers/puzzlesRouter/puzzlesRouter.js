import { Router } from 'express'
import { getRandomPuzzle } from '../../util/fetchPuzzle.js'

const router = Router()

router.get('/api/puzzles/:date', async (req,res) => {
    res.send( {data: await fetchPuzzle()} )
})


export default router
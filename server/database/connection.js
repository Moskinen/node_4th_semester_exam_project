import { DatabaseSync } from 'node:sqlite'

const db = new DatabaseSync('connections.db')

export default db 
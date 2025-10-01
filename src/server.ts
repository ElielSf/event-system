import express from 'express'
import helmet from 'helmet'
import cors from 'cors'

const app = express()

app.use(helmet())
app.use(cors())
app.use(express.json())

app.get('/test', async (req, res) => {
  return res.status(200).send('Tudo ok')
})

app.listen(3000, () => console.log('Servidor rodando em http://localhost:3000'))

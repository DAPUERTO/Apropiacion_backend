import express, { request } from 'express'
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.json(
    {hola:"Hola people sena"}
  )
})

app.get('/aprendices',function(a,b){
    b.json([
        {
            name: "john" , age : 18 , ficha:"3245878"
        },
        {
            name: "marcela" , age : 25 , ficha:"28254787"
        },
        {
            name: "julian" , age : 18 , ficha:"2994281"
        }
        
    ])
})

app.get('/programas',(req , res)=> {
    res.json([
        {
            ficha: "3245878" , programa : "mecanica" 
        },
        {
            ficha: "28254787" , programa : "teleco"
        },
        {
            ficha: "2994281" , programa : "adso"
        }
    ])
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
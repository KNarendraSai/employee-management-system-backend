const express = require('express')
const app = express()
const db = require('./db.js')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

app.use(express.json())

const intialize_web_server = async () =>{
    
    await db.promise().connect()
    console.log('DB Connected')
    app.listen(3002, ()=>{
        console.log('Server is running on localhost 3002')
    })
   
}
intialize_web_server()

const middlewarefunction = (request, response, next) =>{
  const authHeader = request.header('authorization')
  let jwttoken
  if(authHeader !== undefined){
    jwttoken = authHeader.split(' ')[1]
  }

  if(jwttoken === undefined){
    response.status(400)
    response.send('Token invisible')
  }
  else{
    const tokenverification = jwt.verify(jwttoken, 'ABCDE', (err, payload) =>{
             if(err){
              response.status(400)
              response.send('Invalid Access Token')
             }
             else{
              request.username = payload.username
              next() 
             }
    })
  }
}



// User Registration

app.post('/registration/', async (request,response) =>{
  const {name,username, password, age, role, department, salary} = request.body 
  const selectquery = `select * from Employees 
  where username = '${username}'`
  const [resultquery] = await db.promise().query(selectquery)
  
  if(resultquery.length === 0){
    const hashpassword = await bcrypt.hash(password, 10)
    const insertquery = `insert into Employees
    (name,username,password,age,role,department,salary)
    values('${name}', '${username}', '${hashpassword}', ${age}, '${role}', '${department}', ${salary})`
    await db.promise().query(insertquery)
    response.send("User registered successfully")
  }
  else{
    response.send('User alredy registered')
  }

}) 

// Login-API
app.post('/login/', async (request,response)=>{
  const{username, password} = request.body
  const selectquery = `select * from Employees
  where username = '${username}'`
  const [resultquery] = await db.promise().query(selectquery)
  const resulted_query = resultquery[0]
  
  if(resultquery.length === 0){
    response.send('user not exists')
  }
  else{
    const comparepassword = await bcrypt.compare(password, resulted_query.password)
    if(comparepassword === true){
      const payload = {
        username : username
      }
      const JWTTOKEN = jwt.sign(payload, "ABCDE")
      response.send({JWTTOKEN : JWTTOKEN})
    }
    else{
      response.send("Invalid Password")
    }
  }
})


// 1)GET API
app.get('/employees/', middlewarefunction, async (request,response) =>{
const selectquery = `select * from Employees`
const [resultquery] = await db.promise().query(selectquery)
response.send(resultquery)
})

// 2)GET Employee by ID
app.get('/employees/:id/', middlewarefunction, async (request,response) =>{
  const {id} = request.params
  const selectquery = `select * from Employees
  where id = ${id}`
  const [resultquery] = await db.promise().query(selectquery)
  response.send(resultquery)
})

// 3)Update Employee
app.put('/update/', middlewarefunction, async(request,response) =>{
  const {username} = request.body
  const updatequery = `update Employees
  set age = 24
  where username = '${username}'`
  await db.promise().query(updatequery) 
  response.send('Updated Successfully')
})

// DELETE API
app.delete('/delete/:id/', middlewarefunction, async(request,response)=>{
  const {id} = request.params 
  const deletequery = `delete from Employees
  where id = ${id}`
  await db.promise().query(deletequery)
  response.send('Deleted Successfully')
}) 

// updating_password API
app.put('/changepassword/', middlewarefunction, async(request,response) =>{
  const {username, password, newpassword} = request.body 
  const selectquery = `select * from Employees
  where username = '${username}'`
  const [resultquery] = await db.promise().query(selectquery)
  const oldpassword = resultquery[0]
 
  if(resultquery.length === 0){
    response.status(400)
    response.send('Invalid user')
  }
  else{
    const comparing_passwords = await bcrypt.compare(password, oldpassword.password)
    if(comparing_passwords === true){
      const hash_new_password = await bcrypt.hash(newpassword, 10)
      const update_password = `update Employees
      set password = '${hash_new_password}'
      where username = '${username}'`
      await db.promise().query(update_password)
      response.send('Password updated Successfully')

    }
    else{
      response.status(400)
      response.send('Wrong password try again')
    }
  }

})



app.get('/profile/', middlewarefunction, async(request,response) =>{
  const {username} = request 
  const selectquery = `select * from Employees
  where username = '${username}'`
  const [resultquery] = await db.promise().query(selectquery)
  response.send(resultquery)
})
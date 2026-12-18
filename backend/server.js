const jsonServer = require('json-server')
const server = jsonServer.create()
const router = jsonServer.router('db.json')
const middlewares = jsonServer.defaults()

server.use(middlewares)
server.use(jsonServer.bodyParser)

// Helper: calculate age from date of birth
function calculateAge(dob) {
  const today = new Date()
  const birth = new Date(dob)
  let age = today.getFullYear() - birth.getFullYear()
  const monthDiff = today.getMonth() - birth.getMonth()
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--
  }
  return age
}

// Demo login endpoint
server.post('/auth/login', (req, res) => {
  const { email, password } = req.body
  const users = router.db.get('users').value()

  const user = users.find(
    (u) => u.email.toLowerCase() === email.toLowerCase().trim() && u.password === password
  )

  if (!user) {
    return res.status(401).json({ message: 'Email or password is incorrect.' })
  }

  const { password: _, ...safeUser } = user
  const token = 'demo-token-' + user.id
  router.db.get('auth.tokens').push({ token, userId: user.id }).write()

  return res.json({ token, user: safeUser })
})

// Demo register endpoint
server.post('/auth/register', (req, res) => {
  const { fullName, email, password, dob, gender, goal } = req.body
  const users = router.db.get('users').value()

  if (users.find((u) => u.email.toLowerCase() === email.toLowerCase().trim())) {
    return res.status(409).json({ message: 'An account with this email already exists.' })
  }

  const newUser = {
    id: Date.now(),
    name: fullName.trim(),
    email: email.trim(),
    password,
    dateOfBirth: dob,
    age: calculateAge(dob),
    gender,
    goal,
    height: 0,
    weight: 0,
    goals: [goal],
    profileImage: '',
    createdAt: new Date().toISOString()
  }

  router.db.get('users').push(newUser).write()

  const { password: _, ...safeUser } = newUser
  const token = 'demo-token-' + newUser.id
  router.db.get('auth.tokens').push({ token, userId: newUser.id }).write()

  return res.status(201).json({ token, user: safeUser })
})

server.use(router)

server.listen(3001, () => {
  console.log('Mock API running at http://localhost:3001')
})

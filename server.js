// server.js
// json-server custom server with simple auth/register/logout endpoints and token protection
const jsonServer = require("json-server");
const path = require("path");
const server = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, "db.json"));
const middlewares = jsonServer.defaults();
const bodyParser = require("body-parser");


server.use(middlewares);
server.use(bodyParser.json());

// Helper: cria token simples (não-jwt)
function createToken() {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

// POST /auth/login
// body: { email, password }
server.post("/auth/login", (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ error: "Email and password required" });
  }

  const users = router.db.get("users").value();
  const user = users.find((u) => u.email === email && u.password === password);

  if (!user) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  const token = createToken();
  // persiste sessão
  router.db
    .get("sessions")
    .push({ id: Date.now(), token, userId: user.id, createdAt: new Date().toISOString() })
    .write();

  // retorna user sem senha
  const { password: _pw, ...userSafe } = user;
  res.json({ token, user: userSafe });
});

// POST /auth/register
// body: { user, email, password, role? }
server.post("/auth/register", (req, res) => {
  const { user, email, password, role } = req.body || {};
  if (!email || !password || !user) {
    return res.status(400).json({ error: "Missing required fields (user, email, password)" });
  }

  const exists = router.db.get("users").find({ email }).value();
  if (exists) {
    return res.status(409).json({ error: "Email already registered" });
  }

  const usersRef = router.db.get("users");
  const nextId = (usersRef.value().reduce((max, u) => Math.max(max, u.id || 0), 0) || 0) + 1;
  const newUser = {
    id: nextId,
    user,
    email,
    password,
    role: role || "User",
    last: new Date().toISOString().split("T")[0]
  };

  usersRef.push(newUser).write();

  const token = createToken();
  router.db
    .get("sessions")
    .push({ id: Date.now(), token, userId: newUser.id, createdAt: new Date().toISOString() })
    .write();

  const { password: _pw, ...userSafe } = newUser;
  res.status(201).json({ token, user: userSafe });
});

// POST /auth/logout
// Expects Authorization: Bearer <token>
// Removes session with that token
server.post("/auth/logout", (req, res) => {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith("Bearer ")) {
    return res.status(400).json({ error: "Authorization token required" });
  }
  const token = auth.split(" ")[1];
  const session = router.db.get("sessions").find({ token }).value();
  if (!session) {
    // If session not found, respond 200 (idempotent) or 404. We return 200 to simplify client logic.
    return res.status(200).json({ ok: true });
  }

  router.db.get("sessions").remove({ token }).write();
  return res.status(200).json({ ok: true });
});

// Middleware simples para proteger criação/edição de usuário
server.use((req, res, next) => {
  // Se for POST /users ou PUT /users/:id -> exigir token
  const needsAuth =
    (req.method === "POST" && req.path === "/users") ||
    (req.method === "PUT" && /^\/users\/\d+/.test(req.path));

  if (!needsAuth) return next();

  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Authorization token required" });
  }
  const token = auth.split(" ")[1];
  const session = router.db.get("sessions").find({ token }).value();
  if (!session) {
    return res.status(401).json({ error: "Invalid token" });
  }
  // opcional: anexar userId à requisição
  req.userId = session.userId;
  next();
});

// Use default router
server.use(router);

// Start server
const PORT = process.env.PORT || 4000;
server.listen(PORT, () => {
  console.log(`JSON Server is running at http://localhost:${PORT}`);
});
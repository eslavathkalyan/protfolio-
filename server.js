const express = require('express');
const cors = require('cors');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;
const DATA_FILE = path.join(__dirname, 'data.json');

// Middleware
app.use(cors());
app.use(express.json());

// Initialize data file
const initializeData = async () => {
  try {
    await fs.access(DATA_FILE);
  } catch (error) {
    const initialData = {
      users: [
        {
          _id: '1',
          username: 'admin',
          email: 'admin@example.com',
          role: 'admin',
          createdAt: new Date().toISOString()
        },
        {
          _id: '2',
          username: 'client',
          email: 'client@example.com',
          role: 'client',
          createdAt: new Date().toISOString()
        }
      ],
      data: [
        {
          _id: '1',
          title: 'Sample Project',
          description: 'This is a sample project for demonstration',
          category: 'project',
          status: 'active',
          priority: 'medium',
          createdBy: { username: 'admin', email: 'admin@example.com' },
          createdAt: new Date().toISOString()
        },
        {
          _id: '2',
          title: 'Sample Task',
          description: 'This is a sample task for demonstration',
          category: 'task',
          status: 'pending',
          priority: 'high',
          createdBy: { username: 'client', email: 'client@example.com' },
          createdAt: new Date().toISOString()
        }
      ]
    };
    await fs.writeFile(DATA_FILE, JSON.stringify(initialData, null, 2));
  }
};

// Helper functions
const readData = async () => {
  const data = await fs.readFile(DATA_FILE, 'utf8');
  return JSON.parse(data);
};

const writeData = async (data) => {
  await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2));
};

// Simple JWT-like token generation (for demo purposes)
const generateToken = (user) => {
  return Buffer.from(JSON.stringify({ user, exp: Date.now() + 24 * 60 * 60 * 1000 })).toString('base64');
};

const verifyToken = (token) => {
  try {
    const decoded = JSON.parse(Buffer.from(token, 'base64').toString());
    if (decoded.exp < Date.now()) return null;
    return decoded.user;
  } catch (error) {
    return null;
  }
};

// Auth middleware
const auth = (req, res, next) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token) {
    return res.status(401).json({ success: false, message: 'No token provided' });
  }
  
  const user = verifyToken(token);
  if (!user) {
    return res.status(401).json({ success: false, message: 'Invalid token' });
  }
  
  req.user = user;
  next();
};

// Auth routes
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const data = await readData();
    
    // Simple authentication (in production, use proper password hashing)
    const user = data.users.find(u => u.email === email);
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
    
    const token = generateToken(user);
    res.json({
      success: true,
      message: 'Login successful',
      data: { token, user }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

app.post('/api/auth/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const data = await readData();
    
    // Check if user exists
    if (data.users.find(u => u.email === email || u.username === username)) {
      return res.status(400).json({ success: false, message: 'User already exists' });
    }
    
    const newUser = {
      _id: Date.now().toString(),
      username,
      email,
      role: 'client',
      createdAt: new Date().toISOString()
    };
    
    data.users.push(newUser);
    await writeData(data);
    
    const token = generateToken(newUser);
    res.status(201).json({
      success: true,
      message: 'Registration successful',
      data: { token, user: newUser }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

app.get('/api/auth/me', auth, (req, res) => {
  res.json({ success: true, data: { user: req.user } });
});

app.post('/api/auth/logout', auth, (req, res) => {
  res.json({ success: true, message: 'Logout successful' });
});

// Data routes
app.get('/api/data', auth, async (req, res) => {
  try {
    const data = await readData();
    res.json({ success: true, data: { data: data.data } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

app.post('/api/data', auth, async (req, res) => {
  try {
    const data = await readData();
    const newItem = {
      _id: Date.now().toString(),
      ...req.body,
      createdBy: { username: req.user.username, email: req.user.email },
      createdAt: new Date().toISOString()
    };
    
    data.data.push(newItem);
    await writeData(data);
    
    res.status(201).json({
      success: true,
      message: 'Data created successfully',
      data: { data: newItem }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

app.put('/api/data/:id', auth, async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }
    
    const data = await readData();
    const index = data.data.findIndex(item => item._id === req.params.id);
    
    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Data not found' });
    }
    
    data.data[index] = { ...data.data[index], ...req.body, updatedBy: req.user.username };
    await writeData(data);
    
    res.json({
      success: true,
      message: 'Data updated successfully',
      data: { data: data.data[index] }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

app.delete('/api/data/:id', auth, async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }
    
    const data = await readData();
    const index = data.data.findIndex(item => item._id === req.params.id);
    
    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Data not found' });
    }
    
    data.data.splice(index, 1);
    await writeData(data);
    
    res.json({ success: true, message: 'Data deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

app.get('/api/data/stats', auth, async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }
    
    const data = await readData();
    const stats = {
      total: data.data.length,
      active: data.data.filter(item => item.status === 'active').length,
      completed: data.data.filter(item => item.status === 'completed').length,
      pending: data.data.filter(item => item.status === 'pending').length
    };
    
    res.json({ success: true, data: stats });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// User routes
app.get('/api/users', auth, async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }
    
    const data = await readData();
    res.json({ success: true, data: { users: data.users } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

app.delete('/api/users/:id', auth, async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }
    
    const data = await readData();
    const index = data.users.findIndex(user => user._id === req.params.id);
    
    if (index === -1) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    
    data.users.splice(index, 1);
    await writeData(data);
    
    res.json({ success: true, message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Initialize and start server
initializeData().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log('Default admin credentials: admin@example.com / anypassword');
    console.log('Default client credentials: client@example.com / anypassword');
  });
}).catch(console.error);

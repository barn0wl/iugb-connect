import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import {HomePage} from './src/pages'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import TeachersPage from './pages/TeachersPage'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
          <Route path="teachers" element={<TeachersPage />} />
          {/* Add more routes as you build features */}
        </Route>
      </Routes>
    </Router>
  )
}

export default App
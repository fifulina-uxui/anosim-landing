import { Routes, Route } from 'react-router'
import Home from './pages/Home'
import HomeV2 from './pages/HomeV2'
import OnlineSmsPage from './pages/OnlineSmsPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/v1" element={<Home />} />
      <Route path="/v2" element={<HomeV2 />} />
      <Route path="/online-sms" element={<OnlineSmsPage />} />
    </Routes>
  )
}

import { Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import DetailPage from './pages/DetailPage'
import ListPage from './pages/ListPage'

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <Routes>
        <Route path="/" element={<ListPage />} />
        <Route path="/item/:id" element={<DetailPage />} />
        <Route path="*" element={<DetailPage />} />
      </Routes>
    </div>
  )
}

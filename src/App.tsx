import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import Dashboard from '@/pages/Dashboard'
import Generator from '@/pages/Generator'
import Library from '@/pages/Library'
import AssetDetail from '@/pages/AssetDetail'
import Collections from '@/pages/Collections'
import Settings from '@/pages/Settings'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="generator" element={<Generator />} />
          <Route path="library" element={<Library />} />
          <Route path="library/:id" element={<AssetDetail />} />
          <Route path="collections" element={<Collections />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

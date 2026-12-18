import { NavLink, Route, Routes } from 'react-router'
import Dashboard from './pages/Dashboard'
import NotFound from './pages/NotFound'

function App() {
    return (
        <div className="min-h-screen bg-slate-900 text-slate-100">
            <nav className="flex gap-4 border-b border-slate-700 p-4">
                <span className="font-bold text-emerald-400">EarthWatch</span>
                <NavLink to="/" className="hover:text-emerald-300">
                    Dashboard
                </NavLink>
            </nav>
            <main className="p-6">
                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </main>
        </div>
    )
}

export default App
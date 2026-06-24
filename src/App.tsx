import { Navigate, Route, Routes } from 'react-router-dom'
import { DashboardLayout } from './components/DashboardLayout'
import StartHere from './screens/StartHere'
import Overview from './screens/Overview'
import Sales from './screens/Sales'
import Inventory from './screens/Inventory'
import Purchase from './screens/Purchase'
import Payments from './screens/Payments'
import MobileApp from './mobile/MobileApp'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<StartHere />} />
      <Route path="/mobile" element={<MobileApp />} />
      <Route element={<DashboardLayout />}>
        <Route path="/overview" element={<Overview />} />
        <Route path="/sales" element={<Sales />} />
        <Route path="/inventory" element={<Inventory />} />
        <Route path="/purchase" element={<Purchase />} />
        <Route path="/payments" element={<Payments />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

import { Navigate, Route, Routes } from 'react-router-dom'
import { DashboardLayout } from './components/DashboardLayout'
import StartHere from './screens/StartHere'
import Overview from './screens/Overview'
import Sales from './screens/Sales'
import Inventory from './screens/Inventory'
import Purchase from './screens/Purchase'
import Payments from './screens/Payments'
import Placeholder from './screens/Placeholder'
import ItemProfitability from './screens/ItemProfitability'
import CustomerProfitability from './screens/CustomerProfitability'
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
        <Route path="/ar-ap" element={<Payments />} />
        <Route path="/payments" element={<Navigate to="/ar-ap" replace />} />
        <Route path="/profitability/items" element={<ItemProfitability />} />
        <Route path="/profitability/customers" element={<CustomerProfitability />} />
        <Route path="/reports" element={<Placeholder title="Reports" subtitle="Saved and scheduled reports" />} />
        <Route path="/settings" element={<Placeholder title="Settings" subtitle="Workspace and account preferences" />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

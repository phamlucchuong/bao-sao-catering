import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/enhanced/Layout';
import ToastContainer from './components/ui/ToastContainer';
import Dashboard from './features/dashboard/Dashboard';
import MenuPlanning from './features/menu/MenuPlanning';
import KitchenManagement from './features/kitchen/KitchenManagement';
import DishCatalog from './features/dish/DishCatalog';
import IngredientManagement from './features/dish/IngredientManagement';
import UserManagement from './features/users/UserManagement';
import ConstraintManagement from './features/settings/ConstraintManagement';
import LoginPage from './features/auth/LoginPage';
import AccountSettings from './features/profile/AccountSettings';
import MealStructureManagement from './features/settings/MealStructureManagement';
import ShiftWindowManagement from './features/settings/ShiftWindowManagement';
import RevenueTracking from './features/revenue/RevenueTracking';
import ActivityHistory from './features/history/ActivityHistory';
import ClassificationManagement from './features/settings/ClassificationManagement';

function App() {
  return (
    <Router>
      <ToastContainer />
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/*" element={
          <Layout>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/menu-planning" element={<MenuPlanning />} />
              <Route path="/kitchens" element={<KitchenManagement />} />
              <Route path="/dishes" element={<DishCatalog />} />
              <Route path="/ingredients" element={<IngredientManagement />} />
              <Route path="/users" element={<UserManagement />} />
              <Route path="/settings/account" element={<AccountSettings />} />
              <Route path="/settings/meal-structure" element={<MealStructureManagement />} />
              <Route path="/settings/shift-window" element={<ShiftWindowManagement />} />
              <Route path="/settings/constraints" element={<ConstraintManagement />} />
              <Route path="/settings/classification" element={<ClassificationManagement />} />
              <Route path="/revenue-tracking" element={<RevenueTracking />} />
              <Route path="/history" element={<ActivityHistory />} />
              <Route path="/settings" element={<div className="p-4 bg-white rounded-xl shadow-sm border border-slate-200">Trang Tùy chỉnh (Placeholder)</div>} />
            </Routes>
          </Layout>
        } />
      </Routes>
    </Router>
  )
}

export default App

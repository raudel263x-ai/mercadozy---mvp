// ... imports ...
import CreateProduct from './pages/Product/CreateProduct';
import ProductView from './pages/Product/ProductView';

function App() {
  // ... estado de autenticación ...

  return (
    <Router>
      <Routes>
        {/* ... rutas existentes ... */}
        <Route 
          path="/products/new" 
          element={isAuthenticated ? <CreateProduct /> : <Login />} 
        />
        <Route path="/products/:id" element={<ProductView />} />
      </Routes>
    </Router>
  );
}
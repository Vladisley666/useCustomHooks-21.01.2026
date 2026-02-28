import { BrowserRouter, Routes, Route } from 'react-router-dom';
import UserPage from './components/UserPage';
import UserDetailsPage from './pages/UserDetailsPage';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<UserPage />} />
                <Route path="/users/:id" element={<UserDetailsPage />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
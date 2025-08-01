import { ThemeProvider } from './context/ThemeContext';
import PropertyList from './components/PropertyList';
import ThemeToggle from './components/ThemeToggle';

function App() {
  return (
    <ThemeProvider>
      <ThemeToggle />
      <PropertyList />
    </ThemeProvider>
  );
}

export default App;
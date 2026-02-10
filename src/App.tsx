import { Container, CssBaseline } from '@mui/material'
import TodoList from './components/TodoList'
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';

function App() {

  return (
    <Container maxWidth="xl">
      <AppBar mt={2} mb={3} position='static'>
        <Toolbar>
          <Typography variant='h6'>
            My Todos
          </Typography>
        </Toolbar>
      </AppBar>
      <TodoList />
      <CssBaseline />
    </Container>
  )
}

export default App

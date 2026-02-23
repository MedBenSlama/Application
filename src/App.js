import React from 'react';
import { Provider } from 'react-redux';
import store from './redux/store';
import AddTask from './components/AddTask';
import ListTask from './components/ListTask';

function App() {
  return (
    <Provider store={store}>
      <div style={{ maxWidth: 400, margin: 'auto', padding: 20 }}>
        <h2>Redux ToDo App</h2>
        <AddTask />
        <ListTask />
      </div>
    </Provider>
  );
}

export default App;

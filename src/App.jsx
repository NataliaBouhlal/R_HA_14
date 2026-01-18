import React from 'react';
import { Provider } from 'react-redux';

import store from './redux/store';
import User from './components/User/index';
import UserForm from './components/UserForm/index';
import './App.css'

const App = () => {
  return (
    <Provider store={store}>
      <div className='app_container'>
        <h1 className='app_h1'>Redux User Example</h1>
        <User />
        <UserForm />
      </div>
    </Provider>
  );
};

export default App;

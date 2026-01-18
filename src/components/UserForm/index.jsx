import React, { useState } from 'react';
import { connect } from 'react-redux';
import { setUserInfo } from '../../redux/actions/actions';
import styles from './UserForm.module.css';



const UserForm = ({ setUserInfo }) => {
  const [name, setName] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setUserInfo({ name, status });
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2 className={styles.title}>Edit User</h2>

      <div className={styles.field}>
        <label className={styles.label}>Name</label>
        <input
          className={styles.input}
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Status</label>
        <input
          className={styles.input}
          type="text"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        />
      </div>

      <button className={styles.button} type="submit">
        Save
      </button>
    </form>
  );
};

export default connect(null, { setUserInfo })(UserForm);
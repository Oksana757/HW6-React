import React, { useState, useEffect } from 'react';
import axios from 'axios';
import styles from './UserProfile.module.css';

const UserProfile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Функция загрузки данных пользователя
  const fetchUser = async () => {
    setLoading(true);
    try {
      const response = await axios.get('https://randomuser.me/api/');
      setUser(response.data.results[0]);
    } catch (error) {
      console.error('Error fetching user:', error);
    } finally {
      setLoading(false);
    }
  };

  // Загрузка данных при монтировании компонента
  useEffect(() => {
    fetchUser();
  }, []);

  // Обработчик для кнопки обновления
  const handleRefresh = () => {
    fetchUser();
  };

  if (loading) {
    return <div className={styles.loading}>Loading...</div>; // Индикатор загрузки
  }

  return (
    <div className={styles.profileContainer}>
      <div className={styles.profileCard}>
        <img
          src={user.picture.large}
          alt={`${user.name.first} ${user.name.last}`} // Альтернативный текст для изображения
          className={styles.avatar}
        />
        <h2 className={styles.name}> 
          {user.name.title} {user.name.first} {user.name.last} 
        </h2>
        <div className={styles.infoSection}> 
          <div className={styles.infoItem}> 
            <span className={styles.infoLabel}>Email:</span>
            <span className={styles.infoValue}>{user.email}</span> 
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Phone:</span>
            <span className={styles.infoValue}>{user.phone}</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Location:</span>
            <span className={styles.infoValue}>
              {user.location.city}, {user.location.country}
            </span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Age:</span>
            <span className={styles.infoValue}>{user.dob.age}</span>
          </div>
        </div>
        <button 
          onClick={handleRefresh} 
          className={styles.refreshButton}
        >
          Load New User
        </button>
      </div>
    </div>
  );
};

export default UserProfile;
import React, { useState } from 'react'

export default function ProfileForm({update, initProfile, setModal}) {
    const [profile, setProfile] = useState({
        username: initProfile.username,
        mail: initProfile.email
    })

    const up = (e) => {
        e.preventDefault()
        update(profile)
    }

  return (
    <form onSubmit={up} style={{
        display: "grid"
    }}>
        <h2>
            Редактировать профиль
        </h2>
        <input
        value={profile.username}
        onChange={(e) => setProfile({...profile, username: e.target.value})}
        type='text'
        placeholder='Имя'
        />
        <input
        value={profile.mail}
        onChange={(e) => setProfile({...profile, email: e.target.value})}
        type='text'
        placeholder='Почта'
        />
        <div style={{
            display: "flex",
            gap: "20px"
        }}>
        <button type='button' onClick={()=> setModal(false)}>
            Отменить
        </button>
        <button type='submit'>
            Обновить
        </button>
        </div>
    </form>
  )
}

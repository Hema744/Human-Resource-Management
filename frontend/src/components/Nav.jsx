import React from 'react';
export default function Nav({ user, onLogout}){
    return(
        <div style={{ display:'flex', justifyContent:'space-between', padding:12, borderBotom:'1px solid #ddd'}}>
            <div>Human Resource Management System</div>
            <div>
                <span style={{marginRight:12}}>{user?.name || user?.email}</span>
                <button onClick={onLogout}>Logout</button>
            </div>
        </div>
    );
}
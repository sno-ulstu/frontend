import { useState } from 'react';
import './Admin.css';
import MembersAdmin from '../../components/MembersAdmin/MembersAdmin';
import EventsAdmin from '../../components/EventsAdmin/EventsAdmin';
import PagesAdmin from '../../components/PagesAdmin/PagesAdmin';
import OwnerAdmin from '../../components/OwnerAdmin/OwnerAdmin';

function AdminPage() {
    const [activeTab, setActiveTab] = useState('members'); 

    return (
        <div className="admin-page">
            <div className="admin-header">
                <h1>Панель администратора</h1>
                <div className="admin-tabs">
                    <button 
                        className={`admin-tab ${activeTab === 'members' ? 'active' : ''}`}
                        onClick={() => setActiveTab('members')}
                    >
                        Участники
                    </button>
                    <button 
                        className={`admin-tab ${activeTab === 'events' ? 'active' : ''}`}
                        onClick={() => setActiveTab('events')}
                    >
                        Мероприятия
                    </button>
                    <button
                        className={`admin-tab ${activeTab === 'pages' ? 'active' : ''}`}
                        onClick={() => setActiveTab('pages')}
                    >
                        Страницы
                    </button>
                    {/* <button 
                        className={`admin-tab ${activeTab === 'managers' ? 'active' : ''}`}
                        onClick={() => setActiveTab('managers')}
                    >
                        Администраторы
                    </button> */}
                </div>
            </div>

            <div className="admin-content">
                {activeTab === 'members' && <MembersAdmin />}
                {activeTab === 'events' && <EventsAdmin />}
                {activeTab === 'pages' && <PagesAdmin />}
                {/* {activeTab === 'managers' && <OwnerAdmin />} */}
            </div>
        </div>
    );
}

export default AdminPage;

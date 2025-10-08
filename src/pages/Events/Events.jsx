import { useEffect, useState } from 'react'
import EventCard from '../../components/EventCard/EventCard'
import './Events.css'

function EventsPage() {
    const [eventsData, setEventsData] = useState([])
    const [loading, setLoading] = useState(true)
    
    useEffect(() => { 
        async function fetchEvents() {
            try {
                const response = await fetch(`http://127.0.0.1:5000/project`)
                
                if (!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`)
                }
                
                const data = await response.json()

                setEventsData(data)
            } catch (error) {
                console.error('Ошибка загрузки данных:', error)
            } finally {
                setLoading(false)
            }
        }
        fetchEvents()
    }, [])

    return (
        <div className='events-page'>
            <div className='content'>
                <h1>Мероприятия</h1>

                <div className='events-container'>
                    {loading ? (
                        <p>Загрузка...</p>
                    ) : eventsData ? (
                        eventsData.map(o => {
                            return <EventCard obj={o} key={o.id}/>
                        })
                    ) : (
                        <p>данные не загрузились</p>
                    )}
                </div>
            </div>
        </div>
    )

}

export default EventsPage

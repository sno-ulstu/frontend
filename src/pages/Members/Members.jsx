import { useEffect, useState } from 'react'
import MemberCard from '../../components/MemberCard/MemberCard'
import './Members.css'

function MembersPage() {
  const [membersdata, setMembersData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchMembers() {
      try {
        const response = await fetch(`http://localhost:5000/manager`)
                
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`)
        }
        
        const data = await response.json()
        console.log(data)
        setMembersData(data)
      } catch (err) {
        console.error('Ошибка загрузки данных:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchMembers()
  }, [])

  return (
    <div className='members-page'>
      <div className='content'>
        <h1>Команда СНС УлГТУ</h1>
        <div className='members-container'>
          { loading ? (
            <p>Загрузка...</p>
          ) : membersdata ? (
            membersdata.map(o => {
              return <MemberCard key={o.id} obj={o}/>
            })
          ) : (
            <p>данные не загрузились</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default MembersPage
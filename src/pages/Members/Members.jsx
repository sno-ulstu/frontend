import MemberCard from '../../components/MemberCard/MemberCard';
import './Members.css';

function MembersPage() {
  const sampleMember = {
    name: 'Иванов Иван Иванович',
    position: 'Председатель СНС',
    photo: '/images/members/ivanov.jpg',
    contacts: {
      email: 'ivanov@example.com',
      telegram: 'ivanov_sno',
      vk: 'https://vk.com/ivanov_sno'
    },
    about: 'Студент 3 курса факультета информационных систем и технологий. Область научных интересов: искусственный интеллект и машинное обучение. Активно участвует в организации научных мероприятий и хакатонов.',
    organizedEvents: [
      {
        id: 'event-1',
        title: 'Научная-популярная игра «Извилина»',
        date: '16 октября 2023'
      },
      {
        id: 'event-2',
        title: 'Хакатон "AI Challenge"',
        date: '5 марта 2023'
      }
    ]
  };

  const members = [
    sampleMember,
    {
      ...sampleMember,
      name: 'Петрова Мария Александровна',
      position: 'Заместитель председателя',
      about: 'Студентка 4 курса экономического факультета. Специализируется на организации междисциплинарных мероприятий и научных конференций.',
      organizedEvents: [
        {
          id: 'event-3',
          title: 'Межфакультетская конференция "Наука будущего"',
          date: '20 апреля 2023'
        }
      ]
    },
    {
      ...sampleMember,
      name: 'Сидоров Алексей Петрович',
      position: 'Координатор проектов',
      about: 'Магистрант факультета энергетики. Занимается координацией проектной деятельности студентов и взаимодействием с партнёрами.',
      organizedEvents: [
        {
          id: 'event-4',
          title: 'Энергетический форум',
          date: '10 ноября 2023'
        }
      ]
    }
  ];

  return (
    <div className="members-page">
      <div className="content">
        <h1>Команда СНС УлГТУ</h1>
        
        <div className="members-container">
          {members.map((member, index) => (
            <MemberCard key={index} {...member} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default MembersPage;
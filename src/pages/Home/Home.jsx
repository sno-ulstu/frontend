import './Home.css';
import team from '../../assets/team.svg';
import vk from '../../assets/vk.svg';
import tg from '../../assets/tg.svg';
function HomePage() {
    return (
        <div className="home-page">
            <div className="content">
                <div className="info-block">
                    <div className="info">
                        <h1 className="info-header">Студенческое научное сообщество УлГТУ</h1>
                        <p className="info-paragraph">
                        Наше сообщество призвано объединить студентов Университета,
                        желающих участвовать в научно-исследовательской, практической и проектной работе</p>

                        <ul className="social-links">
                            <li>
                                <a href="https://vk.com/sno_ulstu" target="_blank" rel="noopener noreferrer">
                                    <img src={vk} alt="VK" className="social-icon" />
                                    <span className="social-text">Мы в VK</span>
                                </a>
                            </li>
                            <li>
                                <a href="https://t.me/sno_ulstu" target="_blank" rel="noopener noreferrer">
                                    <img src={tg} alt="Telegram" className="social-icon" />
                                    <span className="social-text">Мы в Telegram</span>
                                </a>
                            </li>
                        </ul>

                        <div className="members-section">
                            <div className="avatars">
                                <img src="/images/member1.jpg" alt="M1" className="avatar" />
                                <img src="/images/member2.jpg" alt="M2" className="avatar" />
                                <img src="/images/member3.jpg" alt="M3" className="avatar" />
                                <img src="/images/member4.jpg" alt="M4" className="avatar" />
                            </div>
                            {/* <p className="member-count">{members.length}+ Участников</p> */}
                            <p className="member-count"> 100+ Участников</p>
                        </div>
                    </div>
                    <div className="image-container">
                        <img src={team} alt="Group" className="group-image" />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default HomePage;

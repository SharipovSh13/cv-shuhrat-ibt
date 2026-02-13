import "./App.css";

function App() {
  return (
    <div className="container">
      <div className="info">
        <img
          className="avatar"
          src="photo_2025-02-03_16-27-31.jpg"
          width="200"
          alt="тут моя фотка"
        />
        <div className="user-info">
          <h1>Шарипов Шухрат</h1>
          <p>
            Я начинающий <strong>Front-End</strong> Developer
          </p>
          <p>Я люблю путешествовать, заниматься спортом и программировать</p>
        </div>
      </div>

      <div className="card">
        <div className="social">
          <h4>Мои социальные сети</h4>
          <a
            href="https://www.instagram.com/lllyxpam.13/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>
          |
          <a
            href="https://t.me/sharipovsh13"
            target="_blank"
            rel="noopener noreferrer"
          >
            Telegram
          </a>
        </div>
      </div>

      <div className="card bg-yellow">
        <div className="hobby">
          <h4>Образование</h4>
          <ul>
            <li>Средняя общеобразовательная школа №13, город Душанбе</li>
            <li>
              Национальный университет Таджикистана, факультет экономики и
              управления, специальность — национальная экономика
            </li>
          </ul>
        </div>
      </div>

      <div className="card bg-green">
        <div>
          <h4>Курсы</h4>
          <ul>
            <li>
              "Front-End разработчик" академия <b>Soft-Club</b>
            </li>
          </ul>
        </div>
      </div>
      <div className="card">
        <div>
          <h4>Опыт работы</h4>
          <table>
            <thead>
              <tr>
                <th>Компания</th>
                <th>Должность</th>
                <th>Год</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Nets Solutions</td>
                <td>Стажёр Front-End</td>
                <td>—</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <div className=" card ">
        <h4>Связаться со мной</h4>
        <div className="form-row">
          <input type="text" className="field field--left" placeholder="Имя" />
          <input
            type="text"
            className="field field--center"
            placeholder="Телефон"
          />
          <button className="btn-next">Далее</button>
        </div>
      </div>
    </div>
  );
}

export default App;

export default function Home() {
  const projects = [
    {
      title: 'Pixi + Skia Export',
      description: 'Рендеринг графической сцены через Skia (CanvasKit) с экспортом в PDF.',
      tech: 'React, TypeScript, Pixi.js, Webpack',
      link: 'https://github.com/Atichka/pixi-skia-export',
      demo: 'https://atichka.github.io/pixi-skia-export/',
    },
    {
      title: 'React Burger',
      description: 'Сервис заказов бургеров с историей заказов и конструктором.',
      tech: 'React, Redux, TypeScript',
      link: 'https://github.com/Atichka/react-burger',
    },
    {
      title: 'NewsAnalyzer',
      description: 'Сервис анализа популярности новостей с помощью API.',
      tech: 'JavaScript, API, Webpack',
      link: 'https://github.com/Atichka/NewsAnalyzer',
    },
    {
      title: 'Messenger',
      description: 'Мессенджер с чатами, редактированием профиля и WebSocket.',
      tech: 'React, TypeScript, WebSocket',
      link: 'https://github.com/Atichka/mf.messenger.praktikum.yandex',
    },
    {
      title: 'Tetris',
      description: 'Игра Тетрис с таблицей лидеров, форумом и сменой темы.',
      tech: 'React, TypeScript, Canvas',
      link: 'https://github.com/Atichka/california-tetris',
    },
  ]

  return (
    <div className="container">
      <div className="hero">
        <h1>Екатерина Бурыгина</h1>
        <p className="subtitle">Frontend-разработчик | React · TypeScript · Next.js</p>
        <a href="#projects" className="btn">Смотреть проекты</a>
      </div>

      <div className="grid" id="projects">
        {projects.map((project, index) => (
          <div className="card" key={index}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="tech">{project.tech}</div>
            {project.demo && <p><a href={project.demo} target="_blank">🔗 Демо →</a></p>}
            <p><a href={project.link} target="_blank">📦 GitHub →</a></p>
          </div>
        ))}
      </div>

      <footer className="footer">
        <p>© 2025 Екатерина Бурыгина</p>
        <p>📧 buryginaea@yandex.ru | Telegram: @atichka</p>
      </footer>
    </div>
  )
}
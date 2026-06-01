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
      title: 'NewsAnalyzer',
      description: 'Сервис анализа популярности новостей с помощью API.',
      tech: 'JavaScript, API, Webpack',
      link: 'https://github.com/Atichka/NewsAnalyzer',
      demo: 'https://atichka.github.io/NewsAnalyzer',
    },
    {
      title: 'Messenger',
      description: 'Мессенджер с чатами, редактированием профиля и WebSocket.',
      tech: 'React, TypeScript, WebSocket',
      link: 'https://github.com/Atichka/mf.messenger.praktikum.yandex',
    },
  ]

  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif' }}>
      <h1>Екатерина Бурыгина</h1>
      <p>Frontend-разработчик | React · TypeScript · Next.js</p>
      
      <h2>Мои проекты</h2>
      {projects.map((project, index) => (
        <div key={index} style={{ border: '1px solid #ccc', padding: '20px', marginBottom: '20px', borderRadius: '10px' }}>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <p><strong>{project.tech}</strong></p>
          <a href={project.link} target="_blank">GitHub →</a>
          {project.demo && <p><a href={project.demo} target="_blank">Демо →</a></p>}
        </div>
      ))}
    </div>
  )
}